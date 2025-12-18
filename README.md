# ARITHMETIC - Math Quiz Game

Game kuis matematika dengan tema sci-fi yang terdiri dari 3 level kesulitan: Easy, Medium, dan Hard.

## Fitur

- **3 Level Kesulitan**
  - Easy: 10 soal aritmatika dasar (+100/-100 poin)
  - Medium: 10 soal barisan aritmatika (+150/-150 poin)
  - Hard: 10 soal advanced (+300/-300 poin)

- **Sistem Scoring**
  - Total 30 soal dengan bobot berbeda
  - Score tersimpan di Firebase Realtime Database
  - Leaderboard real-time

- **Audio Effects**
  - Background music (bgm.mp3)
  - Sound effect untuk jawaban benar (BENAR.mp3)
  - Sound effect untuk jawaban salah (SALAH.mp3)

- **UI Sci-Fi Theme**
  - Google Fonts: Orbitron & Poppins
  - SweetAlert2 dengan custom theme
  - Animasi dan efek visual modern

## Struktur File

```
arithmetic-game/
├── index.html          # Halaman utama game
├── script.js           # Logika game
├── soal.js            # Data 30 soal
├── bgm.mp3            # Background music (placeholder)
├── BENAR.mp3          # Sound effect benar (placeholder)
├── SALAH.mp3          # Sound effect salah (placeholder)
├── gamepad.png        # Asset gamepad (placeholder)
├── border.png         # Asset border (placeholder)
├── arrow.png          # Asset arrow (placeholder)
└── README.md          # Dokumentasi
```

## Cara Menggunakan

### 1. Setup Firebase

1. Buka [Firebase Console](https://console.firebase.google.com/)
2. Klik "Add project" dan buat project baru
3. Setelah project dibuat, klik "Realtime Database" di menu kiri
4. Klik "Create Database" dan pilih "Start in test mode"
5. Setelah database dibuat, klik ikon gear (Settings) > "Project settings"
6. Scroll ke bawah dan klik "Web" icon untuk menambahkan web app
7. Daftarkan app dan copy firebase config

### 2. Konfigurasi Firebase Config

Buka `index.html` dan ganti bagian firebaseConfig dengan config dari Firebase Console:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN", 
    databaseURL: "YOUR_DATABASE_URL",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

### 3. Setup File Audio

Anda perlu menambahkan file audio berikut:
- `bgm.mp3` - Background music (looping)
- `BENAR.mp3` - Sound effect untuk jawaban benar
- `SALAH.mp3` - Sound effect untuk jawaban salah

### 4. Setup Asset Gambar (Optional)

Jika ingin menambahkan asset gambar:
- `gamepad.png` - Ikon gamepad
- `border.png` - Border/Frame
- `arrow.png` - Ikon panah

### 5. Jalankan Game

1. Pastikan semua file sudah ada
2. Buka `index.html` di browser
3. Atau deploy ke web server

## Cara Bermain

1. Klik salah satu level (Easy, Medium, atau Hard)
2. Masukkan nama pemain
3. Jawab 10 soal yang diberikan
4. Setiap jawaban akan menampilkan hasil dan score
5. Setelah selesai, score dapat disimpan ke leaderboard
6. Lihat ranking di menu "LIHAT RANKING"

## Jawaban Soal

### Easy Level
1. 30000
2. 56
3. 14
4. 50
5. 44
6. 60
7. 22000
8. 24
9. 30000
10. 43

### Medium Level
1. 260
2. 65000
3. 35000
4. 120
5. 11
6. 39
7. 7000
8. 23
9. 30
10. 1

### Hard Level
1. 20000,145000
2. Un=4n+34
3. 59
4. 108
5. 146
6. 184
7. 250000
8. 220,970
9. 1,41
10. 3,153

## Teknologi yang Digunakan

- HTML5
- CSS3 (Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6+)
- Firebase Realtime Database
- SweetAlert2
- Google Fonts (Orbitron, Poppins)

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## License

Free to use for educational purposes.

## Troubleshooting

### Firebase tidak terhubung
- Pastikan firebaseConfig sudah benar
- Cek di Firebase Console > Project Settings
- Pastikan Realtime Database sudah dibuat

### Audio tidak berfungsi
- Pastikan file audio ada dan format didukung
- Cek di browser console untuk error
- Beberapa browser memerlukan user interaction untuk play audio

### Score tidak tersimpan
- Cek koneksi internet
- Pastikan Firebase Realtime Database rules mengizinkan write

## Kontak

Untuk pertanyaan atau masalah, silakan buka issue di repository ini.
