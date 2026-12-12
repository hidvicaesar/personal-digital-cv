# PRODUCT REQUIREMENTS DOCUMENT (PRD v2 / 4.0)
**Nama Proyek:** Personal Digital CV — Build Your Own Digital Identity  
**Pemilik & Subjek CV:** Hidvicaesar Ayangfaana Hafidz (`HIDVICAESAR°`)  
**Konteks Akademik:** Tugas Mata Kuliah Manajemen Jaringan Telekomunikasi (Metode *Vibe Coding* — Google Antigravity)  
**Versi:** 4.0 (Post-Enhancement Production Specification — Pembaruan dari `prd.md` v3.0)  

---

## 1. Overview & Ringkasan Evolusi (v3.0 → v4.0)

Dokumen `prd2.md` ini mendokumentasikan spesifikasi lengkap versi produksi terkini setelah serangkaian pembaruan besar pada pengalaman visual, interaktivitas berbasis fisika/kanvas, penyederhanaan antarmuka, optimasi performa *mobile*, serta publikasi ke GitHub Public dan Vercel.

### Ringkasan Pembaruan Utama dari `prd.md` (v3.0) ke `prd2.md` (v4.0)
| Area | Kondisi Awal (`prd.md` v3.0) | Versi Terbaru (`prd2.md` v4.0) |
| :--- | :--- | :--- |
| **Opening Gate** | Langsung masuk ke Hero | Ditambahkan **`IntroLoader`** (`INITIALIZING` → `READY` → **`START`**) dengan gradien oranye + *smart skip* via `sessionStorage` & URL `#hash` agar *reload* tetap di posisi *scroll* |
| **Background** | Latar hitam statis `#0c0c0c` | Ditambahkan **`ScrollBackdrop`** (`<canvas>` tunggal 60fps) dengan partikel *parallax* 3 lapis & cahaya ambient oranye yang merespons kecepatan *scroll* |
| **Hero & Identitas** | 1 kolom teks statis + kartu foto kecil | **Perombakan 2 kolom:** `HELLO, I'M` bersih + **`HIDVI / CAESAR`** 2 baris dengan kanvas **`TechText`** + **`TextType`** (`/ Telecommunication Engineer` ↔ `/ Network Engineer`) + **`Lanyard`** ID card 3D interaktif berfisika tali di kanan |
| **Tech Marquee** | Kartu gelap dengan ikon generik Lucide | Diubah menjadi **pita minimalis tanpa kartu** menggunakan **15 logo brand vektor resmi** (`simple-icons`) + nama teknologi |
| **Navbar** | Logo + *status pill* hijau + 6 tautan | Lebih bersih tanpa *status pill*; ditambah tautan **`Home`** (`#home`) di kiri `About` + hash bersih `#education-experience` + *mobile drawer* *scrollable* |
| **Education & Experience** | Urutan Experience dulu baru Education + ikon mini | Urutan **`01` Education**, lalu **`02–03` Experience**; tanpa ikon dekoratif; teks bebas placeholder |
| **Skills Matrix** | Transisi `layout` + `mode="popLayout"` + ikon kategori | Transisi **`AnimatePresence mode="wait"`** 60fps bebas patah + tanpa ikon dekoratif di *pill* kategori |
| **Certificates** | Kartu kiri padat teks (badge, issuer, summary, tombol) + kompetensi di modal | **Image-first super simpel:** hanya nomor `01 / 06`, gambar asli sertifikat WebP (`cert-01..06.webp`), judul, dan garis progres `4s`; modal ringkas (header + gambar besar + ringkasan) |
| **Contact Footer** | Ada form *Quick Message (`mailto:`)* + 2 sosial media | Form dihapus agar lega & rapi; diganti **4 kanal sejajar** (**Email**, **Instagram**, **LinkedIn**, **GitHub**) + tombol **Copy Email** |
| **Build & Optimasi** | Single JS chunk (`~371 kB`), 9 bobot font Kanit | **Vendor chunk splitting** (`react-vendor`, `motion-vendor`, `icons-vendor`), bobot font dipangkas (`400–900`), seluruh aset WebP `< 70 kB` |

---

## 2. Requirements (Fungsional & Non-Fungsional)

