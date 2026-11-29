export const personalInfo = {
  name: "Ardi Rizqiansyah",
  role: "Fullstack Web Developer",
  status: "Open for Opportunities",
  location: "Indonesia",
  experienceYears: new Date().getFullYear() - 2021,
  bio: "Saya seorang Fullstack Web Developer berpengalaman dalam merancang dan mengembangkan solusi web yang andal, efisien, dan ramah pengguna. Berfokus pada arsitektur ekosistem PHP (Laravel), JavaScript (React.js), serta pengelolaan basis data relational.",
  photo: "/my_photo.png",
  cvLink: "/resume.pdf",
  socials: {
    github: "https://github.com/ArdiRizqiansyah",
    linkedin: "https://linkedin.com/in/ardi-rizqiansyah",
    email: "ardirizqiansyah@gmail.com",
    whatsapp: "https://wa.me/",
  }
};

export const skills = [
  // Frontend
  { name: "React.js", category: "Frontend", tagline: "UI Components & Single Page Apps", color: "#61DAFB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "JavaScript", category: "Frontend", tagline: "ES6+, Async/Await, Modern JS", color: "#F7DF1E", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg" },
  { name: "Tailwind CSS", category: "Frontend", tagline: "Utility-First CSS & Custom Design", color: "#06B6D4", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Bootstrap", category: "Frontend", tagline: "Responsive Layouts & Components", color: "#7952B3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" },
  { name: "HTML5", category: "Frontend", tagline: "Semantic Structure & Accessibility", color: "#E34F26", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-plain.svg" },
  { name: "CSS3", category: "Frontend", tagline: "Custom Animations, Flex & Grid", color: "#1572B6", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-plain.svg" },
  { name: "Sass", category: "Frontend", tagline: "SCSS Preprocessing & Modules", color: "#CC6699", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg" },
  { name: "jQuery", category: "Frontend", tagline: "DOM & Asynchronous Web Calls", color: "#0769AD", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg" },
  
  // Backend
  { name: "Laravel", category: "Backend", tagline: "MVC Architecture & RESTful APIs", color: "#FF2D20", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" },
  { name: "PHP", category: "Backend", tagline: "OOP Backend & Core Engine", color: "#777BB4", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
  { name: "CodeIgniter 3", category: "Backend", tagline: "Lightweight MVC PHP Framework", color: "#EF4223", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/codeigniter/codeigniter-plain.svg" },
  { name: "Payment Gateway", category: "Backend", tagline: "Midtrans, Xendit & E-Wallet API", color: "#10B981", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/openapi/openapi-original.svg" },
  { name: "RESTful API", category: "Backend", tagline: "JSON Endpoints & Integration", color: "#0284C7", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" },

  // Database & DevOps
  { name: "MySQL", category: "Database & Tools", tagline: "Relational Database & Queries", color: "#4479A1", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
  { name: "PostgreSQL", category: "Database & Tools", tagline: "Advanced RDBMS & Data Storage", color: "#4169E1", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-plain.svg" },
  { name: "Docker", category: "Database & Tools", tagline: "Containerization & Environment", color: "#2496ED", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  { name: "Git", category: "Database & Tools", tagline: "Version Control & Workflows", color: "#F05032", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-plain.svg" },
  { name: "GitHub", category: "Database & Tools", tagline: "Code Hosting & Collaboration", color: "#181717", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "VS Code", category: "Database & Tools", tagline: "IDE & Development Workspace", color: "#007ACC", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
];

export const experiences = [
  {
    id: 1,
    role: "Freelance Full Stack Programmer",
    company: "Spinotek",
    period: "Sep 2025 - Sekarang",
    description: "Merancang dan merintis arsitektur sistem informasi web kustom, sistem manajemen enterprise, serta integrasi RESTful API berkinerja tinggi untuk berbagai kebutuhan klien.",
    technologies: ["Laravel", "React.js", "Tailwind CSS", "MySQL", "RESTful API", "Git"],
    logo: "/experience/spinotek.png",
    highlights: [
      "Mengembangkan modul aplikasi web kustom skala enterprise berbasis Laravel & React.js.",
      "Merancang integrasi RESTful API dan arsitektur basis data MySQL yang aman & efisien.",
      "Mengelola pemeliharaan sistem, pengujian fitur, serta optimasi performa sistem web."
    ]
  },
  {
    id: 2,
    role: "Full Stack Web Developer",
    company: "Digitaliz (Yayasan Hasnur Centre)",
    period: "Jan 2022 - Agu 2025",
    description: "Mengembangkan, memelihara, dan mengoptimalkan berbagai aplikasi web skala enterprise, portal pendidikan, serta sistem manajemen internal organisasi.",
    technologies: ["Laravel", "CodeIgniter 3", "Tailwind CSS", "Bootstrap", "MySQL", "jQuery", "Git", "Spatie Permission"],
    logo: "/experience/digitaliz.svg",
    highlights: [
      "Mengembangkan platform Guru Inovatif & Siswa Inovatif untuk edukasi digital berbasis web.",
      "Mengintegrasikan arsitektur database MySQL yang efisien dan aman.",
      "Mengelola deployment aplikasi menggunakan Git dan server staging."
    ]
  },
  {
    id: 3,
    role: "Magang Programmer MSIB Kemendikbud RISTEK",
    company: "Yayasan Hasnur Centre",
    period: "Agu 2021 - Des 2021",
    description: "Program magang berstandar industri Kemendikbudristek RISTEK. Berkolaborasi dalam tim pengembang fitur dan aplikasi web berbasis PHP & Laravel.",
    technologies: ["PHP", "Laravel", "Bootstrap", "JavaScript", "GitHub"],
    logo: "/experience/kampus_merdeka.ico",
    highlights: [
      "Mengimplementasikan modul sistem informasi dengan Laravel.",
      "Melakukan testing dan debugging komponen frontend & backend."
    ]
  }
];

export const projects = [
  {
    id: 21,
    title: "TNYI PCS (HRIS, Attendance & Payroll)",
    category: "Web Application",
    image: "/projects/pcs_tnyi.png",
    technologies: ["Laravel", "PostgreSQL", "Tailwind CSS", "Alpine.js"],
    link: "https://pcs.tnyi.co.id/",
    featured: true,
    description: "Platform HRIS terintegrasi (People, Culture, Strategy) dengan basis data PostgreSQL untuk pengelolaan absensi GPS & verifikasi wajah, payroll & slip gaji, database karyawan, cuti/reimbursement, serta pelacakan target OKR/KPI dalam satu dashboard."
  },
  {
    id: 20,
    title: "LMS Spinotek (E-Course & Learning Platform)",
    category: "Web Application",
    image: "/projects/lms_spinotek.png",
    technologies: ["Laravel", "Alpine.js", "Bootstrap", "Payment Gateway"],
    link: "https://lms.spinotek.com/",
    featured: true,
    description: "Platform Learning Management System (LMS) untuk pembelajaran dan pengembangan kompetensi melalui e-course video, e-book digital, webinar & workshop, serta manajemen event pelatihan dengan keranjang belanja dan pendaftaran terintegrasi."
  },
  {
    id: 19,
    title: "GreenVille D'Ammira Regency (Property Portal)",
    category: "Web Profile",
    image: "/projects/greenville.png",
    technologies: ["Laravel", "Livewire", "Tailwind CSS", "Leaflet.js"],
    link: "https://greenville.id/",
    featured: true,
    description: "Portal properti dan pemasaran kawasan perumahan GreenVille D'Ammira Regency di Indramayu. Dilengkapi katalog tipe rumah, peta lokasi interaktif Leaflet.js, master plan & status ketersediaan kavling real-time, video tour, dan e-brochure."
  },
  {
    id: 18,
    title: "SpinoPay (iPaymu Payment Gateway Hub)",
    category: "Web Application",
    image: "/projects/spinopay.png",
    technologies: ["Laravel", "Payment Gateway", "RESTful API", "Tailwind CSS"],
    link: "https://pay.spinotek.com/",
    featured: true,
    description: "Hub payment gateway terpusat berbasis Laravel untuk integrasi iPaymu di ekosistem aplikasi internal Spinotek. Mendukung manajemen channel & biaya admin, idempotency order anti-duplikasi, webhook HMAC-SHA256 dengan retry antrean, serta checkout kustom."
  },
  {
    id: 17,
    title: "TNYI CAPS (Culture Activation & Performance System)",
    category: "Web Application",
    image: "/projects/caps_tnyi.png",
    technologies: ["Laravel", "Tailwind CSS", "Alpine.js", "RESTful API"],
    link: "https://caps.tnyi.co.id/",
    featured: true,
    description: "Platform manajemen kinerja dan aktivasi budaya organisasi berbasis web untuk menyelaraskan KPI (Balanced Scorecard), KBI, proses perubahan bulanan, alur persetujuan bertingkat, serta leaderboard rekognisi secara real-time."
  },
  {
    id: 16,
    title: "Spinotek (Software House & AI Solutions)",
    category: "Web Profile",
    image: "/projects/spinotek.png",
    technologies: ["Laravel", "Tailwind CSS", "JavaScript"],
    link: "https://spinotek.com/",
    featured: true,
    description: "Website profil perusahaan dan layanan Spinotek (PT Spektrum Inovasi Teknologi) yang menampilkan jasa pembuatan website, aplikasi mobile, solusi AI, portofolio klien, serta fitur konsultasi dan penjadwalan meeting."
  },
  {
    id: 15,
    title: "MiniKasir (UMKM POS & Struk Digital)",
    category: "Web Application",
    image: "/projects/minikasir.png",
    technologies: ["React.js", "Tailwind CSS", "JavaScript", "Thermal Struk Print"],
    link: "https://minikasir.spinotek.com/",
    featured: true,
    description: "Aplikasi kasir digital berbasis React.js untuk UMKM. Membantu pencatatan inventaris produk, kelola transaksi arus kas outlet, grafik tren pendapatan, hingga cetak struk belanja secara langsung."
  },
  {
    id: 14,
    title: "Spinofy (POS & Cafe Ordering System)",
    category: "Web Application",
    image: "/projects/spinofy.png",
    technologies: ["Laravel", "React.js", "Tailwind CSS", "MySQL", "RESTful API"],
    link: "https://spinofy.id/",
    featured: true,
    description: "Sistem Kasir POS (Point of Sale) & Platform Pemesanan Digital Cafe/Resto berbasis web & mobile. Mencakup manajemen katalog menu, voucher loyalti, transaksi pesanan, dan laporan penjualan real-time."
  },
  {
    id: 13,
    title: "Board Spinotek (Kanban Task Management)",
    category: "Web Application",
    image: "/projects/spinotek_board.png",
    technologies: ["React.js", "Tailwind CSS", "JavaScript", "Drag & Drop"],
    link: "https://board.spinotek.com/",
    featured: true,
    description: "Platform Kanban Board interaktif berbasis React.js untuk pengorganisasian tugas, perencanaan strategis, serta penelusuran status alur kerja proyek secara real-time."
  },
  {
    id: 1,
    title: "Guru Inovatif",
    category: "Web Application",
    image: "/projects/gi_v3.png",
    technologies: ["Laravel", "Tailwind CSS", "Bootstrap", "Spatie"],
    link: "https://guruinovatif.id/",
    featured: true,
    description: "Platform sertifikasi dan pengembangan profesional guru terlengkap di Indonesia dengan sistem kursus online, sertifikat otomatis, dan manajemen materi webinar."
  },
  {
    id: 2,
    title: "SIPHA (Sistem Informasi Polhas)",
    category: "Web Application",
    image: "/projects/sipha.png",
    technologies: ["Laravel", "Tailwind CSS", "Spatie", "MySQL"],
    link: "https://sipha.polihasnur.ac.id/",
    featured: true,
    description: "Sistem Informasi Akademik Terpadu Politeknik Hasnur untuk pengelolaan KRS, KHS, penjadwalan dosen, dan administrasi akademik mahasiswa."
  },
  {
    id: 3,
    title: "PMB Politeknik Hasnur",
    category: "Web Application",
    image: "/projects/pmb_polhas.png",
    technologies: ["Laravel", "Bootstrap", "jQuery", "MySQL"],
    link: "https://pmb.polihasnur.ac.id/",
    featured: true,
    description: "Portal penerimaan mahasiswa baru secara online yang mencakup verifikasi berkas, pengujian online, dan pengumuman seleksi."
  },
  {
    id: 4,
    title: "Bakti Bersama",
    category: "Web Application",
    image: "/projects/bakti_bersama.png",
    technologies: ["Laravel", "Bootstrap", "jQuery"],
    link: "https://baktibersama.id/",
    featured: true,
    description: "Platform penggalangan dana (crowdfunding) & donasi digital untuk aksi kemanusiaan dan program bantuan sosial masyarakat."
  },
  {
    id: 5,
    title: "BLK Kalimantan Selatan",
    category: "Web Application",
    image: "/projects/blk_kalsel.png",
    technologies: ["Laravel", "Bootstrap", "Sass", "Spatie"],
    link: "#",
    featured: false,
    description: "Sistem portal pelatihan kerja dan manajemen pendaftaran peserta Balai Latihan Kerja Provinsi Kalimantan Selatan."
  },
  {
    id: 6,
    title: "Compre",
    category: "Web Application",
    image: "/projects/compre.png",
    technologies: ["Laravel", "Bootstrap", "Sass", "jQuery", "Spatie"],
    link: "https://compre.id/",
    featured: false,
    description: "Platform asesmen & pengujian kompetensi berbasis digital untuk evaluasi kemampuan dan ujian peserta didik."
  },
  {
    id: 7,
    title: "Siswa Inovatif",
    category: "Web Application",
    image: "/projects/siswa_inovatif.png",
    technologies: ["Laravel", "Bootstrap", "jQuery", "Spatie"],
    link: "https://siswainovatif.id/",
    featured: false,
    description: "Portal pembelajaran interaktif dan perlombaan kompetensi siswa berbasis online."
  },
  {
    id: 8,
    title: "Web Profile Polhas",
    category: "Web Profile",
    image: "/projects/profile_polhas.png",
    technologies: ["Laravel", "Bootstrap", "jQuery"],
    link: "https://polihasnur.ac.id/",
    featured: false,
    description: "Website portal resmi Politeknik Hasnur yang memuat informasi akademik, berita kampus, dan penerimaan mahasiswa."
  },
  {
    id: 9,
    title: "Bae Klinik",
    category: "Web Application",
    image: "/projects/bae_klinik.png",
    technologies: ["Laravel", "Bootstrap", "jQuery", "Spatie"],
    link: "https://service.bae-clinic.com",
    featured: false,
    description: "Sistem manajemen pelayanan kesehatan klinik, reservasi pemeriksaan, dan pengisian rekam medis digital."
  },
  {
    id: 10,
    title: "Klinik Dr. Lidya",
    category: "Web Application",
    image: "/projects/klinik_dr_lidya.png",
    technologies: ["Laravel", "Bootstrap", "jQuery", "Spatie"],
    link: "https://drlidyaclinic.com",
    featured: false,
    description: "Platform reservasi perawatan kecantikan dan administrasi klinik dr. Lidya."
  },
  {
    id: 11,
    title: "Guru Inovatif V2",
    category: "Web Application",
    image: "/projects/gi_v2.png",
    technologies: ["Laravel", "Bootstrap", "jQuery"],
    link: "https://v2.guruinovatif.id/",
    featured: false,
    description: "Versi terdahulu platform Guru Inovatif untuk penyelenggaraan webinar & pelatihan."
  },
  {
    id: 12,
    title: "SIPHA V1",
    category: "Web Application",
    image: "/projects/sipha_v1.png",
    technologies: ["CodeIgniter 3", "Bootstrap"],
    link: "https://v1.sipha.polihasnur.ac.id/",
    featured: false,
    description: "Generasi pertama sistem informasi akademik Politeknik Hasnur berbasis CodeIgniter."
  }
];
