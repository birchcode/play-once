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

The end of a clip is a **stopping cue**. It gives you a moment to decide whether to replay it, read the comments, or move on. Automatic looping removes that pause. In a related experiment with 76 Netflix viewers, turning off next-episode autoplay shortened average viewing sessions. Play Once applies the same design idea to repeats of a single clip. [Netflix autoplay experiment](https://doi.org/10.1145/3710928)

A clip can keep moving beside the comments while you read. In a 2025 eye-tracking study, people reading alongside animated ads took longer and returned to earlier parts of the text more often than people reading alongside static ads. Stopping a clip after one play removes a source of motion while you read. [Lan et al., *Applied Cognitive Psychology*](https://doi.org/10.1002/acp.70016)

## Why social apps loop videos

Automatic replay is convenient if you missed a detail. It also keeps the clip playing while your attention is elsewhere, such as when you open the comments. A seamless edit can make the restart hard to notice. X documents automatic looping for videos of 60 seconds or less, and TikTok has featured creators who make the cut between the end and the beginning nearly invisible. [X Help Center](https://help.x.com/en/using-x/x-videos) · [TikTok’s Perfect Loop trend](https://newsroom.tiktok.com/trending-on-tiktok-3?lang=en)

Replays can add to engagement metrics without a viewer choosing to watch again. Instagram includes replay time in total Reels watch time. YouTube counts starts and replays in public Shorts views and excludes loops from its separate engaged-views metric. TikTok lists time spent watching among its recommendation signals. These practices give platforms an incentive to keep playback going, even though each platform measures engagement differently. [Instagram Reels insights](https://about.fb.com/news/2023/04/instagram-reels-trending-audio-and-gifts-updates/) · [YouTube Shorts view counts](https://support.google.com/youtube/answer/10059070) · [YouTube Analytics](https://support.google.com/youtube/answer/12220281) · [TikTok recommendations](https://support.tiktok.com/en/using-tiktok/exploring-videos/how-tiktok-recommends-content)

## Behavior and permissions

The extension runs only on the supported sites listed above, in the main page. Videos on other websites keep their usual behavior, including background videos and embedded social players. Play Once stores only your on/off preference locally and makes no network requests.

On supported sites, it disables the HTML video loop flag and stops scripted replay of the same video after playback ends. A new video can still start. GIFs, canvas-based players, and players inside closed shadow roots are outside its scope. A player that rewinds before the browser reports the end of playback may still loop.

There are no dependencies or build steps. When working from a clone, load the repository’s `extension` folder. After changing files, reload Play Once on the extensions page and refresh the test tab.

## License

[MIT](LICENSE)
