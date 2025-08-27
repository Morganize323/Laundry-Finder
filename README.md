# Laundry Locator — Export

This package contains a single-page **Laundry Locator** app (HTML/CSS/JS) and a small example backend file.

Files included:
- `index.html` — the full single-file app (Leaflet + OpenStreetMap tiles). Drop into any static host.
- `data.json` — example laundries dataset you can fetch from a static server or use locally.
- `firebase_integration.js` — example code showing how to load laundries from Firebase Firestore.
- `README.md` — this file.

## Quick start (static hosting)
1. Download and unzip the package.
2. Open `index.html` in a browser (double-click). For map tiles and external scripts to load reliably, host the folder with a simple static server like `python -m http.server 8000` and open `http://localhost:8000`.
3. To load laundries from `data.json` instead of the built-in sample array:
   - Replace the `laundries` variable in `index.html` with a fetch call to `data.json`, or update the app JS to fetch `/data.json` and then call `applyFilters()`.

Example snippet to fetch `data.json` (insert before initial `applyFilters()` call in `index.html`):
```js
fetch('data.json')
  .then(r=>r.json())
  .then(json=>{ window.laundries = json; applyFilters(); })
  .catch(err=>console.error('Could not load data.json', err));
```

## Using Firebase (Firestore) as a backend
1. Create a Firebase project and a Firestore database (https://firebase.google.com/).
2. Add the Firebase SDK scripts (compat build recommended for this sample) to `index.html`:
```html
<script src="https://www.gstatic.com/firebasejs/9.22.1/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.1/firebase-firestore-compat.js"></script>
<script src="firebase_integration.js"></script>
```
3. Replace `firebaseConfig` with your project's config in `firebase_integration.js`.
4. Create a `laundries` collection and add documents with fields: name, city, area, address, phone, rating, services (array), lat, lng, hours.
5. Call `loadFromFirestore()` after the SDK scripts load. The app will replace the local sample data and re-render.

## Next steps & tips
- Add authentication and admin UI to let laundries manage their profiles.
- Add server-side search and pagination if you scale to hundreds/thousands of listings.
- For offline use, consider caching fetched data in localStorage or IndexedDB.
- Replace the OpenStreetMap tiles with a paid tile provider if your app expects high traffic.

---
If you'd like, I can:
- Prepare a zipped download of these files (I included one here), or
- Deploy the app to a simple host for you (GitHub Pages) and show the live URL.
