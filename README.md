# 🖖 SignSpeak (Zero-Training Edition)

SignSpeak adalah aplikasi interaktif Kios Pameran (*Exhibition Kiosk*) bergaya *Sci-Fi Glassmorphism* yang mampu mendeteksi gestur tangan (bahasa isyarat sederhana) secara *real-time* langsung dari *browser* tanpa memerlukan proses *training* model AI yang rumit. 

Proyek ini dibangun secara instan menggunakan kekuatan **React (Vite)**, desain UI dari **Google Stitch**, dan otak pendeteksi gestur dari **Google MediaPipe**.

---

## 🚀 Fitur Utama

- **✨ Zero-Training AI**: Menggunakan model *pre-trained* `GestureRecognizer` dari MediaPipe. Langsung bisa mendeteksi gestur tangan secara akurat tanpa perlu mengumpulkan dataset atau melatih model (*training*).
- **🎨 Sci-Fi Glassmorphism UI**: Antarmuka Kios dirancang khusus agar terlihat sangat futuristik, menggunakan elemen neon, *backdrop-blur*, *scanlines*, dan *dark mode*. Sangat memukau untuk diletakkan di layar Kios Pameran besar.
- **🎮 Mode Permainan (Gesture Rush)**: Terdapat fitur interaktif berupa mini-game di mana pengunjung ditantang untuk meniru gestur yang diminta AI dalam waktu 30 detik untuk mengumpulkan skor setinggi mungkin.
- **🔊 SFX & Umpan Balik Visual**: Efek suara interaktif ketika gestur berhasil ditebak, lengkap dengan indikator panel yang berkedip hijau terang (*neon green flash*).
- **🔒 Privasi Aman (Offline-First)**: Pemrosesan gambar tangan menggunakan teknologi WebAssembly (WASM) yang berjalan 100% secara lokal di *browser* (klien). Gambar/Video tidak pernah dikirim ke *server*.

---

## ✋ Gestur yang Didukung

Aplikasi ini saat ini mengenali 7 gestur universal yang didukung oleh MediaPipe:
1. **👍 JEMPOL KE ATAS** (*Thumb_Up*)
2. **👎 JEMPOL KE BAWAH** (*Thumb_Down*)
3. **✌️ PEACE / VICTORY** (*Victory*)
4. **🤟 I LOVE YOU** (*ILoveYou*)
5. **✊ KEPALAN TANGAN** (*Closed_Fist*)
6. **✋ TELAPAK TANGAN** (*Open_Palm*)
7. **☝️ MENUNJUK KE ATAS** (*Pointing_Up*)

---

## 💻 Teknologi yang Digunakan

*   **[React 18](https://react.dev/)**: *Library* inti untuk membangun antarmuka web.
*   **[Vite](https://vitejs.dev/)**: *Build-tool* super cepat untuk *development server*.
*   **[Tailwind CSS v3](https://tailwindcss.com/)**: *Framework* CSS untuk *styling* Glassmorphism dan Neon secara cepat.
*   **[MediaPipe Tasks Vision](https://developers.google.com/mediapipe/solutions/vision/gesture_recognizer)**: *Engine* AI dari Google untuk *Computer Vision* dan pelacakan sendi tangan (*Hand Landmarks*).
*   **HTML5 Canvas**: Untuk menggambar kerangka tangan (*landmarks*) secara langsung di atas video tangkapan kamera.

---

## 🛠️ Cara Instalasi & Menjalankan Aplikasi

Ikuti langkah-langkah berikut untuk menjalankan SignSpeak di komputer lokal Anda:

### Prasyarat
- **Node.js** (versi 16 atau lebih baru)
- Webcam / Kamera Eksternal yang terhubung ke PC/Laptop

### Langkah-langkah
1. Buka Terminal / Command Prompt dan arahkan (*cd*) ke dalam direktori proyek ini:
   ```bash
   cd signspeak-app
   ```
2. Instal semua dependensi (*libraries*) yang dibutuhkan:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan (*Development Server*):
   ```bash
   npm run dev
   ```
4. Buka *browser* (sangat disarankan menggunakan Google Chrome atau Microsoft Edge terbaru) dan akses alamat lokal yang diberikan oleh Vite (biasanya `http://localhost:5173`).
5. **Izinkan akses Kamera** (*Allow Camera Permission*) saat muncul pop-up di *browser*.

---

## 🎯 Cara Bermain (Instruksi Pameran)

1. Pengunjung berdiri di depan layar Kios dan mengarahkan tangannya agar masuk ke bingkai kamera.
2. Tunggu hingga indikator **"SYSTEM STATUS"** berwarna **Biru (Camera Active)**.
3. Klik tombol **"MULAI TANTANGAN"**.
4. Di sisi kiri bawah layar akan muncul **TARGET SIGN** beserta *icon* emoji (misal: ✌️).
5. Tahan pose tangan sesuai dengan target di depan dada/kamera hingga kotak menyala hijau dan terdengar suara "Boing/Success". Waktu akan langsung di-*reset* ulang menjadi 10 detik!
6. Lakukan secara terus menerus hingga waktu utama habis untuk mendapatkan skor maksimal!

---

## 📂 Struktur Proyek

```text
signspeak-app/
├── public/                 # Aset statis publik (ikon, dsb)
├── src/
│   ├── lib/
│   │   └── mediapipe.js    # Skrip inisialisasi AI & konfigurasi Gesture Recognizer
│   ├── App.jsx             # Komponen Utama (UI Kios & Logika Permainan)
│   ├── index.css           # Konfigurasi Tailwind, CSS khusus Glassmorphism & Animasi Neon
│   └── main.jsx            # Entry point React
├── tailwind.config.js      # Konfigurasi Tema (Warna, Font, Jarak) dari Google Stitch
├── package.json            # Daftar dependensi (React, MediaPipe, Tailwind)
└── vite.config.js          # Konfigurasi Vite
```

---

*SignSpeak - Dirancang untuk memukau audiens pameran dalam sekejap mata.* ✨
