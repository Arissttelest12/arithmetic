// Firebase Configuration Template
// Salin file ini dan ganti nilai-nilai dengan config dari Firebase Console Anda

const FIREBASE_CONFIG = {
    // Dapatkan dari Firebase Console > Project Settings > General > Your apps > Web app
    apiKey: "YOUR_API_KEY_HERE",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
    projectId: "YOUR_PROJECT",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

/*
CARA MENDAPATKAN FIREBASE CONFIG:

1. Buka https://console.firebase.google.com/
2. Buat project baru atau pilih project yang sudah ada
3. Klik "Add app" dan pilih "Web" icon
4. Daftarkan app dengan nama "Arithmetic Game"
5. Copy config yang muncul
6. Ganti nilai di atas dengan config Anda
7. Salin config ini ke bagian firebaseConfig di index.html

PASTIKAN:
- Realtime Database sudah dibuat
- Rules database diatur untuk mengizinkan read/write
- Project sudah di-enablekan untuk web app
*/
