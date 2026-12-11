import type {
  AboutData,
  CertificateItem,
  ExperienceEduItem,
  NavLinkItem,
  ProfileData,
  ProjectFilter,
  ProjectItem,
  SkillFilter,
  SkillItem,
  TechMarqueeItem,
} from '../types/cv';

export const navLinks: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education & Experience', href: '#education&experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export const profileData: ProfileData = {
  brandName: 'HIDVICAESAR',
  fullName: 'Hidvicaesar Ayangfaana Hafidz',
  initials: 'HH',
  roleBadge: 'Telecom & Network Engineer',
  edition: 'Digital CV / Vol. 26',
  location: 'Semarang, Indonesia',
  headlineSub:
    'Mahasiswa D4 Teknik Telekomunikasi yang membangun sistem jaringan nirkabel, otomasi NOC, dan antarmuka web modern.',
  avatarUrl: '/images/profile.webp',
  email: 'hidvicaesar1847@gmail.com',
  instagramUrl: 'https://www.instagram.com/hidvicaesar/',
  linkedinUrl: 'https://www.linkedin.com/in/hidvicaesar',
  githubUrl: 'https://github.com/hidvicaesar',
};

export const techMarqueeRowOne: TechMarqueeItem[] = [
  { name: 'Cisco', category: 'Networking' },
  { name: 'Linux', category: 'Operating System' },
  { name: 'Docker', category: 'Containerization' },
  { name: 'Wireshark', category: 'Packet Analysis' },
  { name: 'Grafana', category: 'Observability' },
  { name: 'Ubuntu', category: 'Server OS' },
  { name: 'VMware', category: 'Virtualization' },
];

export const techMarqueeRowTwo: TechMarqueeItem[] = [
  { name: 'Python', category: 'Backend & AI' },
  { name: 'React', category: 'Frontend UI' },
  { name: 'TypeScript', category: 'Type-Safe JS' },
  { name: 'Go', category: 'Systems & Concurrency' },
  { name: 'FastAPI', category: 'API Framework' },
  { name: 'Tailwind CSS', category: 'Design System' },
  { name: 'Git', category: 'Version Control' },
  { name: 'Google Cloud', category: 'Cloud Platform' },
];

export const aboutData: AboutData = {
  eyebrow: 'Profile Narrative',
  heading: 'ABOUT ME',
  narrative:
    'Saya adalah mahasiswa Sarjana Terapan (D4) Teknik Telekomunikasi di Politeknik Negeri Semarang yang memadukan fondasi rekayasa jaringan telekomunikasi, optimasi spektrum nirkabel, dan pengembangan perangkat lunak modern. Saya terbiasa menerjemahkan tantangan infrastruktur jaringan menjadi solusi terukur—mulai dari analisis WLAN enterprise, otomasi monitoring NOC berbasis API dan kontainer, hingga integrasi AI & IoT untuk berdampak nyata.',
  stats: [
    {
      value: 'D4',
      label: 'Telecom Engineering',
      detail: 'Politeknik Negeri Semarang',
    },
    {
      value: '6+',
      label: 'Technical Projects',
      detail: 'Wireless, NOC, Web & AIoT',
    },
    {
      value: '6+',
      label: 'Industry Certifications',
      detail: 'Cisco, Google Cloud & DTS',
    },
  ],
};

