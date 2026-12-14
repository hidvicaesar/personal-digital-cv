# HIDVICAESAR° — Personal Digital CV

**Interactive Personal Digital CV** milik **Hidvicaesar Ayangfaana Hafidz** — Mahasiswa Sarjana Terapan (D4) Teknik Telekomunikasi, Politeknik Negeri Semarang.  
Dibangun sebagai identitas digital berbasis web (*Single-Page Application*) dengan estetika **Neo-Brutalist Kinetic Typography**, kontras latar gelap `#0c0c0c` dan krem hangat `#ece7dd`, aksen oranye ember `#ff5a1f`, komponen interaktif berbasis fisika & kanvas (*Blueprint `TechText`*, *3D Physics `Lanyard`*, *3D `Folder`*, *3D `CircularCarousel`*, *On-Demand `TRexGame` + `SlideCommit`*, serta *Floating `CircularText`*), dan performa tinggi *zero-backend* yang aktif di **Vercel**.

![React](https://img.shields.io/badge/React-18-0c0c0c?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-0c0c0c?style=flat-square&logo=typescript&logoColor=3178C6)
![Vite](https://img.shields.io/badge/Vite-6-0c0c0c?style=flat-square&logo=vite&logoColor=646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v3-0c0c0c?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![Motion](https://img.shields.io/badge/Motion-React-ff5a1f?style=flat-square)
![Simple Icons](https://img.shields.io/badge/Logos-Simple_Icons-0c0c0c?style=flat-square)
![Vercel](https://img.shields.io/badge/Deploy-Vercel_Live-0c0c0c?style=flat-square&logo=vercel&logoColor=ece7dd)

---

## Preview

![Preview Website HIDVICAESAR°](./docs/preview.jpg)

---

## Ringkasan Proyek & Fitur Utama

Website ini menyajikan profil profesional, riwayat pendidikan dan pengalaman, proyek rekayasa (Wireless/RF, NOC, Web, AI & IoT), dokumentasi visual, matriks keahlian, galeri sertifikasi, hingga *easter egg* mini-game interaktif—melampaui keterbatasan CV PDF statis.

Seluruh pengalaman disusun responsif dan dioptimalkan untuk layar *smartphone* (`360px`) hingga *desktop* (`1440px+`):

1. **Interactive Intro Gate (`IntroLoader`) & Smart Reload Veil** — Layar pembuka `LOADING STATUS` / `ステータスをロード中` (`INITIALIZING` → `READY` → tombol **`START`**) pada kunjungan pertama. Status tersimpan di `sessionStorage`, sehingga saat *reload* di `/#home`, `/#skills`, dll. langsung masuk dengan *fade* ringan tanpa mengubah posisi *scroll*.
2. **Scroll-Reactive Ember Backdrop (`ScrollBackdrop`)** — Satu kanvas `<canvas>` ringan di latar belakang dengan partikel *parallax* 3 lapis (krem & oranye ember) dan dua cahaya ambient oranye lembut yang merespons kecepatan *scroll*, otomatis *pause* saat tab tidak aktif, dan hemat daya di HP.
3. **2-Column Interactive Hero (`Hero` + `TechText` + `TextType` + `Lanyard`)**:
   - **`HELLO, I'M`** tampil bersih (*metallic gradient*), diikuti **`HIDVI / CAESAR`** raksasa 2 baris dengan efek kanvas **`TechText`** (*dashed wireframe blueprint* oranye, kotak seleksi meluncur + label koordinat/dimensi, *blinking pixel specks*, `clickKick` riak pegas, `draggable`, dan *auto-sweep*).
   - **`/ TELECOMMUNICATION ENGINEER` ↔ `/ NETWORK ENGINEER`** menggunakan efek mengetik **`TextType`** dengan kursor underscore `_` oranye dan penghapusan *backspace*.
   - **3D Interactive `Lanyard` ID Badge** di sisi kanan yang menggantung menggunakan simulasi tali *Verlet rope physics*, klip logam *silver*, foto profil `/images/profile.webp`, pantulan *glossy* dinamis, bisa ditarik/diayun (*drag*), dan diklik untuk membalik ke sisi belakang kartu (`HIDVI° PASS / 2026`).
4. **Floating Arcade Shortcut (`ArcadeFloatingButton` + `CircularText`)** — Tombol lingkaran melayang di pojok kanan bawah bertuliskan **`PLAY NOW ✦ ARCADE GAME ✦`** dengan ikon **pixel T-Rex** di tengah (`onHover="speedUp"`, `draggable`, `hoverTilt`), mengikuti *scroll* melintasi halaman (dengan backing gelap kontras untuk section terang) dan otomatis menghilang halus tepat sebelum mencapai area mini-game (`#arcade-game`) melalui `IntersectionObserver`.
5. **Minimalist Official Brand Logo Marquee (`TechMarquee`)** — Pita 2 baris tanpa kotak kartu menampilkan **15 logo brand vektor resmi** (`simple-icons`: Cisco, Linux, Docker, Wireshark, Grafana, Ubuntu, VMware, Python, React, TypeScript, Go, FastAPI, Tailwind CSS, Git, Google Cloud) yang menyala oranye saat di-*hover*.
6. **About Me (`AboutSection`)** — Narasi minat, karakter kerja, dan tujuan karier dengan animasi **character-by-character scroll reveal** (`opacity: 0.15 → 1.0`) serta 3 metrik utama (`D4`, `6+ Projects`, `6+ Certifications`).
7. **Education & Experience (`ExperienceEducation`)** — *Floating cream sheet* bernomor besar (`01`–`03`) dimulai dari pendidikan formal (*Politeknik Negeri Semarang*), magang industri (*PT. Indosat Ooredoo Hutchison*), hingga kontribusi riset & organisasi kampus (`#education-experience`).
8. **Projects & 3D Documentation Gallery (`StickyProjects` + `CircularCarousel`)** — 6 proyek unggulan dalam **Sticky Stacking Cards**, filter domain (`All`, `Networking & Wireless`, `Web & Systems`, `AI & IoT`), modal studi kasus bersih (*Problem Statement, Technical Solution, Measured Impact, Tech Stack*), serta **3D Cylinder Photo Gallery** (`CircularCarousel`) untuk 9 foto dokumentasi kegiatan (`gmbr1.webp`–`gmbr9.webp`) dengan dukungan *drag*, momentum, *autoplay drift*, dan optimasi kelancaran di HP.
9. **Interactive 3D Folder Skills (`SkillsMatrix` + `Folder`)** — 12 *Hard Skills* & *Soft Skills* yang dikelompokkan ke dalam **folder 3D interaktif** bertema oranye ember dengan fisika pegas halus (klik untuk membuka dan menyebarkan kartu keahlian, bisa digeser & diklik untuk memperbesar) disertai indikator level sinyal 3-bar.
10. **Certificates (`CertificatesArchive`)** — **Split-Screen Image-First Archive** dengan pratinjau minimalis (`01 / 06`, gambar sertifikat asli `cert-01.webp`–`cert-06.webp`, judul, garis progres `4 detik`), jeda otomatis saat *hover*/fokus/modal, dan modal pratinjau penuh.
11. **Contact (`ContactFooter`)** — Tipografi editorial `LET'S BUILD SOMETHING ↗`, 4 kanal koneksi bersih (**Email**, **Instagram**, **LinkedIn**, **GitHub**), serta footer dengan tombol `Back to top ↑`.
12. **Borderless On-Demand T-Rex Runner (`TRexGame` + `SlideCommit`)** — Mini-game HTML5 Canvas mandiri (*pixel-art* T-Rex, 4 variasi kaktus, pterodactyl di skor ≥ 250, bulan, bintang, awan, & `localStorage` *high score* tanpa aset gambar eksternal) tepat di bawah Contact dan sebelum Footer:
    - **Zero-Cost Blurred Preview & `SlideCommit`:** Secara default menampilkan 1 frame pratinjau statis beresolusi rendah yang di-*upscale* halus oleh browser (efek blur tanpa beban CSS `filter: blur()`, `0` loop `requestAnimationFrame`, `0` listener keyboard) dengan slider **`Push to Play`** berfisika pegas (*returnBounce*, *landingDip*, *GPU sheen*, *chevron wave*, dan *handle nudge*).
    - **Kontrol Terisolasi & Mobile Friendly:** Listener `Space`, `ArrowUp`, `ArrowDown` hanya aktif saat game dibuka agar tidak bentrok dengan *scroll* halaman, mendukung *tap* layar + tombol sentuh mobile (**Lompat** & **Nunduk**) dengan `touch-action: manipulation`, *adaptive DPR* untuk HP, serta auto-pause saat keluar viewport.

---

## Tech Stack & Design Tokens

| Lapisan | Teknologi | Keterangan |
| :--- | :--- | :--- |
| **Core Framework** | React 18 + Vite 6 + TypeScript 5.6 | Modular per komponen, *vendor chunk splitting*, *zero-config* Vercel |
| **Styling Engine** | Tailwind CSS v3 + PostCSS | Instalasi lokal via Vite dengan token warna & utilitas responsif kustom |
| **Animation & Physics** | Motion (`motion/react`) + Custom HTML5 Canvas | Animasi UI GPU-composited, Verlet rope (`Lanyard`), spring physics (`Folder`, `SlideCommit`, `CircularCarousel`), & pixel-art engine (`TRexGame`) |
| **Brand Logos & Icons** | `simple-icons` + `lucide-react` | Logo brand teknologi resmi untuk marquee & ikon fungsional minimal |
| **Typography** | Google Fonts (`Kanit`) | Bobot `400`–`900` (dipangkas agar unduhan font lebih cepat) |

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
personal-digital-cv/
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
│   │   ├── gallery/
│   │   │   └── gmbr1.webp..gmbr9.webp # 9 foto dokumentasi untuk 3D CircularCarousel
│   │   └── profile.webp              # Foto profil utama untuk Lanyard ID Badge
│   └── favicon.svg                   # Favicon kustom H°
├── src/
│   ├── components/
│   │   ├── IntroLoader.tsx           # Layar pembuka INITIALIZING -> READY -> START
│   │   ├── ScrollBackdrop.tsx        # Kanvas latar partikel parallax & cahaya oranye
│   │   ├── Navbar.tsx                # Fixed glass header + scroll-spy + mobile drawer
│   │   ├── Hero.tsx                  # 2-column Hero (TechText, TextType, Lanyard)
│   │   ├── TechText.tsx              # Kanvas teks blueprint interaktif multi-baris
│   │   ├── TextType.tsx              # Efek mengetik & backspace dengan kursor glide
│   │   ├── Lanyard.tsx               # ID Badge 3D glossy dengan simulasi tali Verlet physics
│   │   ├── CircularText.tsx          # Teks melingkar berputar (speedUp, draggable, hoverTilt)
│   │   ├── ArcadeFloatingButton.tsx  # Tombol floating CircularText + T-Rex sampai sebelum game
│   │   ├── TechMarquee.tsx           # Dual-row logo brand resmi tanpa kotak kartu
│   │   ├── AboutSection.tsx          # Scroll-linked character-by-character reveal
│   │   ├── ExperienceEducation.tsx   # Floating cream sheet Education & Experience (01–03)
│   │   ├── StickyProjects.tsx        # Sticky stacking cards + filter + modal + gallery
│   │   ├── CircularCarousel.tsx      # 3D cylinder photo carousel 9 foto (mobile-optimized)
│   │   ├── SkillsMatrix.tsx          # Floating cream sheet keahlian dengan 3D Folder
│   │   ├── Folder.tsx                # Komponen folder 3D interaktif dengan fisika pegas
│   │   ├── CertificatesArchive.tsx   # Split-screen image-first archive + preview modal
│   │   ├── ContactFooter.tsx         # Editorial CTA + 4 kanal koneksi + TRexGame + footer
│   │   ├── TRexGame.tsx              # Mini-game T-Rex Runner mandiri (HTML5 Canvas)
│   │   └── SlideCommit.tsx           # Slider geser berfisika pegas "Push to Play"
│   ├── data/
│   │   └── cvData.ts                 # Single source of truth seluruh konten CV & galeri
│   ├── types/
│   │   └── cv.ts                     # Definisi interface TypeScript ketat
│   ├── App.tsx                       # Orkestrasi layout, intro/reload gate, & state modal
│   ├── main.tsx                      # Entry point React
│   └── index.css                     # Custom CSS (.grain, .hero-heading, .heading-ember, animasi slider)
├── index.html                        # Google Fonts Kanit & SEO meta tags
├── tailwind.config.js                # Token warna, font, dan keyframes marquee
├── vite.config.ts                    # Konfigurasi bundler Vite & vendor manualChunks
├── prd.md                            # PRD v3.0 (Spesifikasi Awal)
├── prd2.md                           # PRD v4.0 (Spesifikasi Setelah Pembaruan)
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

Seluruh teks profil, pendidikan, pengalaman, proyek, galeri, keahlian, dan sertifikat terpusat di satu file:
- **Konten CV & Galeri:** edit [`src/data/cvData.ts`](src/data/cvData.ts).
- **Foto profil (Lanyard):** ganti `public/images/profile.webp`.
- **Foto dokumentasi (3D Carousel):** ganti `public/images/gallery/gmbr1.webp` hingga `gmbr9.webp`.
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
