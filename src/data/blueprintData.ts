import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas 5) Mata Pelajaran KKA
 * SDN 2 Cupel
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 30 butir soal Kurikulum Merdeka KKA Kelas 5
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  // --- LINGKUP MATERI 1: BERPIKIR KOMPUTASIONAL (No. 1 - 8) ---
  1: {
    elemen: 'Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat memahami pengertian dan manfaat berpikir komputasional dalam memecahkan masalah secara terstruktur.',
    indikatorSoal:
      'Disajikan pengertian dasar berpikir komputasional, peserta didik dapat menentukan manfaat utamanya bagi siswa dalam menyelesaikan masalah.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi proses dekomposisi untuk memecah masalah kompleks menjadi bagian-bagian kecil.',
    indikatorSoal:
      'Disajikan gambar pemecahan masalah merakit robot utuh menjadi kepala, badan, dan roda, peserta didik dapat menentukan istilah proses dekomposisi.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali pola berulang (pattern recognition) untuk memprediksi urutan berikutnya.',
    indikatorSoal:
      'Disajikan urutan pola warna manik-manik yang berulang secara teratur, peserta didik dapat menentukan dua warna berikutnya secara tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan konsep abstraksi dengan menyaring informasi penting dan mengabaikan detail tidak relevan.',
    indikatorSoal:
      'Disajikan studi kasus membaca peta rute dari rumah ke sekolah, peserta didik dapat mengidentifikasi penerapan pilar abstraksi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat memahami konsep algoritma sebagai urutan langkah logis untuk mencapai tujuan.',
    indikatorSoal:
      'Disajikan gambar lintasan labirin robot dari START menuju FINISH menghindari rintangan, peserta didik dapat menentukan istilah kumpulan langkah teratur tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat menyusun urutan algoritma kegiatan sehari-hari secara logis dan runtut.',
    indikatorSoal:
      'Disajikan empat langkah acak membuat teh manis hangat, peserta didik dapat mengurutkan langkah algoritma secara tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis pola berulang jadwal siklis untuk menentukan hasil pada periode tertentu.',
    indikatorSoal:
      'Disajikan jadwal piket 4 kelompok secara bergantian dari Senin hingga Sabtu, peserta didik dapat menentukan kelompok yang bertugas pada hari tertentu di minggu kedua.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat memadukan strategi dekomposisi dan algoritma dalam merencanakan kegiatan kelompok.',
    indikatorSoal:
      'Disajikan kasus pembagian panitia pentas seni kelas dan penyusunan langkah kerjanya, peserta didik dapat menganalisis dua pilar berpikir komputasional yang digunakan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },

  // --- LINGKUP MATERI 2: DASAR KODING DAN TEKNOLOGI (No. 9 - 16) ---
  9: {
    elemen: 'Dasar Koding dan Teknologi',
    tujuanPembelajaran:
      'Peserta didik dapat memahami pengertian dasar koding (pemrograman) sebagai instruksi yang dipahami komputer.',
    indikatorSoal:
      'Disajikan deskripsi kegiatan menyusun serangkaian perintah untuk membuat animasi atau gim, peserta didik dapat mengidentifikasi istilah koding.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Dasar Koding dan Teknologi',
    tujuanPembelajaran:
      'Peserta didik dapat menjelaskan fungsi blok perulangan (loop/repeat) pada pemrograman blok visual Scratch atau Blockly.',
    indikatorSoal:
      'Disajikan gambar susunan blok kode visual Scratch dengan blok REPEAT 4 dan karakter kucing, peserta didik dapat menentukan fungsi blok perulangan tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Dasar Koding dan Teknologi',
    tujuanPembelajaran:
      'Peserta didik dapat mengenal fungsi blok pemicu (Events) untuk memulai eksekusi program visual.',
    indikatorSoal:
      'Disajikan penjelasan blok "Ketika bendera hijau diklik" pada Scratch, peserta didik dapat menentukan fungsinya sebagai pemicu jalannya program.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Dasar Koding dan Teknologi',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan konsep urutan perintah (sequence) dan memprediksi keluaran susunan blok kode.',
    indikatorSoal:
      'Disajikan kasus tertukarnya posisi blok "Katakan Halo" sebelum blok "Gerak 50 langkah", peserta didik dapat memprediksi urutan aksi karakter.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Dasar Koding dan Teknologi',
    tujuanPembelajaran:
      'Peserta didik dapat memahami konsep percabangan kondisi (If-Then-Else) dalam pengambilan keputusan program.',
    indikatorSoal:
      'Disajikan gambar diagram blok kondisi cuaca cerah dan hujan, peserta didik dapat mengidentifikasi konsep percabangan kondisi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Dasar Koding dan Teknologi',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis dan memperbaiki kesalahan (debugging) pada susunan blok kode program.',
    indikatorSoal:
      'Disajikan kasus karakter katak gagal melompat saat tombol spasi ditekan karena salah memilih pemicu, peserta didik dapat menentukan istilah perbaikan kode (debugging).',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Dasar Koding dan Teknologi',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan perangkat keras masukan (input hardware) dan perangkat lunak dalam praktik koding.',
    indikatorSoal:
      'Disajikan aktivitas menyusun blok Scratch menggunakan mouse dan keyboard, peserta didik dapat mengelompokkan peran perangkat masukan komputer.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Dasar Koding dan Teknologi',
    tujuanPembelajaran:
      'Peserta didik dapat merancang susunan blok perulangan dan sudut belok yang efisien untuk membentuk bangun datar.',
    indikatorSoal:
      'Disajikan tujuan menggambar lintasan segitiga sama sisi, peserta didik dapat menentukan kombinasi jumlah pengulangan dan besar sudut putar yang tepat.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },

  // --- LINGKUP MATERI 3: PENGENALAN KA (AI) DAN ETIKA (No. 17 - 25) ---
  17: {
    elemen: 'Pengenalan KA (AI) dan Etika',
    tujuanPembelajaran:
      'Peserta didik dapat memahami pengertian dasar Kecerdasan Artifisial (KA/AI) dan ciri utamanya dibanding mesin biasa.',
    indikatorSoal:
      'Disajikan pengertian dasar AI, peserta didik dapat menentukan kemampuan utama AI dalam belajar mengenali pola dari data.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Pengenalan KA (AI) dan Etika',
    tujuanPembelajaran:
      'Peserta didik dapat menjelaskan tahapan cara kerja AI mulai dari pengumpulan data latih hingga prediksi.',
    indikatorSoal:
      'Disajikan gambar diagram cara kerja AI mengenali gambar apel dan jeruk, peserta didik dapat menentukan peran pemberian contoh pada tahap data latih.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Pengenalan KA (AI) dan Etika',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi contoh penerapan teknologi AI yang ditemukan dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan empat contoh alat dan fitur teknologi, peserta didik dapat membedakan mana yang bukan merupakan penerapan AI.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Pengenalan KA (AI) dan Etika',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan perangkat otomatis berbasis aturan tetap (timer) dengan sistem cerdas berbasis AI.',
    indikatorSoal:
      'Disajikan perbandingan lampu teras bertimer dan kamera pintar pengenal objek, peserta didik dapat menganalisis perbedaan cara kerja keduanya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Pengenalan KA (AI) dan Etika',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis pengaruh keberagaman dan kualitas data latih terhadap ketepatan prediksi AI.',
    indikatorSoal:
      'Disajikan kasus AI pemilah sampah yang hanya dilatih foto botol bening, peserta didik dapat memprediksi kendala akurasi pada jenis plastik lain.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Pengenalan KA (AI) dan Etika',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan prinsip kejujuran akademik saat memanfaatkan bantuan AI dalam tugas sekolah.',
    indikatorSoal:
      'Disajikan kasus siswa menyalin seluruh cerita buatan AI dan mengakuinya sebagai karya sendiri, peserta didik dapat menilai pelanggaran etika yang terjadi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Pengenalan KA (AI) dan Etika',
    tujuanPembelajaran:
      'Peserta didik dapat bersikap kritis dengan memverifikasi kebenaran informasi yang dihasilkan oleh AI.',
    indikatorSoal:
      'Disajikan kasus chatbot AI memberikan jawaban sejarah dengan tahun keliru, peserta didik dapat menentukan langkah cek fakta yang tepat.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Pengenalan KA (AI) dan Etika',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan perilaku menjaga privasi dan keamanan data pribadi saat berinteraksi dengan AI.',
    indikatorSoal:
      'Disajikan gambar siswa belajar digital dengan simbol perlindungan privasi dan keamanan data, peserta didik dapat memilih tindakan menjaga data pribadi yang benar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Pengenalan KA (AI) dan Etika',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan etika empati, kesopanan, dan penghormatan hak/izin saat menggunakan AI pembuat konten.',
    indikatorSoal:
      'Disajikan konteks penggunaan aplikasi AI pengubah foto wajah dan suara, peserta didik dapat memilih aturan etika yang wajib dipatuhi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },

  // --- PILIHAN GANDA KOMPLEKS (No. 26 - 28, masing-masing 3 opsi) ---
  26: {
    elemen: 'Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat memilih penerapan nyata pilar dekomposisi dan algoritma dalam kerja kelompok.',
    indikatorSoal:
      'Disajikan kasus gotong royong kebersihan kelas serta 3 opsi tindakan, peserta didik dapat memilih 2 tindakan yang menerapkan pilar berpikir komputasional.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Dasar Koding dan Teknologi',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi fungsi dan keunggulan pemrograman blok visual (Scratch/Blockly) bagi pemula.',
    indikatorSoal:
      'Disajikan konteks pembuatan animasi interaktif dan 3 pernyataan, peserta didik dapat memilih 2 manfaat blok visual dan perulangan yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Pengenalan KA (AI) dan Etika',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan sikap belajar yang aman, kritis, dan etis dalam memanfaatkan asisten AI.',
    indikatorSoal:
      'Disajikan 3 pilihan perilaku pelajar saat menggunakan AI di rumah, peserta didik dapat memilih 2 sikap yang sesuai dengan etika dan keamanan digital.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },

  // --- PILIHAN GANDA KOMPLEKS KATEGORI (No. 29 - 30, masing-masing 2 pernyataan B/S) ---
  29: {
    elemen: 'Berpikir Komputasional',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi kebenaran konsep urutan algoritma dan teknik abstraksi.',
    indikatorSoal:
      'Disajikan 2 deskripsi pernyataan mengenai urutan algoritma dan tujuan abstraksi, peserta didik dapat menentukan nilai kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Dasar Koding dan Teknologi',
    tujuanPembelajaran:
      'Peserta didik dapat memverifikasi pemahaman tentang blok percabangan kondisi dan istilah debugging.',
    indikatorSoal:
      'Disajikan 2 deskripsi pernyataan mengenai blok If-Then pada Scratch dan proses perbaikan bug, peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

export function getBentukSoalLabel(type: Question['type']): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'PGK Kategori (Benar/Salah)';
    default:
      return 'Pilihan Ganda';
  }
}

export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman)';
    case 'L2':
      return 'L2 (Aplikasi)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan konsep ${q.topic} dalam konteks KKA kelas 5.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus masalah tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('ka/ai') || t.includes('ai') || t.includes('kecerdasan') || t.includes('etika') || t.includes('privasi')) {
    return 'Pengenalan KA (AI) dan Etika';
  }
  if (t.includes('koding') || t.includes('scratch') || t.includes('blockly') || t.includes('perulangan') || t.includes('loop') || t.includes('debugging') || t.includes('percabangan') || t.includes('perangkat') || t.includes('teknologi')) {
    return 'Dasar Koding dan Teknologi';
  }
  return 'Berpikir Komputasional';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
