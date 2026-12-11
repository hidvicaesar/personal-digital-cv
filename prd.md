# PRODUCT REQUIREMENTS DOCUMENT (PRD)
**Nama Proyek:** Personal Digital CV — Build Your Own Digital Identity  
**Pemilik & Subjek CV:** Hidvicaesar Ayangfaana Hafidz  
**Konteks Akademik:** Tugas Mata Kuliah Manajemen Jaringan Telekomunikasi (Metode Vibe Coding)  
**Versi:** 3.0 (Production Specification)  

---

## 1. Overview

### Masalah yang Diselesaikan
CV statis konvensional (PDF/dokumen cetak) tidak mampu menampilkan dinamika keterampilan teknis di bidang rekayasa telekomunikasi, jaringan enterprise, IoT, dan pengembangan perangkat lunak secara interaktif. Selain itu, tugas perkuliahan menuntut sebuah identitas digital berbasis web yang orisinal, interaktif, responsif, dan terpublikasi secara terbuka tanpa mengekspos data pribadi sensitif.

### Tujuan Utama Aplikasi
Membangun website **Personal Digital CV** berbasis *front-end* modern yang mengadaptasi estetika *Neo-Brutalist Kinetic Typography* (kontras layar gelap `#0c0c0c` dan krem hangat `#ece7dd`, tipografi raksasa `Kanit`, transisi seksi bertumpuk, dan animasi berbasis *scroll*) yang:
1. Memuat **8 bagian wajib** sesuai ketentuan tugas (*Personal Profile, About Me, Education, Skills, Experience, Projects, Certificates, Contact*).
2. Menyajikan pengalaman interaktif yang bermakna (*sticky stacking project cards*, *character-by-character scroll reveal*, filter keahlian, modal detail proyek & sertifikat, serta salin kontak otomatis).
3. Sepenuhnya aman untuk repositori publik GitHub dan *deployment* statis di Vercel tanpa *backend* atau API berbayar.

### Pengguna & Target Audiens
- **Pengunjung Utama:** Dosen pengampu mata kuliah (evaluator rubrik penilaian), perekrut industri (*HR / Engineering Manager*), dan kolaborator proyek teknis.
- **Pengelola Konten:** Pemilik CV (Hidvicaesar Ayangfaana Hafidz) melalui pembaruan satu file data terpusat (`src/data/cvData.ts`).

### Ukuran Keberhasilan (High-Level)
- **Kreativitas & Orisinalitas Desain (25%):** Visual unik dengan ritme warna gelap-krem, gradien metalik-oranye, dan tipografi kinetik tanpa terlihat seperti *template* CV biasa.
- **Fungsionalitas & Interaktivitas (20%):** Seluruh animasi *scroll*, filter, modal pratinjau, dan tombol salin kontak berjalan mulus di `60fps` tanpa *error* konsol.
- **Kelengkapan Konten & Keamanan (15%):** Seluruh 8 bagian tampil lengkap dengan data valid, bebas dari NIK, NIM, alamat rumah, maupun nomor telepon pribadi.
- **Responsivitas, Dokumentasi & Deployment (40%):** Teruji pada layar `360px`–`1440px+`, memiliki `README.md` komprehensif di GitHub **Public**, dan aktif di domain `.vercel.app` tanpa halaman *login*.

---

## 2. Requirements

### Fungsional
- Website menampilkan **8 seksi wajib** dalam alur *Single-Page Application* (SPA) dengan navigasi *smooth scroll* dan menu responsif untuk perangkat *mobile*.
- **Personal Profile (Hero):** Menampilkan nama lengkap, foto profil terbingkai (dengan *fallback* otomatis jika gambar belum dimuat), status ketersediaan aktif, lokasi kota, dan *headline* peran.
- **About Me:** Menampilkan ringkasan minat teknis, karakter kerja, dan tujuan karier dengan efek teks menyala huruf-per-huruf (*scroll-linked character reveal*) serta indikator statistik utama.
- **Education & Experience:** Menampilkan riwayat pendidikan formal dan pengalaman magang/organisasi dalam tata letak bernomor besar (`01`, `02`, dst.) pada *sheet* berwarna krem hangat (`#ece7dd`).
- **Projects:** Menampilkan daftar karya/proyek dalam format *Sticky Stacking Cards* yang dapat diklik untuk membuka **Modal Detail Arsitektur** (*Problem, Solution, Impact, Tech Stack*).
- **Skills:** Menampilkan matriks keahlian teknis (*Hard Skills*) dan nonteknis (*Soft Skills*) yang dapat difilter berdasarkan domain menggunakan tombol *pill* interaktif.
- **Certificates:** Menampilkan daftar sertifikasi dan prestasi dalam tata letak *Split-Screen Interactive Archive* (panel pratinjau + penghitung `01 / 06` di kiri, daftar klik interaktif di kanan) serta modal detail sertifikat.
- **Contact:** Menampilkan tautan profesional yang aman (Email, LinkedIn, GitHub), tombol **Copy Email to Clipboard** dengan notifikasi *toast*, dan formulir pesan cepat berbasis `mailto:`.

