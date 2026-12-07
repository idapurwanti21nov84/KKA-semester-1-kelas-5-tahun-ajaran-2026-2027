import { Question } from '../types';
import imgDekomposisiRobot from '../assets/images/kka_dekomposisi_robot_1796189477955.jpg';
import imgAbstraksiPeta from '../assets/images/kka_abstraksi_peta_1796608388036.jpg';
import imgLabirinAlgoritma from '../assets/images/kka_labirin_algoritma_1796189478085.jpg';
import imgAlgoritmaHarian from '../assets/images/kka_algoritma_harian_1796608388477.jpg';
import imgBlokScratchLoop from '../assets/images/kka_blok_scratch_loop_1796189478390.jpg';
import imgPercabanganKoding from '../assets/images/kka_percabangan_koding_1796189479379.jpg';
import imgDebuggingKode from '../assets/images/kka_debugging_kode_1796608389277.jpg';
import imgHardwareInputOutput from '../assets/images/kka_hardware_input_output_1796608390057.jpg';
import imgAiDataLatih from '../assets/images/kka_ai_data_latih_1796189479773.jpg';
import imgAiSehariHari from '../assets/images/kka_ai_sehari_hari_1796608390306.jpg';
import imgVerifikasiAi from '../assets/images/kka_verifikasi_ai_1796608391030.jpg';
import imgEtikaAiAman from '../assets/images/kka_etika_ai_aman_1796189480315.jpg';
import {
  svgKonsepBerpikirKomputasional,
  svgPolaManik,
  svgPolaJadwalPiket,
  svgStrategiPentasSeni,
  svgPengenalanKoding,
  svgBlokEvents,
  svgUrutanSequence,
  svgSegitigaLoop,
  svgKonsepAI,
  svgTimerVsAI,
  svgKualitasDataLatih,
  svgKejujuranAI,
  svgEtikaIzinAI,
} from '../utils/kkaDiagrams';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // 25 SOAL PILIHAN GANDA KKA KELAS 5 (SELURUH SOAL DILENGKAPI GAMBAR/DIAGRAM)
  // =========================================================================

  // --- LINGKUP MATERI 1: BERPIKIR KOMPUTASIONAL (No. 1 - 8) ---
  {
    id: 1,
    type: 'pg',
    topic: 'Berpikir Komputasional (Konsep Dasar)',
    difficulty: 'Mudah',
    imageUrl: svgKonsepBerpikirKomputasional,
    imageCaption: 'Gambar 1. Diagram 4 pilar utama dalam Berpikir Komputasional beserta hasil penerapannya.',
    text: 'Perhatikan diagram 4 pilar berpikir komputasional di atas! Berpikir komputasional adalah cara berpikir untuk memecahkan masalah secara terstruktur, logis, dan sistematis seperti cara kerja komputer. Berdasarkan diagram tersebut, manfaat utama menerapkan berpikir komputasional bagi siswa adalah...',
    options: [
      { id: 'A', text: 'Mengharuskan siswa menghafal semua komponen listrik komputer' },
      { id: 'B', text: 'Membantu menyelesaikan masalah rumit menjadi lebih mudah, runtut, dan efisien' },
      { id: 'C', text: 'Membuat siswa hanya boleh bermain gim di komputer sepanjang hari' },
      { id: 'D', text: 'Menghilangkan kebutuhan untuk membaca buku pelajaran di sekolah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Berpikir komputasional (melalui dekomposisi, pengenalan pola, abstraksi, dan algoritma) melatih kita menguraikan persoalan rumit dan menyusun langkah solusi yang runtut serta efisien.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Berpikir Komputasional (Dekomposisi)',
    difficulty: 'Mudah',
    imageUrl: imgDekomposisiRobot,
    imageCaption: 'Gambar 2. Pemecahan masalah merakit satu robot mainan utuh menjadi bagian kepala, badan, dan roda.',
    text: 'Perhatikan gambar di atas! Saat ingin membuat sebuah robot mainan yang utuh, tugas besar tersebut dipecah menjadi tiga bagian kecil yang lebih mudah dikerjakan: merakit kepala robot, badan robot, dan roda robot. Dalam berpikir komputasional, proses memecah masalah besar menjadi bagian-bagian kecil disebut...',
    options: [
      { id: 'A', text: 'Dekomposisi' },
      { id: 'B', text: 'Abstraksi' },
      { id: 'C', text: 'Pengenalan Pola' },
      { id: 'D', text: 'Debugging' },
    ],
    correctAnswer: 'A',
    explanation:
      'Dekomposisi adalah proses memecah masalah besar atau kompleks menjadi bagian-bagian kecil yang lebih sederhana sehingga lebih mudah dipahami dan diselesaikan satu per satu.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Berpikir Komputasional (Pengenalan Pola)',
    difficulty: 'Sedang',
    imageUrl: svgPolaManik,
    imageCaption: 'Gambar 3. Diagram urutan pola warna manik-manik gelang (Merah, Kuning, Biru) yang berulang.',
    text: 'Amati diagram pola susunan manik-manik gelang Santi pada gambar di atas! Urutan warnanya berulang secara teratur dari kiri ke kanan: Merah, Kuning, Biru, Merah, Kuning, Biru, Merah, ... Jika Santi menggunakan kemampuan pengenalan pola, maka dua warna manik-manik pada urutan ke-8 dan ke-9 (tanda tanya) adalah...',
    options: [
      { id: 'A', text: 'Merah lalu Kuning' },
      { id: 'B', text: 'Biru lalu Merah' },
      { id: 'C', text: 'Kuning lalu Biru' },
      { id: 'D', text: 'Biru lalu Kuning' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pola yang berulang terdiri dari tiga warna berurutan: (Merah, Kuning, Biru). Setelah Merah pada urutan ke-7, dua warna berikutnya mengikuti pola adalah Kuning (ke-8) dan Biru (ke-9).',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Berpikir Komputasional (Abstraksi)',
    difficulty: 'Sedang',
    imageUrl: imgAbstraksiPeta,
    imageCaption: 'Gambar 4. Peta rute dari Rumah ke Sekolah yang menyoroti jalur utama dan memudarkan detail yang tidak diperlukan.',
    text: 'Perhatikan ilustrasi peta rute dari Rumah menuju Sekolah di atas! Raka hanya memperhatikan jalur utama, nama jalan, dan persimpangan yang dilalui, sementara detail yang tidak perlu seperti warna cat rumah atau jenis pohon diabaikan. Langkah Raka menyaring informasi yang penting dan mengabaikan detail yang tidak diperlukan disebut...',
    options: [
      { id: 'A', text: 'Dekomposisi' },
      { id: 'B', text: 'Abstraksi' },
      { id: 'C', text: 'Perulangan' },
      { id: 'D', text: 'Kompilasi' },
    ],
    correctAnswer: 'B',
    explanation:
      'Abstraksi adalah teknik memusatkan perhatian pada informasi yang penting dan relevan untuk menyelesaikan masalah, sambil mengabaikan detail lain yang tidak memengaruhi solusi.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Berpikir Komputasional (Algoritma)',
    difficulty: 'Sedang',
    imageUrl: imgLabirinAlgoritma,
    imageCaption: 'Gambar 5. Peta grid labirin dengan panah langkah robot dari titik Start menuju Finish menghindari kotak rintangan.',
    text: 'Amati gambar lintasan labirin di atas! Robot biru bergerak mengikuti tanda panah hijau langkah demi langkah dari kotak START menuju bendera FINISH sambil menghindari balok rintangan berwarna oranye. Kumpulan urutan langkah yang jelas dan teratur untuk mencapai tujuan tersebut dinamakan...',
    options: [
      { id: 'A', text: 'Perangkat keras' },
      { id: 'B', text: 'Algoritma' },
      { id: 'C', text: 'Abstraksi' },
      { id: 'D', text: 'Data latih' },
    ],
    correctAnswer: 'B',
    explanation:
      'Algoritma adalah serangkaian langkah-langkah logis yang disusun secara berurutan dan jelas untuk menyelesaikan suatu masalah atau mencapai tujuan tertentu.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Berpikir Komputasional (Algoritma Sehari-hari)',
    difficulty: 'Mudah',
    imageUrl: imgAlgoritmaHarian,
    imageCaption: 'Gambar 6. Ilustrasi tahapan logis membuat segelas teh manis hangat dari awal hingga siap diminum.',
    text: 'Amati ilustrasi proses membuat teh manis hangat di atas, lalu urutkan langkah-langkah acak berikut:\n(1) Aduk hingga gula larut.\n(2) Siapkan gelas, teh celup, dan gula.\n(3) Tuangkan air panas ke dalam gelas.\n(4) Celupkan kantong teh dan masukkan gula.\nUrutan algoritma yang paling logis dan sesuai dengan gambar adalah...',
    options: [
      { id: 'A', text: '(2) - (3) - (4) - (1)' },
      { id: 'B', text: '(1) - (2) - (3) - (4)' },
      { id: 'C', text: '(3) - (1) - (2) - (4)' },
      { id: 'D', text: '(2) - (1) - (4) - (3)' },
    ],
    correctAnswer: 'A',
    explanation:
      'Algoritma harus berurutan secara masuk akal sesuai gambar: siapkan alat dan bahan (2), tuangkan air panas (3), celupkan teh dan masukkan gula (4), lalu aduk hingga larut (1).',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Berpikir Komputasional (Analisis Pola & Efisiensi)',
    difficulty: 'Sukar',
    imageUrl: svgPolaJadwalPiket,
    imageCaption: 'Gambar 7. Diagram jadwal piket siklis Kelompok A, B, C, dan D pada Minggu ke-1 dan Minggu ke-2.',
    text: 'Perhatikan diagram jadwal piket bergantian di atas! Empat kelompok piket bertugas secara berurutan setiap hari sekolah (Senin–Sabtu): Kelompok A, B, C, D, lalu kembali ke A, B, dan seterusnya. Berdasarkan pola pada diagram, kelompok manakah yang bertugas pada hari Selasa Minggu Kedua?',
    options: [
      { id: 'A', text: 'Kelompok A' },
      { id: 'B', text: 'Kelompok B' },
      { id: 'C', text: 'Kelompok C' },
      { id: 'D', text: 'Kelompok D' },
    ],
    correctAnswer: 'D',
    explanation:
      'Pada Minggu Pertama (6 hari sekolah): Senin=A, Selasa=B, Rabu=C, Kamis=D, Jumat=A, Sabtu=B. Memasuki Minggu Kedua: Senin=C, sehingga Selasa bertugas adalah Kelompok D.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Berpikir Komputasional (Dekomposisi & Strategi)',
    difficulty: 'Sukar',
    imageUrl: svgStrategiPentasSeni,
    imageCaption: 'Gambar 8. Bagan pembagian tugas panitia Pentas Seni Kelas 5 beserta langkah kerja masing-masing seksi.',
    text: 'Amati bagan rencana persiapan Pentas Seni Kelas 5 di atas! Ketua kelas memecah pekerjaan acara besar menjadi 4 seksi kecil (Dekorasi, Konsumsi, Acara, Kebersihan), kemudian setiap seksi menyusun langkah kerja 1-2-3 secara runtut. Strategi pada bagan tersebut memadukan dua pilar berpikir komputasional, yaitu...',
    options: [
      { id: 'A', text: 'Dekomposisi dan Algoritma' },
      { id: 'B', text: 'Abstraksi dan Perangkat Keras' },
      { id: 'C', text: 'Pengenalan Pola dan Etika Digital' },
      { id: 'D', text: 'Data Latih dan Abstraksi' },
    ],
    correctAnswer: 'A',
    explanation:
      'Memecah acara besar menjadi 4 seksi tugas kecil adalah Dekomposisi, sedangkan menyusun langkah kerja 1-2-3 tiap seksi secara runtut adalah Algoritma.',
  },

  // --- LINGKUP MATERI 2: DASAR KODING DAN TEKNOLOGI (No. 9 - 16) ---
  {
    id: 9,
    type: 'pg',
    topic: 'Dasar Koding dan Teknologi (Pengenalan Koding)',
    difficulty: 'Mudah',
    imageUrl: svgPengenalanKoding,
    imageCaption: 'Gambar 9. Diagram proses perubahan susunan blok perintah menjadi animasi dan gim pada layar komputer.',
    text: 'Perhatikan gambar alur kerja di atas! Ketika blok-blok perintah disusun dengan rapi, komputer memprosesnya menjadi sebuah animasi atau gim yang berjalan di layar. Kegiatan menulis atau menyusun serangkaian perintah yang dapat dimengerti oleh komputer disebut...',
    options: [
      { id: 'A', text: 'Koding (Pemrograman)' },
      { id: 'B', text: 'Mencetak dokumen' },
      { id: 'C', text: 'Menggambar manual' },
      { id: 'D', text: 'Mematikan perangkat' },
    ],
    correctAnswer: 'A',
    explanation:
      'Koding atau pemrograman adalah proses menyusun instruksi terstruktur (seperti menyusun blok kode visual di Scratch atau Blockly) agar komputer dapat menjalankan tugas sesuai keinginan pembuatnya.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Dasar Koding (Blok Perulangan / Loop)',
    difficulty: 'Sedang',
    imageUrl: imgBlokScratchLoop,
    imageCaption: 'Gambar 10. Susunan blok kode visual bergaya Scratch pada layar tablet dengan blok REPEAT 4 dan karakter kucing.',
    text: 'Perhatikan susunan blok kode visual pada gambar di atas! Di dalam blok berwarna oranye bertuliskan "REPEAT 4" terdapat perintah gerak 10 langkah dan berbelok 90 derajat. Fungsi utama blok "REPEAT 4" dalam pemrograman blok visual adalah...',
    options: [
      { id: 'A', text: 'Menghentikan gerakan karakter kucing secara permanen' },
      { id: 'B', text: 'Mengulang perintah di dalamnya sebanyak 4 kali secara otomatis sehingga kode lebih ringkas' },
      { id: 'C', text: 'Mengubah warna latar belakang layar menjadi gelap' },
      { id: 'D', text: 'Menghapus karakter kucing dari area panggung' },
    ],
    correctAnswer: 'B',
    explanation:
      'Blok REPEAT (perulangan/loop) menjalankan blok-blok perintah di dalamnya secara berulang sesuai jumlah yang ditentukan (4 kali), sehingga pemrogram tidak perlu menyusun blok yang sama berkali-kali.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Dasar Koding (Blok Events / Pemicu)',
    difficulty: 'Mudah',
    imageUrl: svgBlokEvents,
    imageCaption: 'Gambar 11. Diagram posisi blok Events "Ketika bendera hijau diklik" di bagian paling atas susunan kode Scratch.',
    text: 'Amati diagram susunan blok pemrograman visual di atas! Blok kuning paling atas bertuliskan "Ketika bendera hijau diklik" termasuk kategori Events (Kejadian). Fungsi utama dari blok pemicu tersebut adalah...',
    options: [
      { id: 'A', text: 'Menyimpan file proyek ke dalam flashdisk' },
      { id: 'B', text: 'Menjadi pemicu (Events) agar program mulai berjalan saat tombol bendera diklik' },
      { id: 'C', text: 'Menghitung skor tertinggi dalam permainan' },
      { id: 'D', text: 'Memperbesar ukuran layar monitor komputer' },
    ],
    correctAnswer: 'B',
    explanation:
      'Blok "Ketika bendera hijau diklik" termasuk kategori Events (Kejadian) yang berfungsi sebagai pemicu awal untuk menjalankan seluruh rangkaian blok di bawahnya.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Dasar Koding (Urutan Perintah / Sequence)',
    difficulty: 'Sedang',
    imageUrl: svgUrutanSequence,
    imageCaption: 'Gambar 12. Diagram urutan eksekusi blok kode Bima yang dibaca komputer dari atas ke bawah (Sequence).',
    text: 'Perhatikan susunan blok kode yang dipasang Bima pada gambar di atas! Komputer membaca perintah berurutan dari atas ke bawah: nomor (1) "Katakan Halo! selama 2 detik", lalu nomor (2) "Gerak 50 langkah". Apa yang akan terjadi saat program dijalankan?',
    options: [
      { id: 'A', text: 'Robot bergerak terlebih dahulu baru kemudian berkata "Halo!"' },
      { id: 'B', text: 'Komputer langsung menolak menjalankan program sama sekali' },
      { id: 'C', text: 'Robot berkata "Halo!" terlebih dahulu selama 2 detik, baru kemudian bergerak 50 langkah' },
      { id: 'D', text: 'Robot bergerak dan menghilang dari layar' },
    ],
    correctAnswer: 'C',
    explanation:
      'Komputer mengeksekusi perintah secara berurutan (sequence) dari atas ke bawah sesuai susunan blok. Oleh karena itu, blok yang berada di posisi lebih atas dijalankan lebih dulu.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Dasar Koding (Percabangan Kondisi / If-Then-Else)',
    difficulty: 'Sedang',
    imageUrl: imgPercabanganKoding,
    imageCaption: 'Gambar 13. Diagram blok logika kondisi cuaca cerah (SUNNY) dan hujan (RAINY).',
    text: 'Amati diagram blok kondisi pada gambar di atas! Blok logika memeriksa apakah cuaca hari ini cerah (SUNNY) atau hujan (RAINY) sebelum menentukan perlengkapan yang dipakai. Konsep pemrograman yang memungkinkan komputer memilih tindakan berbeda sesuai kondisi tertentu disebut...',
    options: [
      { id: 'A', text: 'Percabangan (Conditional / If-Else)' },
      { id: 'B', text: 'Perulangan tanpa batas (Forever)' },
      { id: 'C', text: 'Pencetakan (Printing)' },
      { id: 'D', text: 'Penyimpanan awan (Cloud Storage)' },
    ],
    correctAnswer: 'A',
    explanation:
      'Percabangan (If-Then-Else / Jika-Maka-Lainnya) membuat program dapat mengambil keputusan: jika kondisi A terpenuhi (cerah) lakukan tindakan A (pakai topi), jika kondisi lain terjadi (hujan) lakukan tindakan B (buka payung).',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Dasar Koding (Debugging / Perbaikan Kesalahan)',
    difficulty: 'Sukar',
    imageUrl: imgDebuggingKode,
    imageCaption: 'Gambar 14. Ilustrasi siswa memeriksa kesalahan kode (BUG!) pada proyek gim katak di Scratch menggunakan kaca pembesar.',
    text: 'Perhatikan gambar di atas! Dina membuat gim di Scratch agar karakter katak melompat saat tombol spasi ditekan, tetapi muncul kesalahan (BUG!) karena pemicunya masih memakai tombol panah atas. Seperti tampak pada kaca pembesar di gambar, proses mencari dan memperbaiki kesalahan kode tersebut dinamakan...',
    options: [
      { id: 'A', text: 'Loading' },
      { id: 'B', text: 'Debugging' },
      { id: 'C', text: 'Uploading' },
      { id: 'D', text: 'Scrolling' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kesalahan pada program disebut bug, sedangkan kegiatan mencari, menemukan, dan memperbaiki kesalahan dalam kode program agar berjalan sesuai harapan disebut debugging.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Teknologi Komputer (Perangkat Keras & Lunak)',
    difficulty: 'Mudah',
    imageUrl: imgHardwareInputOutput,
    imageCaption: 'Gambar 15. Diagram alur perangkat masukan (Input Devices), pemrosesan, dan perangkat keluaran (Output Devices) pada komputer.',
    text: 'Perhatikan diagram perangkat keras komputer pada gambar di atas! Saat siswa menyusun blok koding di aplikasi Scratch, mereka menggunakan tetikus (mouse) dan papan ketik (keyboard) di sebelah kiri untuk memberikan perintah ke komputer. Mouse dan keyboard termasuk jenis perangkat...',
    options: [
      { id: 'A', text: 'Perangkat lunak (Software) pengolah angka' },
      { id: 'B', text: 'Perangkat keras masukan (Input Hardware)' },
      { id: 'C', text: 'Perangkat keras keluaran (Output Hardware)' },
      { id: 'D', text: 'Jaringan internet nirkabel' },
    ],
    correctAnswer: 'B',
    explanation:
      'Seperti terlihat di sisi kiri diagram, mouse dan keyboard adalah perangkat keras masukan (Input Devices) yang berfungsi mengirimkan perintah atau data ke dalam komputer, sedangkan monitor, speaker, dan printer adalah perangkat keluaran (Output).',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Dasar Koding (Analisis Blok & Efisiensi)',
    difficulty: 'Sukar',
    imageUrl: svgSegitigaLoop,
    imageCaption: 'Gambar 16. Diagram lintasan segitiga sama sisi dengan sudut belok luar 120 derajat dan blok REPEAT.',
    text: 'Amati diagram gambar segitiga sama sisi dan blok REPEAT di sebelah kanannya! Agar karakter kura-kura menggambar lintasan segitiga dengan 3 sisi sama panjang dan sudut belok luar 120 derajat (360° ÷ 3 = 120°), kombinasi angka yang tepat untuk mengisi tanda tanya [ ? ] di dalam blok REPEAT adalah...',
    options: [
      { id: 'A', text: 'REPEAT 3 kali: [Maju 50 langkah] lalu [Putar 120 derajat]' },
      { id: 'B', text: 'REPEAT 4 kali: [Maju 50 langkah] lalu [Putar 90 derajat]' },
      { id: 'C', text: 'REPEAT 2 kali: [Maju 50 langkah] lalu [Putar 180 derajat]' },
      { id: 'D', text: 'REPEAT 3 kali: [Maju 50 langkah] tanpa pernah berbelok' },
    ],
    correctAnswer: 'A',
    explanation:
      'Segitiga sama sisi memiliki 3 sisi dan sudut belok luar 120 derajat (360° ÷ 3 = 120°). Oleh karena itu, mengulang [Maju 50 langkah + Putar 120 derajat] sebanyak 3 kali membentuk segitiga yang tepat.',
  },

  // --- LINGKUP MATERI 3: PENGENALAN KECERDASAN ARTIFISIAL (KA/AI) DAN ETIKA (No. 17 - 25) ---
  {
    id: 17,
    type: 'pg',
    topic: 'Pengenalan KA/AI (Konsep Dasar)',
    difficulty: 'Mudah',
    imageUrl: svgKonsepAI,
    imageCaption: 'Gambar 17. Diagram perbandingan cara kerja Mesin Biasa dengan Kecerdasan Artifisial (AI).',
    text: 'Perhatikan diagram perbandingan antara Mesin Biasa dan Kecerdasan Artifisial (KA/AI) pada gambar di atas! Berdasarkan bagan tersebut, kemampuan utama yang membedakan AI dibandingkan mesin biasa adalah...',
    options: [
      { id: 'A', text: 'AI mampu belajar mengenali pola dari data dan pengalaman untuk membuat prediksi' },
      { id: 'B', text: 'AI tidak membutuhkan listrik atau baterai untuk beroperasi' },
      { id: 'C', text: 'AI selalu berbentuk robot besi yang dapat berjalan seperti manusia' },
      { id: 'D', text: 'AI memiliki perasaan sedih dan gembira seperti makhluk hidup' },
    ],
    correctAnswer: 'A',
    explanation:
      'Sesuai diagram, mesin biasa hanya mengikuti perintah tetap, sedangkan Kecerdasan Artifisial (AI) mampu mempelajari pola dari kumpulan data (gambar, suara, teks) untuk membuat prediksi atau keputusan.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Pengenalan KA/AI (Cara Kerja & Data Latih)',
    difficulty: 'Sedang',
    imageUrl: imgAiDataLatih,
    imageCaption: 'Gambar 18. Diagram cara kerja AI belajar mengenali buah apel dan jeruk melalui proses Training Data hingga Prediksi.',
    text: 'Perhatikan gambar cara kerja Kecerdasan Artifisial di atas! Agar komputer (AI Brain) dapat mengenali dan membedakan gambar apel baru dengan tepat pada tahap nomor 3 (Prediction), langkah awal yang harus diberikan pada tahap nomor 1 adalah...',
    options: [
      { id: 'A', text: 'Memberikan banyak contoh gambar apel dan jeruk sebagai data latih (Training Data)' },
      { id: 'B', text: 'Mematikan layar komputer agar baterai tetap hemat' },
      { id: 'C', text: 'Mengganti semua kabel komputer dengan kabel warna merah' },
      { id: 'D', text: 'Menghapus seluruh gambar yang pernah tersimpan di komputer' },
    ],
    correctAnswer: 'A',
    explanation:
      'AI belajar seperti manusia melalui banyak contoh. Pada tahap 1 (Training Data), komputer diberi banyak contoh gambar berlabel apel dan jeruk agar mengenali ciri khasnya sebelum memprediksi gambar baru.',
  },
  {
    id: 19,
    type: 'pg',
    topic: 'Pengenalan KA/AI (Penerapan Sehari-hari)',
    difficulty: 'Mudah',
    imageUrl: imgAiSehariHari,
    imageCaption: 'Gambar 19. Empat contoh penerapan AI dalam kehidupan sehari-hari: Face Unlock, Smart Speaker, Penerjemah Bahasa, dan Rekomendasi Video.',
    text: 'Amati empat contoh pemanfaatan Kecerdasan Artifisial (AI) sehari-hari pada gambar di atas (pengenalan wajah ponsel, asisten suara pintar, penerjemah bahasa otomatis, dan rekomendasi video belajar)! Manakah benda atau fitur di bawah ini yang BUKAN termasuk penerapan teknologi AI?',
    options: [
      { id: 'A', text: 'Fitur membuka kunci ponsel menggunakan pengenalan wajah (Face Unlock)' },
      { id: 'B', text: 'Aplikasi penerjemah bahasa otomatis dari suara ke teks' },
      { id: 'C', text: 'Rekomendasi video belajar yang sesuai dengan topik yang sering ditonton' },
      { id: 'D', text: 'Penggaris kayu biasa yang digunakan untuk mengukur panjang buku tulis' },
    ],
    correctAnswer: 'D',
    explanation:
      'Keempat fitur pada gambar (Face Unlock, Smart Speaker, Penerjemah Bahasa, dan Rekomendasi Video) memanfaatkan AI. Penggaris kayu adalah alat ukur manual biasa tanpa teknologi komputer maupun AI.',
  },
  {
    id: 20,
    type: 'pg',
    topic: 'Pengenalan KA/AI (Perbedaan Mesin Biasa & AI)',
    difficulty: 'Sedang',
    imageUrl: svgTimerVsAI,
    imageCaption: 'Gambar 20. Perbandingan cara kerja (1) Lampu Teras Timer dan (2) Kamera Pintar AI.',
    text: 'Perhatikan diagram perbandingan dua alat otomatis di rumah pada gambar di atas! Alat (1) adalah Lampu Teras Timer yang menyala pukul 18.00, sedangkan Alat (2) adalah Kamera Pintar AI yang bisa membedakan kucing dan orang. Manakah pernyataan yang paling tepat mengenai perbedaan keduanya?',
    options: [
      { id: 'A', text: 'Keduanya merupakan sistem AI karena sama-sama menggunakan tenaga listrik' },
      { id: 'B', text: 'Kamera pintar menggunakan AI untuk mengenali pola objek, sedangkan lampu timer hanya menjalankan aturan waktu tetap' },
      { id: 'C', text: 'Lampu timer lebih cerdas daripada kamera pintar karena menyala tepat waktu' },
      { id: 'D', text: 'Kamera pintar tidak membutuhkan data latih atau program untuk mengenali objek' },
    ],
    correctAnswer: 'B',
    explanation:
      'Lampu timer hanya mengikuti aturan waktu tetap tanpa mengenali objek sekitar. Sebaliknya, kamera pintar menggunakan AI (penglihatan komputer) yang dilatih mengenali pola gambar untuk membedakan kucing dan orang.',
  },
  {
    id: 21,
    type: 'pg',
    topic: 'Pengenalan KA/AI (Kualitas Data Latih)',
    difficulty: 'Sukar',
    imageUrl: svgKualitasDataLatih,
    imageCaption: 'Gambar 21. Diagram dampak data latih yang kurang beragam pada AI pemilah sampah plastik.',
    text: 'Amati diagram kasus AI pemilah sampah di atas! Tim pelajar hanya memasukkan 500 foto botol bening sebagai data latih tanpa memasukkan foto kantong kresek atau gelas plastik berwarna. Berdasarkan diagram saat AI diuji, apa akibat jika data latih yang diberikan kurang beragam?',
    options: [
      { id: 'A', text: 'AI akan tetap 100% sempurna mengenali semua jenis plastik di dunia' },
      { id: 'B', text: 'AI kesulitan mengenali kantong kresek dan gelas plastik warna karena data latihnya kurang beragam' },
      { id: 'C', text: 'AI akan berubah menjadi alat pembersih lantai secara otomatis' },
      { id: 'D', text: 'Data botol bening otomatis terhapus dari memori komputer' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kemampuan AI sangat bergantung pada kualitas dan keberagaman data latih. Jika data latih sempit (hanya botol bening), AI bingung dan sulit mengenali variasi sampah plastik lainnya.',
  },
  {
    id: 22,
    type: 'pg',
    topic: 'Etika KA/AI (Kejujuran Akademik)',
    difficulty: 'Sedang',
    imageUrl: svgKejujuranAI,
    imageCaption: 'Gambar 22. Perbandingan sikap tidak etis (plagiarisme AI) dan sikap bijak serta jujur dalam menggunakan AI.',
    text: 'Perhatikan poster perbandingan etika penggunaan AI untuk tugas sekolah di atas! Andi menyuruh AI menuliskan seluruh cerita pendek tugas sekolahnya, lalu langsung menyalin dan mengakuinya sebagai karya asli sendiri (kotak merah di kiri). Mengapa sikap Andi tersebut tidak etis?',
    options: [
      { id: 'A', text: 'Melanggar kejujuran akademik (plagiarisme) dan menghambat kreativitas berpikir sendiri' },
      { id: 'B', text: 'Menggunakan aplikasi AI membuat komputer sekolah cepat rusak' },
      { id: 'C', text: 'Cerita yang dibuat AI selalu tidak memiliki judul' },
      { id: 'D', text: 'Aplikasi AI hanya boleh dipakai untuk pelajaran olahraga' },
    ],
    correctAnswer: 'A',
    explanation:
      'Sesuai diagram, AI sebaiknya digunakan untuk mencari inspirasi atau kerangka ide, bukan menyalin mentah seluruh hasil AI dan mengakuinya sebagai karya sendiri (plagiarisme).',
  },
  {
    id: 23,
    type: 'pg',
    topic: 'Etika KA/AI (Berpikir Kritis & Verifikasi Informasi)',
    difficulty: 'Sukar',
    imageUrl: imgVerifikasiAi,
    imageCaption: 'Gambar 23. Ilustrasi siswa kelas 5 melakukan CEK FAKTA jawaban chatbot AI dengan buku pelajaran dan bimbingan guru.',
    text: 'Amati ilustrasi "CEK FAKTA!" pada gambar di atas! Saat bertanya kepada chatbot AI tentang sejarah berdirinya suatu daerah, AI memberikan jawaban yang meyakinkan namun ternyata terdapat kesalahan tahun peristiwa. Sikap bijak dan kritis seperti yang ditunjukkan siswa pada gambar adalah...',
    options: [
      { id: 'A', text: 'Langsung mempercayai dan menyebarkannya ke grup kelas karena AI tidak pernah salah' },
      { id: 'B', text: 'Memeriksa dan membandingkan kembali kebenaran informasi dengan buku pelajaran, sumber resmi, atau bertanya kepada guru' },
      { id: 'C', text: 'Mengubah soal tugas agar sesuai dengan jawaban salah dari AI' },
      { id: 'D', text: 'Memarahi layar komputer hingga jawabannya berubah' },
    ],
    correctAnswer: 'B',
    explanation:
      'AI generatif terkadang menghasilkan informasi keliru (halusinasi AI). Oleh karena itu, siswa harus selalu melakukan cek fakta menggunakan buku paket resmi atau berdiskusi dengan guru seperti pada gambar.',
  },
  {
    id: 24,
    type: 'pg',
    topic: 'Etika KA/AI (Keamanan Data & Privasi)',
    difficulty: 'Mudah',
    imageUrl: imgEtikaAiAman,
    imageCaption: 'Gambar 24. Siswa kelas 5 belajar menggunakan perangkat digital dengan menerapkan perlindungan data pribadi dan etika AI.',
    text: 'Perhatikan gambar tentang keamanan digital dan etika AI di atas! Tindakan yang paling tepat untuk melindungi privasi dan data pribadi saat menggunakan aplikasi AI di internet adalah...',
    options: [
      { id: 'A', text: 'Menuliskan nama lengkap, alamat rumah, nomor telepon orang tua, dan kata sandi ke dalam kolom chat AI' },
      { id: 'B', text: 'Mengunggah foto kartu identitas keluarga agar AI dapat mengenalimu lebih cepat' },
      { id: 'C', text: 'Tidak membagikan informasi rahasia atau data pribadi ke dalam sistem AI dan selalu meminta pendampingan orang tua/guru' },
      { id: 'D', text: 'Membagikan kata sandi akun belajar kepada semua teman di media sosial' },
    ],
    correctAnswer: 'C',
    explanation:
      'Menjaga privasi berarti tidak memasukkan data pribadi sensitif (alamat lengkap, nomor HP, kata sandi, foto dokumen pribadi) ke layanan AI publik agar data tidak disalahgunakan.',
  },
  {
    id: 25,
    type: 'pg',
    topic: 'Etika KA/AI (Tanggung Jawab & Empati Digital)',
    difficulty: 'Sedang',
    imageUrl: svgEtikaIzinAI,
    imageCaption: 'Gambar 25. Poster aturan etika yang dilarang dan sikap bertanggung jawab saat memakai AI edit foto dan suara.',
    text: 'Perhatikan diagram aturan etika penggunaan AI edit foto dan suara di atas! Saat tersedia aplikasi AI yang dapat mengubah foto wajah menjadi kartun atau meniru suara, aturan etika yang wajib dipatuhi siswa sesuai kolom biru di kanan gambar adalah...',
    options: [
      { id: 'A', text: 'Mengedit foto teman menjadi gambar aneh lalu menyebarkannya untuk bahan lelucon tanpa izin' },
      { id: 'B', text: 'Menggunakan fitur AI hanya untuk karya kreatif yang sopan dan positif, serta meminta izin jika memakai foto orang lain' },
      { id: 'C', text: 'Membuat suara tiruan kepala sekolah untuk mengirim pengumuman palsu' },
      { id: 'D', text: 'Menjual foto teman tanpa sepengetahuannya di internet' },
    ],
    correctAnswer: 'B',
    explanation:
      'Etika pemanfaatan AI melarang penyalahgunaan gambar atau suara orang lain untuk mengejek atau menipu. Siswa wajib meminta izin terlebih dahulu dan berkarya secara positif serta sopan.',
  },
];
