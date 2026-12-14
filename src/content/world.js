// Isi dunia Kage: tokoh, istilah, jalur perjalanan, dan larik pendek.
// Semua teks mengikuti nada bab pertama: tenang, kalimat pendek.

import { chapters } from "./chapters.js";

export const characters = [
  {
    id: "ronin",
    // How the story refers to them.
    mentions: ["ronin"],
    name: "Kage",
    role: "Sang ronin",
    kanji: "影",
    reading: "kage · bayangan",
    bio: [
      "Ia melepas lambang tuannya siang tadi dan menyimpan kainnya di dasar kantong.",
      "Kakinya masih mengikuti perintah orang yang telah mati, sampai sebuah roda tersangkut di lumpur.",
    ],
    quote: "Jalan tidak memutuskan apa pun. Aku yang belum berani.",
    image: {
      src: "/images/kage-ronin-4k.webp",
      alt: "Siluet ronin berdiri di rumput gelap menghadap matahari merah.",
      position: "50% 58%",
    },
  },
  {
    id: "perempuan",
    // How the story refers to them.
    mentions: ["perempuan itu", "perempuan bergerobak"],
    name: "Perempuan bergerobak",
    role: "Penarik roda",
    kanji: "車",
    reading: "kuruma · roda",
    bio: [
      "Ia menarik gerobak berisi jeruk menuju desa di tepi sungai.",
      "Ia tidak meminta bantuan, tetapi tidak menolak tangan yang datang.",
    ],
    quote: "Ambillah. Jeruk ini tidak akan sampai ke pasar tanpa rodamu.",
    image: {
      src: "/images/kage-landscape-4k.webp",
      alt: "Ladang luas di bawah langit senja, jalan turun menuju pepohonan.",
      position: "22% 70%",
    },
  },
  {
    id: "anak",
    // How the story refers to them.
    mentions: ["anak itu"],
    name: "Anak berlentera",
    role: "Penjaga cahaya",
    kanji: "灯",
    reading: "tomoshibi · nyala",
    bio: [
      "Ia memeluk lentera yang belum menyala sepanjang jalan.",
      "Saat roda terangkat, ia menyalakannya dan melindungi sumbunya dengan dua tangan.",
    ],
    quote: "Kalau gelap datang, kita sudah punya cahaya.",
    image: {
      src: "/images/kage-grass-layer.webp",
      alt: "Helai rumput tinggi dalam bayangan senja.",
      position: "70% 85%",
    },
  },
  {
    id: "ishida",
    // How the story refers to them.
    mentions: ["Ishida"],
    name: "Ishida",
    role: "Pembawa perintah",
    kanji: "石",
    reading: "ishi · batu",
    bio: [
      "Ia berjaga di gerbang yang sama dengan Kage selama tujuh musim dingin.",
      "Ia datang membawa perintah orang yang telah mati, dan belum tahu apakah ia masih bisa memilih.",
    ],
    quote: "Kau tidak bisa melepas lambang dari dirimu sendiri.",
    image: {
      src: "/images/kage-landscape-4k.webp",
      alt: "Punggung gunung gelap, arah datangnya para penunggang.",
      position: "76% 52%",
    },
  },
  {
    id: "tuan",
    // How the story refers to them.
    mentions: ["tuannya", "tuan kita"],
    name: "Sang tuan",
    role: "Yang telah mati",
    kanji: "主",
    reading: "nushi · tuan",
    bio: [
      "Ia menuliskan perintah terakhir: capai celah gunung sebelum malam.",
      "Ia tidak pernah muncul, tetapi suaranya mengikuti setiap langkah.",
    ],
    quote: "Sebelum malam. Celah gunung. Jangan berhenti.",
    image: {
      src: "/images/kage-landscape-4k.webp",
      alt: "Matahari merah besar tenggelam di balik punggung gunung.",
      position: "50% 30%",
    },
  },
];

