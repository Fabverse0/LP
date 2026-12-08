const RONIN = "/images/kage-ronin-4k.webp";
const LANDSCAPE = "/images/kage-landscape-4k.webp";

// Each frame is a crop of one of the two 4K plates. `focus` is the point of the
// plate that should sit in the frame (object-position) and `zoom` scales around it.
// Both plates carry letterbox bars, so every crop zooms at least enough to lose them.
export const frames = [
  {
    id: "matahari",
    src: RONIN,
    focus: "49.5% 44%",
    zoom: 2.1,
    aspect: "3 / 4",
    caption: "Matahari turun pelan, seperti tak ingin melihat akhir hari.",
    label: "Matahari",
  },
  {
    id: "ronin",
    src: RONIN,
    focus: "48.6% 62%",
    zoom: 2.7,
    aspect: "4 / 5",
    caption: "Ia berjalan tanpa menoleh. Pedangnya diam di sisi.",
    label: "Ronin",
  },
  {
    id: "rumput",
    src: LANDSCAPE,
    focus: "22% 78%",
    zoom: 2.2,
    aspect: "21 / 9",
    caption: "Rumput menyimpan sisa cahaya terakhir.",
    label: "Rumput",
  },
  {
    id: "gunung",
    src: LANDSCAPE,
    focus: "58% 58%",
    zoom: 2.4,
    aspect: "16 / 10",
    caption: "Gunung itu sudah ada sebelum ia lahir, dan tetap ada sesudahnya.",
    label: "Gunung",
  },
  {
    id: "jalan",
    src: LANDSCAPE,
    focus: "48% 84%",
    zoom: 2.6,
    aspect: "1 / 1",
    caption: "Jalan setapak yang hanya terlihat oleh yang pernah lewat.",
    label: "Jalan",
  },
  {
    id: "bentang",
    src: RONIN,
    focus: "50% 50%",
    zoom: 1.14,
    aspect: "16 / 9",
    caption: "Satu sosok, satu matahari, satu ladang yang luas.",
    label: "Bentang",
  },
  {
    id: "langit",
    src: LANDSCAPE,
    focus: "16% 26%",
    zoom: 2.2,
    aspect: "3 / 2",
    caption: "Langit merah, tanpa satu burung pun.",
    label: "Langit",
  },
];

export const frameNumber = (index) => String(index + 1).padStart(2, "0");

/** Bingkai tujuan untuk sebuah tombol, atau null bila tombol itu bukan navigasi. */
export function frameForKey(key, index, total = frames.length) {
  if (key === "ArrowLeft") return (index - 1 + total) % total;
  if (key === "ArrowRight") return (index + 1) % total;
  if (key === "Home") return 0;
  if (key === "End") return total - 1;
  return null;
}
