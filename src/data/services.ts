import type { ServiceOffering } from "@/types/content";

export const services: ServiceOffering[] = [
  {
    number: "01",
    title: "Pembuatan website",
    summary:
      "Website statis atau dinamis, dari antarmuka frontend sampai full stack sesuai kebutuhan dan scope project.",
    bestFor:
      "Untuk personal brand, usaha, atau ide produk yang membutuhkan website dengan tujuan dan pengalaman yang jelas.",
    includes: [
      "Perumusan tujuan dan struktur halaman",
      "Desain interface dan implementasi website",
      "Pilihan build frontend atau full stack sesuai scope",
      "Pemeriksaan tampilan responsif dan persiapan launch",
    ],
    accent: "lime",
    featured: true,
  },
  {
    number: "02",
    title: "UI/UX design di Figma",
    summary:
      "Rancang alur dan tampilan produk digital dalam mockup Figma yang mudah ditinjau dan dipresentasikan.",
    bestFor:
      "Untuk kamu yang perlu mematangkan ide sebelum development atau membutuhkan prototype untuk menjelaskan konsep.",
    includes: [
      "Penyusunan user flow dan struktur layar",
      "Mockup interface di Figma",
      "Prototype klik untuk alur yang disepakati",
      "File desain yang rapi untuk review atau handoff",
    ],
    accent: "violet",
    featured: true,
  },
  {
    number: "03",
    title: "Desain visual digital",
    summary:
      "Desain grafis untuk kebutuhan digital seperti poster, banner, dan materi visual media sosial.",
    bestFor:
      "Untuk usaha, komunitas, atau personal brand yang membutuhkan materi visual dengan pesan yang terarah.",
    includes: [
      "Penentuan format dan kebutuhan visual",
      "Desain poster, banner, atau konten sosial media sesuai brief",
      "Penyesuaian ukuran untuk kanal yang disepakati",
      "File final siap digunakan secara digital",
    ],
    accent: "blue",
    featured: true,
  },
  {
    number: "04",
    title: "Bimbingan tugas & project web",
    summary:
      "Pendampingan belajar untuk memahami brief, mengerjakan project web, mencari bug, dan menjelaskan keputusan kode.",
    bestFor:
      "Untuk pelajar atau mahasiswa yang ingin menyelesaikan tugas web sambil memahami cara kerjanya.",
    includes: [
      "Membaca brief dan memecahnya menjadi langkah kerja",
      "Bimbingan HTML, CSS, JavaScript, atau framework web sesuai kebutuhan",
      "Debugging dan review kode bersama",
      "Penjelasan konsep agar project bisa dipahami dan dipresentasikan",
    ],
    accent: "coral",
    featured: true,
  },
  {
    number: "05",
    title: "Setup website berbasis template",
    summary:
      "Website portfolio dari fondasi yang sudah tersedia, lalu dipersonalisasi mengikuti cerita dan karya pilihanmu.",
    bestFor:
      "Untuk kamu yang ingin mulai dari struktur website yang terarah tanpa membangun semuanya dari halaman kosong.",
    includes: [
      "Arah content dan pemilihan karya",
      "Personalisasi template",
      "Pemeriksaan tampilan responsif",
      "Handoff untuk persiapan launch",
    ],
    accent: "pink",
  },
  {
    number: "06",
    title: "Strategi website",
    summary:
      "Ubah ide yang masih tersebar menjadi tujuan, struktur halaman, dan prioritas yang bisa ditindaklanjuti.",
    bestFor:
      "Untuk kamu yang tahu membutuhkan website tetapi ingin memperjelas arahnya sebelum desain atau development.",
    includes: [
      "Review tujuan dan positioning",
      "Pemetaan audiens dan kebutuhan",
      "Hierarki konten dan rekomendasi halaman",
      "Saran langkah berikutnya berdasarkan scope",
    ],
    accent: "blue",
  },
  {
    number: "07",
    title: "Handover source code",
    summary:
      "Source project yang disertai catatan setup dan panduan agar tim lain dapat melanjutkan pengembangannya.",
    bestFor:
      "Untuk individu atau tim yang membutuhkan akses teknis dan fleksibilitas setelah project selesai.",
    includes: [
      "Source project yang tertata",
      "Catatan setup dan struktur utama",
      "Panduan deployment sesuai project",
      "Ruang lingkup ownership yang disepakati",
    ],
    accent: "coral",
  },
  {
    number: "08",
    title: "Maintenance website",
    summary:
      "Dukungan untuk pembaruan konten, perbaikan kecil, dan pemeriksaan website setelah launch.",
    bestFor:
      "Untuk pemilik website yang membutuhkan bantuan berkala dengan scope dan waktu respons yang disepakati.",
    includes: [
      "Update konten dan detail halaman",
      "Perbaikan kecil sesuai kesepakatan",
      "Pemeriksaan tampilan dan fungsi utama",
      "Jadwal dukungan yang disepakati di awal",
    ],
    accent: "pink",
  },
];
