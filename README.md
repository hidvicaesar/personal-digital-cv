# HIDVI° — Personal Digital CV

**Interactive Personal Digital CV** milik **Hidvicaesar Ayangfaana Hafidz** — Mahasiswa Sarjana Terapan (D4) Teknik Telekomunikasi, Politeknik Negeri Semarang.  
Dibangun sebagai identitas digital berbasis web (*Single-Page Application*) dengan estetika **Neo-Brutalist Kinetic Typography**, kontras latar gelap `#0c0c0c` dan krem hangat `#ece7dd`, aksen oranye `#ff5a1f`, serta animasi *scroll* interaktif yang ringan dan sepenuhnya *zero-backend*.

![React](https://img.shields.io/badge/React-18-0c0c0c?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-0c0c0c?style=flat-square&logo=typescript&logoColor=3178C6)
![Vite](https://img.shields.io/badge/Vite-6-0c0c0c?style=flat-square&logo=vite&logoColor=646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v3-0c0c0c?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![Motion](https://img.shields.io/badge/Motion-React-ff5a1f?style=flat-square)
![Vercel](https://img.shields.io/badge/Deploy-Vercel_Ready-0c0c0c?style=flat-square&logo=vercel&logoColor=ece7dd)

---

## Ringkasan Proyek

Website ini dirancang untuk menampilkan profil profesional, pengalaman jaringan telekomunikasi, proyek rekayasa (Wireless/RF, NOC, Web, AI & IoT), matriks keahlian, dan arsip sertifikasi secara interaktif—melampaui keterbatasan CV PDF statis.

Seluruh 8 bagian utama dimuat dalam satu alur editorial responsif (`360px`–`1440px+`):

1. **Personal Profile (Hero)** — Identitas utama, status ketersediaan aktif, lokasi kota, tipografi kinetik, serta bingkai foto profil dengan *graceful geometric monogram fallback* (`HH`) apabila gambar belum tersedia.
2. **About Me** — Narasi profil dengan animasi **character-by-character scroll reveal** (`opacity: 0.15 -> 1.0`) dan 3 metrik utama (`D4`, `6+ Projects`, `6+ Certifications`).
3. **Experience & Education** — Riwayat magang industri (*PT. Indosat Ooredoo Hutchison*), pendidikan formal (*Politeknik Negeri Semarang*), dan kolaborasi riset/organisasi dalam *cream sheet* bernomor besar (`01`–`03`).
4. **Projects** — 6 proyek unggulan dengan **Sticky Stacking Cards**, filter kategori (`All`, `Networking & Wireless`, `Web & Systems`, `AI & IoT`), dan **Modal Detail Arsitektur** (*Problem, Technical Solution, Measured Impact, Tech Stack*).
5. **Skills** — Matriks *Hard Skills* dan *Soft Skills* dengan tombol *pill* filter interaktif (`All`, `Telecom & RF`, `Network Ops`, `Software & Web`, `AI & IoT`, `Soft Skills`) dan indikator level sinyal.
6. **Certificates** — **Split-Screen Interactive Archive** dengan panel pratinjau *sticky* bertransisi *blur-to-sharp*, penghitung `01 / 06`, *auto-cycle* tiap `4 detik` (jeda otomatis saat *hover* atau modal terbuka), dan modal detail kompetensi.
7. **Contact** — Tipografi editorial raksasa `LET'S BUILD SOMETHING ↗`, tombol **Copy Email** satu klik dengan notifikasi *toast*, formulir pesan cepat berbasis `mailto:`, tautan LinkedIn & GitHub, serta tombol `Back to top ↑`.
8. **Dual-Row Tech Marquee** — Pita teknologi tanpa henti bergerak berlawanan arah dengan efek pudar tepi (`.edge-fade`) untuk ekosistem Networking/Infra/OS dan Software/Cloud/AI.

---

## Tech Stack & Design Tokens

| Lapisan | Teknologi | Keterangan |
| :--- | :--- | :--- |
| **Core Framework** | React 18 + Vite + TypeScript | Modular per komponen, type-safe, dan *zero-config* di Vercel |
| **Styling Engine** | Tailwind CSS v3 + PostCSS | Instalasi lokal via Vite dengan utilitas responsif & token kustom |
| **Animation Engine** | Motion (`motion/react`) | Animasi GPU-accelerated (`useScroll`, `useTransform`, `AnimatePresence`) |
| **Iconography** | Lucide React | Ikon vektor konsisten untuk navigasi, indikator, dan modal |
| **Typography** | Google Fonts (`Kanit`) | Bobot `300`–`900` untuk karakter tipografi *bold condensed* |

### Palet Warna (`tailwind.config.js`)

| Token | Hex | Peran |
| :--- | :--- | :--- |
| `ink` | `#0c0c0c` | Latar gelap utama |
| `ink-soft` | `#141416` | Permukaan kartu & panel gelap |
| `paper` | `#ece7dd` | Latar *sheet* krem hangat (*Experience/Education* & *Skills*) |
| `paper-ink` | `#1a1714` | Teks utama di atas latar krem |
| `mist` | `#d7e2ea` | Teks utama di atas latar gelap |
| `ember` | `#ff5a1f` | Aksen sinyal oranye utama |
| `ember-deep` | `#c2410c` | Aksen gradien oranye sekunder |

---

## Struktur Direktori

```text
Personal-digital-cv/
├── public/
│   ├── images/
│   │   └── profile.webp              # (Opsional) Foto profil utama; fallback otomatis "HH" jika kosong
│   └── favicon.svg                   # Favicon kustom HIDVI°
├── src/
│   ├── components/
│   │   ├── Navbar.tsx                # Fixed glass header + mobile menu drawer
│   │   ├── Hero.tsx                  # Kinetic hero + avatar fallback + status pill
│   │   ├── TechMarquee.tsx           # Dual-row infinite logo marquee (.edge-fade)
│   │   ├── AboutSection.tsx          # Scroll-linked character-by-character reveal
│   │   ├── ExperienceEducation.tsx   # Cream sheet numbered list (01–03)
│   │   ├── StickyProjects.tsx        # Sticky stacking cards + filter + Case Study modal
│   │   ├── SkillsMatrix.tsx          # Cream sheet interactive pill filter matrix
│   │   ├── CertificatesArchive.tsx   # Split-screen interactive archive + detail modal
│   │   └── ContactFooter.tsx         # Mega editorial footer + copy email + mailto form
│   ├── data/
│   │   └── cvData.ts                 # Single source of truth seluruh konten CV
│   ├── types/
│   │   └── cv.ts                     # Definisi interface TypeScript ketat
│   ├── App.tsx                       # Orkestrasi layout & state modal
│   ├── main.tsx                      # Entry point React
│   └── index.css                     # Custom CSS (.grain, .hero-heading, .heading-ember, .edge-fade)
├── index.html                        # Google Fonts Kanit & SEO meta tags
├── tailwind.config.js                # Token warna, font, dan keyframes marquee
├── vite.config.ts                    # Konfigurasi bundler Vite
├── package.json
└── README.md
```

---

## Menjalankan Proyek Secara Lokal

### Prasyarat
- **Node.js** `v18+` (direkomendasikan `v20` atau `v22`)
- **npm** `v9+`

### Instalasi & Pengembangan

```bash
# 1. Clone repositori
git clone https://github.com/hidvicaesar/Personal-digital-cv.git
cd Personal-digital-cv

# 2. Instal dependensi
npm install

# 3. Jalankan development server
npm run dev
```

Aplikasi akan tersedia secara lokal di `http://localhost:5173`.

### Production Build & Preview

```bash
# Verifikasi TypeScript & kompilasi production bundle
npm run build

# Pratinjau hasil build produksi secara lokal
npm run preview
```

---

## Kustomisasi Konten CV

Seluruh teks profil, riwayat pendidikan/pengalaman, proyek, keahlian, dan sertifikat dipusatkan dalam satu file agar mudah diperbarui tanpa mengubah kode UI:

- **Edit data CV:** buka [`src/data/cvData.ts`](src/data/cvData.ts) dan perbarui objek `profileData`, `aboutData`, `experienceEducationList`, `projectsList`, `skillsList`, atau `certificatesList`.
- **Menambahkan foto profil:** simpan foto berformat `.webp` ke `public/images/profile.webp`. Selama file tersebut belum ada, komponen `Hero` secara otomatis menampilkan avatar geometris berinisial `HH` tanpa ikon gambar rusak.

---

## Privasi & Keamanan Repositori Publik

Proyek ini dirancang aman untuk repositori GitHub **Public** dan *deployment* terbuka:
- **Zero-Backend & Zero-API Key:** Tidak menggunakan *database*, server eksternal, atau kunci API rahasia.
- **Zero Sensitive PII:** Tidak mencantumkan NIM, NIK, alamat rumah lengkap, maupun nomor telepon pribadi di dalam kode sumber.

---

## Deployment ke Vercel

Proyek ini sudah *zero-config ready* untuk **Vercel**:
1. Push repositori ke GitHub (**Public**).
2. Buka [Vercel Dashboard](https://vercel.com/new) dan impor repositori ini.
3. Vercel otomatis mendeteksi preset **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Klik **Deploy** — situs langsung aktif pada domain `.vercel.app` tanpa memerlukan halaman *login* atau variabel lingkungan tambahan.

---

## Konteks Akademik & Penulis

- **Pemilik CV:** Hidvicaesar Ayangfaana Hafidz
- **Program Studi:** Sarjana Terapan (D4) Teknik Telekomunikasi — Politeknik Negeri Semarang
- **Mata Kuliah:** Manajemen Jaringan Telekomunikasi (*Build Your Own Digital Identity*)
- **LinkedIn:** [linkedin.com/in/hidvicaesar](https://www.linkedin.com/in/hidvicaesar)
- **GitHub:** [github.com/hidvicaesar](https://github.com/hidvicaesar)
