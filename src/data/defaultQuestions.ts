import { Question } from '../types';
import imgDekomposisiRobot from '../assets/images/kka_dekomposisi_robot_1796189477955.jpg';
import imgLabirinAlgoritma from '../assets/images/kka_labirin_algoritma_1796189478085.jpg';
import imgBlokScratchLoop from '../assets/images/kka_blok_scratch_loop_1796189478390.jpg';
import imgPercabanganKoding from '../assets/images/kka_percabangan_koding_1796189479379.jpg';
import imgAiDataLatih from '../assets/images/kka_ai_data_latih_1796189479773.jpg';
import imgEtikaAiAman from '../assets/images/kka_etika_ai_aman_1796189480315.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // PILIHAN GANDA (25 SOAL: No. 1 - 25)
  // =========================================================================

  // --- LINGKUP MATERI 1: BERPIKIR KOMPUTASIONAL (No. 1 - 8) ---
  {
    id: 1,
    type: 'pg',
    topic: 'Berpikir Komputasional (Konsep Dasar)',
    difficulty: 'Mudah',
    text: 'Berpikir komputasional adalah cara berpikir untuk memecahkan masalah secara terstruktur, logis, dan sistematis seperti cara kerja komputer. Manfaat utama menerapkan berpikir komputasional bagi siswa adalah...',
    options: [
      { id: 'A', text: 'Mengharuskan siswa menghafal semua komponen listrik komputer' },
      { id: 'B', text: 'Membantu menyelesaikan masalah rumit menjadi lebih mudah, runtut, dan efisien' },
      { id: 'C', text: 'Membuat siswa hanya boleh bermain gim di komputer sepanjang hari' },
      { id: 'D', text: 'Menghilangkan kebutuhan untuk membaca buku pelajaran di sekolah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Berpikir komputasional melatih kita menguraikan persoalan yang rumit, mencari pola, menyaring hal penting, dan menyusun langkah solusi yang runtut serta efisien—baik menggunakan komputer maupun dalam kegiatan sehari-hari.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Berpikir Komputasional (Dekomposisi)',
    difficulty: 'Mudah',
    imageUrl: imgDekomposisiRobot,
    imageCaption: 'Gambar 1. Pemecahan masalah merakit satu robot mainan utuh menjadi bagian kepala, badan, dan roda.',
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
    text: 'Santi menyusun manik-manik gelang dengan urutan warna: Merah, Kuning, Biru, Merah, Kuning, Biru, Merah, ... Jika Santi menggunakan kemampuan pengenalan pola, maka dua warna manik-manik berikutnya yang harus dipasang adalah...',
    options: [
      { id: 'A', text: 'Merah lalu Kuning' },
      { id: 'B', text: 'Biru lalu Merah' },
      { id: 'C', text: 'Kuning lalu Biru' },
      { id: 'D', text: 'Biru lalu Kuning' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pola yang berulang terdiri dari tiga warna berurutan: (Merah, Kuning, Biru). Setelah Merah pada urutan ketujuh, dua warna berikutnya mengikuti pola adalah Kuning dan Biru.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Berpikir Komputasional (Abstraksi)',
    difficulty: 'Sedang',
    text: 'Raka ingin pergi dari rumah ke sekolah menggunakan rute tercepat. Saat melihat peta, ia hanya memperhatikan nama jalan, persimpangan, dan rambu lalu lintas, serta mengabaikan warna cat rumah warga atau jenis pohon di tepi jalan. Langkah Raka menyaring informasi yang penting dan mengabaikan detail yang tidak diperlukan disebut...',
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
    imageCaption: 'Gambar 2. Peta grid labirin dengan panah langkah robot dari titik Start menuju Finish menghindari kotak rintangan.',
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
    text: 'Perhatikan langkah-langkah acak berikut saat membuat teh manis hangat:\n(1) Aduk hingga gula larut.\n(2) Siapkan gelas, teh celup, dan gula.\n(3) Tuangkan air panas ke dalam gelas.\n(4) Celupkan kantong teh dan masukkan gula.\nUrutan algoritma yang paling logis dan benar adalah...',
    options: [
      { id: 'A', text: '(2) - (3) - (4) - (1)' },
      { id: 'B', text: '(1) - (2) - (3) - (4)' },
      { id: 'C', text: '(3) - (1) - (2) - (4)' },
      { id: 'D', text: '(2) - (1) - (4) - (3)' },
    ],
    correctAnswer: 'A',
    explanation:
      'Algoritma harus berurutan secara masuk akal: siapkan alat dan bahan (2), tuangkan air panas (3), celupkan teh dan masukkan gula (4), lalu aduk hingga larut (1).',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Berpikir Komputasional (Analisis Pola & Efisiensi)',
    difficulty: 'Sukar',
    text: 'Di kelas 5 terdapat 4 kelompok piket yang bertugas secara bergantian setiap hari sekolah (Senin–Sabtu): Kelompok A, B, C, D, lalu kembali ke A, B, dan seterusnya. Jika pada hari Senin minggu pertama Kelompok A yang bertugas, kelompok manakah yang bertugas pada hari Selasa minggu kedua?',
    options: [
      { id: 'A', text: 'Kelompok A' },
      { id: 'B', text: 'Kelompok B' },
      { id: 'C', text: 'Kelompok C' },
      { id: 'D', text: 'Kelompok D' },
    ],
    correctAnswer: 'D',
    explanation:
      'Minggu pertama (6 hari sekolah): Senin=A, Selasa=B, Rabu=C, Kamis=D, Jumat=A, Sabtu=B. Masuk minggu kedua: Senin=C, maka Selasa bertugas adalah Kelompok D.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Berpikir Komputasional (Dekomposisi & Strategi)',
    difficulty: 'Sukar',
    text: 'Kelas 5 akan mengadakan acara Pentas Seni akhir semester. Agar persiapan berjalan lancar, ketua kelas membagi tugas menjadi: seksi dekorasi, seksi konsumsi, seksi acara, dan seksi kebersihan. Kemudian setiap seksi mencatat langkah kerja masing-masing. Strategi berpikir komputasional yang diterapkan ketua kelas menggabungkan dua pilar, yaitu...',
    options: [
      { id: 'A', text: 'Dekomposisi dan Algoritma' },
      { id: 'B', text: 'Abstraksi dan Perangkat Keras' },
      { id: 'C', text: 'Pengenalan Pola dan Etika Digital' },
      { id: 'D', text: 'Data Latih dan Abstraksi' },
    ],
    correctAnswer: 'A',
    explanation:
      'Membagi acara besar menjadi empat seksi tugas kecil adalah Dekomposisi. Menyusun daftar langkah kerja tiap seksi secara runtut merupakan penyusunan Algoritma.',
  },

  // --- LINGKUP MATERI 2: DASAR KODING DAN TEKNOLOGI (No. 9 - 16) ---
  {
    id: 9,
    type: 'pg',
    topic: 'Dasar Koding dan Teknologi (Pengenalan Koding)',
    difficulty: 'Mudah',
    text: 'Kegiatan menulis atau menyusun serangkaian perintah yang dapat dimengerti oleh komputer untuk membuat animasi, permainan, atau aplikasi sederhana disebut...',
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
    imageCaption: 'Gambar 3. Susunan blok kode visual bergaya Scratch pada layar tablet dengan karakter kucing.',
    text: 'Perhatikan susunan blok kode visual pada gambar di atas! Di dalam blok berwarna oranye bertuliskan "REPEAT 4" terdapat perintah gerak dan berbelok 90 derajat. Fungsi utama blok "REPEAT 4" dalam pemrograman blok visual adalah...',
    options: [
      { id: 'A', text: 'Menghentikan gerakan karakter kucing secara permanen' },
      { id: 'B', text: 'Mengulang perintah di dalamnya sebanyak 4 kali secara otomatis sehingga kode lebih ringkas' },
      { id: 'C', text: 'Mengubah warna latar belakang layar menjadi gelap' },
      { id: 'D', text: 'Menghapus karakter kucing dari area panggung' },
    ],
    correctAnswer: 'B',
    explanation:
      'Blok REPEAT (perulangan/loop) menjalankan blok-blok perintah yang berada di dalamnya secara berulang sesuai jumlah yang ditentukan (4 kali), sehingga pemrogram tidak perlu menyusun blok yang sama berkali-kali.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Dasar Koding (Blok Events / Pemicu)',
    difficulty: 'Mudah',
    text: 'Pada aplikasi pemrograman blok visual seperti Scratch, programmer pemula biasanya memasang blok berwarna hijau/kuning bertuliskan "Ketika bendera hijau diklik" di bagian paling atas susunan kode. Fungsi blok tersebut adalah...',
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
    text: 'Bima menyusun blok kode untuk menggerakkan karakter robot dari kiri ke kanan, lalu berkata "Halo!". Namun secara tidak sengaja Bima meletakkan blok "Katakan Halo! selama 2 detik" sebelum blok "Gerak 50 langkah". Apa yang akan terjadi saat program dijalankan?',
    options: [
      { id: 'A', text: 'Robot bergerak terlebih dahulu baru kemudian berkata "Halo!"' },
      { id: 'B', text: 'Komputer langsung menolak menjalankan program sama sekali' },
      { id: 'C', text: 'Robot berkata "Halo!" terlebih dahulu selama 2 detik, baru kemudian bergerak 50 langkah' },
      { id: 'D', text: 'Robot bergerak dan menghilang dari layar' },
    ],
    correctAnswer: 'C',
    explanation:
      'Komputer mengeksekusi perintah secara berurutan (sequence) dari atas ke bawah sesuai susunan blok. Oleh karena itu, urutan blok yang diletakkan lebih atas akan dijalankan lebih dulu.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Dasar Koding (Percabangan Kondisi / If-Then-Else)',
    difficulty: 'Sedang',
    imageUrl: imgPercabanganKoding,
    imageCaption: 'Gambar 4. Diagram blok logika kondisi cuaca cerah (SUNNY) dan hujan (RAINY).',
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
    text: 'Dina membuat gim sederhana di Scratch agar karakter katak melompat setiap kali tombol spasi ditekan. Saat dicoba, katak justru tidak melompat ketika tombol spasi ditekan. Setelah diperiksa, Dina lupa mengganti pemicu dari "tombol panah atas" menjadi "tombol spasi". Proses mencari dan memperbaiki kesalahan kode tersebut dinamakan...',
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
    text: 'Saat siswa belajar menyusun blok koding di komputer sekolah, mereka menggunakan tetikus (mouse) dan papan ketik (keyboard) untuk menggeser blok kode pada aplikasi Scratch. Dalam sistem teknologi komputer, mouse dan keyboard termasuk jenis perangkat...',
    options: [
      { id: 'A', text: 'Perangkat lunak (Software) pengolah angka' },
      { id: 'B', text: 'Perangkat keras masukan (Input Hardware)' },
      { id: 'C', text: 'Perangkat keras keluaran (Output Hardware)' },
      { id: 'D', text: 'Jaringan internet nirkabel' },
    ],
    correctAnswer: 'B',
    explanation:
      'Mouse dan keyboard adalah perangkat keras (hardware) masukan (input) yang digunakan pengguna untuk mengirimkan perintah atau data ke dalam komputer, sedangkan Scratch adalah perangkat lunaknya (software).',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Dasar Koding (Analisis Blok & Efisiensi)',
    difficulty: 'Sukar',
    text: 'Seorang siswa ingin membuat karakter kura-kura menggambar lintasan berbentuk segitiga sama sisi (3 sisi sama panjang dan 3 sudut belok sama besar 120 derajat). Jika ia menggunakan blok perulangan REPEAT pada pemrograman blok visual, susunan perintah paling efisien di dalam blok REPEAT tersebut adalah...',
    options: [
      { id: 'A', text: 'REPEAT 3 kali: [Maju 50 langkah] lalu [Putar 120 derajat]' },
      { id: 'B', text: 'REPEAT 4 kali: [Maju 50 langkah] lalu [Putar 90 derajat]' },
      { id: 'C', text: 'REPEAT 2 kali: [Maju 50 langkah] lalu [Putar 180 derajat]' },
      { id: 'D', text: 'REPEAT 3 kali: [Maju 50 langkah] tanpa pernah berbelok' },
    ],
    correctAnswer: 'A',
    explanation:
      'Segitiga sama sisi memiliki 3 sisi dan total sudut putaran luar 360 derajat (360 : 3 = 120 derajat). Oleh karena itu, mengulang [Maju 50 langkah + Putar 120 derajat] sebanyak 3 kali membentuk segitiga yang tepat.',
  },

  // --- LINGKUP MATERI 3: PENGENALAN KECERDASAN ARTIFISIAL (KA/AI) DAN ETIKA (No. 17 - 25) ---
  {
    id: 17,
    type: 'pg',
    topic: 'Pengenalan KA/AI (Konsep Dasar)',
    difficulty: 'Mudah',
    text: 'Kecerdasan Artifisial atau Artificial Intelligence (KA/AI) adalah teknologi komputer yang dirancang agar dapat meniru kemampuan berpikir manusia, seperti mengenali gambar, memahami suara, dan mengambil keputusan. Contoh kemampuan utama yang membedakan AI dengan mesin biasa adalah...',
    options: [
      { id: 'A', text: 'AI mampu belajar mengenali pola dari data dan pengalaman yang diberikan' },
      { id: 'B', text: 'AI tidak membutuhkan listrik atau baterai untuk beroperasi' },
      { id: 'C', text: 'AI selalu berbentuk robot besi yang dapat berjalan seperti manusia' },
      { id: 'D', text: 'AI memiliki perasaan sedih dan gembira seperti makhluk hidup' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ciri utama Kecerdasan Artifisial (AI) adalah kemampuannya mempelajari pola dari kumpulan data (seperti gambar, suara, atau teks) untuk membuat prediksi atau keputusan, dan AI tidak selalu berbentuk fisik robot.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Pengenalan KA/AI (Cara Kerja & Data Latih)',
    difficulty: 'Sedang',
    imageUrl: imgAiDataLatih,
    imageCaption: 'Gambar 5. Diagram cara kerja AI belajar mengenali buah apel dan jeruk melalui proses Training Data hingga Prediksi.',
    text: 'Perhatikan gambar cara kerja Kecerdasan Artifisial di atas! Agar komputer (AI Brain) dapat mengenali dan membedakan gambar apel baru dengan tepat pada tahap akhir, langkah awal yang harus diberikan pada tahap nomor 1 adalah...',
    options: [
      { id: 'A', text: 'Memberikan banyak contoh gambar apel dan jeruk sebagai data latih (Training Data)' },
      { id: 'B', text: 'Mematikan layar komputer agar baterai tetap hemat' },
      { id: 'C', text: 'Mengganti semua kabel komputer dengan kabel warna merah' },
      { id: 'D', text: 'Menghapus seluruh gambar yang pernah tersimpan di komputer' },
    ],
    correctAnswer: 'A',
    explanation:
      'AI belajar seperti manusia melalui banyak contoh. Pada tahap Training Data (data latih), komputer diberi ratusan atau ribuan contoh gambar berlabel (apel dan jeruk) untuk menemukan ciri khasnya sebelum bisa menebak gambar baru.',
  },
  {
    id: 19,
    type: 'pg',
    topic: 'Pengenalan KA/AI (Penerapan Sehari-hari)',
    difficulty: 'Mudah',
    text: 'Berikut ini merupakan contoh pemanfaatan Kecerdasan Artifisial (AI) yang sering dijumpai siswa dalam kehidupan sehari-hari, KECUALI...',
    options: [
      { id: 'A', text: 'Fitur membuka kunci ponsel menggunakan pengenalan wajah (Face Unlock)' },
      { id: 'B', text: 'Aplikasi penerjemah bahasa otomatis dari suara ke teks' },
      { id: 'C', text: 'Rekomendasi video belajar yang sesuai dengan topik yang sering ditonton' },
      { id: 'D', text: 'Penggaris kayu biasa yang digunakan untuk mengukur panjang buku tulis' },
    ],
    correctAnswer: 'D',
    explanation:
      'Pengenalan wajah, penerjemah suara otomatis, dan sistem rekomendasi video menggunakan teknologi AI. Penggaris kayu adalah alat ukur manual biasa tanpa teknologi komputer maupun AI.',
  },
  {
    id: 20,
    type: 'pg',
    topic: 'Pengenalan KA/AI (Perbedaan Mesin Biasa & AI)',
    difficulty: 'Sedang',
    text: 'Di rumah ada dua alat: (1) Lampu teras yang otomatis menyala pukul 18.00 karena pengatur waktu (timer), dan (2) Kamera pintar yang dapat membedakan apakah yang lewat di halaman adalah kucing atau orang lalu mengirim pesan peringatan. Manakah pernyataan yang paling tepat mengenai kedua alat tersebut?',
    options: [
      { id: 'A', text: 'Keduanya merupakan sistem AI karena menggunakan tenaga listrik' },
      { id: 'B', text: 'Kamera pintar menggunakan AI untuk mengenali objek, sedangkan lampu timer hanya menjalankan aturan waktu tetap' },
      { id: 'C', text: 'Lampu timer lebih cerdas daripada kamera pintar karena menyala tepat waktu' },
      { id: 'D', text: 'Kamera pintar tidak membutuhkan data atau program untuk mengenali objek' },
    ],
    correctAnswer: 'B',
    explanation:
      'Alat dengan timer hanya mengikuti aturan kaku (jika jam 18.00 maka nyala). Sebaliknya, kamera pintar menggunakan AI (penglihatan komputer) yang dilatih mengenali pola visual untuk membedakan manusia, hewan, atau benda.',
  },
  {
    id: 21,
    type: 'pg',
    topic: 'Pengenalan KA/AI (Kualitas Data Latih)',
    difficulty: 'Sukar',
    text: 'Sebuah tim pelajar melatih program AI pengenal sampah agar bisa memisahkan sampah plastik dan daun kering. Namun, mereka hanya memasukkan 500 foto botol air mineral bening sebagai contoh sampah plastik, tanpa memasukkan foto kantong kresek atau gelas plastik berwarna. Akibat yang paling mungkin terjadi saat AI tersebut diuji adalah...',
    options: [
      { id: 'A', text: 'AI akan tetap 100% sempurna mengenali semua jenis plastik di dunia' },
      { id: 'B', text: 'AI kesulitan mengenali kantong kresek dan gelas plastik berwarna karena data latihnya kurang beragam' },
      { id: 'C', text: 'AI akan berubah menjadi alat pembersih lantai secara otomatis' },
      { id: 'D', text: 'Data daun kering otomatis terhapus dari memori komputer' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kemampuan AI sangat bergantung pada kualitas dan keberagaman data latih. Jika data latih sempit atau bias (hanya satu jenis botol bening), AI sulit mengenali variasi plastik lainnya.',
  },
  {
    id: 22,
    type: 'pg',
    topic: 'Etika KA/AI (Kejujuran Akademik)',
    difficulty: 'Sedang',
    text: 'Ibu guru memberi tugas menulis cerita pendek tentang pengalaman menjaga lingkungan sekolah. Andi menggunakan aplikasi AI untuk membuatkan seluruh isi cerita, lalu langsung menyalinnya dan mengakui bahwa cerita itu murni hasil karyanya sendiri. Sikap Andi tersebut melanggar etika penggunaan AI karena...',
    options: [
      { id: 'A', text: 'Tidak jujur dalam berkarya (plagiarisme) dan menghambat kemampuan berpikir kreatif sendiri' },
      { id: 'B', text: 'Menggunakan aplikasi AI membuat komputer sekolah cepat rusak' },
      { id: 'C', text: 'Cerita yang dibuat AI selalu tidak memiliki judul' },
      { id: 'D', text: 'Aplikasi AI hanya boleh dipakai untuk pelajaran olahraga' },
    ],
    correctAnswer: 'A',
    explanation:
      'Secara etis, AI sebaiknya dijadikan teman diskusi atau pencari ide awal, bukan menggantikan usaha belajar siswa sepenuhnya. Menyalin mentah-mentah karya AI dan mengakuinya sebagai karya pribadi melanggar nilai kejujuran.',
  },
  {
    id: 23,
    type: 'pg',
    topic: 'Etika KA/AI (Berpikir Kritis & Verifikasi Informasi)',
    difficulty: 'Sukar',
    text: 'Saat bertanya kepada chatbot AI tentang sejarah berdirinya suatu daerah, AI memberikan jawaban yang sangat meyakinkan, tetapi ternyata terdapat kesalahan tahun peristiwa. Sikap bijak dan kritis yang seharusnya dilakukan siswa saat menerima informasi dari AI adalah...',
    options: [
      { id: 'A', text: 'Langsung mempercayai dan menyebarkannya ke grup kelas karena AI tidak pernah salah' },
      { id: 'B', text: 'Memeriksa dan membandingkan kembali kebenaran informasi dengan buku pelajaran, ensiklopedia, atau bertanya kepada guru' },
      { id: 'C', text: 'Mengubah soal tugas agar sesuai dengan jawaban salah dari AI' },
      { id: 'D', text: 'Memarahi layar komputer hingga jawabannya berubah' },
    ],
    correctAnswer: 'B',
    explanation:
      'AI generatif terkadang menghasilkan informasi keliru atau mengarang fakta (halusinasi AI). Oleh karena itu, pengguna wajib melakukan verifikasi (cek fakta) dari sumber tepercaya.',
  },
  {
    id: 24,
    type: 'pg',
    topic: 'Etika KA/AI (Keamanan Data & Privasi)',
    difficulty: 'Mudah',
    imageUrl: imgEtikaAiAman,
    imageCaption: 'Gambar 6. Siswa kelas 5 belajar menggunakan perangkat digital dengan menerapkan perlindungan data pribadi dan etika AI.',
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
    text: 'Saat ini tersedia aplikasi AI yang dapat mengubah foto wajah seseorang menjadi gambar kartun atau rekaman suara tiruan. Aturan etika yang wajib dipatuhi siswa ketika menggunakan aplikasi AI tersebut adalah...',
    options: [
      { id: 'A', text: 'Mengedit foto teman menjadi gambar aneh lalu menyebarkannya untuk bahan lelucon tanpa izin' },
      { id: 'B', text: 'Menggunakan fitur edit gambar hanya untuk keperluan positif, berkarya kreatif, dan meminta izin jika menggunakan foto orang lain' },
      { id: 'C', text: 'Membuat suara tiruan kepala sekolah untuk mengirim pengumuman palsu' },
      { id: 'D', text: 'Menjual foto teman tanpa sepengetahuannya di internet' },
    ],
    correctAnswer: 'B',
    explanation:
      'Etika pemanfaatan AI melarang penyalahgunaan gambar atau suara orang lain untuk perundungan (bullying) atau penipuan. Kita harus menghormati izin (persetujuan) dan perasaan orang lain.',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS (3 SOAL: No. 26 - 28, masing-masing 3 opsi)
  // =========================================================================
  {
    id: 26,
    type: 'pgk',
    topic: 'Berpikir Komputasional (Penerapan Pilar)',
    difficulty: 'Sedang',
    text: 'Kelas 5 akan membersihkan ruang kelas dan taman sekolah secara gotong royong sebelum lomba kebersihan. Pilihlah 2 tindakan siswa berikut yang merupakan penerapan nyata pilar Berpikir Komputasional! (Pilih lebih dari satu jawaban benar)',
    options: [
      { id: 'A', text: 'Membagi tugas besar menjadi kelompok menyapu lantai, mengelap kaca, dan menyiram tanaman (Dekomposisi)' },
      { id: 'B', text: 'Membiarkan seluruh siswa bekerja tanpa rencana sehingga berebut alat kebersihan' },
      { id: 'C', text: 'Menyusun urutan kerja: kumpulkan sampah dahulu, baru menyapu, lalu mengepel lantai (Algoritma)' },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      '• Opsi A BENAR: Memecah tugas besar menjadi sub-tugas kecil merupakan contoh Dekomposisi.\n• Opsi B SALAH: Bekerja tanpa aturan bukanlah langkah sistematis berpikir komputasional.\n• Opsi C BENAR: Menyusun urutan kerja yang logis agar hasil bersih maksimal merupakan penerapan Algoritma.',
  },
  {
    id: 27,
    type: 'pgk',
    topic: 'Dasar Koding dan Teknologi (Pemrograman Blok Visual)',
    difficulty: 'Sedang',
    text: 'Ketika membuat cerita animasi interaktif menggunakan blok visual seperti Scratch atau Blockly, fungsi dan manfaat fitur pemrograman blok yang tepat adalah... (Pilih lebih dari satu jawaban benar)',
    options: [
      { id: 'A', text: 'Blok perulangan (Loop) membantu mengulang gerakan karakter secara otomatis tanpa menyusun blok panjang berulang-ulang' },
      { id: 'B', text: 'Susunan blok berwarna membantu siswa menyusun alur logika urutan dan percabangan dengan mudah tanpa takut salah ketik simbol kode' },
      { id: 'C', text: 'Pemrograman blok hanya bisa berjalan jika komputer tidak memiliki layar dan tidak ada tombol apa pun' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '• Opsi A BENAR: Blok perulangan (repeat/forever) mengefisienkan perintah yang berulang.\n• Opsi B BENAR: Pemrograman blok visual menggunakan bentuk puzzle berwarna untuk memudahkan pemahaman logika koding bagi pelajar SD tanpa kesalahan sintaks ketik.\n• Opsi C SALAH: Aplikasi pemrograman blok tetap membutuhkan komputer/tablet beserta perangkat input dan layar tampilan.',
  },
  {
    id: 28,
    type: 'pgk',
    topic: 'Pengenalan KA/AI dan Etika (Sikap Bijak Pelajar)',
    difficulty: 'Sukar',
    text: 'Seorang pelajar kelas 5 ingin memanfaatkan teknologi Kecerdasan Artifisial (AI) secara aman, cerdas, dan beretika untuk menunjang kegiatan belajar di rumah. Pilihlah 2 sikap yang benar! (Pilih lebih dari satu jawaban benar)',
    options: [
      { id: 'A', text: 'Memasukkan alamat lengkap rumah dan kata sandi akun sekolah agar AI mengenalinya' },
      { id: 'B', text: 'Menggunakan AI untuk membantu menjelaskan materi yang sulit dipahami, lalu mengerjakan latihan dengan pemahaman sendiri' },
      { id: 'C', text: 'Mengecek ulang kebenaran fakta atau jawaban dari AI melalui buku paket resmi atau diskusi dengan guru' },
    ],
    correctAnswer: ['B', 'C'],
    explanation:
      '• Opsi A SALAH: Membagikan data pribadi sensitif dan kata sandi ke AI melanggar keamanan privasi.\n• Opsi B BENAR: Memanfaatkan AI sebagai tutor pendamping belajar melatih kemandirian dan kejujuran akademik.\n• Opsi C BENAR: Memeriksa ulang jawaban AI menghindari kesalahan informasi atau hoaks.',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS KATEGORI / BENAR-SALAH (2 SOAL: No. 29 - 30, 2 pernyataan)
  // =========================================================================
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Berpikir Komputasional (Abstraksi & Algoritma)',
    difficulty: 'Sedang',
    text: 'Bacalah dua pernyataan mengenai konsep Berpikir Komputasional berikut ini, kemudian tentukan apakah masing-masing pernyataan bernilai BENAR atau SALAH!',
    statements: [
      {
        id: 's1',
        text: 'Dalam menyusun algoritma, urutan langkah boleh dibalik sesuka hati meskipun hasil akhirnya menjadi kacau atau gagal.',
        correctAnswer: false,
      },
      {
        id: 's2',
        text: 'Teknik abstraksi membantu siswa fokus pada informasi penting dari suatu masalah dan mengabaikan hal-hal yang tidak relevan.',
        correctAnswer: true,
      },
    ],
    explanation:
      '• Pernyataan 1 SALAH: Algoritma menuntut urutan langkah yang logis dan tepat; jika urutannya salah (misalnya memakai sepatu sebelum memakai kaus kaki), tujuannya tidak tercapai dengan benar.\n• Pernyataan 2 BENAR: Abstraksi memang bertujuan menyaring inti masalah yang relevan dan mengabaikan detail yang tidak penting.',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Dasar Koding dan Teknologi (Logika Kondisi & Perangkat)',
    difficulty: 'Sukar',
    text: 'Perhatikan dua pernyataan mengenai Dasar Koding dan Teknologi di bawah ini! Tentukan nilai kebenaran (BENAR atau SALAH) untuk masing-masing pernyataan!',
    statements: [
      {
        id: 's1',
        text: 'Blok kondisi "Jika menyentuh warna merah, maka kembali ke titik awal" pada gim Scratch merupakan contoh penerapan percabangan (If-Then).',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Proses memperbaiki kesalahan pada susunan blok koding agar animasi berjalan sesuai rencana disebut dengan istilah instalasi hardware.',
        correctAnswer: false,
      },
    ],
    explanation:
      '• Pernyataan 1 BENAR: Struktur "Jika [syarat terpenuhi], maka [jalankan aksi]" merupakan bentuk percabangan logika (If-Then) dalam koding.\n• Pernyataan 2 SALAH: Proses menemukan dan memperbaiki kesalahan (bug) pada kode program disebut debugging, bukan instalasi hardware.',
  },
];
