// firebase_integration.js
// Example: how to load laundries from Firestore and replace the local `laundries` array in index.html.
// Steps:
// 1. Create a Firebase project -> Firestore database (in test or locked mode)
// 2. Add a collection named 'laundries' and documents matching the fields used in the app
// 3. Replace firebaseConfig below with your project's config values
// 4. Include this script after the app script and call loadFromFirestore() to populate data.
//
// Note: This is sample code. For production secure rules, authentication, and usage limits apply.

// <script src="https://www.gstatic.com/firebasejs/9.22.1/firebase-app-compat.js"></script>
// <script src="https://www.gstatic.com/firebasejs/9.22.1/firebase-firestore-compat.js"></script>

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID"
};

function loadFromFirestore(){ 
  if(typeof firebase === 'undefined' || !firebase.firestore){
    console.warn('Add Firebase scripts first (compat build)');
    return;
  }
  firebase.initializeApp(firebaseConfig);
  const db = firebase.firestore();
  db.collection('laundries').get().then(snap=>{
    const arr = [];
    snap.forEach(doc=>{ arr.push(Object.assign({id:doc.id}, doc.data())); });
    // now replace window.laundries used by the app
    if(window.laundries){
      window.laundries.length = 0;
      arr.forEach(i=> window.laundries.push(i));
      // re-render
      if(typeof applyFilters === 'function') applyFilters();
    }
  }).catch(err=>console.error('Firestore load failed', err));
}

// Usage: call loadFromFirestore() after including firebase SDK scripts and this file.
