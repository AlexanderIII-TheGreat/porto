import {
  Bot, Workflow, BrainCircuit, BookOpenText, WandSparkles, Wrench, MessageSquareCode,
  Network, Cable, Boxes, Radio, Scaling, Database, Gauge, TableProperties, ScanSearch,
  GitBranch, Cloud, Repeat, Plug, AppWindow, ContactRound, Settings2,
} from 'lucide-react'

export const profile = {
  name: 'Abiyyu Abdiffatir Al Majid',
  firstName: 'Abiyyu',
  role: 'AI Analyst & Engineering Lead',
  currentPosition: 'Co-Chief Technology Officer',
  currentCompany: 'PT Andara Rejo Makmur',
  location: 'Sragen, Jawa Tengah, Indonesia',
  email: 'abiyyu040@gmail.com',
  phone: '085712006320',
  whatsapp: 'https://wa.me/6285712006320',
  website: 'https://www.a2mdev.site',
  websiteLabel: 'a2mdev.site',
  github: 'https://github.com/AlexanderIII-TheGreat',
  linkedin: 'https://www.linkedin.com/in/abiyyu-abdiffatir-al-majid-53492a329/',
  cvPath: '/cv/Abiyyu-Abdiffatir-Al-Majid.pdf',
  summary:
    'AI Solutions & Engineering Lead dengan 3 tahun pengalaman hands-on dalam pengembangan sistem enterprise, software engineering, dan implementasi AI untuk kebutuhan bisnis.',
  aboutParagraphs: [
    'Saya Abiyyu Abdiffatir Al Majid, AI Solutions & Engineering Lead sekaligus Co-Chief Technology Officer di PT Andara Rejo Makmur. Saya memimpin tim IT beranggotakan 10 orang dan merancang arsitektur platform PropTech berbasis Agentic AI.',
    'Fokus utama saya berada di persimpangan analisis kebutuhan bisnis, rekayasa sistem enterprise, dan otomasi AI. Mulai dari memetakan peluang otomasi hingga menerjemahkan tantangan operasional menjadi sistem produksi yang skalabel dan berdampak terukur.',
    'Di luar pengembangan produk enterprise dan sistem AI berskala ratusan ribu pengguna, saya juga aktif membimbing lebih dari 70 siswa dalam praktik pengembangan web secara langsung dari antarmuka hingga basis data.',
  ],
}

export const heroPhrases = [
  'Abiyyu Abdiffatir Al Majid',
  'AI Analyst & Engineering Lead',
  'Co-CTO · PT Andara Rejo Makmur',
  'Data-Driven Systems Architect',
  '3+ Years Hands-On Experience',
]

export const impactStats = [
  { value: 3, suffix: ' Thn', label: 'Pengalaman engineering & AI' },
  { value: 200000, suffix: '+', label: 'Pengguna platform skala besar' },
  { value: 200, suffix: '+', label: 'Sistem & situs terotomasi AI' },
  { value: 10, suffix: '', label: 'Anggota tim IT dipimpin' },
]

