import { prisma } from '../lib/prisma.js';

const videoSeeders = [
  { title: "LIVE! Analisa Market & Sinyal Trading Harian", url: "https://www.youtube.com/live/DzSEq8VUA9U?si=l-hr4FR_rqnS-Mf9" },
  { title: "Cara Trading Saham & Forex Untuk Pemula", url: "https://youtu.be/zaXX6vU1RZo?si=wcbbShI8g-Xw3aJG" },
  { title: "Strategi Profit Konsisten dengan Price Action", url: "https://youtu.be/dFq4MXT10tE?si=28qAIOoJ7zD5o0mR" },
  { title: "Rahasia Indikator Astronacci Terbongkar!", url: "https://youtu.be/061ZLiF1Vf0?si=bD1VQje462AP_Ibh" },
  { title: "Psikologi Trading: Cara Mengatur Emosi Saat Loss", url: "https://youtu.be/CNrT59yeqJo?si=N71z-9paaQG7g27h" },
  { title: "Analisa Teknikal: Support & Resistance Kuat", url: "https://youtu.be/XrfCNg4iEbc?si=nnlK14S4rdghi4vQ" },
  { title: "Money Management Trading yang Benar", url: "https://youtu.be/hNzy-iDPbYU?si=a_ap58bURK1fh_41" },
  { title: "LIVE! Analisa Market & Sinyal Trading Harian", url: "https://www.youtube.com/live/DzSEq8VUA9U?si=l-hr4FR_rqnS-Mf9" },
  { title: "Cara Trading Saham & Forex Untuk Pemula", url: "https://youtu.be/zaXX6vU1RZo?si=wcbbShI8g-Xw3aJG" },
  { title: "Strategi Profit Konsisten dengan Price Action", url: "https://youtu.be/dFq4MXT10tE?si=28qAIOoJ7zD5o0mR" },
  { title: "Rahasia Indikator Astronacci Terbongkar!", url: "https://youtu.be/061ZLiF1Vf0?si=bD1VQje462AP_Ibh" },
  { title: "Psikologi Trading: Cara Mengatur Emosi Saat Loss", url: "https://youtu.be/CNrT59yeqJo?si=N71z-9paaQG7g27h" },
  { title: "Analisa Teknikal: Support & Resistance Kuat", url: "https://youtu.be/XrfCNg4iEbc?si=nnlK14S4rdghi4vQ" },
  { title: "Money Management Trading yang Benar", url: "https://youtu.be/hNzy-iDPbYU?si=a_ap58bURK1fh_41" },
  { title: "LIVE! Analisa Market & Sinyal Trading Harian", url: "https://www.youtube.com/live/DzSEq8VUA9U?si=l-hr4FR_rqnS-Mf9" }
];

const articleSeeders = [
  {
    title: "Cara Trading dengan Pin Bar Candlestick Pinokio",
    content: "Memahami pola candlestick Pin Bar yang memiliki ekor panjang sebagai tanda penolakan harga (rejection). Strategi ini sangat ampuh jika muncul di area Support atau Resistance untuk memprediksi pembalikan arah harga."
  },
  {
    title: "Mengenal Strategi Trend Following",
    content: "Strategi Trend Following adalah teknik trading yang berfokus mengikuti arah tren yang sedang berlangsung. Hindari menebak puncak atau dasar, cukup ikuti arus market menggunakan indikator seperti Moving Average."
  },
  {
    title: "Moon Trading: Solusi Swing Trader",
    content: "Moon Trading menggunakan fase bulan (New Moon & Full Moon) sebagai timing overlay untuk menentukan kapan market akan berbalik arah. Sangat efektif digunakan oleh swing trader untuk menentukan entry dan exit point."
  },
  {
    title: "Strategi Fakey Pin Bar: Hindari Breakout Palsu",
    content: "Fakey Pin Bar adalah pola yang menjebak trader pemula saat terjadi false breakout. Pelajari cara mengidentifikasi Mother Bar dan Inside Bar agar tidak terjebak sinyal palsu di market."
  },
  {
    title: "Multi Time Frame Analysis Trading",
    content: "Teknik menganalisa beberapa kerangka waktu sekaligus (seperti H4 dan M15) untuk mendapatkan gambaran tren besar namun tetap bisa melakukan eksekusi entry yang presisi di timeframe kecil."
  },
  {
    title: "Cara Trading dengan Pin Bar Candlestick Pinokio",
    content: "Belajar mendeteksi 'Si Pinokio' di chart. Ekor panjang menunjukkan tekanan balik yang kuat. Gunakan konfirmasi candle selanjutnya sebelum melakukan eksekusi Buy atau Sell."
  },
  {
    title: "Mengenal Strategi Trend Following",
    content: "The trend is your friend. Jangan melawan arus. Pelajari cara mengidentifikasi struktur market Higher High dan Higher Low untuk menjaga probabilitas profit tetap tinggi."
  },
  {
    title: "Moon Trading: Solusi Swing Trader",
    content: "Menyelaraskan psikologi market dengan siklus alam. Strategi ini membantu trader lebih sabar menunggu momentum yang tepat sesuai dengan vibrational date yang dihasilkan."
  },
  {
    title: "Strategi Fakey Pin Bar: Hindari Breakout Palsu",
    content: "Kenapa harga sering balik arah setelah tembus resistance? Itu adalah Fakey. Pahami pola rejection ini untuk meningkatkan winning rate trading harian Anda."
  },
  {
    title: "Multi Time Frame Analysis Trading",
    content: "Jangan hanya terpaku pada satu chart. Lihat gambaran besarnya di Daily, lalu cari peluang entry di H1 untuk meminimalisir risiko stop loss yang terlalu lebar."
  },
  {
    title: "Cara Trading dengan Pin Bar Candlestick Pinokio",
    content: "Pin bar bukan sekadar candle biasa. Ini adalah jejak 'smart money' melakukan penolakan harga di level psikologis penting."
  },
  {
    title: "Mengenal Strategi Trend Following",
    content: "Kunci sukses trend following adalah disiplin. Jangan cepat keluar saat profit kecil, biarkan profit berkembang mengikuti tren yang ada."
  },
  {
    title: "Moon Trading: Solusi Swing Trader",
    content: "Gunakan kalender astronomi untuk memetakan titik balik harga. Kombinasikan dengan analisa Fibonacci untuk hasil yang lebih akurat."
  },
  {
    title: "Strategi Fakey Pin Bar: Hindari Breakout Palsu",
    content: "Tips menghindari jebakan market: selalu tunggu candle close. Fakey sering terjadi pada saat rilis berita besar atau di ujung tren."
  },
  {
    title: "Multi Time Frame Analysis Trading",
    content: "Integrasi antara analisa teknikal dan manajemen waktu. Kuasai navigasi antar timeframe untuk menjadi trader yang lebih objektif."
  }
];

async function main() {
  console.log(' Memulai proses seeding...');

  for (const video of videoSeeders) {
    await prisma.video.createMany({
data:{
    title:video.title,
    url:video.url
}
    });
  }
  console.log('✅ Video seeders berhasil masuk!');

  for (const article of articleSeeders) {
    await prisma.article.createMany({
data:{
    title:article.title,
    content: article.content
}
    });
  }
  console.log('✅ Article seeders berhasil masuk!');

  console.log('🏁 Semua data berhasil masuk ke database!');
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })