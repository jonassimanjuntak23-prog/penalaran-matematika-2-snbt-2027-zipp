import { SlideQuote } from '../types';

/**
 * Kalimat motivasi SNBT 2027 yang unik untuk setiap halaman/slide.
 * Tidak ada kalimat yang diulang di header maupun footer.
 */
export const COVER_QUOTE: SlideQuote = {
  header: 'Jangan takut angka, takutlah kalau waktu habis sebelum menemukan polanya.',
  footer: 'Matematika memang penuh variabel, tetapi masa depanmu jangan penuh ketidakpastian.',
};

export const SLIDE_QUOTES: Record<string, SlideQuote> = {
  'teks-1': {
    header: 'Kalau peluang lulus masih terbuka lebar, kenapa kamu memilih untuk tidak mencoba?',
    footer: 'Permutasi itu memperhatikan urutan; begitu pula doa, usaha, dan tidur cukup.',
  },
  'teks-2': {
    header: 'Otakmu seperti barisan geometri: konsisten latihan sedikit demi sedikit, hasilnya berlipat.',
    footer: 'Jangan heran soal terasa panjang—yang panjang biasanya hanya teksnya, bukan jalannya.',
  },
  'teks-3': {
    header: 'Bayangan saja punya rasio kesebangunan yang jelas, masa target kampusmu masih samar?',
    footer: 'Yang penting bukan cepat menyerah, tetapi cepat melihat segitiga sebangun di balik cerita.',
  },
  'teks-4': {
    header: 'Stok beras bisa naik turun, grafik semangatmu wajib selalu di atas garis rata-rata.',
    footer: 'Baca sumbu grafik dulu sebelum nebak—jebakan SNBT sering bersembunyi di detail kecil.',
  },
  'teks-5': {
    header: 'Parit setengah meter saja dihitung teliti, apalagi satu poin penentu kursi PTN impianmu.',
    footer: 'Satu soal tersulit selesai hari ini berarti satu beban berkurang di hari ujian nanti.',
  },
};

export const RESULTS_QUOTE: SlideQuote = {
  header: 'Skor simulasi bukan vonis akhir, melainkan peta jalan menuju kursi impianmu.',
  footer: 'Evaluasi hari ini lebih berharga daripada penyesalan setelah pengumuman SNBT 2027.',
};
