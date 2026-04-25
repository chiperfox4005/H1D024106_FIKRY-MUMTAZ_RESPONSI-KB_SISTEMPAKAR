# 🌿 Sistem Pakar Diagnosa Tanaman Layu

Aplikasi web berbasis **Python Flask** yang digunakan untuk mendiagnosis kondisi tanaman berdasarkan gejala yang terlihat menggunakan pendekatan **Sistem Pakar (Rule-Based System)**.

---

## 📌 Deskripsi

Tanaman sering mengalami berbagai masalah seperti daun menguning, layu, atau munculnya bercak. Namun, tidak semua orang memahami penyebab dan cara penanganannya.

Sistem ini dirancang untuk membantu pengguna melakukan **diagnosis awal** berdasarkan gejala yang dipilih, sehingga dapat mengetahui kemungkinan penyebab dan solusi yang tepat.

---

## 🎯 Tujuan

- Membantu pengguna mengenali masalah pada tanaman
- Memberikan solusi sederhana berdasarkan gejala
- Mengimplementasikan konsep **Sistem Pakar berbasis aturan (rule-based)**

---

## 🧠 Konsep Sistem Pakar

Sistem ini menggunakan pendekatan:

### 🔹 Rule-Based System
Menggunakan aturan IF-THEN:

Contoh:
- IF daun menguning AND tanah kering → kekurangan air  
- IF layu AND batang lemah → akar bermasalah  
- IF ada bercak → penyakit jamur  

### 🔹 Forward Chaining
Sistem akan:
1. Mengambil input gejala dari pengguna
2. Mencocokkan dengan aturan yang ada
3. Menghasilkan diagnosis

---

## ⚙️ Teknologi yang Digunakan

- Python 3
- Flask
- HTML, CSS, JavaScript

---

## 🖥️ Fitur Utama

- 🌿 Input gejala tanaman (checkbox)
- 🧠 Diagnosis otomatis berbasis aturan
- 💡 Rekomendasi solusi
- 🎨 UI clean dan informatif (tema hijau)
- ⚡ Proses cepat dan sederhana

---

## 🚀 Cara Menjalankan

1. Clone repository:
```bash
git clone https://github.com/chiperfox4005/H1D024106_FIKRY-MUMTAZ_RESPONSI-KB_SISTEMPAKAR.git
