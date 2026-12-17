# Catatan perubahan

## Putaran 23

- `M` menyalakan dan mematikan suara angin; tercantum di daftar pintasan dan di tooltip tombolnya.
- Mode warna paksa: pilihan terpilih, bilah progres, cincin kembali ke atas, dan peta perjalanan kini terlihat.
- `prefers-contrast: more` memberi tepi tegas pada pemilih.

## Putaran 22

- Bab 5 "Celah gunung" terbit: ceritanya tamat.
- Pembaca menutup cerita dengan tanda 完 dan tombol baca dari awal.
- Hero, daftar bab, peta, dan formulir tidak lagi menjanjikan bab berikutnya.

## Putaran 21

- Akhir bab menampilkan tokoh dan kata yang disebut; memilihnya menutup pembaca dan membuka bagiannya.
- Panel tokoh dan glosarium menunjukkan bab tempat mereka muncul.
- Tautan ke tokoh atau kata kini juga memindahkan fokus ke sana.

## Putaran 20

- Daftar isi di pembaca bab: lompat ke bab mana pun, dengan tanda Selesai, Baru, dan Segera.
- Tombol `I` membukanya; `Esc` menutup daftar dulu sebelum menutup pembaca.
- Daftar isi tidak ikut tercetak.

## Putaran 19

- Tautan langsung ke istilah glosarium (`#kata/<id>`): membuka katanya, mengosongkan pencarian, dan bisa disalin.
- Alamat mengikuti kata yang terbuka.
- Tombol salin tautan tidak ikut tercetak.

## Putaran 18

- Tautan langsung ke bingkai galeri (`#bingkai/<id>`) dan tokoh (`#tokoh/<id>`), dengan tombol salin di lightbox dan panel tokoh.
- Satu modul `links.js` membaca dan membuat semua tautan, termasuk `#baca/<id>`; diuji untuk semua id.
- Penyalinan teks dipusatkan di `clipboard.js`; tautan bab kini ikut cadangan textarea.
- Tombol `-`, `+`, dan `T` yang ditekan cepat di pembaca kini selalu dihitung.

## Putaran 17

- Pintasan lompat baru: `S` papan cerita, `P` perjalanan, `N` Kabari aku.
- `/` membuka pencarian glosarium, dengan petunjuk tombol di labelnya.
- Pembaca bab: `-` dan `+` mengubah ukuran teks, `T` mengganti tema baca.
- Ukuran teks pindah ke `preferences.js` dan diuji; setiap pintasan lompat diuji menuju elemen yang benar-benar ada.

## Putaran 16

- Di ponsel kecil, formulir "Kabari aku", larik gerhana, serta judul daftar bab dan galeri tidak lagi melewati layar.
- Keterangan peta perjalanan disusun dari titik yang digambar; sebelumnya menyebut tempat yang sudah tidak ada.
- Nomor di peta lebih terbaca di ponsel, dan tiap bab yang terbuka bisa langsung dibaca dari keterangan peta.

## Putaran 15

- Lightbox galeri punya pemilih nomor bingkai, serta Home dan End untuk bingkai pertama dan terakhir.
- Data bingkai pindah ke `src/content/gallery.js` dan diuji; jumlah di pengantar galeri mengikuti data.
- Dialog pintasan menulis "atau" di antara tombol pilihan, bukan `+` yang terbaca sebagai kombinasi, dan mencantumkan tombol galeri.
- Lightbox galeri dan dialog pintasan tidak lagi melebar melewati layar 320px.

## Putaran 14

- Tema baca "Kertas" di pembaca bab, tersimpan di perangkat, lolos kontras AA di tiga suasana.
- Perkiraan menit tersisa saat membaca.
- Pencarian glosarium tanpa peduli diakritik, dengan jumlah hasil, keadaan kosong, dan Escape.
- Kontrol baru tidak ikut tercetak.
- Pengujian baru untuk preferensi tema, kontras tema kertas, sisa menit, dan pencarian.

## Putaran 13

- Stylesheet Google Fonts dimuat tanpa memblokir render pertama (`preload`, dengan cadangan `noscript`).
- Semua teks Jepang memakai satu tumpukan font Mincho lewat token `--font-kanji`; romaji tetap huruf Latin.
- Mode warna paksa: tombol mendapat garis tepi, dekorasi (kanji hero, grain, bara) disembunyikan.
- Mode kontras tinggi: teks hero lebih tegas dan grain mati.
- Pengujian baru: tanpa em dash di teks halaman, kebersihan prosa bab, dasar `index.html`.
- `.gitignore` mengabaikan log, metadata OS, dan keluaran cakupan.

## Putaran 12

- Daftar bab menampilkan jumlah bab selesai dan perkiraan menit tersisa.
- Progres baca hanya menerima bab yang sudah terbuka; ID dobel dan posisi gulir yang rusak diabaikan.
- Posisi baca tidak hilang saat pindah bab atau menutup pembaca dengan cepat.
- Menahan `?` tidak lagi membuat dialog pintasan berkedip.
- Galeri membiarkan panah ber-modifier untuk browser dan mengumumkan keterangan bingkai baru.
- Nama tombol suara tetap; tombol pita tidak lagi memakai status tekan.
- Tombol bagikan tidak menyalin tautan saat lembar bagikan masih terbuka, dan fokus kembali setelah salin cadangan.
- Pengujian baru: penyimpanan yang diblokir, event progres dan reset, serta pencarian path artwork.

