# Native installation and upgrades

Web and Windows are version 1.4.4. The published Android APK uses version 1.4.4, build 11. [Release and verification](../evidence/release-1.4.4/2026-11-26.md).

Export a backup in Settings before upgrading. Run the Windows installer over the existing installation. Android updates must use the existing application ID and release certificate; keep the installed application and its data. Physical Android upgrade acceptance is pending.

Run the platform build commands in [the packaging guide](packaging.md). The Windows installer is under `dist/windows/`. The local Android build is under `dist/android/`; the published build-11 asset includes its build number in the filename.