export const experienceEducationList: ExperienceEduItem[] = [
  {
    number: '01',
    type: 'Education',
    title: 'Sarjana Terapan (D4) Teknik Telekomunikasi',
    organization: 'Politeknik Negeri Semarang',
    period: '2023 – Sekarang',
    location: 'Semarang, Indonesia',
    description:
      'Menempuh pendidikan vokasi terapan dengan penekanan pada manajemen jaringan telekomunikasi, komunikasi nirkabel & RF, pemrograman jaringan, sistem tertanam IoT, serta aplikasi web modern.',
    highlights: [
      'Praktikum intensif konfigurasi Cisco Enterprise, WLAN, routing/switching, dan analisis paket.',
      'Pengembangan proyek terapan lintas disiplin: NOC dashboard, computer vision IoT, dan sistem skrining kesehatan.',
      'Aktif mengikuti riset terapan dan kompetisi inovasi teknologi tingkat nasional.',
    ],
  },
  {
    number: '02',
    type: 'Experience',
    title: 'IT Support Intern (IT Operations Division)',
    organization: 'PT. Indosat Ooredoo Hutchison',
    period: 'Feb 2026 – Agu 2026',
    location: 'Semarang, Indonesia',
    description:
      'Mendukung operasional infrastruktur TI harian, pemeliharaan konektivitas jaringan enterprise, serta eskalasi dan dokumentasi insiden teknis bersama tim IT Operations.',
    highlights: [
      'Troubleshooting jaringan LAN/WLAN, perangkat kerja, dan layanan operasional internal.',
      'Pemantauan kesehatan perangkat serta pelaporan insiden secara terstruktur sesuai SLA.',
      'Kolaborasi lintas divisi dalam dokumentasi aset dan peningkatan efisiensi dukungan TI.',
    ],
  },
  {
    number: '03',
    type: 'Experience',
    title: 'Kontributor Riset & Organisasi Kemahasiswaan',
    organization: 'Komunitas Riset & Himpunan Teknik Telekomunikasi',
    period: '2024 – Sekarang',
    location: 'Politeknik Negeri Semarang',
    description:
      'Berperan aktif dalam kolaborasi tim riset mahasiswa, kepanitiaan kegiatan teknis, dan sesi berbagi pengetahuan seputar jaringan komputer serta pengembangan perangkat lunak (siap disinkronkan dengan detail LinkedIn).',
    highlights: [
      'Koordinasi teknis tim lintas keahlian untuk pengembangan prototipe kompetisi nasional.',
      'Pendampingan praktik dasar jaringan dan pemrograman bagi rekan mahasiswa.',
      'Pengelolaan dokumentasi teknis proyek dan jadwal deliverable tim.',
    ],
  },
];

export const projectCategories: ProjectFilter[] = [
  'All',
  'Networking & Wireless',
  'Web & Systems',
  'AI & IoT',
];

