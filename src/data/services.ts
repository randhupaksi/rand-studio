import type { ServiceOffering } from "@/types/content";

export const services: ServiceOffering[] = [
  {
    number: "01",
    title: "Setup template",
    summary:
      "Website personal yang fokus, dibangun dari fondasi yang sudah teruji lalu dibentuk mengikuti cerita dan karyamu.",
    bestFor:
      "Untuk kamu yang ingin launch dengan jelas tanpa mulai dari halaman kosong.",
    includes: [
      "Arah content",
      "Personalisasi template",
      "Quality check responsive",
      "Handoff untuk launch",
    ],
    accent: "lime",
  },
  {
    number: "02",
    title: "Custom website",
    summary:
      "Arah website yang khas untuk karya yang membutuhkan struktur, bahasa visual, dan interaction-nya sendiri.",
    bestFor:
      "Untuk profesional independen dengan offer, audiens, atau kumpulan karya yang spesifik.",
    includes: [
      "Discovery dan direction",
      "Custom interface design",
      "Frontend development",
      "Support saat launch",
    ],
    accent: "violet",
  },
  {
    number: "03",
    title: "Strategi website",
    summary:
      "Sesi untuk mengubah ide yang masih tersebar menjadi narasi website dan page plan yang bisa dipakai.",
    bestFor:
      "Untuk kamu yang tahu butuh website, tetapi belum siap design atau build sekarang.",
    includes: [
      "Review positioning",
      "Mapping audiens dan tujuan",
      "Hierarki content",
      "Rekomendasi langkah berikutnya",
    ],
    accent: "blue",
  },
  {
    number: "04",
    title: "Handover source code",
    summary:
      "Package source code yang terdokumentasi untuk kamu yang membutuhkan ownership jangka panjang dan fleksibilitas teknis.",
    bestFor:
      "Untuk tim atau individu yang sudah punya developer atau roadmap product berikutnya.",
    includes: [
      "Source project yang rapi",
      "Catatan setup",
      "Panduan deployment",
      "Ketentuan ownership",
    ],
    accent: "coral",
  },
  {
    number: "05",
    title: "Maintenance",
    summary:
      "Perawatan berkelanjutan untuk update, improvement kecil, dan detail yang menjaga website tetap berguna setelah launch.",
    bestFor:
      "Untuk kamu yang lebih nyaman punya partner tepercaya daripada mengurus setiap perubahan sendirian.",
    includes: [
      "Update content",
      "Penyempurnaan interface",
      "Technical checks",
      "Support window yang disepakati",
    ],
    accent: "pink",
  },
];
