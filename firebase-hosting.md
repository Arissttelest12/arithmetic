# Firebase Hosting Deployment Guide

## Langkah-langkah Deploy ke Firebase Hosting

### 1. Install Firebase CLI

```bash
npm install -g firebase-tools
```

### 2. Login ke Firebase

```bash
firebase login
```

### 3. Inisialisasi Firebase Project

```bash
cd /path/to/arithmetic-game
firebase init
```

Pilih opsi:
- Hosting: Configure files for Firebase Hosting and (optionally) set up GitHub Action deploys
- Database: Configure files for Firebase Realtime Database

### 4. Configure Firebase

**Pilih opsi saat init:**
- Use an existing project (pilih project Firebase Anda)
- What do you want to use as your public directory? `public`
- Configure as a single-page app (rewrite all urls to /index.html)? `Yes`
- Set up automatic builds and deploys with GitHub? `No`

### 5. Persiapkan File

Copy semua file game ke folder `public`:

```bash
mkdir public
cp index.html public/
cp script.js public/
cp soal.js public/
cp *.mp3 public/ 2>/dev/null || true
cp *.png public/ 2>/dev/null || true
```

### 6. Update Firebase Config

Edit `public/index.html` dan ganti firebaseConfig dengan config Anda.

### 7. Deploy

```bash
firebase deploy
```

### 8. Akses Website

Setelah deploy selesai, Firebase akan memberikan URL seperti:
`https://your-project.web.app`

## Alternatif: Deploy dengan Firebase CLI tanpa init

Jika sudah punya project Firebase:

```bash
# Login dan pilih project
firebase login
firebase use your-project-id

# Deploy dari folder
firebase deploy --only hosting
```

## Database Rules

Pastikan Realtime Database rules mengizinkan read/write:

```json
{
  "rules": {
    ".read": true,
    ".write": true,
    "scores": {
      ".indexOn": ["score"]
    }
  }
}
```

**Catatan:** Untuk production, atur rules dengan lebih ketat.

## Troubleshooting

### Error: Firebase command not found
```bash
# Install ulang firebase-tools
npm install -g firebase-tools
```

### Error: Permission denied
```bash
# Login ulang
firebase logout
firebase login
```

### Error: Project not found
```bash
# List projects
firebase projects:list

# Pilih project
firebase use your-project-id
```

## Custom Domain (Optional)

1. Buka Firebase Console > Hosting
2. Klik "Add custom domain"
3. Ikuti instruksi verifikasi DNS
4. Tambahkan DNS records sesuai instruksi

## SSL Certificate

Firebase Hosting otomatis menyediakan SSL certificate untuk semua domain.

## Monitoring

Gunakan Firebase Console untuk monitoring:
- Hosting usage
- Database usage  
- Performance monitoring
- Analytics