export const glossary = [
  {
    id: "ronin",
    term: "Ronin",
    kanji: "浪人",
    romaji: "rōnin",
    meaning:
      "Samurai tanpa tuan. Kata itu berarti orang yang terombang-ambing seperti ombak. Kage menjadi ronin pada hari tuannya mati, tetapi baru merasakannya di persimpangan.",
  },
  {
    id: "kamon",
    term: "Kamon",
    mentions: ["kamon", "lambang"],
    kanji: "家紋",
    romaji: "kamon",
    meaning:
      "Lambang keluarga yang dijahit di pakaian. Kage melepasnya siang tadi. Bekas jahitannya masih terlihat, seperti nama yang belum benar-benar hilang.",
  },
  {
    id: "celah-gunung",
    term: "Celah gunung",
    kanji: "峠",
    romaji: "tōge",
    meaning:
      "Titik tertinggi jalur pendakian, tempat satu lembah berganti ke lembah lain. Perintah terakhir menunjuk ke sana. Kabut menutupnya sebelum senja habis.",
  },
  {
    id: "sumpah",
    term: "Sumpah",
    kanji: "誓い",
    romaji: "chikai",
    meaning:
      "Janji yang diucapkan kepada tuan. Ia tidak berakhir saat tuannya mati. Ia hanya berubah menjadi pertanyaan.",
  },
  {
    id: "lentera",
    term: "Lentera",
    kanji: "提灯",
    romaji: "chōchin",
    meaning:
      "Lampu kertas yang dibawa dengan tangan. Cahayanya kecil dan pucat di bawah langit merah. Cukup untuk melihat langkah berikutnya.",
  },
  {
    id: "jalan-sungai",
    term: "Jalan sungai",
    mentions: ["jalan sungai", "jalan di sebelah sungai", "pohon di dekat sungai"],
    kanji: "川沿い",
    romaji: "kawazoi",
    meaning:
      "Jalur tanah yang turun ke pepohonan di tepi air. Tidak ada perintah yang menunjuk ke sana. Kage memilihnya sendiri.",
  },
  {
    id: "jeruk",
    term: "Jeruk",
    kanji: "蜜柑",
    romaji: "mikan",
    meaning:
      "Buah dingin yang sedikit penyok, diberikan tanpa kata. Imbalan pertama yang diterima Kage bukan dari seorang tuan.",
  },
  {
    id: "gulungan",
    term: "Gulungan",
    kanji: "巻物",
    romaji: "makimono",
    meaning:
      "Kertas panjang yang digulung, tempat perintah ditulis. Ishida membacanya tanpa menaikkan suara. Setelah digulung lagi, isinya tidak berubah.",
  },
  {
    id: "senja",
    term: "Senja",
    kanji: "黄昏",
    romaji: "tasogare",
    meaning:
      "Waktu ketika wajah sulit dikenali dari kejauhan. Di jam itulah semua keputusan dalam cerita ini diambil.",
  },
];

// Titik di peta perjalanan. x/y dalam satuan viewBox 1000 x 600.
// Hanya tempat dan koordinat yang ditulis di sini. Judul, catatan, dan status
// diambil dari daftar bab supaya peta tidak bisa berbeda dari ceritanya.
const route = [
  { id: "ladang", chapter: 1, place: "Ladang", x: 90, y: 470 },
  { id: "sungai", chapter: 2, place: "Sungai", x: 330, y: 360 },
  { id: "desa", chapter: 3, place: "Desa hulu", x: 520, y: 470 },
  { id: "pagar", chapter: 4, place: "Pagar desa", x: 730, y: 300 },
  { id: "celah", chapter: 5, place: "Pendakian", x: 900, y: 120 },
];

export const waypoints = route.map((stop) => {
  const chapter = chapters.find((entry) => entry.number === stop.chapter);
  return {
    ...stop,
    title: chapter.title,
    note: chapter.intro,
    released: chapter.status === "available",
  };
});

// Keterangan peta untuk pembaca layar, disusun dari titik yang digambar.
export function journeyDescription(stops = waypoints) {
  const places = stops.map((stop) => stop.place.toLowerCase());
  return `Peta jalur Kage, berurutan: ${places.join(", ")}.`;
}

// Larik pendek untuk pita berjalan. Tiga larik pertama membentuk haiku 5-7-5.
export const haiku = {
  title: "Haiku senja",
  lines: ["Senja yang merah", "gerobak lepas lumpur", "lentera kecil"],
};

export const marqueeLines = [
  ...haiku.lines,
  "Tanpa tuan",
  "Sebuah jeruk",
  "Jalan memilih sendiri",
];

// Jalur tangan: kurva yang sedikit goyah melewati setiap titik.
export const journeyPath =
  "M90 470 C 150 430, 200 470, 250 420 S 300 350, 330 360 C 370 372, 400 430, 450 450 S 500 480, 520 470 C 570 446, 600 400, 650 360 S 700 310, 730 300 C 780 284, 800 230, 840 190 S 880 140, 900 120";
