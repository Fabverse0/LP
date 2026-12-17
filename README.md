# Kage: The Last Light

Situs visual fiktif tentang seorang ronin di bawah matahari merah. Dibangun dengan
React 19 dan Vite 7, tanpa library animasi: semua gerak memakai CSS, Web Animations
dan satu handler scroll per bagian.

## Menjalankan

```bash
npm ci
npm run dev
```

Build produksi: `npm run build`, lalu `npm run preview`.
`npm run check` menjalankan build yang sama, dan `npm test` menjalankan
pengujian dengan runner bawaan Node (`tests/`, butuh Node 20 atau lebih baru).

## Isi halaman

| Bagian | Id | Keterangan |
| --- | --- | --- |
| Hero | `#top` | Tiga lapis parallax, bara melayang, judul muncul per huruf |
| Kisah | `#story` | Pengantar dan gambar yang terbuka seperti matahari terbit |
| Gerhana | `#eclipse` | Matahari tumbuh menelan layar, lalu berbalik ke malam |
| Bab | `#chapters` | Daftar bab dan tombol lanjut membaca |
| Suasana | `#hour` | Senja, sisa bara, malam: mengubah seluruh warna halaman |
| Tokoh | `#characters` | Daftar tokoh dengan panel yang berganti |
| Dunia | `#world` | Glosarium berkanji |
| Storyboard | `#storyboard` | Panel menyamping yang digerakkan scroll vertikal |
| Perjalanan | `#journey` | Rute yang tergambar mengikuti scroll |
| Kabari aku | `#join` | Form demo, hanya tersimpan di perangkat |
| Bingkai | `#gallery` | Galeri dengan lightbox: panah, usap, Home/End, dan pemilih nomor bingkai |

## Tautan langsung

- `#baca/<bab>` membuka pembaca di bab itu, misalnya `#baca/sungai-yang-sama`.
- `#bingkai/<bingkai>` membuka galeri di bingkai itu, misalnya `#bingkai/gunung`.
- `#tokoh/<tokoh>` memilih tokoh itu, misalnya `#tokoh/ishida`.
- `#kata/<istilah>` membuka kata itu di glosarium, misalnya `#kata/lentera`.

Pembaca, lightbox, daftar tokoh, dan glosarium punya tombol untuk menyalin tautan ini.

Ceritanya tamat dalam lima bab. Selama masih ada bab berstatus `soon`, halaman otomatis kembali
menampilkan "Segera"; begitu semuanya terbit, hero, daftar bab, peta, dan formulir menyesuaikan.

Akhir tiap bab menampilkan tokoh dan kata yang disebut di situ. Sebaliknya, panel tokoh dan
istilah glosarium menunjukkan bab tempat mereka muncul.

## Pintasan keyboard

`R` baca bab terakhir, `1` `2` `3` ganti suasana, `←` `→` pindah bab di pembaca,
`?` tampilkan daftar pintasan.

Lompat antarbagian: `H` awal, `K` kisah, `B` daftar bab, `T` tokoh, `D` dunia, `S` papan cerita, `P` perjalanan, `G` galeri, `N` Kabari aku.
`M` menyalakan atau mematikan suara angin. `/` membuka pencarian glosarium. Di pembaca bab: `-` dan `+` mengubah ukuran teks, `T` mengganti tema baca, `I` membuka daftar isi.
Pintasan tidak aktif saat dialog terbuka atau saat mengetik di kolom isian.

## Tautan ke bab

Bab bisa dibuka langsung dengan `/#baca/<id>`, misalnya `/#baca/sungai-yang-sama`.
Saat pembaca terbuka, alamat di browser otomatis menunjuk ke bab yang sedang dibaca.
Bab yang sudah digulir sampai hampir habis ditandai "Selesai" di daftar bab
(disimpan di `localStorage`, tidak ada data yang dikirim ke mana pun).

Arah desain dan alasannya ada di [DESIGN.md](DESIGN.md).

## Membaca dan mencari

- **Daftar isi** di bawah judul bab melompat ke bab mana pun dan menandai yang sudah selesai; `Esc` menutupnya tanpa menutup pembaca.
- Mode warna paksa (kontras tinggi Windows) dan `prefers-contrast: more` didukung: pilihan terpilih memakai warna sorot sistem dan bilah progres tetap terlihat.
- Pembaca bab punya tema **Gelap** dan **Kertas**; pilihannya tersimpan di perangkat.
- Sudut bawah pembaca menunjukkan perkiraan menit tersisa berdasarkan posisi gulir.
- Glosarium bisa dicari. Tanda diakritik diabaikan ("ronin" menemukan "rōnin"),
  dan Escape mengosongkan kolom pencarian.

## Sebelum commit

Jalankan `npm run check` dan `npm test`. Pengujian juga menjaga hal yang tidak terlihat
di build: tanpa em dash di teks halaman, tanda kutip dan spasi prosa bab yang rapi,
kontras palet tiap suasana, tautan navigasi yang punya bagian tujuan, serta dasar
`index.html` (bahasa, judul, viewport, zoom tidak diblokir).

## Menambah bab

Isi `paragraphs` dan ubah `status` menjadi `"available"` di `src/content/chapters.js`,
lalu tambahkan judulnya ke daftar fallback di `index.html`. Daftar bab, peta, storyboard,
dan hitungan di halaman mengikuti sendiri; `npm test` akan gagal jika ada yang tertinggal.

## Struktur

- `src/App.jsx` merangkai halaman dan state global (suasana, pembaca).
- `src/components/` satu komponen per bagian, masing-masing dengan file CSS sendiri.
- `src/content/` teks bab dan dunia cerita.
- `src/styles.css` token warna per suasana (`.site-shell[data-hour]`) dan gaya dasar.

## Aksesibilitas dan gerak

Semua animasi besar mati saat `prefers-reduced-motion: reduce`. Bagian yang di-pin
berubah menjadi susunan vertikal biasa pada layar di bawah 680px.
