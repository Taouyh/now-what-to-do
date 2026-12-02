# Shared Web runtime and native packaging

From the repository root, install dependencies with `npm ci`. For development run `npm run dev`. The Vite root is `apps/web/`. TypeScript mounts the book UI and the runtime owns local persistence, timers and recovery. The VM tests load the same JavaScript sources as the production bundle.

Run `npm run build:web` to type-check and bundle. The assembly step writes the HTML, versioned runtime, assets, icon and manifest to `dist/web/`. Run `npm run preview` for a local production preview or `npm run web` to build and serve it.

## Windows

On Windows, prepare WebView2 and NSIS using the setup scripts in `scripts/`. Run `npm run build:windows`. The build compiles the host from `apps/desktop/webview2/`, copies the shared payload and native bridge, and applies the NSIS recipe in `packaging/windows/`. The installer and unpacked host are under `dist/windows/`. Use `npm start` for the built host. The Electron entry is `apps/desktop/main.cjs`; use `npm run start:legacy` for the supported legacy shell.

## Android

Prepare Android SDK 35, Build Tools 35 and a JDK with the Android setup script. Run `npm run build:android`. The build compiles Java from `apps/android/src/` and manifest/resources from `packaging/android/`, injects the Android bridge into the shared payload, aligns and signs the APK in `dist/android/`. Existing release builds use the original ignored `android/.signing/` identity. Verify its certificate against the previous release before shipping.

## Pages

Run `node scripts/assemble-site.cjs` after the Web build. It assembles the application, introduction page and approved viewer assets in `dist/site/`. The Pages workflow runs tests and both assembly steps on master. Check the generated site and release metadata before publication.

## Verification

Run `npm test`, then `npm run test:e2e` against a built Web payload. On Windows, after both native builds, `node tests/package-contents.cjs --release` checks all manifest entries and bridge bytes against their packaging inputs. Signed-package verification, real-device reminders and in-place upgrade acceptance have distinct evidence.


For an authorized native release, stage the tested Windows installer, the Android APK with its published build number in the filename, and its SHA256SUMS.txt in `dist/release-<version>/`. Keep the original build outputs for the byte comparison. The publisher reads the dated release notes from `docs/evidence/release-<version>/` and checks the source commit, existing tags, release assets and checksums before publication.
