# Gangadhar's Diabetic Journal — PWA

Files to upload (keep the folder structure):
index.html, manifest.webmanifest, sw.js, icons/ (5 PNGs), README.md (optional)

## Publish on GitHub Pages (no git commands needed)
1. github.com → New repository (e.g. `diabetic-journal`) → Create.
2. "uploading an existing file" → drag in ALL files and the `icons` folder → Commit.
3. Settings → Pages → Source: "Deploy from a branch" → Branch: main, folder: / (root) → Save.
4. After ~1 minute your app is at  https://<your-username>.github.io/diabetic-journal/

## Install on the phone
- Android (Chrome): open the link → ⋮ menu → "Install app" / "Add to Home screen".
- iPhone (Safari): open the link → Share → "Add to Home Screen". (Must be Safari.)

## Move your existing data (one time)
Phone data is stored per website address, so the installed app starts empty.
1. On the laptop (old file): Excel Sync → Export Excel.
2. Send the .xlsx to the phone (WhatsApp/Drive/email).
3. In the installed app: Excel Sync → Import Excel. Do a fresh export now and then as a backup.

## Updating later
Replace index.html on GitHub, and change `VERSION='v1'` to `'v2'` in sw.js so phones refresh.
