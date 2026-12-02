<p align="center"><a href="README.md">English</a> · <strong>简体中文</strong> · <a href="README.ja.md">日本語</a></p>

<p align="center"><img src="packaging/icons/icon-128.png" width="88" height="88" alt="Now What 图标"></p>
<h1 align="center">Now What</h1>
<h3 align="center">有点空闲，现在就开始。</h3>

<p align="center">把一直想做的事放在这里，有空时选一件，做一点。</p>
<p align="center"><a href="#features">功能</a> · <a href="#download">下载安装</a> · <a href="#start">怎么用</a> · <a href="#privacy">数据与隐私</a> · <a href="#development">开发</a> · <a href="#license">许可</a></p>
<p align="center">
  <a href="https://github.com/Taouyh/now-what-to-do/releases/latest"><img src="https://img.shields.io/github/v/release/Taouyh/now-what-to-do?color=5b6650" alt="最新版本"></a>
  <a href="https://github.com/Taouyh/now-what-to-do/releases"><img src="https://img.shields.io/github/downloads/Taouyh/now-what-to-do/total?color=5b6650" alt="下载量"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-5b6650" alt="MIT 许可"></a>
</p>
<p align="center"><a href="https://taouyh.github.io/now-what-to-do/">体验最新网页版</a> · <a href="https://taouyh.github.io/now-what-to-do/about/">宣传页</a></p>

<p align="center"><img src="docs/images/web-home-2026-11-26-zh-CN.jpg" width="820" alt="当前桌面网页版：直接输入分钟数、选择专注条件，在首页编辑下次起点。"></p>

<p align="center"><a href="https://taouyh.github.io/now-what-to-do/about/#demo">电脑版演示</a> · <a href="https://taouyh.github.io/now-what-to-do/about/#android-demo">安卓版本演示</a></p>

<a id="features"></a>

**网页版更新 · 11 月 26 日：**直接输入可用分钟数，用图标选择专注条件，在首页编辑下次起点。[立即体验](https://taouyh.github.io/now-what-to-do/)。
## 有哪些功能

- **少纠结，先做一件。** 写下读书、画画、学语言等想做的事；接受推荐、换一件，或者自己选。
- **看清下一小步。** 可以写下「从第 5 章继续」这样一句话。桌面网页版点击推荐下方的便签即可编辑，按 Enter 或点击外部保存。
- **换过的，本轮不再推。** 不想做就换一件；都没感觉时，可以重新看看，或者自己选。
- **按当下条件选。** 桌面网页版点击「专注条件」，用图标选择不方便用电脑、不方便听音频、不方便出声，或可能随时被打断。悬停图标可看说明，选择会记住。
- **有几分钟，就做几分钟。** 桌面网页版点击分钟数，直接输入 **5–180** 的整数，作为本轮时长；手机上轻点选择预设或自定义时长。
- **回来接着做。** 运行中的计时切到后台后仍按原截止时间运行；到点后可以继续，或结束并记录。手动暂停的计时保持暂停。
- **一眼回看今天。** 同一活动的多次记录放在一起，次数和总用时一目了然。打开后可查看每次记录。
- **按自己的习惯用。** 浅色、深色，中文、英语、日语；Windows、安卓、网页都能用。

<a id="download"></a>
## 下载安装

| 平台 | 入口 | 使用要求 |
| --- | --- | --- |
| Windows | [下载安装包](https://github.com/Taouyh/now-what-to-do/releases/download/v1.4.4/Now-What-1.4.4-Windows-x64-Setup.exe) · 13.3 MiB | Windows 10 / 11，64 位 |
| 安卓 | [下载 APK](https://github.com/Taouyh/now-what-to-do/releases/download/v1.4.4/Now-What-1.4.4-Android-build11.apk) · 11.6 MiB | Android 7.0 及以上 |
| 网页 | [直接打开](https://taouyh.github.io/now-what-to-do/) | 不用安装 |

免费，不用注册。安装版可离线使用，第一次打开为英语，在**设置**里可切换中文；网页版默认跟随浏览器语言。

**更新版本：**旧版未结束的计时如果缺少保存进度，会请你确认实际用时，已有完成记录保持原样。

<details>
<summary>安装和升级时需要知道的事</summary>

- Windows 依赖系统 WebView2，缺少时安装器会下载，首次安装需要联网。安装包暂未签名，可能提示「未知发布者」。
- 安卓需要较新的 WebView；已检查包内容和签名，尚未在真机上验证运行。
- 从 1.1–1.4 升级可直接覆盖安装，数据位置不变。安卓不要先卸载。
- 从 **Windows 1.0** 升级：先在旧版导出备份，安装新版后在设置中导入；不会自动迁移。运行中的计时不包含在备份中。
- [全部版本](https://github.com/Taouyh/now-what-to-do/releases) · [详细安装与升级说明](docs/architecture/native-packages.md)

</details>

<a id="start"></a>
## 怎么用

1. **写下想做的事。** 一个名字就够，比如「读书」。
2. **看看现在有多少时间。** 桌面网页版直接输入 5–180 分钟，再点击「专注条件」选择当前不方便做的事。
3. **点「开始」。** 做完点「结束」，这次用时会自动记下来。



[电脑版演示](https://taouyh.github.io/now-what-to-do/about/#demo) · [安卓版本演示](https://taouyh.github.io/now-what-to-do/about/#android-demo) · [1.4.4 更新说明](https://github.com/Taouyh/now-what-to-do/releases/tag/v1.4.4)

<a id="privacy"></a>
## 数据与隐私

活动、设置和记录保存在当前设备，不会自动同步。换设备前，在**设置 → 备份数据 → 导出**里留一份备份。

清理应用或浏览器数据可能会删掉记录。导入备份会替换现有数据，不包含正在进行的计时。

<a id="development"></a>
## 开发与贡献

当前为 1.4 书页版，网页从 master 构建发布。源码需 Node.js 24：执行 `npm ci`，再执行 `npm run web`，打开终端显示的本地地址。开发热更新使用 `npm run dev`，检查使用 `npm test` 与 `npm run test:e2e`。不要直接双击源码 HTML。详见[实施与验证记录](docs/archive/topics/development-book-c-2026-11-05/IMPLEMENTATION.md)。欢迎通过 [Issue](https://github.com/Taouyh/now-what-to-do/issues) 提建议，或提交 Pull Request。

[制作 Windows / 安卓安装包](docs/architecture/native-packages.md) · [发布宣传页](docs/architecture/website-publication.md)

<a id="license"></a>
## 开源许可

[MIT](LICENSE) © 2026 Taouyh。可以使用、修改和分享，请保留许可声明。

[电脑版演示](https://taouyh.github.io/now-what-to-do/about/#demo) · [安卓版本演示](https://taouyh.github.io/now-what-to-do/about/#android-demo) · [可编辑的 Figma 宣传页](https://www.figma.com/design/EUoXZR1hDJUUPVAtrDxpE5?node-id=367-4469)

两段演示均为 59 秒，配有英文旁白、中英双语字幕、轻柔音乐和点击音。视频展示此前界面，当前网页版请以上方截图和在线体验为准。

## 开发入口

从项目根目录运行 `npm ci`、`npm test` 和 `npm run build:web`。运行 `npm run preview` 打开本地预览。三端源代码在 `apps/`，打包输入在 `packaging/`。[项目文档](docs/README.md) · [构建说明](docs/architecture/packaging.md) · [设计](DESIGN.md)

在 Windows 上构建网页版后，双击 [start-local-web.cmd](scripts/start-local-web.cmd) 即可启动本地预览。
