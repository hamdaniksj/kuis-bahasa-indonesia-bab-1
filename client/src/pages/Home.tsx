// Style reminder: Ekspedisi Kata Nusantara — editorial adventure learning, navy ocean + Compass Yellow, route language, badge-like progress, and supportive feedback.
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, Compass, Flag, Flame, Heart, Lightbulb, RotateCcw, Sparkles, X } from "lucide-react";

type Question = {
  id: number;
  island: string;
  topic: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

const QUESTION_BANK: Question[] = [
  { id: 1, island: "Pulau Gagasan", topic: "Ide pokok", prompt: "Bacalah kalimat ini: “Membaca buku menambah pengetahuan dan memperluas wawasan.” Apa ide pokok kalimat tersebut?", options: ["Manfaat membaca buku", "Jenis-jenis buku", "Cara membeli buku", "Tempat membaca buku"], answer: 0, explanation: "Kalimat membahas manfaat membaca buku, yaitu menambah pengetahuan dan memperluas wawasan." },
  { id: 2, island: "Pulau Gagasan", topic: "Kalimat utama", prompt: "Kalimat utama biasanya berisi ... dalam sebuah paragraf.", options: ["Contoh tambahan", "Gagasan paling penting", "Kata-kata sulit", "Dialog tokoh"], answer: 1, explanation: "Kalimat utama memuat gagasan paling penting yang menjadi dasar pengembangan paragraf." },
  { id: 3, island: "Pulau Kata", topic: "Kata baku", prompt: "Manakah penulisan kata baku yang tepat?", options: ["Ijin", "Resiko", "Nasihat", "Apotik"], answer: 2, explanation: "Bentuk baku yang tepat adalah nasihat. Bentuk tidak bakunya sering ditulis nasehat." },
  { id: 4, island: "Pulau Kata", topic: "Sinonim", prompt: "Sinonim dari kata “cermat” adalah ...", options: ["Teliti", "Lalai", "Bising", "Kasar"], answer: 0, explanation: "Cermat berarti teliti atau hati-hati dalam melakukan sesuatu." },
  { id: 5, island: "Pulau Kata", topic: "Antonim", prompt: "Lawan kata “optimis” adalah ...", options: ["Semangat", "Pesimis", "Gembira", "Berani"], answer: 1, explanation: "Optimis berarti berpandangan baik; lawannya adalah pesimis." },
  { id: 6, island: "Pulau Cerita", topic: "Ringkasan", prompt: "Ringkasan yang baik harus ...", options: ["Lebih panjang dari teks asli", "Memuat semua kalimat", "Memuat inti informasi", "Menambahkan tokoh baru"], answer: 2, explanation: "Ringkasan menyajikan inti informasi dengan lebih singkat tanpa mengubah makna utama." },
  { id: 7, island: "Pulau Cerita", topic: "Urutan peristiwa", prompt: "Kata yang menunjukkan urutan waktu adalah ...", options: ["Namun", "Kemudian", "Karena", "Atau"], answer: 1, explanation: "Kemudian menunjukkan bahwa suatu peristiwa terjadi setelah peristiwa sebelumnya." },
  { id: 8, island: "Pulau Kalimat", topic: "Tanda baca", prompt: "Tanda baca yang tepat di akhir kalimat tanya adalah ...", options: ["Titik (.)", "Koma (,)", "Tanda tanya (?)", "Tanda seru (! )"], answer: 2, explanation: "Kalimat tanya diakhiri tanda tanya (?)." },
  { id: 9, island: "Pulau Kalimat", topic: "Kalimat efektif", prompt: "Kalimat yang paling efektif adalah ...", options: ["Para siswa-siswa sedang belajar.", "Siswa sedang belajar.", "Siswa-siswa para sedang belajar.", "Para siswa sedang belajar-belajar."], answer: 1, explanation: "Siswa sedang belajar sudah jelas, hemat kata, dan tidak memakai pengulangan yang tidak perlu." },
  { id: 10, island: "Pulau Kalimat", topic: "Kata hubung", prompt: "Kata hubung yang tepat: “Rani tetap berlatih ... hujan turun.”", options: ["meskipun", "dan", "atau", "sehingga"], answer: 0, explanation: "Meskipun menyatakan pertentangan antara tetap berlatih dan hujan yang turun." },
  { id: 11, island: "Pulau Makna", topic: "Makna kata", prompt: "Dalam kalimat “Dina ringan tangan membantu ibu”, arti ringan tangan adalah ...", options: ["Tangannya tidak berat", "Suka menolong", "Mudah jatuh", "Bergerak cepat"], answer: 1, explanation: "Ringan tangan adalah ungkapan yang berarti suka menolong." },
  { id: 12, island: "Pulau Makna", topic: "Informasi tersurat", prompt: "Informasi tersurat adalah informasi yang ...", options: ["Tersembunyi", "Harus ditebak", "Tertulis jelas dalam teks", "Berasal dari pendapat pembaca"], answer: 2, explanation: "Informasi tersurat dapat ditemukan langsung karena tertulis jelas di dalam teks." },
  { id: 13, island: "Pulau Gagasan", topic: "Judul", prompt: "Judul bacaan sebaiknya ... isi bacaan.", options: ["Tidak berkaitan dengan", "Mewakili isi", "Lebih sulit daripada", "Berupa pertanyaan selalu"], answer: 1, explanation: "Judul yang baik singkat dan mewakili isi utama bacaan." },
  { id: 14, island: "Pulau Kata", topic: "Imbuhan", prompt: "Kata dasar “tulis” jika mendapat imbuhan me- menjadi ...", options: ["Menulis", "Metulis", "Mentulis", "Mewulis"], answer: 0, explanation: "Imbuhan me- berubah menjadi men- sebelum kata dasar tulis sehingga menjadi menulis." },
  { id: 15, island: "Pulau Cerita", topic: "Tokoh", prompt: "Tokoh yang memiliki sifat baik dan biasanya disenangi pembaca disebut tokoh ...", options: ["Antagonis", "Protagonis", "Sampingan", "Bayangan"], answer: 1, explanation: "Protagonis adalah tokoh utama yang biasanya membawa nilai atau sifat baik dalam cerita." },
  { id: 16, island: "Pulau Makna", topic: "Peribahasa", prompt: "Arti peribahasa “Rajin pangkal pandai” adalah ...", options: ["Orang rajin akan menjadi pandai", "Orang pandai selalu rajin", "Belajar hanya perlu saat ujian", "Rajin membuat cepat lelah"], answer: 0, explanation: "Peribahasa itu mengajarkan bahwa kerajinan, terutama dalam belajar, membawa kepandaian." },
  { id: 17, island: "Pulau Gagasan", topic: "Gagasan pendukung", prompt: "Kalimat yang menjelaskan atau mendukung ide pokok disebut gagasan ...", options: ["Utama", "Pendukung", "Penutup", "Pembuka"], answer: 1, explanation: "Gagasan pendukung berfungsi menjelaskan, merinci, atau memperkuat gagasan utama." },
  { id: 18, island: "Pulau Cerita", topic: "Latar", prompt: "Keterangan tempat, waktu, dan suasana dalam cerita disebut ...", options: ["Alur", "Latar", "Amanat", "Tema"], answer: 1, explanation: "Latar menunjukkan tempat, waktu, dan suasana terjadinya peristiwa dalam cerita." },
  { id: 19, island: "Pulau Cerita", topic: "Amanat", prompt: "Pesan yang ingin disampaikan penulis melalui cerita disebut ...", options: ["Amanat", "Tokoh", "Konflik", "Sudut pandang"], answer: 0, explanation: "Amanat adalah pesan atau pelajaran yang dapat diambil dari sebuah cerita." },
  { id: 20, island: "Pulau Kata", topic: "Kata berimbuhan", prompt: "Kata berimbuhan yang tepat untuk melengkapi kalimat “Ayah sedang ... koran” adalah ...", options: ["membaca", "membacakan", "dibaca", "bacaan"], answer: 0, explanation: "Kata membaca tepat karena subjek Ayah melakukan kegiatan membaca koran." },
  { id: 21, island: "Pulau Kata", topic: "Kata baku", prompt: "Manakah kata baku yang tepat?", options: ["Aktifitas", "Aktivitas", "Aktipitas", "Aktifitaz"], answer: 1, explanation: "Menurut bentuk baku bahasa Indonesia, penulisan yang tepat adalah aktivitas." },
  { id: 22, island: "Pulau Kalimat", topic: "Tanda baca", prompt: "Tanda baca untuk memisahkan unsur-unsur dalam perincian adalah ...", options: ["Titik", "Koma", "Tanda tanya", "Tanda petik"], answer: 1, explanation: "Koma digunakan untuk memisahkan unsur-unsur dalam perincian, misalnya apel, jeruk, dan mangga." },
  { id: 23, island: "Pulau Makna", topic: "Sinonim", prompt: "Sinonim dari kata “gembira” adalah ...", options: ["Sedih", "Susah", "Senang", "Marah"], answer: 2, explanation: "Gembira memiliki arti yang sama atau bersinonim dengan senang." },
  { id: 24, island: "Pulau Makna", topic: "Antonim", prompt: "Lawan kata “hemat” adalah ...", options: ["Irit", "Boros", "Cermat", "Rajin"], answer: 1, explanation: "Hemat berarti menggunakan sesuatu secukupnya, sedangkan lawannya adalah boros." },
  { id: 25, island: "Pulau Gagasan", topic: "Kesimpulan", prompt: "Kesimpulan bacaan sebaiknya dibuat berdasarkan ...", options: ["Judul saja", "Gambar saja", "Informasi penting dalam bacaan", "Pendapat teman"], answer: 2, explanation: "Kesimpulan harus merangkum informasi penting yang benar-benar terdapat dalam bacaan." },
];

function shuffle<T>(items: T[]) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function CompassMark({ size = 48 }: { size?: number }) {
  return <svg className="compass-mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19" fill="#F7C948" stroke="#102A43" strokeWidth="3"/><path d="M24 5v8M24 35v8M5 24h8M35 24h8" stroke="#102A43" strokeWidth="3" strokeLinecap="round"/><path d="m24 14 5 10-5 10-5-10 5-10Z" fill="#FFF9ED" stroke="#102A43" strokeWidth="2"/><path d="m24 18 2 6-2 6-2-6 2-6Z" fill="#E47762"/></svg>;
}

function RouteMap({ compact = false }: { compact?: boolean }) {
  return <div className={`route-map ${compact ? "route-map-compact" : ""}`} aria-label="Peta rute lima pulau kata"><svg viewBox="0 0 640 340" role="img"><path d="M78 240 C148 137 192 265 268 168 S375 228 438 115 S532 185 581 87" fill="none" stroke="#D09E2B" strokeWidth="4" strokeDasharray="10 12" strokeLinecap="round"/><path d="M77 240 C148 137 192 265 268 168 S375 228 438 115 S532 185 581 87" fill="none" stroke="#FFF4BC" strokeWidth="8" strokeDasharray="2 20" strokeLinecap="round" opacity=".8"/>{[[78,240,"Gagasan"],[190,225,"Kata"],[268,168,"Cerita"],[438,115,"Kalimat"],[581,87,"Makna"]].map(([x,y,label], index) => <g key={label as string}><circle cx={x as number} cy={y as number} r="22" fill={index === 0 ? "#F7C948" : "#E7F0E5"} stroke="#102A43" strokeWidth="3"/><circle cx={x as number} cy={y as number} r="7" fill={index === 0 ? "#102A43" : "#66A182"}/><text x={x as number} y={(y as number) + 43} textAnchor="middle" fill="#284D54" fontSize="13" fontWeight="800">{label}</text></g>)}</svg><div className="map-compass"><CompassMark size={42} /></div><div className="map-stamp">BAB 1<br /><b>RUTE KATA</b></div></div>;
}

export default function Home() {
  const [screen, setScreen] = useState<"start" | "playing" | "result">("start");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(20);
  const question = questions[currentIndex];
  const statusLabel = useMemo(() => selected === null ? "Pilih jawaban terbaikmu" : selected === question?.answer ? "Tepat sekali!" : "Belum tepat, tetap semangat!", [selected, question]);

  const startGame = () => { setQuestions(shuffle(QUESTION_BANK)); setCurrentIndex(0); setSelected(null); setScore(0); setStreak(0); setBestStreak(0); setSecondsLeft(20); setScreen("playing"); };
  useEffect(() => { if (screen !== "playing" || selected !== null) return; const timer = window.setInterval(() => setSecondsLeft((value) => { if (value <= 1) { setSelected(-1); return 0; } return value - 1; }), 1000); return () => window.clearInterval(timer); }, [screen, selected, currentIndex]);
  const chooseAnswer = (index: number) => { if (selected !== null) return; setSelected(index); if (index === question.answer) { setScore((value) => value + 100 + secondsLeft * 5); setStreak((value) => { const next = value + 1; setBestStreak((best) => Math.max(best, next)); return next; }); } else setStreak(0); };
  const nextQuestion = () => { if (currentIndex === questions.length - 1) setScreen("result"); else { setCurrentIndex((value) => value + 1); setSelected(null); setSecondsLeft(20); } };

  return <main className="game-shell">
    <div className="map-wash" />
    <header className="topbar"><div className="brand"><CompassMark size={48} /><div><span className="eyebrow">EKSPEDISI BELAJAR</span><strong>Jelajah <span className="wordmark-route">Kata</span></strong></div></div>{screen === "playing" && <div className="mission-chip"><Flag size={16} /> Misi 01 / Bab 1</div>}<div className="top-note"><Compass size={17} /> Kelas 5 SD</div></header>

    {screen === "start" && <section className="start-layout"><div className="hero-copy"><span className="kicker"><Sparkles size={15} /> PETA MISI TERBUKA</span><h1>Temukan jawaban,<br /><em>taklukkan kata.</em></h1><p>Ikuti jejak soal Bahasa Indonesia Bab 1. Setiap permainan memilih 25 soal berbeda secara acak—jadi setiap ekspedisi punya rute baru.</p><div className="hero-route"><span className="route-line" /><span>Rute baru menunggumu</span><span className="route-pin">●</span></div><button className="primary-button" onClick={startGame}>Mulai ekspedisi <ArrowRight size={19} /></button><div className="mini-stats"><span><b>25</b> soal di bank</span><span><b>25</b> misi per sesi</span><span><b>∞</b> rute baru</span></div></div><div className="map-card"><div className="map-card-label"><span>RUTE BAB 1</span><b>5 pulau kata</b></div><div className="route-dots"><i className="active" /><i /><i /><i /><i /></div><RouteMap /><div className="map-card-bottom"><span><Compass size={15} /> Peta misi siswa</span><b>Mulai dari sini →</b></div></div></section>}

    {screen === "playing" && question && <section className="play-layout"><aside className="progress-panel"><div className="progress-heading"><span>RUTE EKSPEDISI</span><b>{currentIndex + 1} / {questions.length}</b></div><div className="route-rail">{questions.map((item, index) => <div key={item.id} className={`route-node ${index < currentIndex ? "done" : index === currentIndex ? "current" : ""}`}><span>{index < currentIndex ? <Check size={13} /> : index + 1}</span>{index === currentIndex && <small>{item.island}</small>}</div>)}</div><div className="tip-box"><Lightbulb size={18} /><div><b>Petunjuk</b><p>Baca pertanyaan perlahan. Pilihan terbaik biasanya paling sesuai dengan makna kalimat.</p></div></div></aside><div className="question-area"><div className="question-meta"><span className="topic-pill">{question.topic}</span><span className={`timer ${secondsLeft <= 5 ? "urgent" : ""}`}><span className="timer-dot" /> {secondsLeft} detik</span></div><div className="question-card"><span className="question-number">PERTANYAAN {String(currentIndex + 1).padStart(2, "0")}</span><h2>{question.prompt}</h2><div className="options">{question.options.map((option, index) => { const isCorrect = index === question.answer; const isSelected = index === selected; const state = selected === null ? "" : isCorrect ? "correct" : isSelected ? "wrong" : "muted"; return <button key={option} className={`option ${state}`} onClick={() => chooseAnswer(index)} disabled={selected !== null}><span className="option-letter">{String.fromCharCode(65 + index)}</span><span>{option}</span>{selected !== null && isCorrect && <Check size={19} className="option-icon" />}{selected !== null && isSelected && !isCorrect && <X size={19} className="option-icon" />}</button>; })}</div>{selected !== null && <div className={`feedback ${selected === question.answer ? "feedback-good" : "feedback-warn"}`}><div className="feedback-icon">{selected === question.answer ? <Check size={18} /> : <Lightbulb size={18} />}</div><div><b>{statusLabel}</b><p>{selected === -1 ? "Waktu habis. " : ""}{question.explanation}</p></div></div>}</div><div className="question-footer"><span>{selected === null ? "Satu pilihan terbaik" : "Jawaban sudah dicatat"}</span>{selected !== null && <button className="next-button" onClick={nextQuestion}>{currentIndex === questions.length - 1 ? "Lihat hasil" : "Lanjutkan misi"} <ArrowRight size={18} /></button>}</div></div></section>}

    {screen === "result" && <section className="result-layout"><div className="result-card"><div className="result-badge"><Sparkles size={21} /> EKSPEDISI SELESAI</div><CompassMark size={72} /><h1>Peta katamu<br /><em>semakin luas.</em></h1><p className="result-lead">Kamu baru saja menyelesaikan 25 misi tanpa soal berulang.</p><div className="score-board"><div><span>SKOR AKHIR</span><b>{score.toLocaleString("id-ID")}</b></div><div><span>STREAK TERBAIK</span><b><Flame size={22} /> {bestStreak}</b></div><div><span>RUTE DITEMPUH</span><b>25 / 25</b></div></div><button className="primary-button" onClick={startGame}><RotateCcw size={18} /> Jelajah lagi</button><button className="text-button" onClick={() => setScreen("start")}>Kembali ke peta awal</button></div><div className="result-map"><RouteMap /><div className="result-quote"><Heart size={16} fill="currentColor" /> Belajar sedikit demi sedikit, hebatnya tumbuh setiap hari.</div></div></section>}
    <footer className="footer-note"><span>Bab 1 · Bahasa Indonesia</span><span>Belajar dengan rasa ingin tahu</span></footer>
  </main>;
}