### Fungsional (8 Bagian Wajib + Peningkatan Interaktif)
1. **Intro Gate & Smart Reload:** Pengunjung baru pada URL root (`/`) disambut layar inisialisasi hingga menekan **START** (atau `Enter`/`Space`). Pengunjung yang melakukan *reload* atau membuka *deep-link* (`/#home`, `/#skills`, `/#projects`, dll.) langsung melihat posisi terakhir dengan transisi *fade* non-blocking `0.48s`.
2. **Personal Profile (`#home`):** Menampilkan nama, foto profil asli dalam bentuk *Lanyard ID Badge* interaktif, *headline* peran bergantian, dan deskripsi singkat.
3. **About Me (`#about`):** Memuat eksplisit **minat**, **karakter kerja**, dan **tujuan karier** (*Network & Cloud Infrastructure Engineer*) dengan *character-by-character scroll reveal* dan 3 kartu statistik.
4. **Education & Experience (`#education-experience`):** Menampilkan riwayat pendidikan (`01`) dan pengalaman magang/organisasi (`02–03`) dalam *floating cream sheet* (`#ece7dd`, `rounded-[40px] md:rounded-[60px]`).
5. **Projects (`#projects`):** 6 proyek rekayasa dalam format *Sticky Stacking Cards* dengan filter kategori dan modal arsitektur (*Problem Statement, Technical Solution, Measured Impact, Tech Stack*).
6. **Skills (`#skills`):** 12 keahlian teknis (*Hard Skills*) dan nonteknis (*Soft Skills*) dalam *floating cream sheet* dengan filter *pill* 60fps dan indikator sinyal 3-bar.
7. **Certificates (`#certificates`):** 6 sertifikat & prestasi dalam *Split-Screen Image-First Archive* dengan gambar asli terkompresi (`cert-01..06.webp`), *auto-cycle* `4s` yang jeda otomatis saat *hover*/fokus/modal, dan modal pratinjau penuh.
8. **Contact (`#contact`):** 4 kanal profesional publik (**Email**, **Instagram**, **LinkedIn**, **GitHub**), tombol **Copy Email** dengan *toast* `"Email Copied!"`, dan `Back to top ↑`.

### Non-Fungsional & Keamanan
- **Performa & Efisiensi GPU:** Seluruh kanvas (`ScrollBackdrop`, `TechText`, `Lanyard`) otomatis jeda saat keluar viewport (`IntersectionObserver`) atau tab disembunyikan (`visibilitychange`), membatasi `devicePixelRatio`, dan menghormati `prefers-reduced-motion`. `RevealChar` tidak lagi memasang ratusan layer `will-change-[opacity]`.
- **Responsivitas Multi-Rasio:** Teruji pada layar *smartphone* (`360px`–`430px`), *tablet* (`768px`), hingga *desktop* (`1440px+`) menggunakan `min-h-[100svh]`, `overflow-x-clip`, dan skala kanvas otomatis (`ResizeObserver`).
- **Privasi Repositori Publik:** Zero-backend, zero-API key, dan 0 data pribadi sensitif (bebas NIM, NIK, nomor HP/WhatsApp, dan alamat jalan).

---

## 3. Spesifikasi Detail Fitur & Komponen

### 3.1 `IntroLoader.tsx` & Reload Veil (`App.tsx`)
- Menampilkan label gradien oranye (`heading-ember`) yang berganti antara `LOADING STATUS` dan `ステータスをロード中`.
- Heading `INITIALIZING` (abu-abu metalik) + *orbital white dot spinner* + persentase `00%–100%` selama `1.85s`, lalu bertransisi ke `READY` (putih) + tombol kotak tebal **`START`**.
- Menekan **START** menyimpan `hidvi_intro_seen = '1'` di `sessionStorage` (dibungkus `try/catch`), mengatur hash `#home`, dan mengangkat layar seperti tirai (`y: '-100%'`).

### 3.2 `ScrollBackdrop.tsx`
- Satu elemen `<canvas>` (`fixed inset-0 z-0 pointer-events-none`) yang terlihat kontinu di belakang seluruh seksi gelap (`bg-transparent`).
- **Partikel:** `42` partikel di HP (`< 768px`) dan `84` di desktop, tersebar pada 3 kedalaman *parallax* (`0.25`, `0.55`, `1.0`), kombinasi 68% *warm cream* dan 32% *ember orange* (`#ff6a2e`) dengan jejak vertikal tipis saat di-*scroll* cepat.
- **Ambient Glow:** Dua gradien radial oranye lembut yang bergeser halus mengikuti progres *scroll* halaman (`0 → 1`).