export const projectsList: ProjectItem[] = [
  {
    number: '01',
    title: 'WLAN 2.4 & 5 GHz Spectrum Analysis',
    category: 'Networking & Wireless',
    year: '2026',
    tags: ['Ruckus R550', 'RF Spectrum', '2.4/5 GHz', 'WLAN Optimization', 'Site Survey'],
    summary:
      'Analisis spektrum radio dan interferensi kanal pada pita frekuensi 2.4 GHz dan 5 GHz menggunakan Access Point enterprise Ruckus R550.',
    problem:
      'Kepadatan perangkat klien dan tumpang tindih kanal (co-channel & adjacent-channel interference) sering menurunkan throughput, meningkatkan latency, serta memicu paket drop di lingkungan indoor multi-ruangan.',
    solution:
      'Melakukan pengukuran spektrum, pemetaan RSSI/SNR, dan evaluasi channel utilization pada Ruckus R550 untuk menyusun rencana alokasi kanal non-overlapping, penyesuaian transmit power, dan band steering ke 5 GHz.',
    impact:
      'Menghasilkan rekomendasi konfigurasi kanal WLAN yang lebih stabil dengan penurunan interferensi signifikan serta peningkatan konsistensi throughput klien.',
  },
  {
    number: '02',
    title: 'Real-Time NOC Monitoring Dashboard',
    category: 'Web & Systems',
    year: '2026',
    tags: ['Zabbix API', 'React', 'FastAPI', 'Docker', 'Network Ops'],
    summary:
      'Dashboard pemantauan infrastruktur jaringan secara real-time yang terintegrasi dengan Zabbix API menggunakan arsitektur React, FastAPI, dan Docker.',
    problem:
      'Antarmuka bawaan sistem monitoring sering kali terlalu padat bagi operator NOC tingkat awal untuk memindai status perangkat kritis, alert aktif, dan metrik utama secara cepat.',
    solution:
      'Membangun lapisan agregasi backend berbasis FastAPI yang mengambil telemetri dari Zabbix JSON-RPC API dan menyajikannya melalui dashboard React modern yang dikemas dalam Docker agar mudah dideploy.',
    impact:
      'Mempercepat visibilitas gangguan jaringan melalui tampilan status host, severity alert, dan tren metrik terpusat dalam satu layar operasional.',
  },
  {
    number: '03',
    title: 'Enterprise Cisco vWLC PoC',
    category: 'Networking & Wireless',
    year: '2026',
    tags: ['Cisco vWLC', 'Catalyst 2960', 'Router 2811', 'CAPWAP', 'VLAN Trunking'],
    summary:
      'Implementasi Proof of Concept (PoC) pengendali nirkabel terpusat menggunakan Cisco vWLC, Switch Catalyst 2960, dan Router 2811.',
    problem:
      'Pengelolaan Access Point secara otonom (standalone) sulit diskalakan pada jaringan kampus atau enterprise karena kebijakan SSID, VLAN, dan keamanan harus dikonfigurasi satu per satu.',
    solution:
      'Merancang topologi terpusat dengan Cisco Virtual Wireless LAN Controller (vWLC), segmentasi VLAN dan trunking pada Catalyst 2960, serta inter-VLAN routing dan DHCP Option 43 pada Cisco Router 2811.',
    impact:
      'Membuktikan kesiapan arsitektur manajemen nirkabel terpusat yang memudahkan provisioning AP baru, isolasi trafik pengguna, dan kontrol keamanan jaringan.',
  },
  {
    number: '04',
    title: 'HemoGuard-Stunt Screening System',
    category: 'AI & IoT',
    year: '2026',
    tags: ['AI Healthcare', 'IoT Sensor', 'Non-Invasive', 'Edge Analytics', 'BRINathon'],
    summary:
      'Perangkat skrining non-invasif anemia maternal dan deteksi dini risiko stunting yang lolos sebagai Finalis Nasional BRINathon IRIFair 2026.',
    badge: 'Finalis Nasional BRINathon IRIFair 2026',
    problem:
      'Skrining anemia ibu hamil di fasilitas kesehatan tingkat pertama masih bergantung pada metode invasif atau pemeriksaan laboratorium yang memakan waktu dan kurang terjangkau di daerah terpencil.',
    solution:
      'Mengembangkan prototipe sistem skrining non-invasif berbasis akuisisi sinyal sensor IoT yang dipadukan dengan pemodelan AI untuk mengestimasi indikator anemia maternal dan memetakan risiko stunting sejak dini.',
    impact:
      'Diakui sebagai Finalis Nasional BRINathon IRIFair 2026 sebagai inovasi teknologi kesehatan preventif yang portabel, cepat, dan ramah pengguna.',
  },
  {
    number: '05',
    title: 'IoT Smart Lab Vision Monitor',
    category: 'AI & IoT',
    year: '2025',
    tags: ['YOLOv8', 'YOLOv11', 'Computer Vision', 'Python', 'HTTP Integration'],
    summary:
      'Sistem deteksi otomatis pelanggaran aturan laboratorium berbasis computer vision YOLOv8/YOLOv11 dengan pelaporan status via protokol HTTP.',
    problem:
      'Pengawasan kepatuhan standar keselamatan dan tata tertib laboratorium secara manual tidak selalu efektif saat ruang praktikum digunakan secara intensif.',
    solution:
      'Melatih dan menerapkan pipeline inferensi objek menggunakan YOLOv8/YOLOv11 untuk mendeteksi pelanggaran aturan secara real-time, lalu mengirimkan log peristiwa dan peringatan otomatis melalui endpoint HTTP.',
    impact:
      'Menghadirkan mekanisme pemantauan laboratorium otomatis yang membantu teknisi dan dosen menjaga kedisiplinan serta keselamatan kerja di ruang praktik.',
  },
  {
    number: '06',
    title: 'Concurrent TCP Remote Execution',
    category: 'Web & Systems',
    year: '2025',
    tags: ['Go', 'Goroutines', 'TCP Socket', 'Client-Server', 'Concurrency'],
    summary:
      'Aplikasi client-server TCP konkuren berbasis bahasa Go (Goroutines) untuk mengeksekusi perintah jarak jauh secara paralel dan aman.',
    problem:
      'Eksekusi perintah diagnostik pada beberapa sesi jaringan secara berurutan menimbulkan bottleneck dan memperlambat pengelolaan banyak klien secara bersamaan.',
    solution:
      'Membangun server TCP ringan menggunakan Go dengan arsitektur goroutine per koneksi, framing pesan terstruktur, penanganan timeout, serta streaming keluaran eksekusi kembali ke klien.',
    impact:
      'Mampu menangani banyak koneksi simultan dengan penggunaan memori rendah dan latensi respons yang konsisten untuk skenario otomasi jarak jauh.',
  },
];

