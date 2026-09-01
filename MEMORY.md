# MEMORY — Kuis Bahasa Indonesia Bab 1

Implementasi akhir memakai satu halaman React dengan tiga layar: pembuka, bermain, dan hasil. Bank berisi 25 soal lintas ide pokok, kalimat utama, kata baku, sinonim, antonim, ringkasan, tanda baca, kalimat efektif, kata hubung, makna ungkapan, informasi tersurat, imbuhan, tokoh, peribahasa, gagasan pendukung, latar, amanat, dan kesimpulan. Setiap sesi memilih seluruh 25 soal melalui Fisher-Yates shuffle, sehingga semua soal tampil dalam urutan acak tanpa pengulangan; memulai kembali setelah refresh membuat urutan sesi baru.

Visual final menggunakan kompas-matahari inline dengan pusat berbentuk halaman, wordmark bergaris rute, peta misi lima pulau dengan jalur putus-putus, serta Compass Yellow sebagai warna aksi. Aset generated yang sempat dibuat tetap dicatat di ASSETS.md, tetapi placeholder gambar gagal tidak dipakai pada UI final; papan misi memakai SVG inline supaya tidak bergantung pada aset yang belum selesai.

Verifikasi: `pnpm check` lulus, `pnpm build` lulus. Screenshot desktop dan mobile menunjukkan halaman pembuka responsif. Log browser tidak mencatat error. Build masih memberi peringatan umum ukuran bundle dan baseline-browser-mapping yang sudah lama, bukan kegagalan aplikasi.
