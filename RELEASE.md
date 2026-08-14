# Release GoodOMen

End users only need the Windows installer published by this process; they never need Node.js or Rust.

1. Create a new GitHub repository and push this folder's contents.
2. In GitHub, open **Settings → Actions → General** and allow workflows to create releases with the default `GITHUB_TOKEN`.
3. Tag the checked, tested commit: `git tag v0.1.0`.
4. Push the tag: `git push origin v0.1.0`.
5. Wait for the **Build Windows installer** workflow. It publishes the NSIS `.exe` and `GoodOMen-SHA256.txt` to the GitHub Release.

Before a public launch, code-sign the Windows installer. Until then, Windows SmartScreen may show a reputation warning for a new unsigned app even when the file is safe.
