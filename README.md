<p align="center"><strong>English</strong> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a></p>

<p align="center"><img src="packaging/icons/icon-128.png" width="88" height="88" alt="Now What icon"></p>
<h1 align="center">Now What</h1>
<h3 align="center">A little time. A page of your own.</h3>

<p align="center">Keep the things you want to do. Choose one that fits right now.</p>
<p align="center"><a href="#features">Features</a> · <a href="#download">Download</a> · <a href="#start">Quick start</a> · <a href="#privacy">Privacy</a> · <a href="#development">Development</a> · <a href="#license">License</a></p>
<p align="center">
  <a href="https://github.com/Taouyh/now-what-to-do/releases/latest"><img src="https://img.shields.io/github/v/release/Taouyh/now-what-to-do?color=5b6650" alt="Latest release"></a>
  <a href="https://github.com/Taouyh/now-what-to-do/releases"><img src="https://img.shields.io/github/downloads/Taouyh/now-what-to-do/total?color=5b6650" alt="Downloads"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-5b6650" alt="MIT License"></a>
</p>
<p align="center"><a href="https://taouyh.github.io/now-what-to-do/index.html">Try the latest web app</a> · <a href="https://taouyh.github.io/now-what-to-do/about/">Website</a></p>

<p align="center"><a href="https://taouyh.github.io/now-what-to-do/about/#demo"><img src="media/published/web-en/poster.png" width="820" alt="NowWhat Walkthrough"></a></p>

<p align="center"><a href="https://taouyh.github.io/now-what-to-do/about/#demo">NowWhat Walkthrough</a> · 59 seconds · English narration with English and Chinese subtitles</p>

<a id="features"></a>

## Features

**New in 1.4: a book for your time.** A warm paper interface, bookmark navigation, a two-page activity library and a journal of your sessions.

- **Pick one and begin.** Add reading, drawing or anything else you want to do. Accept a suggestion, try another or choose for yourself.
- **Know the next step.** Add a note such as “Continue from chapter 5.” In the desktop web app, click the note below the recommendation to edit it; press Enter or click outside to save.
- **Swap without repeats.** Activities you skip stay out of this round. Look again or choose for yourself when none feels right.
- **Fit the moment.** In the desktop web app, click **Focus conditions** and mark anything you cannot do right now (use a computer, listen or speak), plus whether you may be interrupted. Hover over an icon to read its label. Finishing a session clears these conditions and keeps your chosen duration.
- **Use the time you have.** On desktop web, click the minutes and enter a whole number from **5 to 180** for this round. On mobile, tap to choose a preset or custom duration.
- **Pick up where you stopped.** A running round keeps its original deadline in the background. Return before it ends to continue; after the deadline, choose Continue or Finish and record. Paused rounds stay paused.
- **See your day.** Review your sessions in the book-style Journal. Open an activity to see its recorded sessions.
- **Make it yours.** Light and dark themes. English, Chinese and Japanese.

<a id="download"></a>
## Download

Open the web app on your computer or phone. On Windows, you can also download the installer.

| Platform | Get it | Requirements |
| --- | --- | --- |
| Windows | [Download installer](https://github.com/Taouyh/now-what-to-do/releases/download/v1.4.6/Now-What-1.4.6-Windows-x64-Setup.exe) · 13.2 MiB | Windows 10 / 11, 64-bit |
| Web | [Open in browser](https://taouyh.github.io/now-what-to-do/index.html) | Nothing to install |

Free. No account. The Windows app works offline and starts in English. Change the language in **Settings**. The web app starts with your browser language.

**Updating:** an unfinished older timer may ask you to confirm the time you actually spent. Your existing completed records stay intact.

<details>
<summary>Installation and upgrade notes</summary>

- Windows uses the system WebView2 runtime. Setup downloads it if missing, so the first installation may need internet. The installer is unsigned and may show an unknown-publisher notice.
- Update from 1.1–1.4 by installing over the existing Windows app. Your data stays in the same location.
- From **Windows 1.0**, export a backup in the old app, then restore it in the new app's Settings. Migration is manual. Backups do not include a running timer.
- [All releases](https://github.com/Taouyh/now-what-to-do/releases) · [Detailed installation and upgrade guide](docs/architecture/native-packages.md)

</details>

<a id="start"></a>
## Quick start

1. **Add something you want to do.** A name, such as “Read a book,” is enough.
2. **Choose the time you have.** On desktop web, enter 5–180 minutes and click **Focus conditions** to adjust your current restrictions.
3. **Press Start.** When you're done, press End to save your time.

[1.4.6 release notes](https://github.com/Taouyh/now-what-to-do/releases/tag/v1.4.6)

<a id="privacy"></a>
## Privacy

Activities, settings and history stay on this device. There is no automatic sync. Save a copy in **Settings → Back up data → Export** before switching devices.

Clearing app or browser data can erase your records. Restoring a backup replaces current data and does not include a running timer.

<a id="development"></a>
## Development & contribution

Version 1.4 is the book edition. GitHub Pages builds `master` and publishes the app and trilingual introduction page together. With Node.js 24, run `npm ci`, then `npm run web` and open the local URL printed in the terminal. Use `npm run dev` for live development, `npm test` and `npm run test:e2e` for checks. Do not open the source HTML directly. See the [implementation and verification record](docs/archive/topics/development-book-c-2026-11-05/IMPLEMENTATION.md). Suggestions in [Issues](https://github.com/Taouyh/now-what-to-do/issues) and Pull Requests are welcome.

[Build for Windows](docs/architecture/native-packages.md) · [Publish the website](docs/architecture/website-publication.md)

<a id="license"></a>
## License

[MIT](LICENSE) © 2026 Taouyh. Use, change and share it; keep the license notice.

## Development

Source lives in `apps/`. Platform resources are in `packaging/`, build commands in `scripts/`, and verification in `tests/`. Run `npm ci`, `npm test`, and `npm run build:web` from the repository root. Start the local preview with `npm run preview`. [Documentation](docs/README.md) · [Platform builds](docs/architecture/packaging.md) · [Design](DESIGN.md)

On Windows, after building the web app, double-click [start-local-web.cmd](scripts/start-local-web.cmd) to start the local preview.
