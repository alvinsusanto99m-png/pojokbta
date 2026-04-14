# Pojok BTA - Portal Berita Modern

Pojok BTA adalah aplikasi portal berita modern yang dibangun dengan Next.js, ShadCN UI, Tailwind CSS, dan Firebase. Aplikasi ini dilengkapi dengan fitur cerdas berbasis AI untuk membantu redaksi dalam pembuatan konten.

## Fitur Utama

- **Portal Berita**: Tampilan berita yang responsif dan elegan dengan kategori (Politik, Olahraga, Teknologi, dll).
- **Admin Dashboard**: Manajemen konten artikel (Tambah, Edit, Hapus).
- **AI Headline Suggestion**: Menggunakan Google Gemini (via Genkit) untuk memberikan rekomendasi judul berita berdasarkan isi konten.
- **Search & Filter**: Pencarian berita yang cepat dan filter berdasarkan kategori.
- **Modern UI**: Menggunakan komponen ShadCN untuk pengalaman pengguna yang halus.

## Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI Engine**: [Genkit](https://firebase.google.com/docs/genkit) dengan Google Gemini
- **Icons**: [Lucide React](https://lucide.dev/)

## Cara Menjalankan

1. Clone repositori ini:
   ```bash
   git clone https://github.com/alvinsusanto99m-png/pojokbta.git
   ```

2. Instal dependensi:
   ```bash
   npm install
   ```

3. Setup environment variables:
   Buat file `.env` dan tambahkan `GOOGLE_GENAI_API_KEY` untuk fitur AI.

4. Jalankan aplikasi:
   ```bash
   npm run dev
   ```

5. Buka [http://localhost:9002](http://localhost:9002) di browser Anda.

## Struktur Proyek

- `src/app`: Routing dan halaman aplikasi.
- `src/components`: Komponen UI yang dapat digunakan kembali.
- `src/ai`: Konfigurasi dan flow AI menggunakan Genkit.
- `src/lib`: Store data dan utilitas.
- `src/types`: Definisi tipe data TypeScript.

---

Dibuat dengan ❤️ oleh [Alvin Susanto](https://github.com/alvinsusanto99m-png)