export const skillCategories: SkillFilter[] = [
  'All',
  'Telecom & RF',
  'Network Ops',
  'Software & Web',
  'AI & IoT',
  'Soft Skills',
];

export const skillsList: SkillItem[] = [
  {
    id: 'wlan-rf',
    name: 'WLAN & RF Spectrum Analysis',
    category: 'Telecom & RF',
    kind: 'Hard Skill',
    level: 'Advanced',
    summary:
      'Perencanaan kanal 2.4/5 GHz, mitigasi interferensi, site survey nirkabel, dan optimasi Access Point enterprise.',
    tools: ['Ruckus R550', 'Cisco vWLC', 'RSSI/SNR Tuning', 'CAPWAP'],
  },
  {
    id: 'telecom-architecture',
    name: 'Telecom Network Architecture',
    category: 'Telecom & RF',
    kind: 'Hard Skill',
    level: 'Proficient',
    summary:
      'Perancangan topologi jaringan akses, transmisi data, dan manajemen jaringan telekomunikasi terstruktur.',
    tools: ['Routing & Switching', 'VLAN', 'Subnetting', 'QoS'],
  },
  {
    id: 'noc-monitoring',
    name: 'NOC Monitoring & Observability',
    category: 'Network Ops',
    kind: 'Hard Skill',
    level: 'Advanced',
    summary:
      'Integrasi telemetri jaringan, pemantauan ketersediaan host, dan analisis paket untuk deteksi dini gangguan.',
    tools: ['Zabbix API', 'Grafana', 'Wireshark', 'SNMP'],
  },
  {
    id: 'linux-infra',
    name: 'Linux Server & Container Ops',
    category: 'Network Ops',
    kind: 'Hard Skill',
    level: 'Proficient',
    summary:
      'Administrasi sistem Linux, virtualisasi laboratorium jaringan, serta pengemasan layanan menggunakan kontainer.',
    tools: ['Ubuntu', 'Linux CLI', 'Docker', 'VMware'],
  },
  {
    id: 'cisco-enterprise',
    name: 'Cisco Enterprise Networking',
    category: 'Network Ops',
    kind: 'Hard Skill',
    level: 'Proficient',
    summary:
      'Konfigurasi switch dan router enterprise, inter-VLAN routing, ACL dasar, dan integrasi controller nirkabel.',
    tools: ['Catalyst 2960', 'Router 2811', 'Cisco IOS', 'Packet Tracer'],
  },
  {
    id: 'frontend-web',
    name: 'Modern Frontend Engineering',
    category: 'Software & Web',
    kind: 'Hard Skill',
    level: 'Advanced',
    summary:
      'Membangun antarmuka web responsif, interaktif, dan bertipe ketat untuk dashboard operasional maupun identitas digital.',
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'backend-systems',
    name: 'Backend API & Network Programming',
    category: 'Software & Web',
    kind: 'Hard Skill',
    level: 'Proficient',
    summary:
      'Pengembangan REST API cepat, layanan konkuren TCP socket, serta kolaborasi kode dan deployment cloud.',
    tools: ['Python', 'FastAPI', 'Go', 'Git', 'Google Cloud'],
  },
  {
    id: 'computer-vision',
    name: 'Computer Vision & Applied AI',
    category: 'AI & IoT',
    kind: 'Hard Skill',
    level: 'Proficient',
    summary:
      'Pelatihan dan inferensi model deteksi objek real-time untuk otomatisasi pengawasan serta skrining cerdas.',
    tools: ['YOLOv8', 'YOLOv11', 'Python', 'OpenCV'],
  },
  {
    id: 'iot-integration',
    name: 'IoT Prototyping & Telemetry',
    category: 'AI & IoT',
    kind: 'Hard Skill',
    level: 'Proficient',
    summary:
      'Integrasi sensor perangkat keras dengan pengiriman data HTTP/jaringan menuju antarmuka pemantauan.',
    tools: ['HTTP Telemetry', 'Embedded Sensors', 'Edge Processing'],
  },
  {
    id: 'troubleshooting',
    name: 'Structured Root-Cause Analysis',
    category: 'Soft Skills',
    kind: 'Soft Skill',
    level: 'Advanced',
    summary:
      'Mengurai gangguan kompleks secara sistematis dari lapisan fisik hingga aplikasi berdasarkan bukti log dan metrik.',
    tools: ['Incident Triage', 'OSI Layer Debugging', 'Documentation'],
  },
  {
    id: 'collaboration',
    name: 'Cross-Disciplinary Collaboration',
    category: 'Soft Skills',
    kind: 'Soft Skill',
    level: 'Advanced',
    summary:
      'Bekerja efektif lintas peran—antara tim jaringan, perangkat lunak, riset kesehatan, dan operasional enterprise.',
    tools: ['Team Coordination', 'Technical Presentation', 'Agile Delivery'],
  },
  {
    id: 'adaptability',
    name: 'Fast Technical Adaptability',
    category: 'Soft Skills',
    kind: 'Soft Skill',
    level: 'Advanced',
    summary:
      'Cepat menyerap teknologi baru dari dokumentasi resmi, sertifikasi industri, hingga eksperimen langsung di lab.',
    tools: ['Self-Directed Learning', 'PoC Execution', 'Knowledge Sharing'],
  },
];

