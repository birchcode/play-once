<img src="extension/icons/icon-48.png" width="48" height="48" align="right" alt="">

# Play Once

Play Once is a browser extension that stops HTML5 videos from automatically replaying after they finish. It runs on X and other websites. Your browser and site still decide whether the first play autostarts, and you can use the player controls to replay a video yourself.

## Install locally

1. Download or clone this repository. Open the browser’s extensions page (`chrome://extensions` in Chrome, `edge://extensions` in Edge, or `brave://extensions` in Brave).
2. Enable **Developer mode**, choose **Load unpacked**, and select this repository’s `extension` folder.
3. Reload any tabs that were already open.

## Behavior and permissions

The extension needs access to HTTP and HTTPS sites to detect videos, including players in embedded frames. It runs locally and makes no network requests or stores any browsing data.

It disables the HTML video loop flag and stops scripted replay of the same video after playback ends. A new video can still start. GIFs, canvas-based players, and players inside closed shadow roots are outside its scope. A player that rewinds before the browser reports the end of playback may still loop.

There are no dependencies or build steps. After changing files, reload Play Once on the extensions page and refresh the tab you are testing.

## License

[MIT](LICENSE)