export const projects = [
  {
    id: 'proptech-lead-intelligence',
    index: '01',
    category: 'Agentic AI & PropTech',
    title: 'AI-Powered PropTech Lead Intelligence',
    role: 'System Architect & AI Lead',
    company: 'PT Andara Rejo Makmur',
    metric: 'Framework BANT',
    summary:
      'Sistem analisis prospek properti berbasis AI menggunakan kerangka BANT (Budget, Authority, Need, Timeline) untuk mengevaluasi kualitas leads, kesiapan pembelian, serta prioritas tindak lanjut tim sales.',
    challenge:
      'Tim sales membutuhkan cara objektif untuk membedakan prospek berpotensi tinggi dari leads dingin, memahami kesiapan pembelian, serta menentukan strategi komunikasi yang tepat.',
    architecture:
      'Pipeline evaluasi berbasis AI membedah data percakapan dan profil prospek terhadap parameter Budget, Authority, Need, dan Timeline, lalu menghasilkan skor kesiapan, analisis kelebihan dan kekurangan leads, serta rekomendasi prioritas follow-up.',
    impact: [
      'Evaluasi kualitas prospek secara terstruktur dengan kerangka BANT.',
      'Rekomendasi strategi komunikasi spesifik untuk tiap profil pelanggan.',
      'Prioritas tindak lanjut berbasis data bagi sales executive.',
    ],
    stack: ['AI Agents', 'LLM Integration', 'Prompt Engineering', 'Tool Calling', 'Python'],
  },
  {
    id: 'sales-intelligence-automation',
    index: '02',
    category: 'Sales Automation',
    title: 'AI Sales Intelligence & Marketing Automation',
    role: 'AI Engineer & Architect',
    company: 'PT Andara Rejo Makmur',
    metric: '200+ Calon Klien',
    summary:
      'Sistem otomasi sales end-to-end yang menemukan dan mengkurasi lebih dari 200 calon klien, menganalisis kebutuhan bisnis, merekomendasikan produk relevan, serta mengirim pesan marketing terpersonalisasi otomatis.',
    challenge:
      'Proses pencarian calon klien, riset kebutuhan, dan penyusunan pesan penawaran secara manual memakan waktu tinggi dan sulit diskalakan.',
    architecture:
      'Menggabungkan web scraping, pemrosesan data, analisis konteks bisnis oleh LLM, pencocokan rekomendasi produk relevan, dan pengiriman pesan terpersonalisasi secara otomatis dalam satu alur terintegrasi.',
    impact: [
      'Menemukan dan mengkurasi 200+ calon klien secara otomatis.',
      'Rekomendasi produk relevan berdasarkan kebutuhan masing-masing bisnis.',
      'Otomasi pesan pemasaran yang dipersonalisasi end-to-end.',
    ],
    stack: ['Agentic Workflows', 'Web Scraping', 'Business Process Automation', 'API Integration', 'Python'],
  },
  {
    id: 'ai-powered-erp',
    index: '03',
    category: 'Enterprise Systems & BI',
    title: 'AI-Powered Enterprise Resource Planning',
    role: 'Full-Stack & AI Architect',
    company: 'Enterprise Initiative',
    metric: 'Real-time BI',
    summary:
      'Platform ERP berbasis AI yang mengintegrasikan data operasional menjadi business intelligence, mencakup analisis bisnis real-time, peramalan penjualan, identifikasi kebutuhan stok, dan rekomendasi strategis.',
    challenge:
      'Data operasional perusahaan tersebar dan hanya menjadi laporan pasif, sehingga pimpinan kesulitan membaca tren penjualan dan kebutuhan stok lebih awal.',
    architecture:
      'Arsitektur terintegrasi menyatukan transaksi operasional ke basis data teroptimasi, kemudian layer analitik dan AI menjalankan pemantauan real-time, sales forecasting, identifikasi stok kritis, serta ringkasan rekomendasi strategis.',
    impact: [
      'Integrasi data operasional menjadi business intelligence real-time.',
      'Sales forecasting untuk perencanaan pengadaan dan stok.',
      'Rekomendasi strategis guna mendukung pengambilan keputusan perusahaan.',
    ],
    stack: ['Data Processing', 'MySQL', 'Redis', 'Laravel', 'React'],
  },
  {
    id: 'ai-social-marketing-intelligence',
    index: '04',
    category: 'Omnichannel & Content AI',
    title: 'AI Social Media & Marketing Intelligence',
    role: 'Full-Stack & AI Engineer',
    company: 'PT Ardata Media Asia',
    metric: '4 Kanal Terpadu',
    summary:
      'Platform otomatisasi digital marketing berbasis AI mencakup generasi konten feed, carousel, dan reels, penjadwalan publikasi lintas media sosial, hingga analisis performa konten untuk strategi marketing.',
    challenge:
      'Menjaga konsistensi produksi konten dan kecepatan respons pelanggan di WhatsApp, Instagram, Facebook, dan Threads membutuhkan koordinasi lintas kanal yang rapi.',
    architecture:
      'Menghubungkan mesin generasi konten, penjadwal publikasi multi-kanal, otomasi respons berbasis AI dengan continuous learning, serta analitik performa untuk umpan balik strategi marketing.',
    impact: [
      'Generasi dan penjadwalan konten feed, carousel, dan reels lintas platform.',
      'Otomasi respons pelanggan di WhatsApp, Instagram, Facebook, dan Threads.',
      'Analisis performa konten sebagai dasar keputusan strategi marketing.',
    ],
    stack: ['Workflow Automation', 'AI Automation', 'API Integration', 'LLM Integration', 'Next.js'],
    channels: ['WhatsApp', 'Instagram', 'Facebook', 'Threads'],
  },
  {
    id: 'agpaii-digital-super-app',
    index: '05',
    category: 'Enterprise Super App',
    title: 'AGPAII Digital Enterprise Super App',
    role: 'Full-Stack Web Developer',
    company: 'PT Ardata Media Asia',
    metric: '200.000+ Pengguna',
    summary:
      'Kontribusi pengembangan platform Super App resmi Asosiasi Guru Pendidikan Agama Islam Indonesia (AGPAII) yang melayani lebih dari 200.000 pengguna di seluruh Indonesia bersama Kementerian Agama RI.',
    challenge:
      'Menjaga stabilitas, kecepatan, dan skalabilitas aplikasi nasional yang digunakan ratusan ribu pendidik serta mendukung program digitalisasi pendidikan.',
    architecture:
      'Fokus pada pengembangan fitur end-to-end, optimasi performa basis data dan API, serta keandalan layanan agar tetap stabil saat menangani trafik pengguna dalam skala besar.',
    impact: [
      'Melayani 200.000+ pengguna aktif di seluruh Indonesia.',
      'Mendukung program digitalisasi pendidikan berkolaborasi dengan Kemenag RI.',
      'Peningkatan stabilitas, performa, dan skalabilitas platform.',
    ],
    stack: ['Scalable System Design', 'Query Optimization', 'Laravel', 'TypeScript', 'MySQL'],
  },
]

