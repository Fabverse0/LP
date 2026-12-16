// Adegan storyboard. Label bab disusun dari daftar bab, jadi judul dan status
// "Segera" tidak pernah tertinggal.
import { chapters } from "./chapters.js";

const scenes = [
  {
    id: "ladang",
    title: "Ladang",
    chapter: 1,
    line: "Rumput menutup bekas langkah. Matahari tinggal merah.",
    tone: "blue",
    image: {
      src: "/images/kage-ronin-4k.webp",
      alt: "Siluet ronin berdiri di rumput gelap di depan matahari merah.",
      position: "50% 62%",
    },
  },
  {
    id: "gerobak",
    title: "Gerobak",
    chapter: 1,
    moment: "Roda di lumpur",
    line: "Sebuah roda tersangkut di lumpur. Untuk pertama kali, ia berhenti.",
    tone: "red",
    image: {
      src: "/images/kage-landscape-4k.webp",
      alt: "Jalan tanah turun dari ladang menuju pepohonan.",
      position: "24% 78%",
    },
  },
  {
    id: "sungai",
    title: "Sungai",
    chapter: 2,
    line: "Jembatan sudah dirobohkan. Mereka menyeberang di air setinggi lutut.",
    tone: "night",
    image: {
      src: "/images/kage-landscape-4k.webp",
      alt: "Lembah gelap di bawah langit senja.",
      position: "74% 88%",
    },
  },
  {
    id: "kain",
    title: "Kain tanpa lambang",
    chapter: 3,
    line: "Bekas jahitan membentuk lingkaran kosong. Ia tidak mau membawanya lagi.",
    tone: "paper",
    image: {
      src: "/images/kage-ronin-layer.webp",
      alt: "Siluet ronin tanpa latar, hanya bayangan.",
      position: "50% 58%",
    },
  },
  {
    id: "pagar",
    title: "Pagar desa",
    chapter: 4,
    line: "Gerobak turun ke sungai. Ia menambah minyak lentera dan menunggu.",
    tone: "blue",
    image: {
      src: "/images/kage-ronin-4k.webp",
      alt: "Ronin berjaga sendirian menghadap arah matahari.",
      position: "50% 70%",
    },
  },
  {
    id: "celah",
    title: "Celah gunung",
    chapter: 5,
    line: "Dua orang yang pernah berjaga bersama mengembalikan perintah ke puncaknya.",
    tone: "ember",
    image: {
      src: "/images/kage-landscape-4k.webp",
      alt: "Matahari merah besar di atas punggung gunung.",
      position: "50% 28%",
    },
  },
];

export const panels = scenes.map((scene) => {
  const chapter = chapters.find((entry) => entry.number === scene.chapter);
  const name = chapter.status === "available" ? (scene.moment ?? chapter.title) : "Segera";
  return { ...scene, kicker: `Bab ${chapter.number} · ${name}` };
});
