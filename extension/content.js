(() => {
  const replayWindowMs = 750;
  let enabled = false;
  let finishedVideos = new WeakMap();
  let observedRoots = new WeakSet();
  const suppressedLoops = new WeakSet();
  const playbackKeys = new Set([" ", "Enter", "k", "K", "MediaPlay", "MediaPlayPause"]);
  const nativePlay = HTMLMediaElement.prototype.play;

  // Browser controls start playback internally without calling the page's play().
  // Guard script calls at the API boundary so native replay needs no click event.
  HTMLMediaElement.prototype.play = {
    play() {
      const replayAllowedUntil = finishedVideos.get(this);
      if (enabled && this instanceof HTMLVideoElement &&
          this.paused && this.readyState !== HTMLMediaElement.HAVE_NOTHING &&
          replayAllowedUntil !== undefined && performance.now() > replayAllowedUntil) {
        return Promise.reject(new DOMException("Automatic video replay was blocked.", "AbortError"));
      }
      return nativePlay.call(this);
    }
  }.play;

  function disableLoop(video) {
    if (video.loop) {
      suppressedLoops.add(video);
      video.loop = false;
    }
  }

  function onMediaEvent(event) {
    const video = event.target;
    if (!enabled || !event.isTrusted || !(video instanceof HTMLVideoElement)) return;

    disableLoop(video);

    switch (event.type) {
      case "emptied":
      case "loadstart":
        finishedVideos.delete(video);
        break;
      case "ended":
        finishedVideos.set(video, -Infinity);
        break;
      case "play":
        if (!video.paused) finishedVideos.delete(video);
        break;
    }
  }

  function videoForInput(event) {
    for (const element of event.composedPath()) {
      if (element === document.body || element === document.documentElement) break;
      if (element instanceof HTMLVideoElement) return element;
      if (!(element instanceof Element)) continue;

      // Custom controls are often siblings of the video within the player.
      const videos = element.querySelectorAll("video");
      if (videos.length) return videos.length === 1 ? videos[0] : null;
    }
    return null;
  }

  function onPlayerInput(event) {
    if (!enabled || !event.isTrusted) return;
    if (event.type === "keydown" ? !playbackKeys.has(event.key) : event.button !== 0) return;

    const video = videoForInput(event);
    if (finishedVideos.has(video)) {
      finishedVideos.set(video, performance.now() + replayWindowMs);
    }
  }

  function inspectElement(element) {
    if (element instanceof HTMLVideoElement) {
      if (enabled) disableLoop(element);
      else if (suppressedLoops.delete(element)) element.loop = true;
    }
    if (element.shadowRoot) {
      if (enabled) observeRoot(element.shadowRoot);
      else inspectSubtree(element.shadowRoot);
    }
  }

  function inspectSubtree(root) {
    if (root instanceof Element) inspectElement(root);
    for (const element of root.querySelectorAll("*")) inspectElement(element);
  }

  const observer = new MutationObserver((mutations) => {
    for (const { type, target, addedNodes } of mutations) {
      if (type === "attributes") {
        if (target instanceof HTMLVideoElement) disableLoop(target);
      } else {
        for (const node of addedNodes) {
          if (node instanceof Element) inspectSubtree(node);
        }
      }
    }
  });

  function observeRoot(root) {
    if (observedRoots.has(root)) return;
    observedRoots.add(root);

    const eventTarget = root === document ? window : root;
    for (const type of ["emptied", "loadstart", "ended", "play"]) {
      eventTarget.addEventListener(type, onMediaEvent, true);
    }
    for (const type of ["pointerdown", "click", "keydown"]) {
      eventTarget.addEventListener(type, onPlayerInput, true);
    }
    observer.observe(root, {
      attributeFilter: ["loop"],
      childList: true,
      subtree: true
    });
    inspectSubtree(root);
  }

  window.addEventListener("play-once-setting", ({ detail }) => {
    if (typeof detail !== "boolean" || enabled === detail) return;
    enabled = detail;
    if (enabled) {
      observeRoot(document);
    } else {
      observer.disconnect();
      observedRoots = new WeakSet();
      finishedVideos = new WeakMap();
      inspectSubtree(document);
    }
  });
})();