export const jobs = [
  {
    id: 'andara',
    index: '01',
    company: 'PT Andara Rejo Makmur',
    title: 'Co-Chief Technology Officer',
    period: 'Nov 2026 - Saat Ini',
    type: 'Full Time',
    summary:
      'Memimpin divisi IT beranggotakan 10 orang dan merancang arsitektur platform PropTech berbasis Agentic AI agar selaras dengan visi bisnis.',
    details: [
      [
        'IT Leadership & Team Development',
        'Memimpin 10 anggota tim IT, mengarahkan pengembangan teknis, pembagian tanggung jawab, standar engineering, serta mentoring kapabilitas tim.',
      ],
      [
        'System Architecture & Engineering',
        'Merancang arsitektur sistem dan strategi teknologi untuk pengembangan platform PropTech berbasis Agentic AI dengan fokus pada skalabilitas dan efisiensi.',
      ],
      [
        'AI Engineering & Agentic Systems',
        'Memimpin perancangan solusi AI untuk properti meliputi lead intelligence, analisis marketing, evaluasi konten, dan dukungan keputusan berbasis data.',
      ],
      [
        'AI Enablement & Automation',
        'Membimbing tim dalam AI automation, pengembangan agen AI, dan AI-assisted engineering untuk mempercepat adopsi teknologi di perusahaan.',
      ],
    ],
  },
  {
    id: 'ardata',
    index: '02',
    company: 'PT Ardata Media Asia',
    title: 'Full-Stack Web Developer & AI Engineer',
    period: 'Mar 2026 - Des 2026',
    type: 'Full Time, Hybrid',
    summary:
      'Mengembangkan AGPAII Digital (200.000+ pengguna), sistem monitoring AI (200+ situs), otomasi SEO (80+ situs), dan omnichannel AI.',
    details: [
      [
        'AGPAII Digital (200.000+ Users)',
        'Mengembangkan dan mengoptimalkan platform berskala besar dengan fokus pada pengembangan fitur, stabilitas sistem, performa, dan skalabilitas.',
      ],
      [
        'AI Website Monitoring (200+ Websites)',
        'Membangun sistem monitoring otomatis berbasis AI untuk mendeteksi dan memperbaiki server timeout, malware, white blank, dan server down.',
      ],
      [
        'AI SEO Content Automation (80+ Websites)',
        'Mengembangkan platform generasi dan publikasi artikel harian berbasis AI sesuai standar SEO pada lebih dari 80 website.',
      ],
      [
        'AI Omnichannel Automation',
        'Mengintegrasikan WhatsApp, Instagram, Facebook, dan Threads untuk otomasi respons pelanggan, analisis interaksi, continuous learning, dan penjadwalan konten.',
      ],
    ],
    channels: ['WhatsApp', 'Instagram', 'Facebook', 'Threads'],
  },
  {
    id: 'solo',
    index: '03',
    company: 'PT Solo Jala Buana',
    title: 'Full-Stack Web Developer',
    period: 'Okt 2025 - Feb 2026',
    type: 'Magang',
    summary:
      'Mengembangkan aplikasi web end-to-end termasuk ERP dan POS serta mengelola infrastruktur cloud, keamanan, dan deployment.',
    details: [
      [
        'Aplikasi Web End-to-End',
        'Mengembangkan, memelihara, dan mengoptimalkan aplikasi web untuk mendukung operasional perusahaan dan solusi digital klien.',
      ],
      [
        'Enterprise Resource Planning (ERP)',
        'Mengembangkan ERP berbasis web untuk mengintegrasikan dan mengotomatisasi berbagai proses operasional bisnis.',
      ],
      [
        'Point of Sale (POS)',
        'Membangun sistem POS berbasis web untuk pengelolaan transaksi, penjualan, dan operasional secara terintegrasi.',
      ],
      [
        'Infrastruktur Cloud',
        'Mengelola konfigurasi server, deployment, keamanan, serta optimalisasi performa dan ketersediaan sistem.',
      ],
    ],
  },
]

