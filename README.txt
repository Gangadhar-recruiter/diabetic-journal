GANGADHAR'S DIABETIC JOURNAL — PWA PACKAGE

CONTENTS
- index.html: your updated journal application
- manifest.webmanifest: installable app metadata
- sw.js: offline app-shell caching
- icons/: app icons for Android, desktop and iOS

INSTALL / HOST
1. Upload the CONTENTS of this folder (not just the ZIP) to a static HTTPS host.
   Examples: GitHub Pages, Cloudflare Pages, or Netlify.
2. Open the hosted index.html URL in Chrome or Edge.
3. Android: browser menu > Install app / Add to Home screen.
   Windows: browser install icon in the address bar, or menu > Install app.
   iPhone/iPad: open in Safari > Share > Add to Home Screen.

IMPORTANT DATA & DEVICE NOTES
- Journal records are stored in this browser's localStorage on this device/profile.
  They do not automatically sync between devices. Export/backup your data regularly.
- Offline mode caches the app shell. OCR/PDF libraries loaded from CDNs still need
  an internet connection unless separately bundled for offline use.
- Motion tracking requires a supported device/browser and permission; it is not a
  guaranteed background pedometer. Keep the tracker open while recording.
- Use HTTPS for service workers, installation and motion/GPS permissions.
