# STRUCTURE — Kuis Bahasa Indonesia Bab 1

`client/src/App.tsx` menyediakan routing minimal ke halaman game. `client/src/pages/Home.tsx` memuat bank soal, algoritme pengacakan, state sesi, timer, tampilan start/playing/result, dan komponen visual game karena produk ini adalah satu layar kuis mandiri. `client/src/index.css` berisi token warna, tipografi, tekstur, dan motion. Aset visual memakai URL `/manus-storage/...` yang berasal dari aset proyek, bukan file media lokal.

Model utama adalah `Question { id, island, topic, prompt, options, answer, explanation }`. State sesi terdiri atas `screen`, `questions`, `currentIndex`, `selected`, `score`, `streak`, `bestStreak`, dan `secondsLeft`. Bank soal diacak dengan Fisher-Yates pada awal sesi dan dipotong menjadi 10 item sehingga tidak ada pengulangan dalam satu sesi.
