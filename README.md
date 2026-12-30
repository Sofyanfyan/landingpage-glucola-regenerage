# Glucola RegenerAge II — Official Landing Page

Landing page responsif untuk produk **Glucola RegenerAge II** (*PT Millionaire Club Indonesia*), disusun presisi mengikuti desain Figma untuk tampilan **Desktop (1920px proportional canvas)** dan **Mobile**, dilengkapi dukungan dwibahasa (**Indonesia / English**) serta interaksi penuh tanpa dependency build.

---

## ✨ Fitur Utama

- **Desain Presisi & Responsif**
  - **Desktop (`>= 1024px`)**: Menggunakan sistem unit proporsional `--u` (`1u = 1px` pada lebar `1920px`) agar tata letak, tipografi, dan komposisi elemen tetap presisi di berbagai resolusi layar laptop/desktop.
  - **Ultrawide Guard (`> 1920px`)**: Lebar maksimal terkunci di `1920px` dengan posisi *center* dan backdrop lembut agar tetap proporsional di monitor ultrawide.
  - **Mobile (`< 1024px`)**: Layout mobile khusus mengikuti desain *Glucola Indonesia & English Mobile* (`max-w-[480px]` centered).
- **Dwibahasa (IND / ENG)**
  - Language switcher interaktif pada sticky navbar dengan penyimpanan preferensi otomatis di `localStorage`.
  - Mendukung query parameter URL `?lang=id` atau `?lang=en` untuk berbagi tautan langsung sesuai bahasa.
  - Menyesuaikan teks, judul halaman, overlay grafis *8 Active Ingredients*, badge testimoni, hingga judul modal secara real-time.
- **Video Testimoni dalam Modal (HTML5 WebM)**
  - Memutar aset video lokal (`evelyn.webm` & `mia.webm`) langsung di dalam modal responsif ketika tombol play diklik.
  - Otomatis berhenti (*pause & reset*) saat modal ditutup melalui tombol tutup, klik area luar, maupun tombol `Esc`.
- **Lightbox Jurnal Penelitian**
  - Kartu kajian ilmiah nasional & internasional dapat diklik untuk membuka pratinjau dokumen beresolusi penuh di dalam modal.
- **FAQ Accordion Interaktif**
  - Animasi buka/tutup halus berbasis CSS Grid dengan indikator panah yang tetap presisi di tengah dan mendukung navigasi keyboard (`Enter` / `Space`).
- **CTA Modal (Shop Now)**
  - Akses cepat menuju official store MCI lengkap dengan informasi sertifikasi **Halal MUI**, **BPOM RI**, dan **Vegan Friendly**.

---

## 🛠️ Tech Stack

- **HTML5** — Struktur semantik untuk desktop, mobile, dan modal aksesibel (`aria-*`, `role="dialog"`).
- **Tailwind CSS (CDN)** — Utility-first styling dengan konfigurasi palet warna brand & font kustom.
- **CSS3 Custom Properties** (`css/styles.css`) — Token warna, skala proporsional `--u`, animasi accordion/modal, dan guard ultrawide.
- **Vanilla JavaScript** (`js/main.js`) — Mesin lokalisasi `IND`/`ENG`, kontrol modal video/gambar/shop, serta accordion FAQ.
- **Google Fonts** — `Playfair Display`, `Poppins`, `Inter`, dan `Open Sans`.

---

## 📁 Struktur Proyek

```text
.
├── index.html               # Markup utama (Header, Desktop Canvas, Mobile View, Modals)
├── css/
│   └── styles.css           # Design tokens, unit proporsional, animasi & ultrawide shell
├── js/
│   └── main.js              # Lokalisasi IND/ENG, FAQ accordion, dan controller modal
├── assets/
│   ├── figma/               # Aset gambar & ikon SVG hasil ekspor Figma (Desktop & Shared)
│   ├── mobile/              # Aset gambar teroptimasi untuk tampilan Mobile
│   └── videos/              # Aset video testimoni lokal (.webm)
│       ├── evelyn.webm      # Review oleh DJ Evelyn Nada Anjani
│       └── mia.webm         # Testimoni oleh Ibu Mia
├── .gitignore
└── README.md
```

---

## 📄 Daftar Section Halaman

| No | Section | Konten Utama |
|----|---------|--------------|
| 1 | **Hero** | Headline *Rawat Kulit Ala Artis Korea!*, visual produk, & badge Halal MUI, BPOM RI, Vegan Friendly |
| 2 | **Skin Concerns** | Daftar 5 tanda penuaan kulit & CTA *Temukan Beauty Routine Saya* |
| 3 | **Age Progression** | Perubahan kebutuhan kulit pada usia 20 (*Maintain*), 30 (*Protect*), 40 (*Support*), & 50 (*Healthy Aging*) |
| 4 | **Vegan Lifestyle** | *When Beauty Meets Vegan Lifestyle* — keunggulan kolagen berbasis tumbuhan |
| 5 | **Why Choose** | 6 kartu keunggulan utama Glucola RegenerAge II |
| 6 | **8 Active Ingredients** | Visual podium 8 bahan aktif lengkap dengan overlay label dwibahasa (ID/EN) |
| 7 | **Research & Findings** | 2 kartu jurnal ilmiah (Nasional & Internasional) dengan modal zoom |
| 8 | **Testimonials** | Video review DJ Evelyn, testimoni Ellyanti, & video testimoni Ibu Mia |
| 9 | **Final CTA** | Ajakan aksi (*Kilaumu tak harus memudar!*) & tombol **Shop Now** |
| 10 | **Interactive FAQ & Footer** | 3 kartu FAQ accordion interaktif & copyright footer |

---

## 🚀 Cara Menjalankan Secara Lokal

Proyek ini adalah situs statis tanpa langkah build. Disarankan menjalankan lewat local HTTP server agar pemutaran video `.webm` dan semua aset berjalan optimal:

### Opsi 1 — Python
```bash
python3 -m http.server 8080
```
Lalu buka `http://localhost:8080` di browser.

### Opsi 2 — Node.js (`serve`)
```bash
npx serve .
```

### Opsi 3 — VS Code Live Server
Klik kanan pada `index.html` lalu pilih **Open with Live Server**.

### Pratinjau Bahasa via URL
- Bahasa Indonesia: `http://localhost:8080/?lang=id`
- Bahasa Inggris: `http://localhost:8080/?lang=en`

---

## 📌 Lisensi & Hak Cipta

© PT Millionaire Club Indonesia (MCI). All Rights Reserved.
