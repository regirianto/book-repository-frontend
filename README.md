# School Library Management System

Aplikasi manajemen perpustakaan sekolah berbasis web yang modern, dirancang untuk mempermudah administrasi peminjaman buku, pendataan anggota, dan manajemen inventaris.

## 🚀 Teknologi

Project ini dibangun menggunakan stack modern:

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [Radix UI](https://www.radix-ui.com/)
- **Icons:** [Lucide React](https://lucide.dev/)

---

## 📸 Fitur Aplikasi

Berikut adalah fitur utama yang tersedia dalam aplikasi sesuai dengan menu navigasi:

### 1. Dashboard

Halaman ringkasan untuk melihat statistik perpustakaan secara cepat, seperti total buku, jumlah anggota aktif, dan buku yang sedang dipinjam.

![alt text](image-1.png)

### 2. Manajemen Buku

Modul inventaris perpustakaan yang memungkinkan admin untuk:

- **Katalog Digital:** Melihat daftar seluruh buku yang tersedia.
- **Manajemen Stok:** Menambah buku baru (Create), memperbarui info buku (Update), dan menghapus data buku (Delete).

![alt text](image-2.png)

### 3. Anggota (Members)

Sistem database keanggotaan perpustakaan.

- **Data Anggota:** Mengelola pendaftaran anggota baru.
- **Administrasi:** Mengubah data atau menghapus keanggotaan user.

![alt text](image-3.png)

### 4. Peminjaman (Rentals)

Pusat sirkulasi perpustakaan untuk mencatat transaksi keluar-masuk buku. Fitur ini mencakup:

- **Pencatatan Transaksi:** Mencatat siapa meminjam buku apa, lengkap dengan tanggal pinjam.
- **Pencarian Cepat:** Kolom pencarian untuk menemukan data peminjaman berdasarkan nama anggota atau judul buku.

![alt text](image-4.png)

## 🛠️ Cara Menjalankan Project

Ikuti langkah-langkah berikut untuk menjalankan aplikasi di komputer lokal Anda:

1.  **Persiapan Awal (Prerequisites)**
    Pastikan Anda sudah menginstall:

    - [Node.js](https://nodejs.org/) (v18+)
    - Git

2.  **Clone Repository**
    Unduh source code project ke komputer Anda:

    ```bash
    git clone https://github.com/regirianto/book-repository-frontend.git
    cd library-project
    ```

3.  **Install Dependencies**
    Install library yang dibutuhkan project ini:

    ```bash
    pnpm install
    ```

4.  **Jalankan Aplikasi**
    Mulai server development:
    ```bash
    pnpm run dev
    ```
    Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

---