### 3.3 `Navbar.tsx`
- *Fixed glass header* (`z-40`) dengan logo **`HIDVICAESAR°`** di kiri dan 7 tautan di kanan (`Home`, `About`, `Education & Experience`, `Projects`, `Skills`, `Certificates`, `Contact`).
- *Scroll-spy* berbasis `getBoundingClientRect().top + window.scrollY` plus deteksi batas bawah halaman untuk mengaktifkan `Contact`.
- *Mobile drawer* (`z-[39]`) mendukung `overflow-y-auto`, penutupan via `Escape`, dan *body scroll lock* aman.

### 3.4 `Hero.tsx`, `TechText.tsx`, `TextType.tsx`, dan `Lanyard.tsx`
- **Kolom Kiri (`lg:col-span-7`):**
  - `HELLO, I'M` — tipografi statis bersih `.hero-heading` (tanpa efek `TechText`).
  - `HIDVI\nCAESAR` — dirender oleh **`TechText.tsx`** (`fontWeight={900}`, `fontSize={165}`, `lineHeight={0.84}`, gradien `#ff9860 → #ff5a1f → #c2410c`, *dashed wireframe* `dashLength={4}` / `dashGap={2}`, `reach={200}`, `specks={15}`, `selection`, `labels`, `clickKick`, `draggable`, `bounce={0.4}`, `sweep`).
  - `/ TELECOMMUNICATION ENGINEER` ↔ `/ NETWORK ENGINEER` — dirender oleh **`TextType.tsx`** (`typingSpeed={75}`, `pauseDuration={1500}`, `deletingSpeed={50}`, `deleteMode="backspace"`, `cursorStyle="underscore"`, `cursorGlide`, `cursorColor="#ff5a1f"`, `prefix="/"`).
  - Ringkasan profil singkat di bawahnya.
- **Kolom Kanan (`lg:col-span-5`):**
  - **`Lanyard.tsx`** — ID badge 3D *portrait* berfinishing *glossy* (`cardColor="#f7f5f0"`, `cornerRadius={0.3}`, `size={0.62}`, `metal="silver"`, `strapColor="#111111"`) dengan foto `/images/profile.webp`, handle `@hidvi`, dan nama `Hidvicaesar A. Hafidz`.
  - Fisika tali *Verlet* 8 segmen (`gravity={1}`, `damping={0.5}`, `elasticity={0.5}`, `breeze={0.5}`), animasi *intro* jatuh mengayun saat `isRevealed` aktif, dapat ditarik (*drag*) dan diklik untuk berputar `180°` memperlihatkan sisi belakang kartu (`HIDVI° PASS / 2026`).
- **Bawah Tengah:** Tombol `Scroll to explore ↓` terpusat + strip metadata `Politeknik Negeri Semarang · Semarang, Indonesia` & `01 — Home`.

### 3.5 `TechMarquee.tsx`
- Dua baris *infinite seamless loop* (duplikasi 4× per baris agar bebas celah di layar *ultrawide*) dengan `.edge-fade` dan *pause on hover*.
- Menampilkan 15 logo vektor resmi dari `simple-icons` tanpa kotak kartu:
  - **Baris 1:** Cisco, Linux, Docker, Wireshark, Grafana, Ubuntu, VMware.
  - **Baris 2:** Python, React, TypeScript, Go, FastAPI, Tailwind CSS, Git, Google Cloud.

### 3.6 `AboutSection.tsx`
- Heading metalik `ABOUT ME` + narasi profil dengan *scroll-linked character reveal* (`useScroll` + `useTransform` per karakter tanpa memotong kata) + 3 kartu statistik (`D4`, `6+`, `6+`).

### 3.7 `ExperienceEducation.tsx`
- *Floating cream sheet* (`bg-paper rounded-[40px] md:rounded-[60px]`) bernomor besar (`01–03`):
  - `01` — **Education:** Sarjana Terapan (D4) Teknik Telekomunikasi — Politeknik Negeri Semarang (`2023 – Sekarang`).
  - `02` — **Experience:** IT Support Intern (IT Operations Division) — PT. Indosat Ooredoo Hutchison (`Feb 2026 – Agu 2026`).
  - `03` — **Experience:** Kontributor Riset & Organisasi Kemahasiswaan — Komunitas Riset & Himpunan Teknik Telekomunikasi (`2024 – Sekarang`).