## Putaran 11

- Bab 4 "Bulan baru" terbuka.
- Tokoh baru Ishida dan istilah "Gulungan" di glosarium.
- Adegan keenam "Pagar desa" di storyboard; label adegan disusun dari daftar bab.
- Hitungan dalam kata (tokoh, istilah, adegan, bab) diturunkan dari data.
- Bab terbuka terbaru yang belum selesai ditandai "Baru".

## Putaran 10

- Varian artwork 1280px dan 1920px diturunkan dari sumber 4K (`scripts/resize-artwork.py`).
- Hero, preload, thumbnail, pembaca, storyboard, dan potret tokoh memakai `srcset`.
- Tiga layer hero berukuran 326 KB pada varian 1920px, dibanding 1.221 KB pada 4K. Layar
  padat piksel tetap menerima 4K, jadi penghematan terasa di layar 1x.
- Latar CSS memakai 1920px; galeri tetap 4K karena memperbesar potongan gambar.
- Pengujian memastikan setiap path gambar punya berkasnya.

## Putaran 9

- Panel terakhir storyboard terbaca di semua suasana (dari 2,03:1 menjadi 9,09:1 di malam hari).
- Judul gerhana memakai warna terang di suasana Malam agar tidak tenggelam di matahari biru.
- Pengujian kontras untuk ketiga palet suasana.
- Validasi email dipindah ke `src/content/email.js` beserta pengujiannya.
- Fokus kolom email setelah "Ganti alamat" tidak lagi bergantung pada animation frame.

## Putaran 8

- Tautan footer setinggi 44px agar mudah ditekan.
- Tombol suara tidak lagi menimpa tombol baca di jendela desktop yang pendek.
- Dialog galeri hanya memakai `aria-labelledby` saat keterangannya ada.
- Tautan navigasi dan pintasan disatukan di `src/content/navigation.js`.
- Pengujian baru: tombol lompat tidak bertabrakan, setiap tautan punya bagian tujuan.

## Putaran 7

- Peta perjalanan memakai judul, catatan, dan status dari daftar bab.
- Angka besar di storyboard diberi label "Adegan" agar tidak terbaca sebagai nomor bab.
- Tautan `#baca/<id>` yang ditempel di halaman terbuka kini langsung membuka bab.
- Fokus keyboard pindah ke judul daftar bab setelah jejak baca dihapus.
- Pengujian baru menjaga peta, fallback tanpa JavaScript, dan manifest tetap sesuai konten.

## Putaran 6

- Tombol baca di header dan hero berubah menjadi "Lanjutkan" bila ada jejak baca.
- Tombol huruf `H` `K` `B` `T` `D` `G` melompat antarbagian, dan tidak aktif saat dialog terbuka.
- Pengujian otomatis (`npm test`) untuk daftar bab dan penyimpanan jejak baca.
- Aturan cetak tanpa elemen tetap dan efek gerak, teks hitam agar terbaca tanpa warna latar.
- Kanji hero disembunyikan di jendela pendek, semua kanji bertanda `lang="ja"`.
- `engines` mewajibkan Node 20 atau lebih baru.

## Putaran 5

- Tombol "Lanjutkan" menampilkan persen progres bab.
- Kerangka kanji di hero mengikuti warna suasana.
- Tombol "Hapus jejak baca" (dua langkah) membersihkan bab terakhir, penanda selesai, dan posisi gulir.

## Putaran 4

- Pembaca membuka bab di posisi terakhir dibaca (`kage:scroll` di `localStorage`).
- Tombol "Salin tautan bab" di akhir bab, memakai tautan `#baca/<id>`.
- Gambar hasil potongan di bawah hero dimuat malas.
- Ikon aplikasi terpasang punya pintasan "Baca bab pertama".
- `npm run check` menjalankan build produksi.
- Fallback tanpa JavaScript menampilkan daftar bab yang terbuka.

## Putaran 3

- Motif kanji 影 di hero, baris meta bab terbuka dan menit baca.
- Penanda "Selesai" di daftar bab, tautan langsung `#baca/<id>`.
- Halaman error saat render gagal, chunk React terpisah.
- `DESIGN.md` memuat arah desain dan dial-nya.

## Putaran 2

- Tombol baca utama dan petunjuk gulir di hero.
- Warna bar browser dan scrollbar mengikuti suasana.
- Judul tab mengikuti bab yang dibaca, baris kredit di footer.

## Putaran 1

- Pembaca multi-bab, daftar bab, tokoh, glosarium, peta perjalanan, galeri.
- Gerhana matahari, storyboard menyamping, bara hero, tirai intro.
- Header lengket, form "Kabari aku" (demo), metadata SEO.
