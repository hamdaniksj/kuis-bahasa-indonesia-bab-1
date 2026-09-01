# PLAN — Kuis Bahasa Indonesia Bab 1

## Tujuan
Membuat game kuis kelas 5 SD berbahasa Indonesia dengan pengalaman ekspedisi edukatif.

## Risiko dan mitigasi
- **Soal berulang:** setiap sesi membuat salinan bank soal, mengacak Fisher-Yates, lalu mengambil 10 soal pertama; indeks sesi tidak pernah dipakai dua kali.
- **Pengalaman siswa:** status soal, timer, skor, streak, dan umpan balik selalu terlihat; pilihan terkunci setelah dijawab.
- **Responsif:** layout berubah dari dua kolom ke satu kolom pada layar kecil dan tombol memenuhi area sentuh.
- **Keterbacaan:** font display dan body dipisahkan, kontras tinggi, serta label status tidak hanya bergantung pada warna.

## Kriteria verifikasi
- Tombol Mulai membuka sesi baru dengan urutan soal acak.
- Dalam satu sesi, nomor soal 1–10 unik.
- Jawaban benar menambah skor dan streak; jawaban salah menampilkan penjelasan.
- Timer berakhir otomatis dan tetap mengunci soal.
- Sesi dapat diulang dengan urutan baru.
- Tidak ada error TypeScript/build.
- Tampilan terlihat baik pada desktop dan mobile.