### 3.8 `StickyProjects.tsx`
- Filter kategori (`All`, `Networking & Wireless`, `Web & Systems`, `AI & IoT`) + 6 kartu proyek *sticky stacking* (`stickyTop = 76 + index * 14`, penyusutan skala halus saat menumpuk) + `ProjectDetailModal` bersih (*Problem Statement, Technical Solution, Measured Impact, Tech Stack*).

### 3.9 `SkillsMatrix.tsx`
- *Floating cream sheet* kedua (`bg-paper rounded-[40px] md:rounded-[60px]`) berisi 12 keahlian terkelompok dalam 5 domain (`Telecom & RF`, `Network Ops`, `Software & Web`, `AI & IoT`, `Soft Skills`) dengan transisi filter `AnimatePresence mode="wait"` bebas patah.

### 3.10 `CertificatesArchive.tsx`
- Tata letak *split-screen*:
  - **Kiri (40%, sticky):** Kartu minimalis hanya berisi nomor (`01 / 06`), gambar sertifikat rasio `16:11` (`object-contain`, klik untuk perbesar modal), judul, dan garis progres `4 detik`.
  - **Kanan (60%):** Daftar 6 sertifikat interaktif (jeda otomatis saat *hover*, fokus keyboard, atau modal terbuka).
  - **Modal:** Header + gambar penuh sertifikat + kotak ringkasan singkat.

### 3.11 `ContactFooter.tsx`
- Tipografi raksasa `LET'S BUILD SOMETHING ↗` (`mailto:`), teks pengantar singkat + tombol **Copy Email** dengan *toast* `"Email Copied!"`, 4 kanal koneksi sejajar (**Email**, **Instagram**, **LinkedIn**, **GitHub**), baris hak cipta `Copyright © 2026 by HIDVICAESAR • Semua hak dilindungi`, dan `Back to top ↑`.

---

## 4. Arsitektur, Z-Index Layering & Data Schema

### Hierarki `z-index`
- `z-0` — `ScrollBackdrop` (kanvas latar belakang)
- `z-10` — `<main>` (semua seksi) & `ContactFooter`
- `z-[39]` — Mobile Navigation Drawer
- `z-40` — Fixed `Navbar`
- `z-50` — `ProjectDetailModal`, `CertificateDetailModal`, & Toast Notification
- `z-[55]` / `z-[56]` — `IntroLoader` & Reload Veil + garis kilau oranye
- `z-[60]` — `.grain` (*film grain overlay*, `pointer-events: none`)

### Pembaruan Skema Data (`src/types/cv.ts` & `src/data/cvData.ts`)
- **`ProfileData`:** Menghapus `edition` yang tidak terpakai; menambahkan `instagramUrl: 'https://www.instagram.com/hidvicaesar/'`; `brandName` diatur ke `'HIDVICAESAR'`.
- **`CertificateItem`:** Menambahkan `imageUrl` (`/images/certificates/cert-01.webp`–`cert-06.webp`); menghapus field `competencies` dan `credentialNote` yang tidak lagi ditampilkan di UI.
- **`navLinks`:** Menambahkan `{ label: 'Home', href: '#home' }` dan menggunakan `{ label: 'Education & Experience', href: '#education-experience' }`.

---

## 5. Metrik Build, Performa & Kesiapan Deployment

Berdasarkan verifikasi terakhir `npm run build` (`tsc -b && vite build`):
- **TypeScript & CSS Error:** `0` error.
- **Chunked Production Bundle (`vite.config.ts` `manualChunks`):**
  - `dist/index.html`: `1.84 kB` (`0.83 kB` gzip)
  - `dist/assets/index-*.css`: `46.30 kB` (`8.41 kB` gzip)
  - `dist/assets/index-*.js` *(App + Data CV + Canvas Engines)*: `118.70 kB` (`40.13 kB` gzip)
  - `dist/assets/icons-vendor-*.js`: `6.39 kB` (`1.73 kB` gzip — *cached*)
  - `dist/assets/react-vendor-*.js`: `134.67 kB` (`43.23 kB` gzip — *cached*)
  - `dist/assets/motion-vendor-*.js`: `145.31 kB` (`48.35 kB` gzip — *cached*)
- **Aset Gambar (`public/images/`):** `profile.webp` (`19.2 kB`) dan `cert-01..06.webp` (`37.5–69.5 kB`), seluruhnya berformat `.webp` ringan dengan *lazy-loading* pada galeri sertifikat.
- **Status Publikasi:** Repositori GitHub **Public** (`hidvicaesar/personal-digital-cv`) terhubung dengan **Vercel** (*auto-deploy* dari branch `main`).
