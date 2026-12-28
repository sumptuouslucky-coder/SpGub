# SpGub — Progress-first redesign

This project preserves the existing single-page application and its Firebase client logic while applying a responsive visual redesign and repairing the PWA shell configuration.

## Files
- `index.html` — application UI and existing client-side logic, with the progress-first design layer.
- `manifest.webmanifest` — PWA manifest with valid icon paths.
- `service-worker.js` — versioned offline shell cache and safer cache installation/update behaviour.
- `assets/icons/` — canonical 192px, 512px and maskable icon filenames.
- Firestore rules — not changed by this frontend package. The Firebase Console rules remain the deployed authority.

## Deploy
1. Upload the contents of this folder to the root of the existing GitHub Pages repository (not the enclosing folder).
2. Confirm `index.html`, `manifest.webmanifest`, and `service-worker.js` are at the repository root.
3. Confirm GitHub Pages is served over HTTPS.
4. Open the deployed site in Chrome, refresh once, then inspect DevTools > Application > Manifest and Service Workers if available.
5. If an older service worker is installed, refresh after the new deployment and, if necessary, clear the old site data once before retrying installation.
6. On Android Chrome, use the browser menu > Install app / Add to Home screen if the install prompt is not automatically offered.

## PWA notes
- A valid manifest and service worker are necessary but do not guarantee that every browser will show an install prompt. Browser eligibility, HTTPS, engagement heuristics, and device/browser support also matter.
- Firebase authentication, Firestore reads/writes and chat still require a network connection. The service worker caches the app shell and local visual assets; it does not make Firebase data offline-capable.
- The service worker deliberately does not intercept Firebase/Google API requests.

## Important security note
The Firestore rules have not been deployed or changed by this frontend package. Review and test rules in Firebase Emulator before publishing any rule changes. Never place Firebase service-account credentials or private keys in this repository.


## Approved visual direction update
The visual layer now uses the approved deep-navy, electric-blue, purple and turquoise design language, with responsive navigation, stronger cards, and a desktop-width layout. Existing application logic and Firestore rules are unchanged. The service-worker cache was bumped to v4 so clients can receive the updated shell.
