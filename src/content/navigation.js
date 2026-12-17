// Tautan header dan pintasan lompat. Daftar bantuan disusun dari data yang sama
// dengan yang dipakai penangan tombol, jadi keduanya tidak bisa berbeda.
export const navLinks = [
  { href: "#story", label: "Kisah" },
  { href: "#chapters", label: "Bab" },
  { href: "#characters", label: "Tokoh" },
  { href: "#world", label: "Dunia" },
  { href: "#gallery", label: "Bingkai" },
];

export const jumpTargets = [
  { key: "h", id: "top", label: "Ke awal halaman" },
  { key: "k", id: "story", label: "Ke bagian Kisah" },
  { key: "b", id: "chapters", label: "Ke daftar bab" },
  { key: "t", id: "characters", label: "Ke bagian Tokoh" },
  { key: "d", id: "world", label: "Ke bagian Dunia" },
  { key: "s", id: "storyboard", label: "Ke papan cerita" },
  { key: "p", id: "journey", label: "Ke peta Perjalanan" },
  { key: "g", id: "gallery", label: "Ke galeri Bingkai" },
  { key: "n", id: "join", label: "Ke formulir Kabari aku" },
];

export const jumpKeys = Object.fromEntries(jumpTargets.map((target) => [target.key, target.id]));

export const shortcuts = [
  { keys: ["R"], label: "Baca bab terakhir" },
  { keys: ["1"], label: "Suasana senja" },
  { keys: ["2"], label: "Suasana sisa bara" },
  { keys: ["3"], label: "Suasana malam" },
  ...jumpTargets.map((target) => ({ keys: [target.key.toUpperCase()], label: target.label })),
  { keys: ["/"], label: "Cari di glosarium" },
  { keys: ["M"], label: "Nyalakan atau matikan suara angin" },
  { keys: ["←", "→"], label: "Bab sebelumnya / berikutnya di pembaca" },
  { keys: ["←", "→"], label: "Bingkai sebelumnya / berikutnya di galeri" },
  { keys: ["Home", "End"], label: "Bingkai pertama / terakhir di galeri" },
  { keys: ["−", "+"], label: "Teks lebih kecil / besar di pembaca" },
  { keys: ["T"], label: "Ganti tema baca Gelap / Kertas" },
  { keys: ["I"], label: "Buka daftar isi di pembaca" },
  { keys: ["?"], label: "Tampilkan pintasan ini" },
];
