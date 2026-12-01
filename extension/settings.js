(() => {
  let receivedChange = false;

  function applySetting(enabled) {
    // The page-side playback guard cannot access extension storage.
    window.dispatchEvent(new CustomEvent("play-once-setting", { detail: enabled !== false }));
  }

  chrome.storage.local.onChanged.addListener((changes) => {
    if (!Object.hasOwn(changes, "enabled")) return;
    receivedChange = true;
    applySetting(changes.enabled.newValue);
  });

  chrome.storage.local.get("enabled").then(({ enabled }) => {
    if (!receivedChange) applySetting(enabled);
  }).catch(() => {
    if (!receivedChange) applySetting(true);
  });
})();