### Non-Fungsional
- **Performa & Animasi:** Seluruh animasi menggunakan akselerasi GPU (`transform` dan `opacity`) tanpa memicu *layout thrashing*.
- **Responsivitas:** Bebas *horizontal overflow* (`overflow-x-clip`) pada resolusi `360px` (*smartphone*), `768px` (*tablet*), dan `1440px` (*desktop*).
- **Privasi & Keamanan:** Zero-backend, zero-API key, dan dilarang keras mencantumkan NIM, NIK, nomor HP, atau alamat jalan di kode sumber.
- **Maintainability:** Pemisahan ketat antara data CV (`src/data/cvData.ts`) dan komponen antarmuka (`src/components/`).

### Di Luar Cakupan (Out of Scope)
- Sistem autentikasi/*login* pengguna (website harus langsung terbuka untuk publik).
- *Backend server*, *database* (PostgreSQL/MySQL), atau CMS berbasis *cloud*.
- Formulir kontak yang mengirim email melalui API pihak ketiga berbayar.

---

## 3. Core Features

### 3.1 Kinetic Navigation & Hero Profile (`Navbar` & `Hero`)
- **Fixed Glass Header:** Logo tipografi `HIDVI°`, *status pill* berdenyut hijau (`● TELECOM & NETWORK ENGINEER`), dan tautan navigasi dengan garis bawah animasi oranye (`#ff5a1f`). Pada layar *mobile*, tersedia tombol *hamburger* animasi silang.
- **Hero Stage (`100vh`):**
  - Baris atas: Metadata lokasi (`Based in Semarang, Indonesia`) dan edisi (`Digital CV / Vol. 26`).
  - Tengah-Bawah: Tipografi raksasa responsif (`Hi, i'm HIDVI`) dengan gradien metalik (`#5a5e66` ke `#e8e2d5`) dan aksen oranye (`#ff8a4c` ke `#c2410c`).
  - Kartu Profil Ringkas: Foto profil (`/images/profile.webp`) berbingkai geometris dengan *fallback* inisial `HH`, deskripsi singkat peran, indikator *Scroll*, dan tombol CTA gradien oranye menuju `#contact`.

### 3.2 Dual-Row Infinite Tech & Telecom Marquee (`TechMarquee`)
- Dua baris kartu logo teknologi bergerak berlawanan arah secara kontinu (*infinite seamless loop*) dengan efek pudar di tepi kiri dan kanan (`mask-image` linear gradient).
- **Baris 1 (Networking, Infra & OS):** Cisco, Linux, Docker, Wireshark, Grafana, Ubuntu, VMware.
- **Baris 2 (Software, Cloud & AI):** Python, React, TypeScript, Go, FastAPI, Tailwind CSS, Git, Google Cloud.

### 3.3 Scroll-Linked About Me (`AboutSection`)
- Heading besar `ABOUT ME` dengan gradien metalik.
- Paragraf narasi yang setiap karakternya bertransisi dari opasitas `0.15` ke `1.0` mengikuti posisi *scroll* pengguna.
- Tiga kolom angka pencapaian beraksen oranye: `D4` (*Telecom Engineering*), `6+` (*Technical Projects*), `6+` (*Industry Certifications*).

### 3.4 Sheet-Stacked Experience & Education (`ExperienceEducationSheet`)
- Menggunakan kontainer *sheet* berwarna krem hangat (`#ece7dd`) dengan sudut atas membulat besar (`rounded-t-[40px] md:rounded-t-[60px]`) dan teks gelap (`#1a1714`).
- Menampilkan daftar bernomor besar (`01`, `02`, `03`) yang angkanya berubah menjadi oranye (`#ff5a1f`) saat di-*hover*:
  - **01 — IT Support Intern (IT Operations Division)** | PT. Indosat Ooredoo Hutchison Semarang (`Feb 2026 – Agu 2026`).
  - **02 — Sarjana Terapan (D4) Teknik Telekomunikasi** | Politeknik Negeri Semarang (`2023 – Sekarang`).
  - **03 — Slot Pengalaman Organisasi / Kepanitiaan** (siap diisi dari profil LinkedIn di `cvData.ts`).

### 3.5 Sticky Stacking Projects & Case Study Modal (`StickyProjects`)
- Seksi gelap (`#0c0c0c`) yang menumpuk di atas *sheet* krem (`-mt-12 rounded-t-[40px] md:rounded-t-[60px]`).
- Kartu proyek menggunakan `position: sticky` dengan efek penyusutan skala halus (`scale`) saat kartu berikutnya menggulir ke atasnya.
- Dilengkapi filter kategori (`All`, `Networking & Wireless`, `Web & Systems`, `AI & IoT`) dan tombol **Inspect Details** yang membuka modal studi kasus (*Problem, Solution, Impact, Tech Stack*).

### 3.6 Interactive Skills Matrix (`SkillsSheet`)
- *Sheet* krem kedua (`#ece7dd`) yang mengadaptasi gaya seksi *Explore*.
- Dilengkapi deretan tombol *pill* filter (`All`, `Telecom & RF`, `Network Ops`, `Software & Web`, `AI & IoT`, `Soft Skills`) yang menyaring kartu keahlian secara instan tanpa *reload*.

### 3.7 Split-Screen Certificates Archive (`CertificatesArchive`)
- Tata letak dua kolom pada latar gelap (`#0c0c0c`):
  - **Kolom Kiri (35%):** Visual kartu/lencana sertifikat dengan transisi *blur-to-sharp* saat berganti item, serta penghitung progres (`01 / 06`).
  - **Kolom Kanan (65%):** Daftar interaktif seluruh sertifikat dan prestasi. Berpindah otomatis setiap `4 detik` (berhenti saat kursor diarahkan/*hover*) atau langsung aktif saat diklik untuk membuka modal detail kompetensi.

### 3.8 Editorial Contact Footer (`ContactFooter`)
- Tipografi raksasa `LET'S BUILD SOMETHING ↗` yang mengarah ke `mailto:`.
- Tombol **Copy Email** satu klik dengan notifikasi konfirmasi `"Email Copied!"`.
- Tautan eksternal aman (`LinkedIn`, `GitHub`) dan tombol `Back to top ↑`.

---

## 4. User Flow

### A. Eksplorasi Profil & Karya (Pengunjung / Dosen)
1. Pengunjung membuka URL `.vercel.app`; halaman langsung dimuat dengan animasi *hero reveal* dan tekstur *subtle film grain*.
2. Pengunjung menggulir ke bawah: melewati *Dual-Row Marquee* teknologi, membaca narasi *About Me* yang menyala per karakter, hingga masuk ke *sheet* krem *Experience & Education*.
3. Pada seksi *Projects*, kartu-kartu proyek menumpuk secara *sticky*; pengunjung memfilter kategori atau menekan tombol **Inspect Details** untuk membaca detail teknis proyek di dalam modal.

### B. Evaluasi Keahlian & Sertifikasi
1. Pengunjung memilih *pill* kategori pada *Skills Matrix* untuk melihat pengelompokan *Hard Skills* dan *Soft Skills*.
2. Pengunjung mengklik salah satu item pada *Certificates Archive* untuk melihat detail penerbit, tahun, dan kompetensi yang divalidasi.

### C. Menghubungi Pemilik CV
1. Pengunjung menekan tombol **Contact Me** di *Hero* atau tautan **Contact** di *Navbar*.
2. Pengunjung menekan tombol **Copy Email** untuk menyalin alamat email ke *clipboard* atau membuka profil LinkedIn/GitHub pada tab baru.

---

## 5. Architecture & Directory Structure

### Gambaran Sistem
Aplikasi berjalan sepenuhnya di sisi klien (*Client-Side SPA*) yang dikompilasi menjadi aset statis (`HTML`, `CSS`, `JS`) oleh Vite dan di-hosting melalui CDN global Vercel.

```text
personal-digital-cv/
├── public/
│   ├── images/
│   │   └── profile.webp              # Foto profil utama (dengan fallback otomatis)
│   └── favicon.svg                   # Ikon tab browser custom
├── src/
│   ├── components/
│   │   ├── Navbar.tsx                # Fixed header + mobile menu drawer
│   │   ├── Hero.tsx                  # Kinetic hero + avatar + status pill
│   │   ├── TechMarquee.tsx           # Dual-row infinite logo marquee
│   │   ├── AboutSection.tsx          # Character-by-character scroll reveal
│   │   ├── ExperienceEducation.tsx   # Cream sheet numbered list (01-03)
│   │   ├── StickyProjects.tsx        # Sticky stacking cards + filter + modal
│   │   ├── SkillsMatrix.tsx          # Cream sheet interactive pill filter
│   │   ├── CertificatesArchive.tsx   # Split-screen interactive archive + modal
│   │   └── ContactFooter.tsx         # Mega typography footer + copy email
│   ├── data/
│   │   └── cvData.ts                 # Single source of truth seluruh konten CV
│   ├── types/
│   │   └── cv.ts                     # Definisi interface TypeScript
│   ├── App.tsx                       # Orkestrasi layout & state modal
│   ├── main.tsx                      # Entry point React
│   └── index.css                     # Custom CSS (grain, gradients, marquee)
├── index.html                        # Google Fonts (Kanit) & SEO meta tags
├── package.json
├── tailwind.config.js                # Token warna (ink, paper, mist, ember)
├── PRD.md                            # Dokumen spesifikasi ini
└── README.md                         # Dokumentasi proyek wajib untuk GitHub
```

---

## 6. Data Schema (`src/data/cvData.ts`)

Karena aplikasi bersifat *front-end* murni tanpa *database*, skema data diimplementasikan sebagai objek TypeScript bertipe ketat di `src/data/cvData.ts` sebagai pengganti tabel database:

### `profileData`
| Field | Tipe | Konten Default |
| :--- | :--- | :--- |
| `brandName` | `string` | `"HIDVI"` |
| `fullName` | `string` | `"Hidvicaesar Ayangfaana Hafidz"` |
| `roleBadge` | `string` | `"Telecom & Network Engineer"` |
| `location` | `string` | `"Semarang, Indonesia"` |
| `headlineSub` | `string` | `"Mahasiswa D4 Teknik Telekomunikasi yang membangun sistem jaringan nirkabel, otomasi NOC, dan antarmuka web modern."` |
| `avatarUrl` | `string` | `"/images/profile.webp"` |
| `email` | `string` | `"hidvicaesar1847@gmail.com"` *(ganti dengan email aktif)* |
| `linkedinUrl` | `string` | `"https://www.linkedin.com/in/hidvicaesar"` |
| `githubUrl` | `string` | `"https://github.com/hidvicaesar"` *(ganti username)* |

### `experienceEducationList` (`ExperienceEduItem[]`)
| Field | Tipe | Keterangan |
| :--- | :--- | :--- |
| `number` | `string` | Nomor urut dua digit (`"01"`, `"02"`, `"03"`) |
| `type` | `'Experience' \| 'Education'` | Penanda kategori entri |
| `title` | `string` | Jabatan magang atau jenjang pendidikan |
| `organization` | `string` | Nama perusahaan (`PT. Indosat Ooredoo Hutchison`) atau kampus (`Politeknik Negeri Semarang`) |
| `period` | `string` | Rentang waktu (`"Feb 2026 – Agu 2026"`, `"2023 – Sekarang"`) |
| `description` | `string` | Ringkasan pencapaian teknis atau fokus studi |

### `projectsList` (`ProjectItem[]`)
Memuat 6 proyek utama dengan *field* `number`, `title`, `category` (`'Networking & Wireless' | 'Web & Systems' | 'AI & IoT'`), `year`, `tags[]`, `summary`, `problem`, `solution`, dan `impact`:
1. **01 — WLAN 2.4 & 5 GHz Spectrum Analysis** (`Networking & Wireless`, 2026) — Analisis spektrum dan interferensi kanal menggunakan Ruckus R550.
2. **02 — Real-Time NOC Monitoring Dashboard** (`Web & Systems`, 2026) — Dashboard pemantauan infrastruktur jaringan terintegrasi Zabbix API, React, FastAPI, dan Docker.
3. **03 — Enterprise Cisco vWLC PoC** (`Networking & Wireless`, 2026) — Implementasi pengendali nirkabel terpusat menggunakan Cisco vWLC, Catalyst 2960, dan Router 2811.
4. **04 — HemoGuard-Stunt Screening System** (`AI & IoT`, 2026) — Perangkat skrining non-invasif anemia maternal & risiko stunting (Finalis Nasional BRINathon IRIFair 2026).
5. **05 — IoT Smart Lab Vision Monitor** (`AI & IoT`, 2025) — Sistem deteksi otomatis pelanggaran aturan laboratorium berbasis YOLOv8/YOLOv11 dan HTTP.
6. **06 — Concurrent TCP Remote Execution** (`Web & Systems`, 2025) — Aplikasi client-server TCP konkuren berbasis Go (*Goroutines*) untuk eksekusi perintah jarak jauh.

### `skillsList` (`SkillItem[]`) & `certificatesList` (`CertificateItem[]`)
- **Skills:** Dikelompokkan ke dalam `Telecom & RF`, `Network Ops`, `Software & Web`, `AI & IoT`, dan `Soft Skills`.
- **Certificates (01–06):** Finalis Nasional BRINathon IRIFair 2026, Coding Camp 2026 Full-Stack Web Developer (DBS x Dicoding), DTS Fundamental of Associate Network Administrator, Google Cloud Arcade Facilitator (GCAF26), Cisco NetAcad (CCNA/Cybersecurity/Linux), dan Dicoding Python & SQL.

---

## 7. Tech Stack & Design Tokens

Proyek ini dibangun dengan *stack* yang dioptimalkan untuk pengerjaan agentic di Google Antigravity dan *zero-config deployment* di Vercel:

| Lapisan | Teknologi | Peran & Alasan Pemilihan |
| :--- | :--- | :--- |
| **Core Framework** | **React 18 + Vite + TypeScript** | Memenuhi standar HTML5, CSS3, dan JS modern; modular per komponen sehingga agen AI tidak memotong kode; terdeteksi otomatis oleh Vercel. |
| **Styling Engine** | **Tailwind CSS v3** | Utilitas responsif presisi tinggi dengan token warna kustom (`ink`, `paper`, `mist`, `ember`). |
| **Animation Engine** | **Motion (`motion/react`)** | Menggantikan `motion.js` vanilla dari referensi dengan hook React yang stabil (`useScroll`, `useTransform`, `whileInView`) tanpa konflik DOM. |
| **Iconography** | **Lucide React** | Ikon vektor tajam dan ringan untuk indikator navigasi, modal, dan aksi interaktif. |
| **Typography** | **Google Fonts (`Kanit`)** | Bobot `300` hingga `900` untuk mempertahankan karakter visual *bold condensed* yang sama persis dengan referensi. |

### Token Desain Tailwind (`tailwind.config.js`)
- `ink`: `#0c0c0c` (Latar gelap utama)
- `ink-soft`: `#141416` (Permukaan kartu gelap)
- `paper`: `#ece7dd` (Latar krem hangat untuk seksi *Experience/Education* & *Skills*)
- `paper-ink`: `#1a1714` (Teks utama di atas latar krem)
- `mist`: `#d7e2ea` (Teks utama di atas latar gelap)
- `ember`: `#ff5a1f` (Aksen sinyal utama)
- `ember-deep`: `#c2410c` (Aksen gradien sekunder)

---

## 8. Prinsip Implementasi & Kriteria Selesai (Acceptance Criteria)

1. **Perbaikan Bug Referensi:** Jangan menyalin *typo* CSS `- { box-sizing: border-box; }` maupun skrip `cdn.tailwindcss.com` dari kode referensi; gunakan instalasi Tailwind CSS lokal via Vite.
2. **Graceful Image Fallback:** Jika file `/public/images/profile.webp` belum dimasukkan pengguna, komponen foto profil otomatis merender *avatar* geometris berinisial `HH` tanpa ikon gambar rusak (*broken image*).
3. **Zero Sensitive Data:** Verifikasi seluruh file sebelum *commit* agar tidak mengandung NIM, NIK, nomor telepon, atau alamat rumah lengkap.
4. **Build & Deployment Ready:** Perintah `npm run build` berjalan sukses tanpa *error* TypeScript, dan file `README.md` tersedia di *root* repositori GitHub **Public** berisi deskripsi proyek, fitur utama, *tech stack*, serta panduan menjalankan aplikasi secara lokal.