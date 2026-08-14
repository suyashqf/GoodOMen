# GoodOMen

GoodOMen is a private, local-first Windows desktop charm: choose a design, pin it anywhere on your screen, pull it, and watch it gently settle back into place. It is free and open source.

> GoodOMen is a decorative companion for personal expression. It does not make spiritual or protective guarantees.

If you think your work is prone to nazar, or that promotion is being held hostage by cosmic paperwork, hang a GoodOMen nearby.

## What works today

- A borderless, always-on-top Windows widget that can be dragged anywhere on the desktop.
- Original 3D nazar-, hamsa-, and lotus-inspired charm artwork.
- Pull-and-release spring physics, gentle recoil, and a reduced-motion control.
- Hanging and badge presentations.
- A carefully labelled, inclusive charm collection starter set.
- A locked-down desktop shell with no network requests, accounts, analytics, filesystem access, or remote code.

## How to Download and Install (For Windows)

1. Go to the [Releases page](../../releases/latest) on this GitHub repository.
2. Under the **Assets** section, click on the file named `GoodOMen_0.1.0_x64-setup.exe` (the version number may vary) to download it.
3. Once downloaded, double-click the `.exe` file to start the installer. 
4. **Note:** Because this is an indie open-source app without an enterprise certificate, Windows Defender SmartScreen might show a blue warning screen saying "Windows protected your PC". If this happens, click **More info** and then click **Run anyway**.
5. Follow the quick installer steps. It installs safely to your current user account and does **not** require administrator access.
6. Launch **GoodOMen** from your Start menu and place your charm on your desktop!

### For contributors only: build it yourself

1. Install [Node.js 22 LTS](https://nodejs.org/) and the [Rust stable toolchain](https://www.rust-lang.org/tools/install). On Windows, Rust may ask to install the Microsoft C++ Build Tools.
2. Clone this repository and open a terminal in the `GoodOMen` folder.
3. Run `npm install` once.
4. Run `npm run tauri:dev` to use it during development, or `npm run tauri:build` to create the installer.
5. Find the installer under `src-tauri/target/release/bundle/nsis/`.

## Publishing a release from GitHub

Push the project to a GitHub repository, then create and push a version tag such as `v0.1.0`. GitHub Actions builds the installer on a clean Windows runner, generates a SHA-256 checksum, and publishes both files to the GitHub Release. This is the distribution path for end users.

## Security posture

The app uses Tauri's native shell rather than an Electron-sized browser bundle. Its Content Security Policy allows only packaged app content and explicitly blocks all connections. The only allowed native actions are closing the app and moving its own window; it exposes no filesystem, shell-execution, or network APIs. See [SECURITY.md](SECURITY.md) before publishing a release.

## Cultural care

The collection is intentionally opt-in, uses respectful labels, and includes a context notice in the app. The nazar-, hamsa-, and lotus-inspired assets are original decorative renders; the remaining entries are UI prototypes awaiting original, culturally reviewed 3D art. Contributions should follow [CONTRIBUTING.md](CONTRIBUTING.md).

## Repository layout

```
src/              UI, interaction physics, and local artwork
src-tauri/        minimal Rust desktop shell and restrictive security policy
.github/workflows GitHub build workflow
```

## Before your first public release

1. Replace `org.goodomen.desktop` with your own globally unique app identifier if needed.
2. Add a Windows certificate to GitHub Actions secrets and sign the NSIS installer.
3. Generate original, reviewed 3D art for each collection entry.
4. Test on a clean Windows account and publish a SHA-256 checksum with the release.
