import type { ServiceOffering } from '@/types/content'

export const services: ServiceOffering[] = [
  {
    number: '01',
    slug: 'pembuatan-website',
    title: 'Pembuatan website',
    summary:
      'Website statis atau dinamis, dari antarmuka frontend sampai full stack sesuai kebutuhan dan scope project.',
    detailIntro:
      'Dari halaman personal sampai website untuk usaha atau produk, layanan ini membantu menyusun apa yang perlu disampaikan lalu mewujudkannya menjadi pengalaman web yang rapi dan responsif.',
    bestFor:
      'Untuk personal brand, usaha, atau ide produk yang membutuhkan website dengan tujuan dan pengalaman yang jelas.',
    includes: [
      'Perumusan tujuan dan struktur halaman',
      'Desain interface dan implementasi website',
      'Pilihan build frontend atau full stack sesuai scope',
      'Pemeriksaan tampilan responsif dan persiapan launch',
    ],
    process: [
      {
        title: 'Menentukan arah',
        copy: 'Tujuan, audiens, konten utama, dan kebutuhan teknis dipetakan dari brief.',
      },
      {
        title: 'Membentuk pengalaman',
        copy: 'Struktur halaman dan interface disusun agar informasi mudah ditemukan dan dipahami.',
      },
      {
        title: 'Membangun dan meninjau',
        copy: 'Website diimplementasikan sesuai scope, kemudian ditinjau pada ukuran layar yang relevan.',
      },
    ],
    preparation: [
      'Tujuan website atau masalah yang ingin dibantu',
      'Contoh referensi, identitas brand, atau material yang sudah ada',
      'Gambaran fitur, timeline, dan kebutuhan akses bila relevan',
    ],
    scopeNote:
      'Jumlah halaman, fitur, integrasi, content, hosting, dan kebutuhan full stack dibahas sebelum proposal. Biaya domain atau layanan pihak ketiga tidak diasumsikan termasuk.',
    accent: 'lime',
    featured: true,
  },
  {
    number: '02',
    slug: 'ui-ux-design-figma',
    title: 'UI/UX design di Figma',
    summary:
      'Rancang alur dan tampilan produk digital dalam mockup Figma yang mudah ditinjau dan dipresentasikan.',
    detailIntro:
      'Layanan ini membantu mematangkan ide produk sebelum development lewat struktur layar, mockup interface, dan prototype yang memudahkan percakapan tentang pengalaman pengguna.',
    bestFor:
      'Untuk kamu yang perlu mematangkan ide sebelum development atau membutuhkan prototype untuk menjelaskan konsep.',
    includes: [
      'Penyusunan user flow dan struktur layar',
      'Mockup interface di Figma',
      'Prototype klik untuk alur yang disepakati',
      'File desain yang rapi untuk review atau handoff',
    ],
    process: [
      {
        title: 'Memahami tujuan',
        copy: 'Kebutuhan pengguna, konteks produk, dan prioritas layar dibicarakan sebelum visual dibuat.',
      },
      {
        title: 'Menyusun alur',
        copy: 'User flow dan struktur layar dirapikan supaya perjalanan pengguna dapat ditinjau bersama.',
      },
      {
        title: 'Merancang dan review',
        copy: 'Mockup serta prototype dibuat di Figma untuk mendapatkan masukan sebelum handoff atau development.',
      },
    ],
    preparation: [
      'Penjelasan singkat tentang produk atau fitur',
      'Siapa pengguna utama dan apa yang mereka perlu lakukan',
      'Referensi visual, brand guideline, atau flow yang sudah pernah dibuat',
    ],
    scopeNote:
      'Jumlah flow, layar, variasi state, kedalaman prototype, dan format handoff disesuaikan dengan brief. Research formal atau usability testing tidak diasumsikan termasuk kecuali disepakati.',
    accent: 'violet',
    featured: true,
  },
  {
    number: '03',
    slug: 'desain-visual-digital',
    title: 'Desain visual digital',
    summary:
      'Desain grafis untuk kebutuhan digital seperti poster, banner, dan materi visual media sosial.',
    detailIntro:
      'Untuk kebutuhan promosi, informasi, atau identitas digital yang perlu terasa terarah. Format dan gaya visual dibuat mengikuti konteks kanal serta pesan yang ingin disampaikan.',
    bestFor:
      'Untuk usaha, komunitas, atau personal brand yang membutuhkan materi visual dengan pesan yang terarah.',
    includes: [
      'Penentuan format dan kebutuhan visual',
      'Desain poster, banner, atau konten sosial media sesuai brief',
      'Penyesuaian ukuran untuk kanal yang disepakati',
      'File final siap digunakan secara digital',
    ],
    process: [
      {
        title: 'Membaca kebutuhan',
        copy: 'Pesan, audiens, kanal, ukuran, dan material yang tersedia dirapikan dari awal.',
      },
      {
        title: 'Menyusun arah visual',
        copy: 'Komposisi, tipografi, warna, dan elemen visual dibentuk agar pesannya tetap terbaca.',
      },
      {
        title: 'Menyiapkan file akhir',
        copy: 'Desain disesuaikan pada format yang telah disepakati untuk kebutuhan digital.',
      },
    ],
    preparation: [
      'Pesan utama, informasi wajib, dan target audiens',
      'Logo, foto, copy, atau aset brand yang boleh digunakan',
      'Kanal publikasi serta ukuran atau jumlah format yang dibutuhkan',
    ],
    scopeNote:
      'Jumlah desain, variasi ukuran, revisi, kebutuhan ilustrasi/foto, dan file sumber dibahas dalam scope. Lisensi aset pihak ketiga tidak diasumsikan termasuk.',
    accent: 'blue',
    featured: true,
  },
  {
    number: '04',
    slug: 'bimbingan-tugas-project-web',
    title: 'Bimbingan tugas & project web',
    summary:
      'Pendampingan belajar untuk memahami brief, mengerjakan project web, mencari bug, dan menjelaskan keputusan kode.',
    detailIntro:
      'Pendampingan untuk memahami tugas atau project web melalui pembahasan brief, langkah kerja, debugging, dan review kode. Fokusnya tetap pada pemahamanmu terhadap project yang dikerjakan.',
    bestFor:
      'Untuk pelajar atau mahasiswa yang ingin menyelesaikan tugas web sambil memahami cara kerjanya.',
    includes: [
      'Membaca brief dan memecahnya menjadi langkah kerja',
      'Bimbingan HTML, CSS, JavaScript, atau framework web sesuai kebutuhan',
      'Debugging dan review kode bersama',
      'Penjelasan konsep agar project bisa dipahami dan dipresentasikan',
    ],
    process: [
      {
        title: 'Membaca brief bersama',
        copy: 'Kebutuhan tugas atau project dipecah menjadi bagian yang lebih mudah dikerjakan.',
      },
      {
        title: 'Membahas langkah dan kode',
        copy: 'Konsep, pendekatan, atau kendala dibahas sambil kamu tetap memahami keputusan yang dibuat.',
      },
      {
        title: 'Review dan perapian',
        copy: 'Hasil ditinjau bersama agar kamu dapat menjelaskan alur, kode, dan bagian yang masih perlu ditingkatkan.',
      },
    ],
    preparation: [
      'Brief, rubric, atau instruksi tugas yang tersedia',
      'Code, link repository, screenshot error, atau bagian yang sedang membingungkan',
      'Target belajar dan deadline agar sesi bisa lebih terarah',
    ],
    scopeNote:
      'Ini adalah layanan bimbingan, bukan jasa mengerjakan tugas atas nama orang lain. Waktu sesi, materi, serta bantuan teknis disesuaikan dengan konteks dan kesepakatan awal.',
    accent: 'coral',
    featured: true,
  },
  {
    number: '05',
    slug: 'setup-website-template',
    title: 'Setup website berbasis template',
    summary:
      'Website portfolio dari fondasi yang sudah tersedia, lalu dipersonalisasi mengikuti cerita dan karya pilihanmu.',
    detailIntro:
      'Pilihan untuk personal website atau portfolio yang ingin tampil lebih siap tanpa memulai semuanya dari nol. Template dipersonalisasi melalui cerita, karya, dan detail visual yang relevan.',
    bestFor:
      'Untuk kamu yang ingin mulai dari struktur website yang terarah tanpa membangun semuanya dari halaman kosong.',
    includes: [
      'Arah content dan pemilihan karya',
      'Personalisasi template',
      'Pemeriksaan tampilan responsif',
      'Handoff untuk persiapan launch',
    ],
    process: [
      {
        title: 'Memilih cerita utama',
        copy: 'Tujuan, audiens, konten, dan karya yang paling relevan dipilih untuk mengisi struktur template.',
      },
      {
        title: 'Menyesuaikan template',
        copy: 'Copy, visual, dan detail yang tersedia dipersonalisasi mengikuti arah yang disepakati.',
      },
      {
        title: 'Meninjau kesiapan',
        copy: 'Tampilan responsif dan detail launch dibahas sebelum website dipersiapkan untuk digunakan.',
      },
    ],
    preparation: [
      'Profil singkat, karya, link, foto, atau materi yang ingin ditampilkan',
      'Arah personal brand atau referensi gaya yang disukai',
      'Informasi kontak serta kebutuhan domain/hosting bila sudah ada',
    ],
    scopeNote:
      'Setup template memakai struktur dan sistem yang tersedia. Perubahan information architecture besar, fitur baru, atau desain ulang menyeluruh dapat memerlukan scope custom website.',
    accent: 'pink',
  },
  {
    number: '06',
    slug: 'strategi-website',
    title: 'Strategi website',
    summary:
      'Ubah ide yang masih tersebar menjadi tujuan, struktur halaman, dan prioritas yang bisa ditindaklanjuti.',
    detailIntro:
      'Sesi untuk merapikan ide website yang masih tersebar menjadi keputusan praktis: siapa yang ingin dituju, apa yang perlu disampaikan, dan langkah apa yang paling masuk akal setelahnya.',
    bestFor:
      'Untuk kamu yang tahu membutuhkan website tetapi ingin memperjelas arahnya sebelum desain atau development.',
    includes: [
      'Review tujuan dan positioning',
      'Pemetaan audiens dan kebutuhan',
      'Hierarki konten dan rekomendasi halaman',
      'Saran langkah berikutnya berdasarkan scope',
    ],
    process: [
      {
        title: 'Membaca konteks',
        copy: 'Tujuan, audiens, kendala, dan materi yang sudah ada ditinjau untuk menemukan fokus utamanya.',
      },
      {
        title: 'Menyusun prioritas',
        copy: 'Posisi, pesan, hierarki konten, dan kebutuhan halaman disusun menjadi arah yang bisa dipakai.',
      },
      {
        title: 'Merumuskan langkah',
        copy: 'Rekomendasi berikutnya disesuaikan dengan kesiapan dan scope, apakah menuju desain, development, atau perapian konten.',
      },
    ],
    preparation: [
      'Konteks usaha, personal brand, atau ide produk',
      'Masalah atau pertanyaan yang ingin diperjelas',
      'Website/referensi yang sudah ada bila relevan',
    ],
    scopeNote:
      'Strategi website menghasilkan arahan dan rekomendasi, bukan jaminan hasil komersial. Output, jumlah sesi, serta pendalaman riset ditentukan bersama sebelum mulai.',
    accent: 'blue',
  },
  {
    number: '07',
    slug: 'handover-source-code',
    title: 'Handover source code',
    summary:
      'Source project yang disertai catatan setup dan panduan agar tim lain dapat melanjutkan pengembangannya.',
    detailIntro:
      'Untuk project yang membutuhkan akses teknis setelah selesai. Source, struktur utama, dan cara menjalankannya disiapkan agar proses handoff ke pemilik atau tim berikutnya lebih mudah dipahami.',
    bestFor:
      'Untuk individu atau tim yang membutuhkan akses teknis dan fleksibilitas setelah project selesai.',
    includes: [
      'Source project yang tertata',
      'Catatan setup dan struktur utama',
      'Panduan deployment sesuai project',
      'Ruang lingkup ownership yang disepakati',
    ],
    process: [
      {
        title: 'Merapikan fondasi',
        copy: 'Struktur project dan bagian yang relevan ditinjau agar lebih mudah diteruskan.',
      },
      {
        title: 'Mencatat yang penting',
        copy: 'Cara setup, dependensi, dan keputusan teknis utama dirangkum sesuai scope project.',
      },
      {
        title: 'Menyerahkan dengan jelas',
        copy: 'Akses, panduan deployment, dan batas ownership dibahas saat handoff.',
      },
    ],
    preparation: [
      'Konteks project dan siapa yang akan melanjutkan',
      'Platform atau akses deployment yang relevan',
      'Kebutuhan dokumentasi atau ownership yang ingin dipastikan',
    ],
    scopeNote:
      'Handover tidak otomatis mencakup pelatihan lanjutan, pengelolaan infrastruktur, atau support berkelanjutan. Akses, lisensi, dan batas ownership ditulis secara jelas dalam scope.',
    accent: 'coral',
  },
  {
    number: '08',
    slug: 'maintenance-website',
    title: 'Maintenance website',
    summary:
      'Dukungan untuk pembaruan konten, perbaikan kecil, dan pemeriksaan website setelah launch.',
    detailIntro:
      'Dukungan berkala untuk menjaga website tetap relevan dan rapi setelah dipublikasikan, mulai dari pembaruan konten sampai perbaikan kecil yang telah disepakati.',
    bestFor:
      'Untuk pemilik website yang membutuhkan bantuan berkala dengan scope dan waktu respons yang disepakati.',
    includes: [
      'Update konten dan detail halaman',
      'Perbaikan kecil sesuai kesepakatan',
      'Pemeriksaan tampilan dan fungsi utama',
      'Jadwal dukungan yang disepakati di awal',
    ],
    process: [
      {
        title: 'Menentukan kebutuhan',
        copy: 'Jenis pembaruan, prioritas, akses, dan cara kerja dukungan dibicarakan terlebih dahulu.',
      },
      {
        title: 'Menangani perubahan',
        copy: 'Konten, detail interface, atau perbaikan kecil dikerjakan sesuai ruang lingkup yang disetujui.',
      },
      {
        title: 'Meninjau hasil',
        copy: 'Bagian yang berubah diperiksa pada konteks yang relevan lalu disampaikan kembali.',
      },
    ],
    preparation: [
      'Link website dan penjelasan perubahan yang dibutuhkan',
      'Aset atau copy baru bila ada',
      'Akses yang relevan serta perkiraan frekuensi dukungan',
    ],
    scopeNote:
      'Maintenance berfokus pada pembaruan dan perbaikan kecil. Fitur baru, desain ulang, atau perubahan arsitektur akan dibahas sebagai scope terpisah, termasuk waktu respons dan ketersediaan.',
    accent: 'pink',
  },
]
