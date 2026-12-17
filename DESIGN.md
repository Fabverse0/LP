# Arah desain Kage

## Pembacaan

Kisah visual fiktif untuk pembaca cerita, bergaya sinematik editorial.
Dial: ENERGY 3 / RHYTHM 3 / MOTION 3.

## Identitas

- **Motif:** kanji 影 (kage, bayangan). Muncul di intro, hero, dan daftar bab.
- **Aksen:** merah matahari (`--red-bright`), dipakai pada satu tindakan utama per layar.
- **Warna:** malam (`--night`), biru dingin (`--blue`), merah (`--red`), kertas (`--paper`),
  kertas merah muda (`--pink-paper`). Seluruhnya berubah mengikuti suasana
  senja, sisa bara, atau malam melalui `.site-shell[data-hour]`.
- **Huruf:** Libre Franklin 700 untuk judul (rapat, huruf kapital, pelacakan negatif),
  Source Serif 4 untuk teks. Alasan: judul tebal terbaca dari jauh di atas gambar,
  serif menjaga bacaan panjang nyaman.
- **Bentuk:** sudut tajam, tanpa kartu membulat. Warna datar menjadi bidang penuh.

## Tema baca

- **Kertas** menukar token malam dan kertas hanya di dalam pembaca, memakai warna yang
  sudah ada di palet. Alasannya: bacaan panjang di siang hari lebih nyaman gelap di atas
  terang, tanpa menambah warna baru.
- Halaman di luar pembaca tetap gelap karena identitasnya senja.

## Alasan komposisi

- Setiap bagian adalah satu bab warna dengan komposisinya sendiri, bukan template
  judul tengah plus kartu seragam (RHYTHM 3).
- Gerak besar hanya di tiga tempat: hero, gerhana matahari, storyboard menyamping.
  Sisanya tenang (MOTION 3 berarti terarah, bukan di mana-mana).
- Satu gambar sumber dipakai ulang dengan potongan berbeda, jadi cerita terasa
  satu dunia.

## Batas yang dijaga

- Tidak ada statistik, testimoni, atau klaim yang dibuat-buat. Angka di halaman
  (jumlah bab, menit baca) dihitung dari konten sebenarnya.
- Form "Kabari aku" adalah demo dan mengatakannya terang-terangan.
- Semua gerak berhenti saat `prefers-reduced-motion: reduce`.
- Tanpa em dash di teks yang tampil.

## Mode warna paksa

Warna latar diganti sistem, jadi keadaan terpilih tidak boleh hanya berupa isian. Satu aturan di
`styles.css` memberi `Highlight` pada semua penanda keadaan (`aria-pressed`, `aria-selected`,
`aria-current`, `.is-active`). Bilah dan garis SVG memakai warna sistem di berkas komponennya. Satu tes
menjaga daftar penanda itu tetap lengkap.

## Akhir cerita

Bab terakhir ditutup dengan tanda 完 dan ajakan membaca ulang, bukan janji lanjutan. Kalimat
yang bergantung pada ada tidaknya bab berikutnya bertanya ke `storyComplete()`, tidak ditulis mati.

## Cerita dan dunia

Daftar tokoh dan kata per bab dihitung dari teks bab, bukan ditulis tangan. Tiap entri hanya
menyebut bagaimana cerita memanggilnya (`mentions`), jadi bab baru ikut terhubung sendiri.
Pencocokan hanya kata utuh, dengan akhiran `-nya`. Pengujian memastikan tiap entri punya bab.

## Pintasan di pembaca

Di dalam pembaca, `T` berarti tema, bukan lompat ke Tokoh. Pintasan halaman sudah mati saat dialog terbuka, jadi huruf yang sama bisa dipakai ulang tanpa bentrok. `I` (isi) membuka daftar isi, dan `Esc` mundur satu tingkat: daftar dulu, baru pembaca. Ukuran teks memakai `-` dan `+` agar mirip zoom peramban, tetapi tanpa Ctrl sehingga zoom peramban tetap utuh.

## Tautan di alamat

Alamat diganti dengan `history.replaceState`, bukan dengan menulis `location.hash`. Cara ini tidak menambah riwayat untuk tiap bingkai atau tokoh, dan tidak memicu lompatan gulir. Tombol Kembali tetap membawa pembaca keluar dari halaman, bukan menelusuri setiap bingkai yang pernah dibuka.
