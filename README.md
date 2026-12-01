# Play Once

![Play Once. Stop videos from looping.](assets/github-social.png)

Play Once stops HTML5 videos from automatically repeating on X, Instagram, Facebook, Threads, TikTok, Reddit, Bluesky, and YouTube. The first play follows your usual autoplay settings. You can still replay a video yourself.

## Install in Chrome

1. **[Download Play Once (.zip)](https://github.com/birchcode/play-once/releases/latest/download/play-once.zip)** and unzip it. You’ll get a folder named `play-once`.
2. Type `chrome://extensions` in the address bar and press Enter. Turn on **Developer mode** at the top right.
3. Click **Load unpacked** and select the unzipped `play-once` folder. Choose the folder that contains `manifest.json`.

   ![Chrome extensions page with Developer mode enabled and Load unpacked visible](assets/install/chrome-load-unpacked.png)

4. When **Play Once** appears, refresh any tabs that were already open.

   ![Play Once installed and enabled on the Chrome extensions page](assets/install/chrome-installed.png)

For Edge or Brave, use `edge://extensions` or `brave://extensions` in step 2.

## Turn loop blocking on or off

Open the **Extensions** puzzle-piece menu in your browser toolbar and click **Play Once**. Use **Block video loops** to turn it on or off across supported sites. The setting is remembered. Pin Play Once from that menu for one-click access.

<img src="assets/install/toolbar-switch.png" width="252" alt="Play Once toolbar popup with Block video loops switched on">

### Updating an earlier download

Unzip the new release and copy its contents into the folder you originally loaded, replacing the older files. Click **Reload** on the Play Once card in the extensions page, then refresh your open tabs.

## Why turn off automatic loops?

Social media platforms enforce video autolooping to eliminate natural stopping cues, artificially inflate engagement metrics, and maximize session duration. Building a tool like `play-once` directly counters one of the most effective dark patterns in modern user interface design: the removal of friction.

### Why Platforms Force Autoloop

- **Eliminating Stopping Cues:** In behavioral psychology, a "stopping cue" is a distinct signal that an activity has concluded—like the end of a newspaper page or the credits of a movie. When a video stops and displays a replay icon, your brain undergoes a micro-moment of conscious decision-making: *Do I want to keep doing this, or move on?* Autolooping erases that boundary, keeping the user in a passive state where the only way out requires active physical effort (scrolling or closing the app).
- **Artificially Inflating Algorithmic Signals:** Recommendation engines on TikTok, Instagram Reels, and YouTube Shorts weight **Completion Rate** and **Re-watches** above almost all other metrics. When a user reads the comment section or gets distracted while a 15-second video plays in the background, the video loops three or four times. The platform logs a 300%–400% retention rate, feeding the algorithm false positives and inflating the view counts and watch-time metrics reported to creators and advertisers.
- **Comment-Section Trap:** Creators and platforms quickly realized that long captions or controversial comment sections keep the video looping in the background. Because the audio and motion continue unbroken, the user remains visually anchored to the interface while generating multiple impression cycles.
- **Seamless Loop Engineering:** Platforms encourage creators to edit videos where the last frame matches the first frame and the final spoken word finishes a sentence started at the beginning. Without a clear visual or auditory endpoint, viewers frequently watch a clip 1.5 to 2 times before realizing it has restarted.

### The Negative Impact on Consumers

| **Impact Area** | **Mechanism** | **Consumer Cost** |
| --- | --- | --- |
| **Cognitive & Attentional** | Constant looping combined with rapid context-switching overloads working memory and erodes executive function. | **Time blindness and restlessness:** Users lose track of elapsed time and struggle to maintain focus on slower, linear tasks like reading or deep work. |
| **Sensory & Psychological** | Repetitive 6-to-15-second audio hooks play endlessly while a user tries to read text or process what they just saw. | **Sensory fatigue and overstimulation:** Background audio loops create low-grade cognitive stress and auditory exhaustion, leaving users feeling mentally drained despite being physically inactive. |
| **Agency & Autonomy** | Removing the "end state" shifts the default behavior from *opt-in* (choosing to watch again) to *opt-out* (forcing the user to swipe away to stop the noise). | **Compulsive consumption:** Users feel a loss of self-regulation, staying on apps far longer than intended because the interface never offers a natural pause to exit. |
| **Device & Network Hardware** | Browsers and mobile apps often fail to cache short-form streams efficiently across loops, or keep the hardware decoder locked in an active rendering state. | **Battery, CPU, and data drain:** Unattended tabs or open screens continuously decode video frames and drain battery life and mobile data allowances. |

By forcing HTML5 `<video>` elements to respect a single playthrough and stripping away the `loop` attribute or intercepting the `ended` event, tools like `play-once` restore a fundamental boundary: **content ends, and the human decides what happens next.**

## Behavior and permissions

The extension runs only on the supported sites listed above, in the main page. Videos on other websites keep their usual behavior, including background videos and embedded social players. Play Once stores only your on/off preference locally and makes no network requests.

On supported sites, it disables the HTML video loop flag and stops scripted replay of the same video after playback ends. A new video can still start. GIFs, canvas-based players, and players inside closed shadow roots are outside its scope. A player that rewinds before the browser reports the end of playback may still loop.

There are no dependencies or build steps. When working from a clone, load the repository’s `extension` folder. After changing files, reload Play Once on the extensions page and refresh the test tab.

## License

[MIT](LICENSE)
