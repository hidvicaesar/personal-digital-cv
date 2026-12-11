# HIDVICAESAR° — Personal Digital CV

**Interactive Personal Digital CV** milik **Hidvicaesar Ayangfaana Hafidz** — Mahasiswa Sarjana Terapan (D4) Teknik Telekomunikasi, Politeknik Negeri Semarang.  
Dibangun sebagai identitas digital berbasis web (*Single-Page Application*) dengan estetika **Neo-Brutalist Kinetic Typography**, kontras latar gelap `#0c0c0c` dan krem hangat `#ece7dd`, aksen oranye ember `#ff5a1f`, serta animasi interaktif yang ringan dan sepenuhnya *zero-backend*.

![React](https://img.shields.io/badge/React-18-0c0c0c?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-0c0c0c?style=flat-square&logo=typescript&logoColor=3178C6)
![Vite](https://img.shields.io/badge/Vite-6-0c0c0c?style=flat-square&logo=vite&logoColor=646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v3-0c0c0c?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![Motion](https://img.shields.io/badge/Motion-React-ff5a1f?style=flat-square)
![Vercel](https://img.shields.io/badge/Deploy-Vercel_Ready-0c0c0c?style=flat-square&logo=vercel&logoColor=ece7dd)

---

## Preview

![Preview Website HIDVICAESAR°](./docs/preview.jpg)

---

## Ringkasan Proyek

Website ini dirancang untuk menampilkan profil profesional, riwayat pendidikan dan pengalaman, proyek rekayasa (Wireless/RF, NOC, Web, AI & IoT), matriks keahlian, serta galeri sertifikasi secara interaktif—melampaui keterbatasan CV PDF statis.

Seluruh bagian utama disajikan dalam alur editorial responsif (`360px`–`1440px+`):

1. **Interactive Intro Gate (`IntroLoader`)** — Animasi pembuka `INITIALIZING` → `READY` → tombol **`START`** pada kunjungan pertama (tersimpan di `sessionStorage`; saat *reload* di `/#home`, `/#skills`, dll. langsung masuk dengan transisi *fade* ringan tanpa mengubah posisi *scroll*).
2. **Personal Profile (`Hero`)** — Tipografi kinetik beranimasi huruf-per-huruf (`HI, I'M HIDVICAESAR / TELECOM & NETWORK ENGINEER`), foto profil (`profile.webp`) dengan *graceful monogram fallback* (`HH`), ringkasan peran, dan CTA langsung.
3. **Dual-Row Tech Marquee** — Pita teknologi tanpa henti bergerak berlawanan arah dengan efek pudar tepi (`.edge-fade`) untuk ekosistem Networking/Infra/OS dan Software/Cloud/AI.
4. **About Me** — Narasi profil dengan animasi **character-by-character scroll reveal** (`opacity: 0.15 → 1.0`) serta 3 metrik pencapaian utama (`D4`, `6+ Projects`, `6+ Certifications`).
5. **Education & Experience** — *Cream sheet* bernomor besar (`01`–`03`) dimulai dari pendidikan formal (*Politeknik Negeri Semarang*), pengalaman magang industri (*PT. Indosat Ooredoo Hutchison*), dan kolaborasi riset/organisasi.
6. **Projects** — 6 proyek unggulan dengan **Sticky Stacking Cards**, filter kategori (`All`, `Networking & Wireless`, `Web & Systems`, `AI & IoT`), dan **Modal Detail Arsitektur** (*Problem Statement, Technical Solution, Measured Impact, Tech Stack*).
7. **Skills** — Matriks *Hard Skills* dan *Soft Skills* dengan filter *pill* interaktif bertransisi mulus (`All`, `Telecom & RF`, `Network Ops`, `Software & Web`, `AI & IoT`, `Soft Skills`) dan indikator level sinyal.
8. **Certificates** — **Split-Screen Interactive Archive** dengan pratinjau gambar sertifikat asli (`cert-01.webp`–`cert-06.webp`), transisi *blur-to-sharp*, *auto-cycle* tiap `4 detik` (jeda otomatis saat *hover*/fokus/modal), serta modal pratinjau penuh.
9. **Contact** — Tipografi editorial `LET'S BUILD SOMETHING ↗`, tombol **Copy Email** satu klik dengan notifikasi *toast* `"Email Copied!"`, 4 kanal koneksi bersih (**Email**, **Instagram**, **LinkedIn**, **GitHub**), serta tombol `Back to top ↑`.

---

## Tech Stack & Design Tokens

| Lapisan | Teknologi | Keterangan |
| :--- | :--- | :--- |
| **Core Framework** | React 18 + Vite + TypeScript | Modular per komponen, *vendor chunk splitting*, dan *zero-config* di Vercel |
| **Styling Engine** | Tailwind CSS v3 + PostCSS | Instalasi lokal via Vite dengan token warna & utilitas responsif kustom |
| **Animation Engine** | Motion (`motion/react`) | Animasi berbasis GPU (`useScroll`, `useTransform`, `AnimatePresence`) |
| **Iconography** | Lucide React | Ikon vektor minimal hanya untuk elemen navigasi & platform fungsional |
| **Typography** | Google Fonts (`Kanit`) | Bobot `400`–`900` untuk karakter tipografi *bold condensed* |

### Palet Warna (`tailwind.config.js`)

| Token | Hex | Peran |
| :--- | :--- | :--- |
| `ink` | `#0c0c0c` | Latar gelap utama |
| `ink-soft` | `#141416` | Permukaan kartu & panel gelap |
| `paper` | `#ece7dd` | Latar *sheet* krem hangat (*Education & Experience*, *Skills*) |
| `paper-ink` | `#1a1714` | Teks utama di atas latar krem |
| `mist` | `#d7e2ea` | Teks utama di atas latar gelap |
| `ember` | `#ff5a1f` | Aksen sinyal oranye utama |
| `ember-deep` | `#c2410c` | Aksen gradien oranye sekunder |

---

## Struktur Direktori

```text
Personal-digital-cv/
├── docs/
│   └── preview.jpg                   # Tangkapan layar pratinjau halaman utama untuk README
├── public/
│   ├── images/
│   │   ├── certificates/
│   │   │   ├── cert-01.webp          # Sertifikat 01 — BRINathon IRIFair 2026
│   │   │   ├── cert-02.webp          # Sertifikat 02 — Coding Camp 2026 (DBS x Dicoding)
│   │   │   ├── cert-03.webp          # Sertifikat 03 — DTS Network Administrator
│   │   │   ├── cert-04.webp          # Sertifikat 04 — Google Cloud Arcade Facilitator
│   │   │   ├── cert-05.webp          # Sertifikat 05 — Cisco NetAcad
│   │   │   └── cert-06.webp          # Sertifikat 06 — Dicoding Python & SQL
│   │   └── profile.webp              # Foto profil utama (fallback otomatis "HH" jika kosong)
│   └── favicon.svg                   # Favicon kustom H°
├── src/
│   ├── components/
│   │   ├── IntroLoader.tsx           # Layar pembuka INITIALIZING -> READY -> START
│   │   ├── Navbar.tsx                # Fixed glass header + mobile menu drawer
│   │   ├── Hero.tsx                  # Kinetic hero + animasi huruf + profil
│   │   ├── TechMarquee.tsx           # Dual-row infinite logo marquee (.edge-fade)
│   │   ├── AboutSection.tsx          # Scroll-linked character-by-character reveal
│   │   ├── ExperienceEducation.tsx   # Cream sheet numbered list (01–03)
│   │   ├── StickyProjects.tsx        # Sticky stacking cards + filter + Case Study modal
│   │   ├── SkillsMatrix.tsx          # Cream sheet interactive pill filter matrix
│   │   ├── CertificatesArchive.tsx   # Split-screen certificate gallery + preview modal
│   │   └── ContactFooter.tsx         # Editorial CTA + Copy Email + 4 kanal koneksi
│   ├── data/
│   │   └── cvData.ts                 # Single source of truth seluruh konten CV
│   ├── types/
│   │   └── cv.ts                     # Definisi interface TypeScript ketat
│   ├── App.tsx                       # Orkestrasi layout, intro gate, & state modal
│   ├── main.tsx                      # Entry point React
│   └── index.css                     # Custom CSS (.grain, .hero-heading, .heading-ember, .edge-fade)
├── index.html                        # Google Fonts Kanit & SEO meta tags
├── tailwind.config.js                # Token warna, font, dan keyframes marquee
├── vite.config.ts                    # Konfigurasi bundler Vite & vendor manualChunks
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
git clone https://github.com/hidvicaesar/personal-digital-cv.git
cd personal-digital-cv

# 2. Instal dependensi
npm install

# 3. Jalankan development server
npm run dev
```

Aplikasi berjalan secara lokal di `http://localhost:5173`.

### Production Build & Preview

```bash
# Verifikasi TypeScript & kompilasi production bundle
npm run build

# Pratinjau hasil build produksi secara lokal
npm run preview
```

---

## Kustomisasi Konten CV

Seluruh data profil, pendidikan, pengalaman, proyek, keahlian, dan sertifikat terpusat di satu file:
- **Konten CV:** edit [`src/data/cvData.ts`](src/data/cvData.ts).
- **Foto profil:** ganti `public/images/profile.webp`.
- **Gambar sertifikat:** ganti `public/images/certificates/cert-01.webp` hingga `cert-06.webp`.

---

## Privasi & Keamanan Repositori Publik

- **Zero-Backend & Zero-API Key:** Tidak menggunakan database, server pihak ketiga, atau kunci rahasia.
- **Zero Sensitive PII:** Tidak mencantumkan NIM, NIK, alamat rumah lengkap, maupun nomor telepon pribadi di dalam kode sumber.

---

## Deployment ke Vercel

Proyek ini *zero-config ready* untuk **Vercel**:
1. Push repositori ke GitHub (**Public**).
2. Impor repositori di [Vercel Dashboard](https://vercel.com/new).
3. Vercel mendeteksi preset **Vite** secara otomatis (`npm run build`, output `dist`).
4. Klik **Deploy** — situs langsung aktif pada domain `.vercel.app` tanpa halaman login.

---

## Konteks Akademik & Penulis

- **Pemilik CV:** Hidvicaesar Ayangfaana Hafidz
- **Program Studi:** Sarjana Terapan (D4) Teknik Telekomunikasi — Politeknik Negeri Semarang
- **Mata Kuliah:** Manajemen Jaringan Telekomunikasi (*Build Your Own Digital Identity*)
- **AI Coding Agent:** Google Antigravity
- **Instagram:** [instagram.com/hidvicaesar](https://www.instagram.com/hidvicaesar/)
- **LinkedIn:** [linkedin.com/in/hidvicaesar](https://www.linkedin.com/in/hidvicaesar)
- **GitHub:** [github.com/hidvicaesar](https://github.com/hidvicaesar)
