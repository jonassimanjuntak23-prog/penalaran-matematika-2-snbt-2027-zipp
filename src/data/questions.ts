import { DailyRiceRecord, IrtScoreResult, OptionKey, Question, StimulusGroup, TopicMastery } from '../types';

export const TOTAL_EXAM_SECONDS = 42 * 60 + 30; // 42,5 menit exact match PDF

export const RICE_CHART_DATA: DailyRiceRecord[] = [
  { day: 'Senin', pasokan: 14, terjual: 6 },
  { day: 'Selasa', pasokan: 16, terjual: 14 },
  { day: 'Rabu', pasokan: 11, terjual: 14 },
  { day: 'Kamis', pasokan: 14, terjual: 14 },
  { day: 'Jumat', pasokan: 10, terjual: 12 },
  { day: 'Sabtu', pasokan: 16, terjual: 18 },
  { day: 'Minggu', pasokan: 11, terjual: 12 },
];

export const STIMULUS_GROUPS: StimulusGroup[] = [
  // =========================================================================
  // TEKS 1: KOMBINATORIKA & PELUANG (Soal 1–4)
  // =========================================================================
  {
    id: 'teks-1',
    code: 'TEKS 1',
    title: 'Musyawarah Komite Siswa SMA Nusantara',
    topic: 'Kombinatorika & Peluang',
    questionRangeLabel: 'Soal 1–4',
    paragraphs: [
      'Rapat perwakilan kelas di SMA Nusantara dihadiri oleh **12 siswa putra** dan **8 siswa putri**. Pada rapat tersebut, setiap kelas diwakili tepat satu orang siswa.',
      'Salah satu agenda utama rapat adalah membentuk pengurus inti forum yang terdiri atas **ketua**, **sekretaris**, dan **bendahara**. Setiap jabatan harus diisi oleh orang yang berbeda (tidak boleh rangkap jabatan), dan para calon dipilih secara acak dari seluruh peserta yang hadir.',
    ],
    spokenText:
      'Teks satu. Musyawarah Komite Siswa SMA Nusantara. Rapat perwakilan kelas di SMA Nusantara dihadiri oleh 12 siswa putra dan 8 siswa putri. Pada rapat tersebut, setiap kelas diwakili tepat satu orang siswa. Salah satu agenda utama rapat adalah membentuk pengurus inti forum yang terdiri atas ketua, sekretaris, dan bendahara. Setiap jabatan harus diisi oleh orang yang berbeda, tidak boleh rangkap jabatan, dan para calon dipilih secara acak dari seluruh peserta yang hadir.',
    visualType: 'none',
    questions: [
      {
        number: 1,
        groupId: 'teks-1',
        topic: 'Kombinatorika & Peluang',
        format: 'pg',
        difficultyLabel: 'Dasar',
        irt: { a: 1.05, b: -0.95 },
        prompt:
          'Banyak cara terpilihnya susunan pengurus inti dengan syarat **bendahara harus siswa putri** adalah ....',
        spokenPrompt:
          'Soal nomor 1. Banyak cara terpilihnya susunan pengurus inti dengan syarat bendahara harus siswa putri adalah.',
        options: [
          { key: 'A', label: '2.520', spoken: 'A. 2.520' },
          { key: 'B', label: '2.640', spoken: 'B. 2.640' },
          { key: 'C', label: '2.880', spoken: 'C. 2.880' },
          { key: 'D', label: '3.040', spoken: 'D. 3.040' },
          { key: 'E', label: '2.736', spoken: 'E. 2.736' },
        ],
        correctKey: 'E',
        formal: {
          summary: 'Gunakan aturan perkalian dengan mengisi posisi bersyarat terlebih dahulu.',
          steps: [
            'Total peserta rapat adalah $12 + 8 = 20$ siswa (12 putra dan 8 putri).',
            'Karena posisi memiliki jabatan berbeda (ketua, sekretaris, bendahara), urutan pemilihan diperhatikan (permutasi).',
            'Isi posisi yang bersyarat terlebih dahulu, yaitu **bendahara** (harus putri): tersedia $8$ pilihan.',
            'Setelah 1 siswa putri terpilih menjadi bendahara, tersisa $20 - 1 = 19$ siswa untuk dipilih menjadi **ketua**: tersedia $19$ pilihan.',
            'Setelah ketua terpilih, tersisa $19 - 1 = 18$ siswa untuk dipilih menjadi **sekretaris**: tersedia $18$ pilihan.',
            'Total banyak cara $= 8 \\times 19 \\times 18 = 8 \\times 342 = 2.736$ cara.',
          ],
          spoken:
            'Pembahasan formal soal 1. Total peserta rapat adalah 20 siswa, terdiri dari 12 putra dan 8 putri. Kita isi posisi bersyarat dulu, yaitu bendahara putri sebanyak 8 pilihan. Tersisa 19 siswa untuk ketua, dan 18 siswa untuk sekretaris. Jadi banyak cara adalah 8 kali 19 kali 18, sama dengan 2.736 cara. Jawaban yang benar adalah E.',
        },
        kilat: {
          summary: 'Trik "kotak syarat dulu" lalu cek digit satuan!',
          steps: [
            'Langsung tulis 3 kotak: $[\\text{Bendahara}] \\times [\\text{Ketua}] \\times [\\text{Sekretaris}] = 8 \\times 19 \\times 18$.',
            'Cek **digit satuan** saja: $8 \\times 9 = 72$ (satuan $2$), lalu $2 \\times 8 = 16$ (satuan **6**).',
            'Dari semua pilihan jawaban A sampai E, hanya **E (2.736)** yang berakhiran angka $6$!',
            'Hati-hati jebakan: jangan lupa mengurangi jumlah calon setelah bendahara dipilih (bukan $8 \\times 20 \\times 19$).',
          ],
          spoken:
            'Pembahasan kilat soal 1. Kalikan langsung 8 kali 19 kali 18. Kamu tidak perlu menghitung penuh: lihat angka satuannya saja. 8 kali 9 berakhiran 2, lalu 2 kali 8 berakhiran 6. Satu-satunya pilihan yang berakhiran 6 adalah E, yaitu 2.736.',
        },
      },
      {
        number: 2,
        groupId: 'teks-1',
        topic: 'Kombinatorika & Peluang',
        format: 'pg',
        difficultyLabel: 'Dasar',
        irt: { a: 1.15, b: -0.55 },
        prompt:
          'Untuk memeriahkan pembukaan rapat, dipilih **3 orang** secara acak dari seluruh peserta sebagai tim pembaca ikrar. Peluang bahwa **ketiganya siswa putri** adalah ....',
        spokenPrompt:
          'Soal nomor 2. Untuk memeriahkan pembukaan rapat, dipilih 3 orang secara acak dari seluruh peserta sebagai tim pembaca ikrar. Peluang bahwa ketiganya siswa putri adalah.',
        options: [
          { key: 'A', label: '$\\frac{7}{285}$', spoken: 'A. 7 per 285' },
          { key: 'B', label: '$\\frac{14}{285}$', spoken: 'B. 14 per 285' },
          { key: 'C', label: '$\\frac{16}{285}$', spoken: 'C. 16 per 285' },
          { key: 'D', label: '$\\frac{8}{95}$', spoken: 'D. 8 per 95' },
          { key: 'E', label: '$\\frac{2}{15}$', spoken: 'E. 2 per 15' },
        ],
        correctKey: 'B',
        formal: {
          summary: 'Pemilihan 3 orang tanpa perbedaan jabatan menggunakan kombinasi.',
          steps: [
            'Banyak ruang sampel (memilih 3 dari 20 siswa): $$n(S) = C(20,3) = \\frac{20 \\times 19 \\times 18}{3 \\times 2 \\times 1} = 1.140$$',
            'Banyak kejadian terpilih 3 siswa putri dari 8 siswa putri: $$n(A) = C(8,3) = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$$',
            'Peluang terpilih ketiganya siswa putri: $$P(A) = \\frac{56}{1.140} = \\frac{56 \\div 4}{1.140 \\div 4} = \\frac{14}{285}$$',
          ],
          spoken:
            'Pembahasan formal soal 2. Karena ketiga orang memiliki peran sama, gunakan kombinasi. Ruang sampel adalah kombinasi 3 dari 20 yaitu 1.140. Kejadian 3 putri dari 8 putri adalah kombinasi 3 dari 8 yaitu 56. Peluangnya 56 per 1.140, disederhanakan dengan membagi 4 menjadi 14 per 285. Jawaban yang benar adalah B.',
        },
        kilat: {
          summary: 'Metode peluang berurutan tanpa pengembalian — tanpa hitung faktorial!',
          steps: [
            'Kalikan peluang terambilnya putri satu demi satu: $$\\frac{8}{20} \\times \\frac{7}{19} \\times \\frac{6}{18}$$',
            'Sederhanakan langsung: $\\frac{8}{20} = \\frac{2}{5}$ dan $\\frac{6}{18} = \\frac{1}{3}$.',
            'Kalikan sisanya: $\\frac{2}{5} \\times \\frac{7}{19} \\times \\frac{1}{3} = \\frac{14}{285}$.',
            'Tips anti-jebakan: penyebut harus mengandung faktor $19$ ($5 \\times 19 \\times 3 = 285$), jadi opsi E langsung gugur.',
          ],
          spoken:
            'Pembahasan kilat soal 2. Kalikan saja peluang putri berturut-turut: 8 per 20, kali 7 per 19, kali 6 per 18. Sederhanakan 8 per 20 menjadi 2 per 5, dan 6 per 18 menjadi 1 per 3. Hasil akhirnya langsung ketemu 14 per 285. Pilih B.',
        },
      },
      {
        number: 3,
        groupId: 'teks-1',
        topic: 'Kombinatorika & Peluang',
        format: 'pg',
        difficultyLabel: 'Menantang',
        irt: { a: 1.55, b: 0.75 },
        prompt:
          'Pada rapat tersebut juga dipilih **4 orang** secara acak sebagai delegasi seminar kepemimpinan. Peluang terpilihnya **1 putra dan 3 putri** atau **3 putra dan 1 putri** adalah ....',
        spokenPrompt:
          'Soal nomor 3. Pada rapat tersebut juga dipilih 4 orang secara acak sebagai delegasi seminar kepemimpinan. Peluang terpilihnya 1 putra dan 3 putri, atau 3 putra dan 1 putri adalah.',
        options: [
          { key: 'A', label: '$\\frac{64}{255}$', spoken: 'A. 64 per 255' },
          { key: 'B', label: '$\\frac{112}{255}$', spoken: 'B. 112 per 255' },
          { key: 'C', label: '$\\frac{136}{255}$', spoken: 'C. 136 per 255' },
          { key: 'D', label: '$\\frac{128}{255}$', spoken: 'D. 128 per 255' },
          { key: 'E', label: '$\\frac{144}{255}$', spoken: 'E. 144 per 255' },
        ],
        correctKey: 'D',
        formal: {
          summary: 'Jumlahkan dua kejadian saling lepas lalu bagi dengan total kombinasi $C(20,4)$.',
          steps: [
            'Total cara memilih 4 siswa dari 20 siswa: $$n(S) = C(20,4) = \\frac{20 \\times 19 \\times 18 \\times 17}{24} = 4.845$$',
            '**Kasus 1 (1 putra dan 3 putri):** $$C(12,1) \\times C(8,3) = 12 \\times 56 = 672$$',
            '**Kasus 2 (3 putra dan 1 putri):** $$C(12,3) \\times C(8,1) = 220 \\times 8 = 1.760$$',
            'Total kejadian yang diinginkan: $n(A) = 672 + 1.760 = 2.432$.',
            'Peluang: $$P(A) = \\frac{2.432}{4.845} = \\frac{2.432 \\div 19}{4.845 \\div 19} = \\frac{128}{255}$$',
          ],
          spoken:
            'Pembahasan formal soal 3. Total ruang sampel adalah kombinasi 4 dari 20 yaitu 4.845. Kasus pertama, 1 putra dan 3 putri, ada 12 kali 56 yaitu 672 cara. Kasus kedua, 3 putra dan 1 putri, ada 220 kali 8 yaitu 1.760 cara. Jumlahnya 2.432 cara. Jadi peluangnya 2.432 per 4.845, dibagi 19 menjadi 128 per 255. Jawabannya D.',
        },
        kilat: {
          summary: 'Trik estimasi cepat: bandingkan dengan $\\frac{1}{2}$!',
          steps: [
            'Faktorkan $19$ dari penyebut sejak awal: $C(20,4) = 19 \\times (5 \\times 3 \\times 17) = 19 \\times 255$.',
            'Karena hampir semua pilihan berpenyebut $255$, tinggal cek pembilang dibagi $19$ (atau gunakan nilai desimal cepat!).',
            'Perhatikan $2.432$ sangat dekat dengan setengah dari $4.845$ ($2.422{,}5$), bahkan sedikit **di atas** $\\frac{1}{2}$!',
            'Cek opsi terhadap $\\frac{1}{2}$ ($\\frac{127{,}5}{255}$): **D ($\\frac{128}{255}$)** tepat sedikit di atas setengah, cocok persis! ($128 \\times 19 = 2.432$).',
          ],
          spoken:
            'Pembahasan kilat soal 3. Bandingkan saja 2.432 dengan setengahnya 4.845, yaitu 2.422 koma 5. Ternyata 2.432 sedikit di atas setengah! Dari opsi penyebut 255, setengahnya adalah 127 koma 5. Jadi yang tepat sedikit di atas setengah adalah D, 128 per 255.',
        },
      },
      {
        number: 4,
        groupId: 'teks-1',
        topic: 'Kombinatorika & Peluang',
        format: 'pg',
        difficultyLabel: 'Menengah',
        irt: { a: 1.3, b: 0.2 },
        prompt:
          'Peluang terpilihnya pengurus inti dengan **bendahara siswa putri**, sedangkan **ketua dan sekretaris berjenis kelamin berbeda** adalah ....',
        spokenPrompt:
          'Soal nomor 4. Peluang terpilihnya pengurus inti dengan bendahara siswa putri, sedangkan ketua dan sekretaris berjenis kelamin berbeda adalah.',
        options: [
          { key: 'A', label: '$\\frac{56}{285}$', spoken: 'A. 56 per 285' },
          { key: 'B', label: '$\\frac{28}{285}$', spoken: 'B. 28 per 285' },
          { key: 'C', label: '$\\frac{42}{285}$', spoken: 'C. 42 per 285' },
          { key: 'D', label: '$\\frac{64}{285}$', spoken: 'D. 64 per 285' },
          { key: 'E', label: '$\\frac{72}{285}$', spoken: 'E. 72 per 285' },
        ],
        correctKey: 'A',
        formal: {
          summary: 'Bagi banyak susunan bersyarat dengan total susunan pengurus tanpa syarat.',
          steps: [
            'Total susunan pengurus (semesta): $$n(S) = 20 \\times 19 \\times 18 = 6.840$$',
            'Pilih **bendahara putri**: $8$ cara. Sisa peserta: $12$ putra dan $7$ putri.',
            'Ketua dan sekretaris berbeda jenis kelamin memiliki 2 urutan:',
            '• Ketua putra, Sekretaris putri: $12 \\times 7 = 84$ cara.',
            '• Ketua putri, Sekretaris putra: $7 \\times 12 = 84$ cara.',
            'Total kejadian: $n(A) = 8 \\times (84 + 84) = 8 \\times 168 = 1.344$ cara.',
            'Peluang: $$P(A) = \\frac{1.344}{6.840} = \\frac{1.344 \\div 24}{6.840 \\div 24} = \\frac{56}{285}$$',
          ],
          spoken:
            'Pembahasan formal soal 4. Total seluruh susunan pengurus adalah 20 kali 19 kali 18 sama dengan 6.840. Untuk bendahara putri ada 8 cara, menyisakan 12 putra dan 7 putri. Ketua dan sekretaris beda jenis kelamin bisa putra lalu putri sebanyak 84 cara, atau putri lalu putra sebanyak 84 cara, total 168. Kalikan 8 kali 168 menjadi 1.344. Peluangnya 1.344 per 6.840, disederhanakan menjadi 56 per 285. Jawaban benar adalah A.',
        },
        kilat: {
          summary: 'Kalikan peluang bertahap, jangan lupa faktor **× 2**!',
          steps: [
            'Bendahara putri: $\\frac{8}{20} = \\frac{2}{5}$.',
            'Ketua & sekretaris beda gender (ada 2 urutan: LP atau PL): $2 \\times \\frac{12}{19} \\times \\frac{7}{18}$.',
            'Sederhanakan $\\frac{12}{18} = \\frac{2}{3}$, lalu kalikan semua: $$\\frac{2}{5} \\times 2 \\times \\frac{2}{3} \\times \\frac{7}{19} = \\frac{56}{285}$$',
            'Jebakan klasik: banyak siswa lupa mengalikan $2$ sehingga terjebak di opsi B ($\\frac{28}{285}$)!',
          ],
          spoken:
            'Pembahasan kilat soal 4. Peluang bendahara putri adalah 8 per 20 alias 2 per 5. Lalu peluang ketua dan sekretaris beda gender adalah 2 kali 12 per 19 kali 7 per 18. Ingat angka 2 karena bisa putra-putri atau putri-putra. Hasil sederhananya langsung 56 per 285. Jawaban A.',
        },
      },
    ],
  },

  // =========================================================================
  // TEKS 2: POLA PAPAN BILANGAN 6 × 6 (Soal 5–8)
  // =========================================================================
  {
    id: 'teks-2',
    code: 'TEKS 2',
    title: 'Pola Papan Bilangan Berpetak 6 × 6',
    topic: 'Barisan & Deret',
    questionRangeLabel: 'Soal 5–8',
    paragraphs: [
      'Sebuah papan kertas berpetak memiliki ukuran **6 × 6 petak** (6 baris dan 6 petak pada setiap baris). Pada baris pertama, petak pertama (paling kiri) ditulis bilangan **1**, petak kedua **2**, petak ketiga **4**, petak keempat **8**, demikian seterusnya hingga petak keenam ditulis bilangan **32**.',
      'Pola pengisian pada baris kedua melanjutkan kelipatan yang sama dimulai dari bilangan **64** pada petak pertama baris kedua, dan pola tersebut terus berlanjut secara berurutan hingga **baris ke-6**.',
    ],
    spokenText:
      'Teks dua. Pola Papan Bilangan Berpetak 6 kali 6. Sebuah papan kertas berpetak memiliki ukuran 6 kali 6 petak. Pada baris pertama, petak pertama paling kiri ditulis bilangan 1, petak kedua 2, petak ketiga 4, petak keempat 8, demikian seterusnya hingga petak keenam ditulis bilangan 32. Pola pengisian pada baris kedua melanjutkan kelipatan yang sama dimulai dari bilangan 64 pada petak pertama baris kedua, dan terus berlanjut secara berurutan hingga baris ke-6.',
    visualType: 'grid_board',
    visualCaption: 'Ilustrasi pengisian bilangan berpangkat 2 pada papan 6 × 6 petak.',
    questions: [
      {
        number: 5,
        groupId: 'teks-2',
        topic: 'Barisan & Deret',
        format: 'pg',
        difficultyLabel: 'Dasar',
        irt: { a: 1.1, b: -0.75 },
        prompt:
          'Jika $B_n$ menyatakan bilangan pada **petak pertama baris ke-$n$**, maka rumus $B_n$ adalah ....',
        spokenPrompt:
          'Soal nomor 5. Jika B sub n menyatakan bilangan pada petak pertama baris ke-n, maka rumus B sub n adalah.',
        options: [
          { key: 'A', label: '$2^{n-1},\\; n = 1, 2, \\dots, 6$', spoken: 'A. 2 pangkat n dikurang 1' },
          { key: 'B', label: '$2^{6n-1},\\; n = 1, 2, \\dots, 6$', spoken: 'B. 2 pangkat 6n dikurang 1' },
          { key: 'C', label: '$2^{6n-6},\\; n = 1, 2, \\dots, 6$', spoken: 'C. 2 pangkat 6n dikurang 6' },
          { key: 'D', label: '$2^{6n-7},\\; n = 1, 2, \\dots, 6$', spoken: 'D. 2 pangkat 6n dikurang 7' },
          { key: 'E', label: '$2n^2 - 2n + 1,\\; n = 1, 2, \\dots, 6$', spoken: 'E. 2n kuadrat dikurang 2n ditambah 1' },
        ],
        correctKey: 'C',
        formal: {
          summary: 'Petak pertama tiap baris membentuk barisan geometri dengan rasio $2^6$.',
          steps: [
            'Perhatikan bilangan pada petak pertama tiap baris:',
            '• Baris 1 ($n=1$): $1 = 2^0$',
            '• Baris 2 ($n=2$): $64 = 2^6$',
            '• Baris 3 ($n=3$): $2^6 \\times 2^6 = 2^{12}$',
            'Barisan tersebut adalah barisan geometri dengan suku pertama $a = 2^0 = 1$ dan rasio $r = 2^6$.',
            'Rumus suku ke-$n$: $$B_n = a \\cdot r^{n-1} = 1 \\cdot (2^6)^{n-1} = 2^{6n-6}$$ untuk $n = 1, 2, \\dots, 6$.',
          ],
          spoken:
            'Pembahasan formal soal 5. Baris pertama mulai dari 1 yaitu 2 pangkat 0. Baris kedua mulai dari 64 yaitu 2 pangkat 6. Baris ketiga mulai dari 2 pangkat 12. Ini barisan geometri dengan rasio 2 pangkat 6. Maka rumus suku ke-n adalah 2 pangkat 6 kali n kurang 1, sama dengan 2 pangkat 6n kurang 6. Jawaban benar adalah C.',
        },
        kilat: {
          summary: 'Uji substitusi $n = 1$ dan $n = 2$ — selesai dalam 5 detik!',
          steps: [
            'Wajib memenuhi: $B_1 = 1 = 2^0$ dan $B_2 = 64 = 2^6$.',
            'Coba masukkan $n = 1$ ke tiap opsi: hanya **A ($2^0=1$)**, **C ($2^0=1$)**, dan **E ($1$)** yang benar!',
            'Coba masukkan $n = 2$ ke sisa opsi: **A** menghasilkan $2$ (salah), **E** menghasilkan $5$ (salah), **C** menghasilkan $2^{12-6} = 2^6 = 64$ (benar!).',
          ],
          spoken:
            'Pembahasan kilat soal 5. Substitusi saja n sama dengan 1 dan n sama dengan 2. Saat n sama dengan 1 hasilnya harus 1, dan saat n sama dengan 2 hasilnya harus 64. Satu-satunya rumus yang cocok adalah C, yaitu 2 pangkat 6n dikurang 6.',
        },
      },
      {
        number: 6,
        groupId: 'teks-2',
        topic: 'Barisan & Deret',
        format: 'ya_tidak_table_pg',
        difficultyLabel: 'Menengah',
        irt: { a: 1.35, b: 0.1 },
        prompt:
          'Pilihlah jawaban pada kolom di sebelah kanan pernyataan yang sesuai dengan jawaban (**Ya** atau **Tidak**).',
        spokenPrompt:
          'Soal nomor 6. Pilihlah jawaban Ya atau Tidak untuk setiap pernyataan berikut. Pernyataan pertama: Bilangan pada petak ke-3 baris ke-2 adalah 256. Pernyataan kedua: Jumlah bilangan pada petak pertama sampai ke-5 baris pertama adalah 31. Pernyataan ketiga: Bilangan pada baris ke-6 petak ke-6 adalah 2 pangkat 36.',
        tableStatements: [
          {
            id: 'q6-s1',
            text: 'Bilangan pada petak ke-3 baris ke-2 adalah $256$.',
            correct: true,
          },
          {
            id: 'q6-s2',
            text: 'Jumlah bilangan pada petak pertama sampai ke-5 baris pertama adalah $31$.',
            correct: true,
          },
          {
            id: 'q6-s3',
            text: 'Bilangan pada baris ke-6 petak ke-6 adalah $2^{36}$.',
            correct: false,
          },
        ],
        tableChoicePatterns: {
          A: [true, true, false],
          B: [true, false, true],
          C: [true, false, false],
          D: [false, true, false],
          E: [false, false, true],
        },
        options: [
          { key: 'A', label: 'Ya – Ya – Tidak', spoken: 'A. Ya, Ya, Tidak' },
          { key: 'B', label: 'Ya – Tidak – Ya', spoken: 'B. Ya, Tidak, Ya' },
          { key: 'C', label: 'Ya – Tidak – Tidak', spoken: 'C. Ya, Tidak, Tidak' },
          { key: 'D', label: 'Tidak – Ya – Tidak', spoken: 'D. Tidak, Ya, Tidak' },
          { key: 'E', label: 'Tidak – Tidak – Ya', spoken: 'E. Tidak, Tidak, Ya' },
        ],
        correctKey: 'A',
        formal: {
          summary: 'Rumus umum petak ke-$c$ pada baris ke-$n$ adalah $a_{n,c} = 2^{6(n-1)+(c-1)}$.',
          steps: [
            '**Pernyataan 1 (Ya):** Baris ke-2 mulai dari $64$ (petak 1), lalu $128$ (petak 2), dan **$256$** (petak 3). Atau $a_{2,3} = 2^{6(1)+2} = 2^8 = 256$.',
            '**Pernyataan 2 (Ya):** Lima bilangan pertama baris 1 adalah $1, 2, 4, 8, 16$. Jumlahnya: $$S_5 = \\frac{1(2^5 - 1)}{2 - 1} = 31$$',
            '**Pernyataan 3 (Tidak):** Karena petak paling awal dimulai dari $2^0$ (bukan $2^1$), maka petak ke-36 (baris 6 petak 6) bernilai $2^{36-1} = 2^{35} \\neq 2^{36}$.',
            'Kombinasi yang tepat adalah **Ya – Ya – Tidak (A)**.',
          ],
          spoken:
            'Pembahasan formal soal 6. Pernyataan 1 benar atau Ya, karena baris kedua petak 1 bernilai 64, petak 2 bernilai 128, petak 3 bernilai 256. Pernyataan 2 benar atau Ya, karena 1 tambah 2 tambah 4 tambah 8 tambah 16 sama dengan 31. Pernyataan 3 salah atau Tidak, karena pangkat dimulai dari nol sehingga petak terakhir ke-36 adalah 2 pangkat 35, bukan 2 pangkat 36. Jadi jawabannya A: Ya, Ya, Tidak.',
        },
        kilat: {
          summary: 'Cek pernyataan ke-3 saja: pola "mulai dari $2^0$" selalu bikin pangkat minus 1!',
          steps: [
            'Total petak $6 \\times 6 = 36$. Karena dimulai dari $2^0$, pangkat terbesar pasti $36 - 1 = 35$, jadi Pernyataan 3 jelas **Tidak**.',
            'Baris 2: $64 \\to 128 \\to 256$. Pernyataan 1 jelas **Ya**.',
            'Cepat ingat deret pangkat 2: $1 + 2 + 4 + 8 + 16 = 32 - 1 = 31$. Pernyataan 2 **Ya**. Jawaban **A**!',
          ],
          spoken:
            'Pembahasan kilat soal 6. Ingat trik deret biner: jumlah 1 sampai 16 selalu sama dengan suku berikutnya dikurang 1, yaitu 32 kurang 1 sama dengan 31. Dan karena dimulai dari 2 pangkat nol, petak ke-36 pasti 2 pangkat 35. Kombinasinya Ya, Ya, Tidak, pilihan A.',
        },
      },
      {
        number: 7,
        groupId: 'teks-2',
        topic: 'Barisan & Deret',
        format: 'pg',
        difficultyLabel: 'Menengah',
        irt: { a: 1.25, b: 0.05 },
        prompt:
          'Hasil bagi bilangan pada **petak pertama baris ketiga** dengan bilangan pada **petak kedua baris kedua** adalah ....',
        spokenPrompt:
          'Soal nomor 7. Hasil bagi bilangan pada petak pertama baris ketiga dengan bilangan pada petak kedua baris kedua adalah.',
        options: [
          { key: 'A', label: '4', spoken: 'A. 4' },
          { key: 'B', label: '8', spoken: 'B. 8' },
          { key: 'C', label: '16', spoken: 'C. 16' },
          { key: 'D', label: '32', spoken: 'D. 32' },
          { key: 'E', label: '64', spoken: 'E. 64' },
        ],
        correctKey: 'D',
        formal: {
          summary: 'Nyatakan kedua petak sebagai bilangan berpangkat 2 lalu kurangkan eksponennya.',
          steps: [
            'Gunakan rumus urutan petak $k = 6(n-1) + c$, nilai $= 2^{k-1}$.',
            'Petak 1 baris 3: $k_1 = 6(2) + 1 = 13 \\Rightarrow$ nilai $= 2^{12}$.',
            'Petak 2 baris 2: $k_2 = 6(1) + 2 = 8 \\Rightarrow$ nilai $= 2^7$.',
            'Hasil bagi: $$\\frac{2^{12}}{2^7} = 2^{12-7} = 2^5 = 32$$',
          ],
          spoken:
            'Pembahasan formal soal 7. Petak pertama baris ketiga adalah petak ke-13, bernilai 2 pangkat 12. Petak kedua baris kedua adalah petak ke-8, bernilai 2 pangkat 7. Hasil baginya adalah 2 pangkat 12 dibagi 2 pangkat 7 sama dengan 2 pangkat 5, yaitu 32. Jawaban yang benar adalah D.',
        },
        kilat: {
          summary: 'Cukup hitung "berapa langkah lompat" di papan!',
          steps: [
            'Dari **petak 2 baris 2** ke akhir baris 2 (petak 6): **4 langkah**.',
            'Ditambah **1 langkah** pindah ke petak 1 baris 3.',
            'Total lompatan = $4 + 1 = 5$ langkah $\\Rightarrow 2^5 = 32$!',
          ],
          spoken:
            'Pembahasan kilat soal 7. Kamu tidak perlu menghitung nilai aslinya. Hitung saja berapa kali lompat dari petak 2 baris 2 ke petak 1 baris 3. Empat langkah ke ujung baris 2, lalu satu langkah ke baris 3, total 5 langkah. Karena tiap langkah dikali dua, hasil baginya 2 pangkat 5 sama dengan 32. Pilih D.',
        },
      },
      {
        number: 8,
        groupId: 'teks-2',
        topic: 'Barisan & Deret',
        format: 'pg',
        difficultyLabel: 'Menantang',
        irt: { a: 1.5, b: 0.65 },
        prompt:
          'Jika bilangan pada petak ke-$n$ baris pertama dibagi dengan $2^{2n-2}$, untuk $n = 1, 2, \\dots, 6$, maka **jumlah seluruh bilangan baru** pada baris pertama adalah ....',
        spokenPrompt:
          'Soal nomor 8. Jika bilangan pada petak ke-n baris pertama dibagi dengan 2 pangkat 2n dikurang 2 untuk n dari 1 sampai 6, maka jumlah seluruh bilangan baru pada baris pertama adalah.',
        options: [
          { key: 'A', label: '$\\frac{31}{32}$', spoken: 'A. 31 per 32' },
          { key: 'B', label: '$\\frac{63}{64}$', spoken: 'B. 63 per 64' },
          { key: 'C', label: '$\\frac{127}{64}$', spoken: 'C. 127 per 64' },
          { key: 'D', label: '$\\frac{63}{16}$', spoken: 'D. 63 per 16' },
          { key: 'E', label: '$\\frac{63}{32}$', spoken: 'E. 63 per 32' },
        ],
        correctKey: 'E',
        formal: {
          summary: 'Sederhanakan bentuk pangkat tiap suku, lalu gunakan rumus jumlah deret geometri.',
          steps: [
            'Bilangan asli pada petak ke-$n$ baris pertama adalah $U_n = 2^{n-1}$.',
            'Setelah dibagi $2^{2n-2}$: $$V_n = \\frac{2^{n-1}}{2^{2n-2}} = 2^{(n-1)-(2n-2)} = 2^{1-n} = \\left(\\frac{1}{2}\\right)^{n-1}$$',
            'Diperoleh deret geometri 6 suku: $1 + \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\frac{1}{16} + \\frac{1}{32}$ ($a=1,\\; r=\\frac{1}{2}$).',
            'Jumlah 6 suku pertama: $$S_6 = \\frac{1\\left(1 - \\left(\\frac{1}{2}\\right)^6\\right)}{1 - \\frac{1}{2}} = \\frac{1 - \\frac{1}{64}}{\\frac{1}{2}} = 2 \\times \\frac{63}{64} = \\frac{63}{32}$$',
          ],
          spoken:
            'Pembahasan formal soal 8. Suku asli baris pertama adalah 2 pangkat n kurang 1. Setelah dibagi 2 pangkat 2n kurang 2, hasilnya menjadi 2 pangkat 1 kurang n, atau setengah pangkat n kurang 1. Ini adalah deret geometri dengan suku pertama 1 dan rasio setengah sebanyak 6 suku. Jumlahnya adalah 63 per 32. Jawaban yang benar adalah E.',
        },
        kilat: {
          summary: 'Trik "kurang dari 2 sedikit"!',
          steps: [
            'Deret tak hingga $1 + \\frac{1}{2} + \\frac{1}{4} + \\dots = 2$.',
            'Karena hanya sampai suku ke-6 (terakhir $\\frac{1}{32}$), jumlahnya pasti tepat **$2 - \\frac{1}{32}$**!',
            'Langsung hitung: $2 - \\frac{1}{32} = \\frac{64 - 1}{32} = \\frac{63}{32}$!',
            'Tips anti-jebakan: banyak siswa salah membagi dengan $1 - \\frac{1}{2}$ lalu berhenti di $\\frac{63}{64}$ (opsi B)!',
          ],
          spoken:
            'Pembahasan kilat soal 8. Jumlah deret tak hingga 1 tambah setengah tambah seperempat dan seterusnya adalah 2. Karena berhenti di suku keenam yaitu 1 per 32, maka jumlahnya pasti 2 dikurang 1 per 32, yaitu 63 per 32. Pilih E.',
        },
      },
    ],
  },

  // =========================================================================
  // TEKS 3: GEOMETRI & KESEBANGUNAN (Soal 9–12) + DIAGRAM SVG
  // =========================================================================
  {
    id: 'teks-3',
    code: 'TEKS 3',
    title: 'Lampu Sorot Dinding dan Proyeksi Bayangan',
    topic: 'Geometri & Kesebangunan',
    questionRangeLabel: 'Soal 9–12',
    paragraphs: [
      'Pada dinding sebuah ruang galeri dipasang lampu sorot dengan ketinggian **5 m** dari lantai ruangan. Sebuah meja pameran berbentuk segitiga $ABC$ ditempatkan di bawah lampu dengan sisi $AB$ menempel rapat pada dinding (sejajar lantai).',
      'Panjang sisi $AB$ adalah **1,2 m** dan panjang bayangannya di lantai adalah $A\'B\'$ dengan panjang **2,0 m**. Di depan lampu tersebut juga diletakkan sebuah alas patung seperti ditunjukkan pada ilustrasi.',
    ],
    spokenText:
      'Teks tiga. Lampu Sorot Dinding dan Proyeksi Bayangan. Pada dinding sebuah ruang galeri dipasang lampu sorot dengan ketinggian 5 meter dari lantai ruangan. Sebuah meja pameran berbentuk segitiga A B C ditempatkan di bawah lampu dengan sisi A B menempel rapat pada dinding sejajar lantai. Panjang sisi A B adalah 1,2 meter dan panjang bayangannya di lantai adalah A aksen B aksen dengan panjang 2,0 meter. Di depan lampu tersebut juga diletakkan sebuah alas patung seperti ditunjukkan pada ilustrasi.',
    visualType: 'lamp_shadow',
    visualCaption: 'Sketsa proyeksi sinar lampu pada dinding (5 m), meja segitiga ABC, dan alas patung.',
    questions: [
      {
        number: 9,
        groupId: 'teks-3',
        topic: 'Geometri & Kesebangunan',
        format: 'pg',
        difficultyLabel: 'Dasar',
        irt: { a: 1.15, b: -0.6 },
        prompt: 'Tinggi meja pameran dari lantai adalah .... m.',
        spokenPrompt: 'Soal nomor 9. Tinggi meja pameran dari lantai adalah berapa meter.',
        options: [
          { key: 'A', label: '1,5', spoken: 'A. 1,5' },
          { key: 'B', label: '2,0', spoken: 'B. 2,0' },
          { key: 'C', label: '1,8', spoken: 'C. 1,8' },
          { key: 'D', label: '2,2', spoken: 'D. 2,2' },
          { key: 'E', label: '2,5', spoken: 'E. 2,5' },
        ],
        correctKey: 'B',
        formal: {
          summary: 'Gunakan kesebangunan segitiga antara lampu–meja dan lampu–lantai.',
          steps: [
            'Misalkan $L$ adalah posisi lampu, $d$ adalah jarak vertikal dari lampu ke meja, dan tinggi lampu $H = 5\\text{ m}$.',
            'Segitiga $LAB$ sebangun dengan segitiga $LA\'B\'$, sehingga: $$\\frac{d}{H} = \\frac{AB}{A\'B\'}$$',
            'Substitusikan nilai yang diketahui: $$\\frac{d}{5} = \\frac{1{,}2}{2{,}0} = \\frac{3}{5} \\Rightarrow d = 3\\text{ m}$$',
            'Tinggi meja dari lantai adalah: $$h_{\\text{meja}} = H - d = 5 - 3 = 2{,}0\\text{ m}$$',
          ],
          spoken:
            'Pembahasan formal soal 9. Segitiga lampu A B sebangun dengan segitiga lampu A aksen B aksen. Perbandingan jarak lampu ke meja terhadap tinggi lampu 5 meter sama dengan 1,2 banding 2,0, yaitu 3 per 5. Sehingga jarak lampu ke meja adalah 3 meter. Maka tinggi meja dari lantai adalah 5 dikurang 3 sama dengan 2,0 meter. Jawaban benar adalah B.',
        },
        kilat: {
          summary: 'Selisih rasio langsung dikali tinggi lampu!',
          steps: [
            'Rasio bayangan $= \\frac{AB}{A\'B\'} = \\frac{1{,}2}{2{,}0} = \\frac{3}{5}$ (itu bagian **dari atas/lampu**).',
            'Berarti tinggi meja (bagian **dari bawah/lantai**) adalah sisanya: $1 - \\frac{3}{5} = \\frac{2}{5}$!',
            'Langsung hitung: $\\frac{2}{5} \\times 5\\text{ m} = 2{,}0\\text{ m}$.',
            'Awas jebakan: jangan menjawab $3\\text{ m}$, karena $3\\text{ m}$ itu jarak dari **lampu ke meja**, bukan tinggi meja!',
          ],
          spoken:
            'Pembahasan kilat soal 9. Rasio panjang sisi 1,2 banding 2,0 itu 3 per 5. Itu bagian atas dari lampu. Jadi tinggi meja dari lantai adalah sisa pecahannya yaitu 2 per 5. Dua per lima dikali 5 meter langsung ketemu 2,0 meter. Pilih B.',
        },
      },
      {
        number: 10,
        groupId: 'teks-3',
        topic: 'Geometri & Kesebangunan',
        format: 'pg',
        difficultyLabel: 'Menengah',
        irt: { a: 1.3, b: 0.15 },
        prompt:
          'Jika luas permukaan meja segitiga $ABC$ adalah **$0{,}60\\text{ m}^2$**, maka luas bayangan meja di lantai adalah .... $\\text{m}^2$.',
        spokenPrompt:
          'Soal nomor 10. Jika luas permukaan meja segitiga A B C adalah 0,60 meter persegi, maka luas bayangan meja di lantai adalah berapa meter persegi.',
        options: [
          { key: 'A', label: '$1\\frac{1}{3}$', spoken: 'A. 1 satu per tiga' },
          { key: 'B', label: '$1\\frac{1}{2}$', spoken: 'B. 1 setengah' },
          { key: 'C', label: '$1\\frac{2}{3}$', spoken: 'C. 1 dua per tiga' },
          { key: 'D', label: '$1\\frac{5}{6}$', spoken: 'D. 1 lima per enam' },
          { key: 'E', label: '$2\\frac{1}{3}$', spoken: 'E. 2 satu per tiga' },
        ],
        correctKey: 'C',
        formal: {
          summary: 'Untuk dua bangun sebangun, perbandingan luas sama dengan kuadrat perbandingan sisi.',
          steps: [
            'Karena permukaan meja sejajar dengan lantai, proyeksi segitiga $A\'B\'C\'$ sebangun dengan segitiga $ABC$.',
            'Faktor skala perbesaran panjang: $$k = \\frac{A\'B\'}{AB} = \\frac{2{,}0}{1{,}2} = \\frac{5}{3}$$',
            'Perbandingan luas adalah kuadrat dari faktor skala: $$\\frac{L_{\\text{bayangan}}}{L_{\\text{meja}}} = k^2 = \\left(\\frac{5}{3}\\right)^2 = \\frac{25}{9}$$',
            'Hitung luas bayangan ($0{,}60 = \\frac{3}{5}$): $$L_{\\text{bayangan}} = \\frac{3}{5} \\times \\frac{25}{9} = \\frac{5}{3} = 1\\frac{2}{3}\\text{ m}^2$$',
          ],
          spoken:
            'Pembahasan formal soal 10. Faktor skala panjang bayangan terhadap meja adalah 2,0 per 1,2 sama dengan 5 per 3. Perbandingan luas adalah kuadrat faktor skala, yaitu 25 per 9. Maka luas bayangan adalah 0,60 atau 3 per 5 dikali 25 per 9 sama dengan 5 per 3, yaitu 1 dua per tiga meter persegi. Jawaban benar adalah C.',
        },
        kilat: {
          summary: 'Ingat hukum emas: Panjang $\\to k$, Luas $\\to k^2$!',
          steps: [
            'Faktor perbesaran $= \\frac{5}{3} \\Rightarrow$ luas membesar $\\frac{25}{9}$ kali.',
            'Ubah $0{,}6$ jadi $\\frac{3}{5}$, lalu coret silang cepat dengan $\\frac{25}{9}$: hasilnya langsung $\\frac{5}{3} = 1\\frac{2}{3}$.',
            'Hindari jebakan mengalikan $0{,}6$ dengan $\\frac{5}{3}$ saja (dapat $1$, bukan luas!).',
          ],
          spoken:
            'Pembahasan kilat soal 10. Ubah 0,6 menjadi 3 per 5, lalu kalikan kuadrat skala 25 per 9. Coret 3 dengan 9 dan 5 dengan 25, langsung tersisa 5 per 3 alias 1 dua per tiga. Pilih C.',
        },
      },
      {
        number: 11,
        groupId: 'teks-3',
        topic: 'Geometri & Kesebangunan',
        format: 'pg',
        difficultyLabel: 'Menengah',
        irt: { a: 1.25, b: -0.1 },
        prompt:
          'Di depan lampu tersebut, sebuah drone mini terbang lurus sejajar dinding dan lantai pada ketinggian **2,5 m** dari lantai. Jika bayangan drone di lantai menempuh jarak **6 m** dalam waktu **8 detik**, jarak sebenarnya yang ditempuh drone dalam waktu **4 detik** adalah .... m.',
        spokenPrompt:
          'Soal nomor 11. Di depan lampu tersebut, sebuah drone mini terbang lurus sejajar dinding dan lantai pada ketinggian 2,5 meter dari lantai. Jika bayangan drone di lantai menempuh jarak 6 meter dalam waktu 8 detik, jarak sebenarnya yang ditempuh drone dalam waktu 4 detik adalah berapa meter.',
        options: [
          { key: 'A', label: '1,00', spoken: 'A. 1,00' },
          { key: 'B', label: '1,25', spoken: 'B. 1,25' },
          { key: 'C', label: '1,50', spoken: 'C. 1,50' },
          { key: 'D', label: '2,00', spoken: 'D. 2,00' },
          { key: 'E', label: '3,00', spoken: 'E. 3,00' },
        ],
        correctKey: 'C',
        formal: {
          summary: 'Gunakan perbandingan tinggi dari lampu untuk mengonversi jarak bayangan menjadi jarak nyata.',
          steps: [
            'Jarak vertikal lampu ($5\\text{ m}$) ke bidang terbang drone ($2{,}5\\text{ m}$) adalah: $$d = 5 - 2{,}5 = 2{,}5\\text{ m}$$',
            'Rasio jarak tempuh drone terhadap jarak tempuh bayangannya: $$\\frac{s_{\\text{drone}}}{s_{\\text{bayangan}}} = \\frac{d}{H} = \\frac{2{,}5}{5} = \\frac{1}{2}$$',
            'Dalam **8 detik**, bayangan menempuh $6\\text{ m}$ $\\Rightarrow$ drone menempuh $6 \\times \\frac{1}{2} = 3\\text{ m}$.',
            'Asumsi gerak lurus beraturan, maka dalam **4 detik** (setengah waktu): $$s = \\frac{4}{8} \\times 3 = 1{,}50\\text{ m}$$',
          ],
          spoken:
            'Pembahasan formal soal 11. Drone berada 2,5 meter di bawah lampu yang tingginya 5 meter. Jadi perbandingan jarak drone terhadap bayangannya adalah 2,5 banding 5 alias setengah. Dalam 8 detik bayangan menempuh 6 meter, artinya drone menempuh 3 meter. Maka dalam 4 detik drone menempuh setengahnya, yaitu 1,50 meter. Jawabannya C.',
        },
        kilat: {
          summary: 'Dua kali bagi dua: efek setengah tinggi & setengah waktu!',
          steps: [
            'Tinggi drone tepat **setengah** tinggi lampu $\\Rightarrow$ jarak nyata $= \\frac{1}{2}$ jarak bayangan ($6 \\div 2 = 3\\text{ m}$).',
            'Waktu $4$ detik adalah **setengah** dari $8$ detik $\\Rightarrow$ bagi dua lagi ($3 \\div 2 = 1{,}50\\text{ m}$).',
            'Hati-hati jebakan opsi E ($3{,}00$) jika lupa menyesuaikan waktu 8 detik $\\to$ 4 detik!',
          ],
          spoken:
            'Pembahasan kilat soal 11. Tinggi drone tepat di tengah, jadi jaraknya setengah dari 6 yaitu 3 meter. Waktunya juga setengah dari 8 detik jadi 4 detik, bagi dua lagi menjadi 1,50 meter. Langsung pilih C.',
        },
      },
      {
        number: 12,
        groupId: 'teks-3',
        topic: 'Geometri & Kesebangunan',
        format: 'pg',
        difficultyLabel: 'Menantang',
        irt: { a: 1.65, b: 0.9 },
        prompt:
          'Alas patung ditempatkan di depan lampu dengan jarak **3 m** dari dinding. Tinggi alas patung tersebut **1 m**, dan sebuah patung setinggi **1,5 m** diletakkan di atas alas tersebut. Panjang bayangan patung (di lantai) adalah .... m.',
        spokenPrompt:
          'Soal nomor 12. Alas patung ditempatkan di depan lampu dengan jarak 3 meter dari dinding. Tinggi alas patung tersebut 1 meter, dan sebuah patung setinggi 1,5 meter diletakkan di atas alas tersebut. Panjang bayangan patung di lantai adalah berapa meter.',
        options: [
          { key: 'A', label: '$\\frac{7}{4}$', spoken: 'A. 7 per 4' },
          { key: 'B', label: '$\\frac{9}{4}$', spoken: 'B. 9 per 4' },
          { key: 'C', label: '$\\frac{11}{4}$', spoken: 'C. 11 per 4' },
          { key: 'D', label: '$\\frac{13}{4}$', spoken: 'D. 13 per 4' },
          { key: 'E', label: '$\\frac{15}{4}$', spoken: 'E. 15 per 4' },
        ],
        correctKey: 'B',
        formal: {
          summary: 'Cari posisi ujung bayangan puncak alas ($x_1$) dan puncak patung ($x_2$) dari dinding.',
          steps: [
            'Lampu berada di $(0, 5)$, alas patung berada pada jarak $d = 3\\text{ m}$ dari dinding.',
            '**1) Ujung bayangan alas** (titik $(3, 1)$): selisih tinggi dari lampu $= 5 - 1 = 4\\text{ m}$. Dengan kesebangunan: $$\\frac{x_1}{5} = \\frac{3}{4} \\Rightarrow x_1 = \\frac{15}{4}\\text{ m}$$',
            '**2) Ujung bayangan puncak patung** (tinggi total $1 + 1{,}5 = 2{,}5\\text{ m}$, titik $(3, 2{,}5)$): selisih tinggi dari lampu $= 5 - 2{,}5 = 2{,}5\\text{ m}$. $$\\frac{x_2}{5} = \\frac{3}{2{,}5} \\Rightarrow x_2 = 6 = \\frac{24}{4}\\text{ m}$$',
            '**Panjang bayangan patung saja** adalah selisih keduanya: $$x_2 - x_1 = \\frac{24}{4} - \\frac{15}{4} = \\frac{9}{4}\\text{ m}$$',
          ],
          spoken:
            'Pembahasan formal soal 12. Puncak alas setinggi 1 meter berjarak 3 meter dari dinding, sehingga selisih tinggi dari lampu adalah 4 meter. Jarak bayangan alas dari dinding adalah 5 kali 3 per 4 sama dengan 15 per 4 meter. Sementara puncak patung setinggi 2,5 meter berada 2,5 meter di bawah lampu, sehingga jarak bayangannya adalah 5 kali 3 per 2,5 sama dengan 6 meter atau 24 per 4 meter. Panjang bayangan patung adalah selisihnya, yaitu 24 per 4 dikurang 15 per 4 sama dengan 9 per 4 meter. Jawaban benar adalah B.',
        },
        kilat: {
          summary: 'Rumus cepat bayangan benda vertikal di depan lampu dinding: $x = d \\cdot \\frac{H}{H-h}$.',
          steps: [
            'Langsung tulis: $x_{\\text{puncak}} = 3 \\times \\frac{5}{2{,}5} = 6$.',
            '$x_{\\text{alas}} = 3 \\times \\frac{5}{4} = 3{,}75$.',
            'Selisih: $6 - 3{,}75 = 2{,}25 = \\frac{9}{4}\\text{ m}$!',
            'Jebakan klasik: jangan mengira panjang bayangan patung diukur dari kaki alas ($6 - 3 = 3$). Bagian $3$ s.d. $3{,}75$ adalah bayangan **alasnya**!',
          ],
          spoken:
            'Pembahasan kilat soal 12. Pakai rumus cepat: jarak dikali tinggi lampu dibagi sisa tinggi. Untuk puncak patung, 3 kali 5 bagi 2,5 sama dengan 6. Untuk alas, 3 kali 5 bagi 4 sama dengan 3,75. Kurangkan keduanya: 6 dikurang 3,75 sama dengan 2,25 alias 9 per 4 meter. Pilih B.',
        },
      },
    ],
  },

  // =========================================================================
  // TEKS 4: STATISTIKA & DIAGRAM GARIS (Soal 13–16) + SVG LINE CHART
  // =========================================================================
  {
    id: 'teks-4',
    code: 'TEKS 4',
    title: 'Pasokan dan Penjualan Beras Premium Mingguan',
    topic: 'Statistika & Diagram',
    questionRangeLabel: 'Soal 13–16',
    paragraphs: [
      'Di suatu grosir bahan pangan **"Sumber Makmur"**, dijual sembilan bahan pokok harian. Salah satu komoditas utama yang dijual oleh pedagang grosir tersebut adalah **beras premium** (dalam satuan kuintal).',
      'Dengan asumsi **stok awal sebelum hari Senin adalah nol**, data jumlah **pasokan** yang masuk dan jumlah beras yang **terjual** setiap hari selama satu minggu disajikan dalam diagram garis berikut.',
    ],
    spokenText:
      'Teks empat. Pasokan dan Penjualan Beras Premium Mingguan. Di suatu grosir bahan pangan Sumber Makmur, dijual sembilan bahan pokok harian. Salah satu komoditas utama yang dijual adalah beras premium dalam satuan kuintal. Dengan asumsi stok awal sebelum hari Senin adalah nol, data jumlah pasokan yang masuk dan jumlah beras yang terjual setiap hari selama satu minggu disajikan dalam diagram garis berikut. Senin: pasokan 14, terjual 6. Selasa: pasokan 16, terjual 14. Rabu: pasokan 11, terjual 14. Kamis: pasokan 14, terjual 14. Jumat: pasokan 10, terjual 12. Sabtu: pasokan 16, terjual 18. Minggu: pasokan 11, terjual 12.',
    visualType: 'supply_sales_chart',
    visualCaption: 'Diagram garis pasokan dan penjualan beras premium (kuintal) selama Senin–Minggu. Sentuh titik untuk melihat nilai.',
    chartData: RICE_CHART_DATA,
    questions: [
      {
        number: 13,
        groupId: 'teks-4',
        topic: 'Statistika & Diagram',
        format: 'pg',
        difficultyLabel: 'Dasar',
        irt: { a: 1.0, b: -0.85 },
        prompt: 'Berdasarkan diagram di atas, **stok beras yang terbanyak** di gudang terjadi pada hari ....',
        spokenPrompt: 'Soal nomor 13. Berdasarkan diagram di atas, stok beras yang terbanyak di gudang terjadi pada hari apa.',
        options: [
          { key: 'A', label: 'Senin', spoken: 'A. Senin' },
          { key: 'B', label: 'Selasa', spoken: 'B. Selasa' },
          { key: 'C', label: 'Rabu', spoken: 'C. Rabu' },
          { key: 'D', label: 'Jumat', spoken: 'D. Jumat' },
          { key: 'E', label: 'Minggu', spoken: 'E. Minggu' },
        ],
        correctKey: 'B',
        formal: {
          summary: 'Hitung stok kumulatif setiap akhir hari: $\\text{Stok}_i = \\text{Stok}_{i-1} + \\text{Pasokan}_i - \\text{Terjual}_i$.',
          steps: [
            '• **Senin:** $0 + 14 - 6 = 8$ kuintal',
            '• **Selasa:** $8 + 16 - 14 = 10$ kuintal *(puncak tertinggi!)*',
            '• **Rabu:** $10 + 11 - 14 = 7$ kuintal',
            '• **Kamis:** $7 + 14 - 14 = 7$ kuintal',
            '• **Jumat:** $7 + 10 - 12 = 5$ kuintal',
            '• **Sabtu:** $5 + 16 - 18 = 3$ kuintal',
            '• **Minggu:** $3 + 11 - 12 = 2$ kuintal',
            'Jadi stok terbanyak terjadi pada hari **Selasa** sebesar $10$ kuintal.',
          ],
          spoken:
            'Pembahasan formal soal 13. Kita hitung stok kumulatif per hari. Senin: 14 kurang 6 sama dengan 8. Selasa: 8 tambah 16 kurang 14 sama dengan 10. Rabu: 10 tambah 11 kurang 14 sama dengan 7. Kamis tetap 7. Jumat turun jadi 5. Sabtu jadi 3, dan Minggu jadi 2. Maka stok terbanyak terjadi pada hari Selasa, sebanyak 10 kuintal. Jawaban benar adalah B.',
        },
        kilat: {
          summary: 'Lihat titik **terakhir** sebelum garis Terjual menyalip ke atas garis Pasokan!',
          steps: [
            'Selama garis biru (Pasokan) masih di **atas** garis merah (Terjual), stok terus **bertambah**.',
            'Senin: biru di atas (naik $+8$). Selasa: biru masih di atas (naik lagi $+2$).',
            'Mulai Rabu sampai Minggu, garis merah selalu di atas/sama dengan biru (stok turun/stagnan).',
            'Maka puncak stok pasti tepat di hari **Selasa**!',
          ],
          spoken:
            'Pembahasan kilat soal 13. Cukup lihat kapan garis biru masih di atas garis merah. Senin dan Selasa biru di atas sehingga stok terus naik. Mulai Rabu merah sudah di atas biru sehingga stok terus turun. Jadi puncak stok pasti di hari Selasa. Pilih B.',
        },
      },
      {
        number: 14,
        groupId: 'teks-4',
        topic: 'Statistika & Diagram',
        format: 'ya_tidak_table_pg',
        difficultyLabel: 'Menengah',
        irt: { a: 1.35, b: 0.15 },
        prompt:
          'Pilihlah jawaban pada kolom di sebelah kanan pernyataan yang sesuai dengan jawaban (**Ya** atau **Tidak**).',
        spokenPrompt:
          'Soal nomor 14. Pilihlah jawaban Ya atau Tidak untuk setiap pernyataan berikut. Pernyataan pertama: Jumlah stok terbanyak dalam satu minggu tersebut adalah 10 kuintal. Pernyataan kedua: Stok beras sebanyak 7 kuintal terjadi pada hari Rabu dan Kamis. Pernyataan ketiga: Rata-rata stok beras per hari selama satu minggu tersebut adalah 5 kuintal.',
        tableStatements: [
          {
            id: 'q14-s1',
            text: 'Jumlah stok terbanyak dalam satu minggu tersebut adalah $10$ kuintal.',
            correct: true,
          },
          {
            id: 'q14-s2',
            text: 'Stok beras sebanyak $7$ kuintal terjadi pada hari Rabu dan Kamis.',
            correct: true,
          },
          {
            id: 'q14-s3',
            text: 'Rata-rata stok beras per hari selama satu minggu tersebut adalah $5$ kuintal.',
            correct: false,
          },
        ],
        tableChoicePatterns: {
          A: [true, true, false],
          B: [true, false, true],
          C: [false, true, true],
          D: [false, true, false],
          E: [false, false, true],
        },
        options: [
          { key: 'A', label: 'Ya – Ya – Tidak', spoken: 'A. Ya, Ya, Tidak' },
          { key: 'B', label: 'Ya – Tidak – Ya', spoken: 'B. Ya, Tidak, Ya' },
          { key: 'C', label: 'Tidak – Ya – Ya', spoken: 'C. Tidak, Ya, Ya' },
          { key: 'D', label: 'Tidak – Ya – Tidak', spoken: 'D. Tidak, Ya, Tidak' },
          { key: 'E', label: 'Tidak – Tidak – Ya', spoken: 'E. Tidak, Tidak, Ya' },
        ],
        correctKey: 'A',
        formal: {
          summary: 'Gunakan deretan stok harian Senin–Minggu: $[8, 10, 7, 7, 5, 3, 2]$.',
          steps: [
            '**Pernyataan 1 (Ya):** Nilai maksimum pada deretan stok adalah **$10$ kuintal** (terjadi pada hari Selasa).',
            '**Pernyataan 2 (Ya):** Pada hari **Rabu** stok turun dari $10$ ke $7$, lalu pada hari **Kamis** Pasokan $=$ Terjual ($14 = 14$) sehingga stok tetap **$7$ kuintal**.',
            '**Pernyataan 3 (Tidak):** Hitung rata-rata stok harian: $$\\bar{S} = \\frac{8 + 10 + 7 + 7 + 5 + 3 + 2}{7} = \\frac{42}{7} = 6\\text{ kuintal}$$ (bukan $5$ kuintal).',
            'Kombinasi yang tepat adalah **Ya – Ya – Tidak (A)**.',
          ],
          spoken:
            'Pembahasan formal soal 14. Deretan stok harian adalah 8, 10, 7, 7, 5, 3, dan 2. Pernyataan 1 benar karena maksimumnya 10 kuintal. Pernyataan 2 benar karena Rabu dan Kamis sama-sama 7 kuintal. Pernyataan 3 salah karena jumlah total 42 dibagi 7 hari sama dengan 6 kuintal, bukan 5. Jawaban yang benar adalah A: Ya, Ya, Tidak.',
        },
        kilat: {
          summary: 'Trik cek rata-rata dengan cepat: $42 \\div 7 = 6$!',
          steps: [
            'Pasangkan angka ujungnya untuk menjumlah cepat: $(8+2) + (10+5+3) + (7+7) = 10 + 18 + 14 = 42$.',
            '$42 \\div 7 = 6 \\neq 5$, jadi Pernyataan 3 pasti **Tidak**.',
            'Opsi yang memuat **Tidak** di akhir hanya A, C? Tidak, A (`Ya–Ya–Tidak`) dan D (`Tidak–Ya–Tidak`). Karena puncak jelas $10$ (Ya), langsung pilih **A**!',
          ],
          spoken:
            'Pembahasan kilat soal 14. Jumlahkan deret stok cepat: 8 tambah 2 itu 10, 10 tambah 5 tambah 3 itu 18, 7 tambah 7 itu 14, total 42. Dibagi 7 sama dengan 6, jadi pernyataan ketiga salah. Jawaban yang tepat adalah A.',
        },
      },
      {
        number: 15,
        groupId: 'teks-4',
        topic: 'Statistika & Diagram',
        format: 'pg',
        difficultyLabel: 'Menengah',
        irt: { a: 1.2, b: -0.05 },
        prompt:
          'Berdasarkan pengalaman, biaya operasional dan modal dalam minggu itu tercukupi jika sudah terjual **40%**. Jika 1 kuintal beras dijual dengan harga **Rp1.250.000,00**, keuntungan pedagang dalam minggu itu adalah .... juta rupiah.',
        spokenPrompt:
          'Soal nomor 15. Berdasarkan pengalaman, biaya operasional dan modal dalam minggu itu tercukupi jika sudah terjual 40 persen. Jika 1 kuintal beras dijual dengan harga 1 juta 250 ribu rupiah, keuntungan pedagang dalam minggu itu adalah berapa juta rupiah.',
        options: [
          { key: 'A', label: '45,00', spoken: 'A. 45,00' },
          { key: 'B', label: '56,25', spoken: 'B. 56,25' },
          { key: 'C', label: '62,50', spoken: 'C. 62,50' },
          { key: 'D', label: '67,50', spoken: 'D. 67,50' },
          { key: 'E', label: '75,00', spoken: 'E. 75,00' },
        ],
        correctKey: 'D',
        formal: {
          summary: 'Sisa $100\\% - 40\\% = 60\\%$ dari total penjualan merupakan keuntungan bersih.',
          steps: [
            'Total beras **terjual** selama seminggu: $$T = 6 + 14 + 14 + 14 + 12 + 18 + 12 = 90\\text{ kuintal}$$',
            'Persentase yang menjadi keuntungan $= 100\\% - 40\\% = 60\\%$.',
            'Volume keuntungan: $60\\% \\times 90 = 54$ kuintal.',
            'Keuntungan dalam rupiah: $$54 \\times \\text{Rp}1.250.000 = \\text{Rp}67.500.000 = 67{,}50\\text{ juta rupiah}$$',
          ],
          spoken:
            'Pembahasan formal soal 15. Total beras terjual selama tujuh hari adalah 6 tambah 14 tambah 14 tambah 14 tambah 12 tambah 18 tambah 12 sama dengan 90 kuintal. Karena 40 persen menutup biaya operasional, 60 persen sisanya adalah keuntungan, yaitu 54 kuintal. Dikali harga 1,25 juta per kuintal menghasilkan 67,50 juta rupiah. Jawaban yang benar adalah D.',
        },
        kilat: {
          summary: 'Ubah harga Rp1,25 juta menjadi pecahan **$\\frac{5}{4}$**!',
          steps: [
            'Total terjual $= 90$ kuintal (perhatikan angka 14 muncul 3 kali: $3 \\times 14 = 42$, ditambah $12+18+12=42$, ditambah $6 \\Rightarrow 90$).',
            'Keuntungan $= \\frac{3}{5} \\times 90 \\times \\frac{5}{4}$ juta.',
            'Coret angka $5$! Tersisa $\\frac{3 \\times 90}{4} = \\frac{270}{4} = 67{,}50$ juta rupiah!',
          ],
          spoken:
            'Pembahasan kilat soal 15. Total terjual 90 kuintal. Ubah 60 persen jadi 3 per 5, dan 1,25 juta jadi 5 per 4. Coret angka 5, tinggal 3 kali 90 dibagi 4 sama dengan 270 per 4, yaitu 67,50 juta rupiah. Pilih D.',
        },
      },
      {
        number: 16,
        groupId: 'teks-4',
        topic: 'Statistika & Diagram',
        format: 'pg',
        difficultyLabel: 'Menantang',
        irt: { a: 1.55, b: 0.7 },
        prompt:
          'Berdasarkan pengalaman pedagang, stok akan **aman** dalam satu hari jika **lebih dari rata-rata stok ditambah $\\frac{1}{4}$ simpangan baku**. Pedagang merasa **kurang aman** untuk berjualan pada hari ....',
        spokenPrompt:
          'Soal nomor 16. Berdasarkan pengalaman pedagang, stok akan aman dalam satu hari jika lebih dari rata-rata stok ditambah seperempat simpangan baku. Pedagang merasa kurang aman untuk berjualan pada hari apa saja.',
        options: [
          { key: 'A', label: 'Senin, Selasa, Rabu', spoken: 'A. Senin, Selasa, Rabu' },
          { key: 'B', label: 'Selasa, Rabu, Kamis', spoken: 'B. Selasa, Rabu, Kamis' },
          { key: 'C', label: 'Rabu, Kamis, Jumat', spoken: 'C. Rabu, Kamis, Jumat' },
          { key: 'D', label: 'Kamis, Sabtu, Minggu', spoken: 'D. Kamis, Sabtu, Minggu' },
          { key: 'E', label: 'Jumat, Sabtu, Minggu', spoken: 'E. Jumat, Sabtu, Minggu' },
        ],
        correctKey: 'E',
        formal: {
          summary: 'Hitung batas aman $\\bar{S} + \\frac{1}{4}\\sigma$ lalu bandingkan setiap hari terhadap batas tersebut.',
          steps: [
            'Data stok harian: $[8, 10, 7, 7, 5, 3, 2]$, dengan rata-rata $\\bar{S} = 6$ kuintal.',
            'Hitung jumlah kuadrat selisih terhadap rata-rata: $$(8-6)^2 + (10-6)^2 + (7-6)^2 + (7-6)^2 + (5-6)^2 + (3-6)^2 + (2-6)^2$$ $$= 4 + 16 + 1 + 1 + 1 + 9 + 16 = 48$$',
            'Simpangan baku populasi: $\\sigma = \\sqrt{\\frac{48}{7}} \\approx 2{,}62$ kuintal (sampel $s = \\sqrt{\\frac{48}{6}} \\approx 2{,}83$ kuintal).',
            'Batas aman: $6 + \\frac{1}{4}(2{,}62) \\approx 6{,}65$ kuintal (dengan $s$: $\\approx 6{,}71$ kuintal).',
            'Hari dengan stok **$\\le$ batas aman**: **Jumat ($5$)**, **Sabtu ($3$)**, dan **Minggu ($2$)**.',
          ],
          spoken:
            'Pembahasan formal soal 16. Rata-rata stok harian adalah 6 kuintal. Jumlah kuadrat simpangan dari rata-rata adalah 48. Simpangan baku populasi akar 48 per 7 sekitar 2,62. Batas aman adalah 6 ditambah seperempat kali 2,62 yaitu sekitar 6,65 kuintal. Hari yang stoknya di bawah atau sama dengan 6,65 kuintal adalah Jumat 5 kuintal, Sabtu 3 kuintal, dan Minggu 2 kuintal. Jawaban yang benar adalah E.',
        },
        kilat: {
          summary: 'Trik tanpa akar: cukup cek batas "di atas 6, sedikit"!',
          steps: [
            'Kamu **tidak perlu** menghitung akar $\\sqrt{48/7}$ dengan presisi!',
            'Rata-rata sudah tahu $= 6$. Nilai $\\frac{1}{4}\\sigma$ pasti positif kecil (antara $0{,}5$ dan $0{,}9$), sehingga batas aman di antara **$6{,}5$ dan $6{,}9$**.',
            'Lihat stok tiap hari: Senin ($8$), Selasa ($10$), Rabu ($7$), Kamis ($7$) jelas **di atas 6,9**!',
            'Tersisa tepat 3 hari di bawah 6, yaitu **Jumat ($5$), Sabtu ($3$), Minggu ($2$)** $\\Rightarrow$ **E**!',
          ],
          spoken:
            'Pembahasan kilat soal 16. Jangan habiskan waktu menghitung akar dengan detail! Rata-ratanya 6, jadi batas amannya pasti 6 koma sekian di bawah 7. Hari yang stoknya 7 ke atas pasti aman. Yang tersisa di bawah 6 hanya tiga hari: Jumat, Sabtu, dan Minggu. Pilih E.',
        },
      },
    ],
  },

  // =========================================================================
  // TEKS 5: LAHAN PERTANIAN BERPETAK & PARIT (Soal 17–20)
  // =========================================================================
  {
    id: 'teks-5',
    code: 'TEKS 5',
    title: 'Tata Ruang Lahan Pertanian Berpetak',
    topic: 'Aljabar & Geometri Lahan',
    questionRangeLabel: 'Soal 17–20',
    paragraphs: [
      'Sebidang lahan pertanian terdiri atas $x$ petak-petak kecil identik yang disiapkan untuk ditanami komoditas hortikultura.',
      'Masing-masing petak kecil tersebut berbentuk persegi dengan ukuran **$8 \\times 8\\text{ m}^2$**.',
    ],
    spokenText:
      'Teks lima. Tata Ruang Lahan Pertanian Berpetak. Sebidang lahan pertanian terdiri atas x petak-petak kecil identik yang disiapkan untuk ditanami komoditas hortikultura. Masing-masing petak kecil tersebut berbentuk persegi dengan ukuran 8 kali 8 meter persegi.',
    visualType: 'none',
    questions: [
      {
        number: 17,
        groupId: 'teks-5',
        topic: 'Aljabar & Geometri Lahan',
        format: 'pg',
        difficultyLabel: 'Dasar',
        irt: { a: 1.0, b: -1.0 },
        prompt:
          'Jika $f$ adalah fungsi yang menyatakan luas seluruh petak lahan tersebut dalam satuan **$\\text{hm}^2$** (hektometer persegi), maka $f(x) = \\dots$',
        spokenPrompt:
          'Soal nomor 17. Jika f adalah fungsi yang menyatakan luas seluruh petak lahan tersebut dalam satuan hektometer persegi, maka f dari x sama dengan.',
        options: [
          { key: 'A', label: '$64x$', spoken: 'A. 64 x' },
          { key: 'B', label: '$6{,}4x$', spoken: 'B. 6,4 x' },
          { key: 'C', label: '$0{,}64x$', spoken: 'C. 0,64 x' },
          { key: 'D', label: '$0{,}0064x$', spoken: 'D. 0,0064 x' },
          { key: 'E', label: '$0{,}00064x$', spoken: 'E. 0,00064 x' },
        ],
        correctKey: 'D',
        formal: {
          summary: 'Konversi satuan luas dari $\\text{m}^2$ ke $\\text{hm}^2$ dibagi $10.000$.',
          steps: [
            'Luas 1 petak kecil $= 8 \\times 8 = 64\\text{ m}^2$.',
            'Luas total $x$ petak dalam $\\text{m}^2$: $L(x) = 64x\\text{ m}^2$.',
            'Pada tangga satuan luas: $\\text{m}^2 \\to \\text{dam}^2 \\to \\text{hm}^2$ naik $2$ tingkat, artinya dibagi $100^2 = 10.000$.',
            'Sehingga fungsi luas dalam $\\text{hm}^2$: $$f(x) = \\frac{64x}{10.000} = 0{,}0064x$$',
          ],
          spoken:
            'Pembahasan formal soal 17. Luas satu petak adalah 64 meter persegi, sehingga x petak luasnya 64x meter persegi. Karena 1 hektometer persegi sama dengan 10.000 meter persegi, bagi 64x dengan 10.000 menjadi 0,0064x. Jawaban yang benar adalah D.',
        },
        kilat: {
          summary: 'Geser koma **4 langkah ke kiri**!',
          steps: [
            'Ingat: $1\\text{ hm}^2 = 1\\text{ hektare} = 10.000\\text{ m}^2$ (ada **4 angka nol**).',
            'Mulai dari $64,$ geser koma 4 kali ke kiri: $64 \\to 6{,}4 \\to 0{,}64 \\to 0{,}064 \\to 0{,}0064$.',
            'Hasilnya langsung **$0{,}0064x$ (D)**.',
          ],
          spoken:
            'Pembahasan kilat soal 17. Satu hektometer persegi sama dengan 1 hektare atau 10.000 meter persegi. Cukup geser koma angka 64 sebanyak 4 langkah ke kiri, langsung ketemu 0,0064x. Pilih D.',
        },
      },
      {
        number: 18,
        groupId: 'teks-5',
        topic: 'Aljabar & Geometri Lahan',
        format: 'pg',
        difficultyLabel: 'Dasar',
        irt: { a: 1.05, b: -0.7 },
        prompt:
          'Jika jumlah petak kecil sebanyak **30 petak** dan panjang sisi depan lahan adalah **24 m**, maka panjang sisi samping lahan adalah .... m.',
        spokenPrompt:
          'Soal nomor 18. Jika jumlah petak kecil sebanyak 30 petak dan panjang sisi depan lahan adalah 24 meter, maka panjang sisi samping lahan adalah berapa meter.',
        options: [
          { key: 'A', label: '64', spoken: 'A. 64' },
          { key: 'B', label: '72', spoken: 'B. 72' },
          { key: 'C', label: '80', spoken: 'C. 80' },
          { key: 'D', label: '96', spoken: 'D. 96' },
          { key: 'E', label: '120', spoken: 'E. 120' },
        ],
        correctKey: 'C',
        formal: {
          summary: 'Bagi luas total lahan dengan panjang sisi depan.',
          steps: [
            'Luas total lahan $= 30 \\times 64 = 1.920\\text{ m}^2$.',
            'Lahan berbentuk persegi panjang dengan sisi depan (lebar) $24\\text{ m}$.',
            'Panjang sisi samping: $$p = \\frac{\\text{Luas total}}{\\text{Sisi depan}} = \\frac{1.920}{24} = 80\\text{ m}$$',
          ],
          spoken:
            'Pembahasan formal soal 18. Luas total lahan adalah 30 dikali 64 sama dengan 1.920 meter persegi. Dibagi sisi depan 24 meter, panjang sisi samping adalah 80 meter. Jawaban benar adalah C.',
        },
        kilat: {
          summary: 'Hitung jumlah petak ke samping dan ke belakang!',
          steps: [
            'Sisi depan $24\\text{ m} \\div 8\\text{ m} = 3$ petak berjejer ke samping.',
            'Total $30$ petak $\\Rightarrow 30 \\div 3 = 10$ baris petak ke belakang.',
            'Panjang sisi samping $= 10 \\times 8\\text{ m} = 80\\text{ m}$!',
          ],
          spoken:
            'Pembahasan kilat soal 18. Lebar 24 meter artinya ada 3 petak berukuran 8 meter. Karena totalnya 30 petak, berarti ada 10 petak memanjang ke belakang. Sepuluh kali 8 sama dengan 80 meter. Pilih C.',
        },
      },
      {
        number: 19,
        groupId: 'teks-5',
        topic: 'Aljabar & Geometri Lahan',
        format: 'pg',
        difficultyLabel: 'Menantang',
        irt: { a: 1.45, b: 0.5 },
        prompt:
          'Untuk keperluan pengairan tanaman, lahan dilengkapi parit yang letaknya **di antara tiap-tiap petak kecil**. Jika terdapat **3 baris** petak lahan, masing-masing terdiri atas **10 petak**, dan lebar parit **0,5 m**, maka luas lahan beserta parit yang ada di dalamnya adalah .... $\\text{m}^2$.',
        spokenPrompt:
          'Soal nomor 19. Untuk keperluan pengairan tanaman, lahan dilengkapi parit yang letaknya di antara tiap-tiap petak kecil. Jika terdapat 3 baris petak lahan, masing-masing terdiri atas 10 petak, dan lebar parit 0,5 meter, maka luas lahan beserta parit yang ada di dalamnya adalah berapa meter persegi.',
        options: [
          { key: 'A', label: '$24 \\times 84{,}5$', spoken: 'A. 24 kali 84,5' },
          { key: 'B', label: '$25 \\times 80{,}5$', spoken: 'B. 25 kali 80,5' },
          { key: 'C', label: '$25 \\times 85{,}0$', spoken: 'C. 25 kali 85,0' },
          { key: 'D', label: '$25{,}5 \\times 84{,}5$', spoken: 'D. 25,5 kali 84,5' },
          { key: 'E', label: '$25 \\times 84{,}5$', spoken: 'E. 25 kali 84,5' },
        ],
        correctKey: 'E',
        formal: {
          summary: 'Banyak celah/parit **di antara** $k$ petak berjejer selalu $k - 1$.',
          steps: [
            '**Arah lebar (3 baris petak):**',
            '• Banyak parit di antara 3 baris $= 3 - 1 = 2$ parit.',
            '• Lebar total $= (3 \\times 8) + (2 \\times 0{,}5) = 24 + 1 = 25\\text{ m}$.',
            '**Arah panjang (10 petak per baris):**',
            '• Banyak parit di antara 10 petak $= 10 - 1 = 9$ parit.',
            '• Panjang total $= (10 \\times 8) + (9 \\times 0{,}5) = 80 + 4{,}5 = 84{,}5\\text{ m}$.',
            '**Luas total beserta parit:** $25 \\times 84{,}5\\text{ m}^2$.',
          ],
          spoken:
            'Pembahasan formal soal 19. Di antara 3 baris petak terdapat 2 parit selebar 0,5 meter, sehingga lebar total adalah 24 ditambah 1 sama dengan 25 meter. Di antara 10 petak memanjang terdapat 9 parit selebar 0,5 meter, sehingga panjang total adalah 80 ditambah 4,5 sama dengan 84,5 meter. Jadi luas lahan beserta parit adalah 25 kali 84,5 meter persegi. Jawaban benar adalah E.',
        },
        kilat: {
          summary: 'Ingat rumus "pagar/celah": $n$ petak = **$n - 1$** parit!',
          steps: [
            '$3$ petak $\\to 2$ parit $\\to +1\\text{ m}$ ($24 + 1 = 25$).',
            '$10$ petak $\\to 9$ parit $\\to +4{,}5\\text{ m}$ ($80 + 4{,}5 = 84{,}5$).',
            'Langsung pilih **$25 \\times 84{,}5$ (E)**!',
            'Jebakan klasik: memakai $10$ parit (opsi C: $85{,}0$) atau lupa parit melintang di antara 3 baris (opsi A: $24$).',
          ],
          spoken:
            'Pembahasan kilat soal 19. Banyak parit di antara petak selalu dikurang satu. Tiga baris berarti 2 parit tambah 1 meter jadi 25. Sepuluh petak berarti 9 parit tambah 4,5 meter jadi 84,5. Jawabannya E, 25 kali 84,5.',
        },
      },
      {
        number: 20,
        groupId: 'teks-5',
        topic: 'Aljabar & Geometri Lahan',
        format: 'pg',
        difficultyLabel: 'Dasar',
        irt: { a: 1.05, b: -0.65 },
        prompt:
          'Seluruh petak kecil pada lahan ditanami cabai rawit. Biaya pemeliharaan tanaman tersebut dari tanam sampai panen sebesar **Rp750.000,00 per petak**. Jika total biaya pemeliharaan seluruhnya sebesar **Rp22.500.000,00**, maka luas lahan yang ditanami cabai rawit adalah .... $\\text{m}^2$.',
        spokenPrompt:
          'Soal nomor 20. Seluruh petak kecil pada lahan ditanami cabai rawit. Biaya pemeliharaan dari tanam sampai panen sebesar 750 ribu rupiah per petak. Jika total biaya pemeliharaan sebesar 22 juta 500 ribu rupiah, maka luas lahan yang ditanami cabai rawit adalah berapa meter persegi.',
        options: [
          { key: 'A', label: '1.920', spoken: 'A. 1.920' },
          { key: 'B', label: '1.600', spoken: 'B. 1.600' },
          { key: 'C', label: '1.728', spoken: 'C. 1.728' },
          { key: 'D', label: '1.800', spoken: 'D. 1.800' },
          { key: 'E', label: '2.048', spoken: 'E. 2.048' },
        ],
        correctKey: 'A',
        formal: {
          summary: 'Cari banyak petak dari rasio biaya, lalu kalikan dengan luas 1 petak ($64\\text{ m}^2$).',
          steps: [
            'Banyak petak yang ditanami: $$n = \\frac{\\text{Rp}22.500.000}{\\text{Rp}750.000} = \\frac{2250}{75} = 30\\text{ petak}$$',
            'Luas tiap petak $= 8 \\times 8 = 64\\text{ m}^2$.',
            'Luas total lahan yang ditanami cabai rawit: $$L = 30 \\times 64 = 1.920\\text{ m}^2$$',
          ],
          spoken:
            'Pembahasan formal soal 20. Banyak petak adalah total biaya 22 juta 500 ribu dibagi 750 ribu, sama dengan 30 petak. Luas tiap petak 64 meter persegi. Jadi luas total yang ditanami adalah 30 kali 64 sama dengan 1.920 meter persegi. Jawaban benar adalah A.',
        },
        kilat: {
          summary: 'Coret empat nol: $2.250 \\div 75 = 30$ (karena $3 \\times 75 = 225$)!',
          steps: [
            'Trik hafalan cepat: $75 \\times 3 = 225$, langsung tahu ada **$30$ petak**.',
            'Perhatikan soal 18 tadi: $30$ petak $= 1.920\\text{ m}^2$! Tidak perlu hitung dua kali!',
          ],
          spoken:
            'Pembahasan kilat soal 20. Coret nolnya, 225 dibagi 75 adalah 3, tambah satu nol jadi 30 petak. Kalikan 64 meter persegi langsung 1.920 meter persegi. Jawaban A.',
        },
      },
    ],
  },
];

export const ALL_QUESTIONS: Question[] = STIMULUS_GROUPS.flatMap((g) => g.questions);

export function getQuestionByNumber(num: number): Question | undefined {
  return ALL_QUESTIONS.find((q) => q.number === num);
}

/**
 * Helper to compute daily cumulative stock for TEKS 4 (verified by unit test).
 */
export function computeCumulativeStock(records: DailyRiceRecord[]): number[] {
  let stock = 0;
  return records.map((r) => {
    stock = stock + r.pasokan - r.terjual;
    return stock;
  });
}

/**
 * Computes population and sample standard deviation for numeric arrays.
 */
export function computeStats(values: number[]): { mean: number; popStd: number; sampleStd: number } {
  const n = values.length;
  const mean = values.reduce((acc, v) => acc + v, 0) / n;
  const sumSq = values.reduce((acc, v) => acc + (v - mean) ** 2, 0);
  return {
    mean,
    popStd: Math.sqrt(sumSq / n),
    sampleStd: Math.sqrt(sumSq / (n - 1)),
  };
}

// Re-export type convenience
export type { IrtScoreResult, OptionKey, TopicMastery };