export const certificatesList: CertificateItem[] = [
  {
    id: 'brinathon-2026',
    number: '01',
    title: 'Finalis Nasional BRINathon IRIFair 2026',
    issuer: 'Badan Riset dan Inovasi Nasional (BRIN)',
    year: '2026',
    category: 'National Innovation',
    badgeLabel: 'NATIONAL FINALIST',
    imageUrl: '/images/certificates/cert-01.webp',
    summary:
      'Terpilih sebagai Finalis Nasional pada ajang inovasi riset BRINathon IRIFair 2026 melalui proyek HemoGuard-Stunt Screening System.',
    competencies: [
      'Inovasi AI & IoT Kesehatan',
      'Perancangan Prototipe Non-Invasif',
      'Presentasi & Validasi Riset Nasional',
    ],
    credentialNote: 'Penghargaan kompetisi inovasi tingkat nasional — BRINathon IRIFair 2026.',
  },
  {
    id: 'coding-camp-2026',
    number: '02',
    title: 'Coding Camp 2026 — Full-Stack Web Developer',
    issuer: 'DBS Foundation x Dicoding',
    year: '2026',
    category: 'Software Engineering',
    badgeLabel: 'FULL-STACK TRACK',
    imageUrl: '/images/certificates/cert-02.webp',
    summary:
      'Program pelatihan intensif pengembangan aplikasi web end-to-end mencakup arsitektur front-end modern, RESTful back-end, dan praktik rekayasa perangkat lunak.',
    competencies: [
      'Modern Front-End Architecture',
      'REST API & Back-End Integration',
      'Clean Code & Collaborative Git Workflow',
    ],
    credentialNote: 'Program beasiswa pengembangan talenta digital DBS Foundation x Dicoding.',
  },
  {
    id: 'dts-network-admin',
    number: '03',
    title: 'DTS Fundamental of Associate Network Administrator',
    issuer: 'Digital Talent Scholarship (Kominfo)',
    year: '2025',
    category: 'Network Administration',
    badgeLabel: 'DTS CERTIFIED',
    imageUrl: '/images/certificates/cert-03.webp',
    summary:
      'Pelatihan kompetensi inti administrasi jaringan meliputi pengalamatan IP, subnetting, routing-switching dasar, dan troubleshooting konektivitas.',
    competencies: [
      'IP Addressing & Subnetting',
      'Switching & Basic Routing',
      'Network Troubleshooting Fundamentals',
    ],
    credentialNote: 'Sertifikasi pelatihan nasional Digital Talent Scholarship.',
  },
  {
    id: 'gcaf-2026',
    number: '04',
    title: 'Google Cloud Arcade Facilitator (GCAF26)',
    issuer: 'Google Cloud',
    year: '2026',
    category: 'Cloud Infrastructure',
    badgeLabel: 'GOOGLE CLOUD',
    imageUrl: '/images/certificates/cert-04.webp',
    summary:
      'Berpartisipasi aktif dalam ekosistem pembelajaran hands-on lab Google Cloud mencakup komputasi awan, jaringan cloud, kontainer, dan automasi.',
    competencies: [
      'Cloud Infrastructure & VPC Networking',
      'Container & Serverless Deployment',
      'Community Facilitation & Cloud Labs',
    ],
    credentialNote: 'Google Cloud Skills Boost — Arcade Facilitator Cohort 2026.',
  },
  {
    id: 'cisco-netacad',
    number: '05',
    title: 'Cisco NetAcad (CCNA / Cybersecurity / Linux)',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    category: 'Enterprise Networking',
    badgeLabel: 'CISCO NETACAD',
    imageUrl: '/images/certificates/cert-05.webp',
    summary:
      'Rangkaian pembelajaran dan sertifikasi Cisco Networking Academy yang memvalidasi penguasaan jaringan enterprise, prinsip keamanan siber, dan administrasi Linux.',
    competencies: [
      'CCNA Switching, Routing & Wireless',
      'Introduction to Cybersecurity Defense',
      'Linux Essentials & Command-Line Ops',
    ],
    credentialNote: 'Kurikulum resmi Cisco Networking Academy.',
  },
  {
    id: 'dicoding-python-sql',
    number: '06',
    title: 'Python & SQL Programming Foundations',
    issuer: 'Dicoding Indonesia',
    year: '2024',
    category: 'Data & Programming',
    badgeLabel: 'PYTHON & SQL',
    imageUrl: '/images/certificates/cert-06.webp',
    summary:
      'Penguasaan dasar pemrograman Python untuk otomasi dan pengolahan data serta perancangan kueri SQL terstruktur untuk manajemen basis data relasional.',
    competencies: [
      'Python Scripting & OOP Basics',
      'Relational Database & SQL Queries',
      'Data Processing & Automation Logic',
    ],
    credentialNote: 'Sertifikasi kelulusan kelas terverifikasi Dicoding Indonesia.',
  },
];