export const groups = [
  {
    name: 'Full-Stack Engineering',
    short: 'Full-Stack',
    skills: [
      ['Go', 'Golang untuk membangun layanan backend dan pemrosesan konkuren yang cepat.'],
      ['Python', 'Bahasa utama untuk pengolahan data, otomasi alur kerja, dan integrasi AI.'],
      ['TypeScript', 'Pengembangan aplikasi JavaScript skala besar dengan pemeriksaan tipe yang ketat.'],
      ['JavaScript', 'Logika aplikasi web interaktif dan pemrograman full-stack.'],
      ['PHP', 'Pengembangan aplikasi bisnis dan API di sisi server.'],
      ['Rust', 'Pemrograman sistem dengan kendali tinggi atas memori dan performa.'],
      ['React', 'Pustaka UI berbasis komponen untuk antarmuka web modern dan responsif.'],
      ['Next.js', 'Framework React dengan rendering server dan arsitektur web terpadu.'],
      ['Vue.js', 'Framework JavaScript reaktif untuk antarmuka aplikasi.'],
      ['Laravel', 'Framework PHP untuk sistem enterprise, ERP, API, dan alur bisnis kompleks.'],
    ],
  },
  {
    name: 'AI & Agentic Engineering',
    short: 'AI & Agents',
    skills: [
      ['AI Agents', 'Agen otonom yang menilai konteks, memilih langkah, dan memanggil alat untuk menyelesaikan tugas bisnis. Diterapkan langsung di PT Andara Rejo Makmur.', Bot],
      ['Agentic Workflows', 'Orkestrasi urutan keputusan, eksekusi alat, dan evaluasi hasil pada alur kerja berbasis AI.', Workflow],
      ['LLM Integration', 'Menghubungkan model bahasa besar dengan basis data, API, dan alur aplikasi produksi.', BrainCircuit],
      ['RAG', 'Retrieval-Augmented Generation mengambil konteks relevan sebelum menyusun jawaban akurat.', BookOpenText],
      ['AI Automation', 'Otomasi operasional berskala besar seperti sistem pemantauan AI untuk 200+ situs.', WandSparkles],
      ['Tool Calling', 'Akses terstruktur agar model dapat membaca data sistem dan menjalankan aksi tervalidasi.', Wrench],
      ['Prompt Engineering', 'Perancangan instruksi, guardrails, dan format keluaran model untuk konsistensi hasil.', MessageSquareCode],
    ],
  },
  {
    name: 'Arsitektur Sistem & Backend',
    short: 'Arsitektur',
    skills: [
      ['Distributed Systems', 'Koordinasi layanan yang berjalan paralel di beberapa node infrastruktur.', Network],
      ['API Design', 'Kontrak pertukaran data antaraplikasi yang bersih, terdokumentasi, dan tahan gagal.', Cable],
      ['Microservices', 'Pemisahan domain aplikasi ke layanan mandiri yang mudah dirawat dan diskalakan.', Boxes],
      ['Event-Driven Architecture', 'Komunikasi asinkron antarlayanan melalui event untuk alur kerja responsif.', Radio],
      ['Scalable System Design', 'Merancang sistem agar siap bertumbuh mengikuti volume pengguna, data, dan integrasi.', Scaling],
    ],
  },
  {
    name: 'Database & Data Engineering',
    short: 'Data',
    skills: [
      ['MySQL', 'Basis data relasional untuk mengelola transaksi bisnis dan relasi data inti.'],
      ['Redis', 'Penyimpanan memori berkecepatan tinggi untuk caching, antrean, dan sesi.'],
      ['Database Architecture', 'Perancangan skema, indeks, dan pola akses data agar efisien dalam jangka panjang.', Database],
      ['Query Optimization', 'Analisis rencana eksekusi kueri dan eliminasi bottleneck pada skala besar.', Gauge],
      ['Data Processing', 'Mengolah data operasional menjadi analitik real-time, peramalan penjualan, dan rekomendasi stok.', TableProperties],
      ['Web Scraping', 'Ekstraksi dan penataan data dari web menjadi himpunan informasi terstruktur.', ScanSearch],
    ],
  },
  {
    name: 'Cloud & DevOps Engineering',
    short: 'Cloud & DevOps',
    skills: [
      ['AWS', 'Infrastruktur komputasi, penyimpanan, dan jaringan cloud berskala enterprise.'],
      ['Google Cloud', 'Platform cloud untuk menjalankan layanan aplikasi dan beban kerja data.'],
      ['Tencent Cloud', 'Layanan cloud untuk penyediaan server dan infrastruktur jaringan.'],
      ['Azure', 'Infrastruktur cloud Microsoft dan layanan aplikasi terintegrasi.'],
      ['Linux', 'Administrasi server produksi, keamanan sistem, dan otomasi skrip.'],
      ['Docker', 'Kontainerisasi aplikasi dan dependensi untuk konsistensi antarlingkungan.'],
      ['Nginx', 'Web server dan reverse proxy untuk routing trafik dan optimasi performa.'],
      ['CI/CD', 'Otomasi pengujian, build, dan rilis agar pengiriman fitur lebih aman dan cepat.', GitBranch],
      ['Cloud Infrastructure', 'Pengelolaan server, deployment, keamanan, dan ketersediaan layanan produksi.', Cloud],
    ],
  },
  {
    name: 'Otomasi & Integrasi',
    short: 'Otomasi',
    skills: [
      ['Workflow Automation', 'Otomasi alur konten dari generasi feed, carousel, reels hingga penjadwalan lintas kanal.', Repeat],
      ['API Integration', 'Integrasi aplikasi internal dan layanan pihak ketiga untuk sinkronisasi real-time.', Plug],
      ['Browser Automation', 'Eksekusi alur tugas berulang di browser secara otomatis dan terukur.', AppWindow],
      ['Lead Intelligence', 'Evaluasi kualitas prospek properti berbasis BANT untuk prioritas tindak lanjut tim sales.', ContactRound],
      ['Business Process Automation', 'Sistem end-to-end pengkurasi 200+ calon klien hingga pengiriman pesan terpersonalisasi.', Settings2],
    ],
  },
]

export const credentials = [
  ['Google AI Professional', 'Google'],
  ['ASEAN AI Learning', 'ASEAN Foundation'],
  ['AI Productivity', 'HACKTIV8'],
  ['Advanced SQL', 'Kaggle'],
  ['IBM Cloud Essentials', 'IBM', 'IBM Cloud Essentials.png'],
  ['JavaScript Essentials 2', 'Cisco', 'JavaScript Essentials 2.png'],
  ['Junior Technical Support', 'BNSP'],
]

export const education = {
  school: 'SMK Negeri 1 Mondokan',
  major: 'Teknik Jaringan Komputer dan Telekomunikasi',
  period: '2023 - Mei 2026',
  mentoredCount: 70,
  mentoringSummary:
    'Mengajar mata pelajaran Web Development secara tatap muka kepada lebih dari 70 siswa serta membimbing praktik pemrograman dari antarmuka hingga basis data.',
  pillars: [
    'Web Development & Software Engineering',
    'Internet of Things (IoT) Engineering',
    'Network Architecture & Computer Systems',
  ],
}
