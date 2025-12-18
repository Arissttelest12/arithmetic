// Data Soal Arithmetic Game
// Format: {question: "", answer: nilai}

// EASY LEVEL - 10 Soal
// Setiap jawaban benar: +100 poin, salah: -100 poin
const easyQuestions = [
    {
        question: "Tabungan harian: Rp2.000, Rp4.000, Rp6.000, ....<br>Tentukan tabungan hari ke-15.",
        answer: 30000
    },
    {
        question: "Kursi aula: 20, 24, 28, ....<br>Berapa kursi baris ke-10?",
        answer: 56
    },
    {
        question: "Jarak lari (km): 3, 4, 5, ...<br>Tentukan jarak hari ke-12.",
        answer: 14
    },
    {
        question: "Buku dibaca: 10, 15, 20, ...<br>Berapa halaman hari ke-9?",
        answer: 50
    },
    {
        question: "Pohon ditanam: 5, 8, 11, ...<br>Tentukan minggu ke-14.",
        answer: 44
    },
    {
        question: "Anak tangga (cm): 12, 14, 16, ...<br>Tinggi anak tangga ke-25?",
        answer: 60
    },
    {
        question: "Uang saku: Rp5.000, Rp6.000, Rp7.000, ...<br>Hari ke-18?",
        answer: 22000
    },
    {
        question: "Jumlah kursi di sebuah aula disusun berbaris.<br>Baris pertama 10 kursi, baris kedua 12 kursi, baris ketiga 14 kursi, dan seterusnya.<br>Tentukan banyak kursi pada baris ke-8.",
        answer: 24
    },
    {
        question: "Seorang siswa menabung setiap hari. Hari pertama Rp2.000, hari kedua Rp4.000, hari ketiga Rp6.000.<br>Berapa tabungan pada hari ke-15?",
        answer: 30000
    },
    {
        question: "Tangga sebuah gedung memiliki tinggi anak tangga yang bertambah beratur: 5 cm, 7 cm, 9 cm, dan seterusnya.<br>Berapa tinggi anak tangga ke-20?",
        answer: 43
    }
];

// MEDIUM LEVEL - 10 Soal
// Setiap jawaban benar: +150 poin, salah: -150 poin
const mediumQuestions = [
    {
        question: "Jumlah pengunjung kebun binatang pada hari ke-4 adalah 380 orang dan pada hari ke-10 adalah 560 orang.<br>Jika pertambahan pengunjung setiap hari tetap, berapa pengunjung pada hari pertama?",
        answer: 260
    },
    {
        question: "Seorang pekerja menerima upah harian. Pada hari ke-5 ia menerima Rp90.000 dan hari ke-15 Rp140.000.<br>Berapa upah pada hari pertama?",
        answer: 65000
    },
    {
        question: "Seorang siswa menabung secara rutin. Pada minggu ke-3 tabungannya Rp60.000 dan pada minggu ke-8 Rp110.000.<br>Berapa tabungan pada minggu pertama?",
        answer: 35000
    },
    {
        question: "Sebuah gedung parkir memiliki jumlah kendaraan yang meningkat teratur. Hari ke-6 terdapat 220 kendaraan dan hari ke-12 terdapat 340 kendaraan.<br>Berapa kendaraan pada hari pertama?",
        answer: 120
    },
    {
        question: "Jumlah kursi di aula bertambah tetap setiap baris. Baris ke-4 berisi 26 kursi dan baris ke-14 berisi 56 kursi.<br>Tentukan jumlah kursi pada baris pertama.",
        answer: 11
    },
    {
        question: "Seorang pedagang menjual barang. Hari ke-7 terjual 64 unit dan hari ke-17 terjual 114 unit.<br>Berapa barang yang terjual pada hari pertama?",
        answer: 39
    },
    {
        question: "Uang saku hari ke-7 Rp17.000 dan hari ke-12 Rp27.000.<br>Hari pertama?",
        answer: 7000
    },
    {
        question: "Rak ke-5 berisi 48 buku dan rak ke-15 berisi 98 buku.<br>Rak pertama?",
        answer: 23
    },
    {
        question: "Penonton baris ke-6 berjumlah 80 dan baris ke-16 140.<br>Baris pertama?",
        answer: 30
    },
    {
        question: "Pohon minggu ke-4 = 26 dan minggu ke-14 = 76.<br>Minggu pertama?",
        answer: 1
    }
];

// HARD LEVEL - 10 Soal
// Setiap jawaban benar: +300 poin, salah: -300 poin
const hardQuestions = [
    {
        question: "Tabungan minggu ke-5 Rp45.000 dan minggu ke-15 Rp95.000.<br>Tentukan minggu ke-1 dan ke-25.<br>(Jawab dengan format: nilai1,nilai2)",
        answer: "20000,145000"
    },
    {
        question: "Kursi baris ke-10 74 dan baris ke-25 134.<br>Tentukan rumus suku ke-n.<br>(Jawab dengan format: Un=an+b)",
        answer: "Un=4n+34"
    },
    {
        question: "Jarak lari hari ke-6 11 km dan hari ke-16 31 km.<br>Tentukan jarak hari ke-30.",
        answer: 59
    },
    {
        question: "Penjualan hari ke-4 28 unit dan hari ke-14 78 unit.<br>Hari ke-20?",
        answer: 108
    },
    {
        question: "Buku dibaca hari ke-7 41 halaman dan hari ke-17 91 halaman.<br>Hari ke-30?",
        answer: 146
    },
    {
        question: "Penonton baris ke-5 64 dan baris ke-15 124.<br>Baris ke-25?",
        answer: 184
    },
    {
        question: "Tabungan hari ke-10 Rp100.000 dan hari ke-20 Rp150.000.<br>Hari ke-40?",
        answer: 250000
    },
    {
        question: "Pengunjung sebuah pameran meningkat secara tetap setiap hari. Hari ke-8 ada 520 orang dan hari ke-18 ada 820 orang.<br>Tentukan jumlah pengunjung hari pertama dan hari ke-25.<br>(Jawab dengan format: nilai1,nilai2)",
        answer: "220,970"
    },
    {
        question: "Seorang atlet mencatat jarak lari harian. Hari ke-6 berlari 11 km dan hari ke-16 berlari 31 km.<br>Berapa jarak lari pada hari ke-1 dan hari ke-21?<br>(Jawab dengan format: nilai1,nilai2)",
        answer: "1,41"
    },
    {
        question: "Seorang pedagang menaikkan jumlah barang yang dijual setiap hari secara tetap. Hari ke-4 terjual 28 barang dan hari ke-14 terjual 78 barang.<br>Berapa barang yang dijual pada hari ke-1 dan ke-20?<br>(Jawab dengan format: nilai1,nilai2)",
        answer: "3,153"
    }
];
