/**
 * Generator Diagram SVG Edukatif Berwarna (800x600 / 4:3)
 * Untuk mendukung keterbacaan soal KKA Kelas 5 SDN 2 Cupel
 */

function toSvgDataUrl(innerSvg: string): string {
  const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" font-family="'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif">${innerSvg}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(fullSvg)}`;
}

// 1. Soal No. 1: Konsep Dasar Berpikir Komputasional (4 Pilar)
export const svgKonsepBerpikirKomputasional = toSvgDataUrl(`
  <rect width="800" height="600" fill="#f8fafc" rx="20"/>
  <rect x="24" y="24" width="752" height="552" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="18"/>
  <rect x="24" y="24" width="752" height="68" fill="#1e3a8a" rx="18"/>
  <rect x="24" y="64" width="752" height="28" fill="#1e3a8a"/>
  <text x="400" y="66" text-anchor="middle" fill="#ffffff" font-size="24" font-weight="800">4 PILAR BERPIKIR KOMPUTASIONAL</text>

  <!-- 4 Kartu Pilar -->
  <rect x="52" y="120" width="330" height="145" fill="#eff6ff" stroke="#3b82f6" stroke-width="2.5" rx="14"/>
  <circle cx="88" cy="158" r="20" fill="#2563eb"/>
  <text x="88" y="165" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">1</text>
  <text x="122" y="164" fill="#1e3a8a" font-size="20" font-weight="800">Dekomposisi</text>
  <text x="72" y="202" fill="#334155" font-size="16" font-weight="600">Memecah masalah besar</text>
  <text x="72" y="226" fill="#334155" font-size="16" font-weight="600">menjadi bagian-bagian kecil.</text>

  <rect x="418" y="120" width="330" height="145" fill="#ecfdf5" stroke="#10b981" stroke-width="2.5" rx="14"/>
  <circle cx="454" cy="158" r="20" fill="#059669"/>
  <text x="454" y="165" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">2</text>
  <text x="488" y="164" fill="#065f46" font-size="20" font-weight="800">Pengenalan Pola</text>
  <text x="438" y="202" fill="#334155" font-size="16" font-weight="600">Menemukan kesamaan atau</text>
  <text x="438" y="226" fill="#334155" font-size="16" font-weight="600">urutan yang berulang.</text>

  <rect x="52" y="290" width="330" height="145" fill="#fffbeb" stroke="#f59e0b" stroke-width="2.5" rx="14"/>
  <circle cx="88" cy="328" r="20" fill="#d97706"/>
  <text x="88" y="335" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">3</text>
  <text x="122" y="334" fill="#92400e" font-size="20" font-weight="800">Abstraksi</text>
  <text x="72" y="372" fill="#334155" font-size="16" font-weight="600">Fokus pada hal penting,</text>
  <text x="72" y="396" fill="#334155" font-size="16" font-weight="600">abaikan detail tidak perlu.</text>

  <rect x="418" y="290" width="330" height="145" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="2.5" rx="14"/>
  <circle cx="454" cy="328" r="20" fill="#7c3aed"/>
  <text x="454" y="335" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">4</text>
  <text x="488" y="334" fill="#5b21b6" font-size="20" font-weight="800">Algoritma</text>
  <text x="438" y="372" fill="#334155" font-size="16" font-weight="600">Menyusun langkah runtut</text>
  <text x="438" y="396" fill="#334155" font-size="16" font-weight="600">untuk mencapai solusi.</text>

  <!-- Kotak Tujuan Bawah -->
  <path d="M 400 442 L 400 472" stroke="#475569" stroke-width="4" marker-end="url(#arrow)"/>
  <rect x="130" y="476" width="540" height="74" fill="#0f172a" rx="14"/>
  <text x="400" y="510" text-anchor="middle" fill="#93c5fd" font-size="15" font-weight="700">HASIL PENERAPAN</text>
  <text x="400" y="535" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="800">Masalah Rumit Terpecahkan Secara Runtut &amp; Efisien</text>
`);

// 2. Soal No. 3: Pengenalan Pola Manik-manik Berwarna
export const svgPolaManik = toSvgDataUrl(`
  <rect width="800" height="600" fill="#f8fafc" rx="20"/>
  <rect x="24" y="24" width="752" height="552" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="18"/>
  <text x="400" y="78" text-anchor="middle" fill="#0f172a" font-size="24" font-weight="800">POLA SUSUNAN MANIK-MANIK GELANG</text>
  <text x="400" y="108" text-anchor="middle" fill="#64748b" font-size="16" font-weight="600">Amati urutan warna yang berulang secara teratur dari kiri ke kanan!</text>

  <!-- Tali Gelang -->
  <line x1="56" y1="275" x2="744" y2="275" stroke="#475569" stroke-width="6" stroke-linecap="round"/>

  <!-- Kelompok Pola 1 -->
  <rect x="64" y="185" width="212" height="190" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6,5" rx="14"/>
  <text x="170" y="210" text-anchor="middle" fill="#475569" font-size="13" font-weight="700">POLA KE-1</text>
  <circle cx="102" cy="275" r="28" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/>
  <text x="102" y="332" text-anchor="middle" fill="#b91c1c" font-size="14" font-weight="800">1. Merah</text>
  <circle cx="170" cy="275" r="28" fill="#eab308" stroke="#a16207" stroke-width="3"/>
  <text x="170" y="332" text-anchor="middle" fill="#a16207" font-size="14" font-weight="800">2. Kuning</text>
  <circle cx="238" cy="275" r="28" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/>
  <text x="238" y="332" text-anchor="middle" fill="#1d4ed8" font-size="14" font-weight="800">3. Biru</text>

  <!-- Kelompok Pola 2 -->
  <rect x="294" y="185" width="212" height="190" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6,5" rx="14"/>
  <text x="400" y="210" text-anchor="middle" fill="#475569" font-size="13" font-weight="700">POLA KE-2</text>
  <circle cx="332" cy="275" r="28" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/>
  <text x="332" y="332" text-anchor="middle" fill="#b91c1c" font-size="14" font-weight="800">4. Merah</text>
  <circle cx="400" cy="275" r="28" fill="#eab308" stroke="#a16207" stroke-width="3"/>
  <text x="400" y="332" text-anchor="middle" fill="#a16207" font-size="14" font-weight="800">5. Kuning</text>
  <circle cx="468" cy="275" r="28" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/>
  <text x="468" y="332" text-anchor="middle" fill="#1d4ed8" font-size="14" font-weight="800">6. Biru</text>

  <!-- Kelompok Pola 3 -->
  <rect x="524" y="185" width="212" height="190" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" rx="14"/>
  <text x="630" y="210" text-anchor="middle" fill="#1d4ed8" font-size="13" font-weight="800">POLA KE-3 (LANJUTKAN)</text>
  <circle cx="562" cy="275" r="28" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/>
  <text x="562" y="332" text-anchor="middle" fill="#b91c1c" font-size="14" font-weight="800">7. Merah</text>
  <circle cx="630" cy="275" r="28" fill="#ffffff" stroke="#1d4ed8" stroke-width="3.5" stroke-dasharray="5,4"/>
  <text x="630" y="283" text-anchor="middle" fill="#1d4ed8" font-size="24" font-weight="900">?</text>
  <text x="630" y="332" text-anchor="middle" fill="#1e293b" font-size="14" font-weight="800">8. ...</text>
  <circle cx="698" cy="275" r="28" fill="#ffffff" stroke="#1d4ed8" stroke-width="3.5" stroke-dasharray="5,4"/>
  <text x="698" y="283" text-anchor="middle" fill="#1d4ed8" font-size="24" font-weight="900">?</text>
  <text x="698" y="332" text-anchor="middle" fill="#1e293b" font-size="14" font-weight="800">9. ...</text>

  <!-- Kotak Pertanyaan Bawah -->
  <rect x="130" y="425" width="540" height="90" fill="#fffbeb" stroke="#f59e0b" stroke-width="2" rx="14"/>
  <text x="400" y="463" text-anchor="middle" fill="#92400e" font-size="18" font-weight="800">Apa dua warna manik-manik pada urutan ke-8 dan ke-9?</text>
  <text x="400" y="492" text-anchor="middle" fill="#b45309" font-size="15" font-weight="600">Petunjuk: Setiap 1 kelompok pola terdiri dari 3 warna berurutan.</text>
`);

// 3. Soal No. 7: Analisis Pola Jadwal Piket Siklis
export const svgPolaJadwalPiket = toSvgDataUrl(`
  <rect width="800" height="600" fill="#f8fafc" rx="20"/>
  <rect x="24" y="24" width="752" height="552" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="18"/>
  <text x="400" y="72" text-anchor="middle" fill="#0f172a" font-size="23" font-weight="800">JADWAL PIKET BERGANTIAN (KELOMPOK A, B, C, D)</text>
  <text x="400" y="102" text-anchor="middle" fill="#64748b" font-size="15" font-weight="600">Urutan berputar berulang: A → B → C → D → A → B → ...</text>

  <!-- Minggu 1 -->
  <text x="58" y="148" fill="#1e3a8a" font-size="17" font-weight="800">MINGGU PERTAMA (Senin - Sabtu)</text>
  <g transform="translate(56, 162)">
    <rect x="0" y="0" width="110" height="105" fill="#eff6ff" stroke="#3b82f6" stroke-width="2" rx="10"/>
    <text x="55" y="28" text-anchor="middle" fill="#1e40af" font-size="14" font-weight="700">Senin</text>
    <circle cx="55" cy="68" r="24" fill="#2563eb"/>
    <text x="55" y="76" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="800">A</text>

    <rect x="116" y="0" width="110" height="105" fill="#ecfdf5" stroke="#10b981" stroke-width="2" rx="10"/>
    <text x="171" y="28" text-anchor="middle" fill="#065f46" font-size="14" font-weight="700">Selasa</text>
    <circle cx="171" cy="68" r="24" fill="#059669"/>
    <text x="171" y="76" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="800">B</text>

    <rect x="232" y="0" width="110" height="105" fill="#fffbeb" stroke="#f59e0b" stroke-width="2" rx="10"/>
    <text x="287" y="28" text-anchor="middle" fill="#92400e" font-size="14" font-weight="700">Rabu</text>
    <circle cx="287" cy="68" r="24" fill="#d97706"/>
    <text x="287" y="76" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="800">C</text>

    <rect x="348" y="0" width="110" height="105" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="2" rx="10"/>
    <text x="403" y="28" text-anchor="middle" fill="#5b21b6" font-size="14" font-weight="700">Kamis</text>
    <circle cx="403" cy="68" r="24" fill="#7c3aed"/>
    <text x="403" y="76" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="800">D</text>

    <rect x="464" y="0" width="110" height="105" fill="#eff6ff" stroke="#3b82f6" stroke-width="2" rx="10"/>
    <text x="519" y="28" text-anchor="middle" fill="#1e40af" font-size="14" font-weight="700">Jumat</text>
    <circle cx="519" cy="68" r="24" fill="#2563eb"/>
    <text x="519" y="76" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="800">A</text>

    <rect x="580" y="0" width="110" height="105" fill="#ecfdf5" stroke="#10b981" stroke-width="2" rx="10"/>
    <text x="635" y="28" text-anchor="middle" fill="#065f46" font-size="14" font-weight="700">Sabtu</text>
    <circle cx="635" cy="68" r="24" fill="#059669"/>
    <text x="635" y="76" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="800">B</text>
  </g>

  <!-- Minggu 2 -->
  <text x="58" y="325" fill="#be123c" font-size="17" font-weight="800">MINGGU KEDUA (Lanjutan Pola)</text>
  <g transform="translate(56, 340)">
    <rect x="0" y="0" width="215" height="115" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" rx="12"/>
    <text x="107" y="30" text-anchor="middle" fill="#475569" font-size="15" font-weight="700">Senin (Minggu ke-2)</text>
    <circle cx="107" cy="76" r="24" fill="#64748b"/>
    <text x="107" y="84" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="800">?</text>

    <rect x="235" y="0" width="225" height="115" fill="#fff1f2" stroke="#e11d48" stroke-width="3" rx="12"/>
    <text x="347" y="30" text-anchor="middle" fill="#9f1239" font-size="15" font-weight="800">Selasa (Minggu ke-2)</text>
    <circle cx="347" cy="76" r="26" fill="#e11d48"/>
    <text x="347" y="85" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="900">?</text>

    <rect x="480" y="0" width="210" height="115" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2" rx="12"/>
    <text x="585" y="45" text-anchor="middle" fill="#64748b" font-size="15" font-weight="700">Rabu - Sabtu</text>
    <text x="585" y="75" text-anchor="middle" fill="#94a3b8" font-size="14" font-weight="600">Melanjutkan urutan...</text>
  </g>

  <rect x="90" y="485" width="620" height="62" fill="#f1f5f9" rx="12"/>
  <text x="400" y="522" text-anchor="middle" fill="#1e293b" font-size="17" font-weight="800">Kelompok mana yang bertugas pada hari Selasa Minggu ke-2?</text>
`);

// 4. Soal No. 8: Strategi Dekomposisi & Algoritma Pentas Seni
export const svgStrategiPentasSeni = toSvgDataUrl(`
  <rect width="800" height="600" fill="#f8fafc" rx="20"/>
  <rect x="24" y="24" width="752" height="552" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="18"/>
  <text x="400" y="70" text-anchor="middle" fill="#0f172a" font-size="23" font-weight="800">RENCANA PERSIAPAN PENTAS SENI KELAS 5</text>

  <!-- Kotak Utama -->
  <rect x="240" y="96" width="320" height="58" fill="#1d4ed8" rx="12"/>
  <text x="400" y="132" text-anchor="middle" fill="#ffffff" font-size="19" font-weight="800">ACARA PENTAS SENI KELAS</text>

  <!-- Garis Cabang -->
  <path d="M 400 154 L 400 185 M 130 185 L 670 185 M 130 185 L 130 215 M 310 185 L 310 215 M 490 185 L 490 215 M 670 185 L 670 215" stroke="#64748b" stroke-width="3" fill="none"/>

  <!-- Label Pilar 1 -->
  <rect x="235" y="168" width="330" height="28" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5" rx="14"/>
  <text x="400" y="187" text-anchor="middle" fill="#1e40af" font-size="13" font-weight="800">STRATEGI 1: MEMECAH TUGAS BESAR</text>

  <!-- 4 Seksi -->
  <g transform="translate(55, 215)">
    <rect x="0" y="0" width="150" height="235" fill="#eff6ff" stroke="#3b82f6" stroke-width="2" rx="12"/>
    <rect x="0" y="0" width="150" height="44" fill="#2563eb" rx="12"/>
    <text x="75" y="28" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">Seksi Dekorasi</text>
    <text x="16" y="75" fill="#1e293b" font-size="13" font-weight="700">Langkah Kerja:</text>
    <text x="16" y="104" fill="#334155" font-size="13">1. Ukur panggung</text>
    <text x="16" y="132" fill="#334155" font-size="13">2. Buat hiasan</text>
    <text x="16" y="160" fill="#334155" font-size="13">3. Pasang spanduk</text>
    <rect x="14" y="186" width="122" height="34" fill="#dbeafe" rx="8"/>
    <text x="75" y="208" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="800">Urutan Runtut</text>

    <rect x="180" y="0" width="150" height="235" fill="#ecfdf5" stroke="#10b981" stroke-width="2" rx="12"/>
    <rect x="180" y="0" width="150" height="44" fill="#059669" rx="12"/>
    <text x="255" y="28" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">Seksi Konsumsi</text>
    <text x="196" y="75" fill="#1e293b" font-size="13" font-weight="700">Langkah Kerja:</text>
    <text x="196" y="104" fill="#334155" font-size="13">1. Hitung jumlah</text>
    <text x="196" y="132" fill="#334155" font-size="13">2. Pesan kue</text>
    <text x="196" y="160" fill="#334155" font-size="13">3. Bagikan rapi</text>
    <rect x="194" y="186" width="122" height="34" fill="#d1fae5" rx="8"/>
    <text x="255" y="208" text-anchor="middle" fill="#065f46" font-size="12" font-weight="800">Urutan Runtut</text>

    <rect x="360" y="0" width="150" height="235" fill="#fffbeb" stroke="#f59e0b" stroke-width="2" rx="12"/>
    <rect x="360" y="0" width="150" height="44" fill="#d97706" rx="12"/>
    <text x="435" y="28" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">Seksi Acara</text>
    <text x="376" y="75" fill="#1e293b" font-size="13" font-weight="700">Langkah Kerja:</text>
    <text x="376" y="104" fill="#334155" font-size="13">1. Susun jadwal</text>
    <text x="376" y="132" fill="#334155" font-size="13">2. Latihan tampil</text>
    <text x="376" y="160" fill="#334155" font-size="13">3. Pandu acara</text>
    <rect x="374" y="186" width="122" height="34" fill="#fef3c7" rx="8"/>
    <text x="435" y="208" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">Urutan Runtut</text>

    <rect x="540" y="0" width="150" height="235" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="2" rx="12"/>
    <rect x="540" y="0" width="150" height="44" fill="#7c3aed" rx="12"/>
    <text x="615" y="28" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">Seksi Kebersihan</text>
    <text x="556" y="75" fill="#1e293b" font-size="13" font-weight="700">Langkah Kerja:</text>
    <text x="556" y="104" fill="#334155" font-size="13">1. Siapkan kantong</text>
    <text x="556" y="132" fill="#334155" font-size="13">2. Pungut sampah</text>
    <text x="556" y="160" fill="#334155" font-size="13">3. Sapu kelas</text>
    <rect x="554" y="186" width="122" height="34" fill="#ede9fe" rx="8"/>
    <text x="615" y="208" text-anchor="middle" fill="#5b21b6" font-size="12" font-weight="800">Urutan Runtut</text>
  </g>

  <rect x="115" y="476" width="570" height="72" fill="#0f172a" rx="14"/>
  <text x="400" y="508" text-anchor="middle" fill="#fcd34d" font-size="14" font-weight="700">STRATEGI 2: MENYUSUN LANGKAH KERJA 1-2-3</text>
  <text x="400" y="534" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">Gabungan Pilar Apakah yang Diterapkan Ketua Kelas?</text>
`);

// 5. Soal No. 9: Pengenalan Koding (Instruksi untuk Komputer)
export const svgPengenalanKoding = toSvgDataUrl(`
  <rect width="800" height="600" fill="#f8fafc" rx="20"/>
  <rect x="24" y="24" width="752" height="552" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="18"/>
  <text x="400" y="76" text-anchor="middle" fill="#0f172a" font-size="24" font-weight="800">BAGAIMANA KOMPUTER MENJALANKAN PERINTAH?</text>
  <text x="400" y="106" text-anchor="middle" fill="#64748b" font-size="16" font-weight="600">Susunan instruksi yang dimengerti komputer untuk membuat karya digital</text>

  <!-- Blok Kode Visual di Kiri -->
  <rect x="56" y="150" width="240" height="340" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2" rx="16"/>
  <text x="176" y="184" text-anchor="middle" fill="#334155" font-size="16" font-weight="800">SUSUNAN BLOK KODE</text>
  <rect x="82" y="206" width="188" height="48" fill="#f59e0b" rx="10"/>
  <text x="176" y="236" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">Ketika Mulai Diklik</text>
  <rect x="82" y="264" width="188" height="48" fill="#2563eb" rx="10"/>
  <text x="176" y="294" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">Gerak 20 Langkah</text>
  <rect x="82" y="322" width="188" height="48" fill="#9333ea" rx="10"/>
  <text x="176" y="352" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">Katakan "Ayo Main!"</text>
  <rect x="82" y="380" width="188" height="48" fill="#db2777" rx="10"/>
  <text x="176" y="410" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">Mainkan Suara Melompat</text>

  <!-- Panah Tengah -->
  <path d="M 314 320 L 420 320" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/>
  <polygon points="420,306 448,320 420,334" fill="#2563eb"/>
  <text x="380" y="296" text-anchor="middle" fill="#1d4ed8" font-size="14" font-weight="800">PROSES</text>

  <!-- Hasil di Layar Kanan -->
  <rect x="466" y="150" width="278" height="340" fill="#0f172a" rx="16"/>
  <rect x="484" y="170" width="242" height="220" fill="#e0f2fe" rx="12"/>
  <circle cx="605" cy="275" r="46" fill="#10b981"/>
  <circle cx="590" cy="264" r="6" fill="#0f172a"/>
  <circle cx="620" cy="264" r="6" fill="#0f172a"/>
  <path d="M 588 286 Q 605 300 622 286" stroke="#0f172a" stroke-width="4" fill="none" stroke-linecap="round"/>
  <rect x="540" y="190" width="130" height="32" fill="#ffffff" stroke="#0284c7" stroke-width="2" rx="10"/>
  <text x="605" y="211" text-anchor="middle" fill="#0369a1" font-size="14" font-weight="800">"Ayo Main!"</text>
  <text x="605" y="432" text-anchor="middle" fill="#ffffff" font-size="17" font-weight="800">ANIMASI &amp; GIM</text>
  <text x="605" y="458" text-anchor="middle" fill="#93c5fd" font-size="14" font-weight="600">Berjalan Sesuai Perintah</text>

  <text x="400" y="538" text-anchor="middle" fill="#1e293b" font-size="17" font-weight="800">Kegiatan menyusun perintah agar dimengerti komputer disebut...</text>
`);

// 6. Soal No. 11: Blok Events (Pemicu Bendera Hijau)
export const svgBlokEvents = toSvgDataUrl(`
  <rect width="800" height="600" fill="#f8fafc" rx="20"/>
  <rect x="24" y="24" width="752" height="552" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="18"/>
  <text x="400" y="76" text-anchor="middle" fill="#0f172a" font-size="24" font-weight="800">BLOK PEMICU PADA PEMROGRAMAN VISUAL</text>

  <!-- Blok Kuning Top -->
  <rect x="120" y="135" width="380" height="84" fill="#f59e0b" stroke="#b45309" stroke-width="3" rx="18"/>
  <text x="150" y="185" fill="#ffffff" font-size="21" font-weight="800">Ketika</text>
  <!-- Bendera Hijau -->
  <line x1="234" y1="154" x2="234" y2="198" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
  <polygon points="236,154 268,164 236,176" fill="#22c55e" stroke="#ffffff" stroke-width="1.5"/>
  <text x="282" y="185" fill="#ffffff" font-size="21" font-weight="800">bendera hijau diklik</text>

  <!-- Sorotan Panah ke Blok Atas -->
  <path d="M 580 177 L 516 177" stroke="#e11d48" stroke-width="5" stroke-linecap="round"/>
  <polygon points="516,164 494,177 516,190" fill="#e11d48"/>
  <rect x="586" y="142" width="160" height="70" fill="#fff1f2" stroke="#e11d48" stroke-width="2.5" rx="12"/>
  <text x="666" y="172" text-anchor="middle" fill="#be123c" font-size="16" font-weight="800">BLOK PALING ATAS</text>
  <text x="666" y="196" text-anchor="middle" fill="#9f1239" font-size="14" font-weight="600">(Apa fungsinya?)</text>

  <!-- Blok Biru & Ungu di Bawah -->
  <rect x="120" y="232" width="320" height="68" fill="#2563eb" stroke="#1d4ed8" stroke-width="3" rx="12"/>
  <text x="280" y="274" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="800">Gerak 10 langkah</text>

  <rect x="120" y="312" width="320" height="68" fill="#7c3aed" stroke="#5b21b6" stroke-width="3" rx="12"/>
  <text x="280" y="354" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="800">Katakan "Selamat Pagi!"</text>

  <!-- Tombol Mulai di Panggung -->
  <rect x="520" y="255" width="205" height="125" fill="#ecfdf5" stroke="#10b981" stroke-width="2.5" rx="14"/>
  <circle cx="622" cy="305" r="28" fill="#16a34a"/>
  <line x1="614" y1="289" x2="614" y2="323" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
  <polygon points="616,289 640,297 616,307" fill="#ffffff"/>
  <text x="622" y="358" text-anchor="middle" fill="#065f46" font-size="14" font-weight="800">TOMBOL MULAI PROGRAM</text>

  <rect x="85" y="438" width="630" height="86" fill="#eff6ff" stroke="#3b82f6" stroke-width="2" rx="14"/>
  <text x="400" y="476" text-anchor="middle" fill="#1e3a8a" font-size="18" font-weight="800">Blok "Ketika bendera hijau diklik" termasuk kategori Events (Kejadian).</text>
  <text x="400" y="502" text-anchor="middle" fill="#1d4ed8" font-size="15" font-weight="600">Pilih fungsi utama dari blok pemicu tersebut!</text>
`);

// 7. Soal No. 12: Urutan Perintah (Sequence)
export const svgUrutanSequence = toSvgDataUrl(`
  <rect width="800" height="600" fill="#f8fafc" rx="20"/>
  <rect x="24" y="24" width="752" height="552" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="18"/>
  <text x="400" y="74" text-anchor="middle" fill="#0f172a" font-size="24" font-weight="800">URUTAN EKSEKUSI BLOK KODE BIMA (SEQUENCE)</text>
  <text x="400" y="104" text-anchor="middle" fill="#64748b" font-size="15" font-weight="600">Komputer membaca dan menjalankan perintah berurutan dari ATAS ke BAWAH</text>

  <!-- Susunan Blok Kiri -->
  <rect x="75" y="140" width="360" height="330" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" rx="16"/>
  <text x="255" y="175" text-anchor="middle" fill="#1e293b" font-size="17" font-weight="800">SUSUNAN BLOK YANG DIPASANG BIMA</text>

  <rect x="105" y="198" width="300" height="56" fill="#f59e0b" rx="12"/>
  <text x="255" y="232" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">Ketika bendera hijau diklik</text>

  <rect x="105" y="268" width="300" height="68" fill="#7c3aed" rx="12"/>
  <circle cx="135" cy="302" r="15" fill="#ffffff"/>
  <text x="135" y="308" text-anchor="middle" fill="#7c3aed" font-size="15" font-weight="900">1</text>
  <text x="270" y="298" text-anchor="middle" fill="#ffffff" font-size="17" font-weight="800">Katakan "Halo!"</text>
  <text x="270" y="320" text-anchor="middle" fill="#ede9fe" font-size="14" font-weight="600">selama 2 detik</text>

  <rect x="105" y="350" width="300" height="68" fill="#2563eb" rx="12"/>
  <circle cx="135" cy="384" r="15" fill="#ffffff"/>
  <text x="135" y="390" text-anchor="middle" fill="#2563eb" font-size="15" font-weight="900">2</text>
  <text x="270" y="390" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">Gerak 50 langkah</text>

  <!-- Panah Arah Baca -->
  <line x1="470" y1="230" x2="470" y2="400" stroke="#e11d48" stroke-width="5" stroke-linecap="round"/>
  <polygon points="456,396 470,424 484,396" fill="#e11d48"/>
  <text x="470" y="214" text-anchor="middle" fill="#be123c" font-size="14" font-weight="800">URUTAN BACA</text>

  <!-- Kotak Prediksi Kanan -->
  <rect x="520" y="185" width="225" height="240" fill="#fffbeb" stroke="#f59e0b" stroke-width="2.5" rx="16"/>
  <text x="632" y="232" text-anchor="middle" fill="#92400e" font-size="17" font-weight="800">AKSI ROBOT?</text>
  <rect x="544" y="258" width="176" height="58" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="10"/>
  <text x="632" y="293" text-anchor="middle" fill="#334155" font-size="16" font-weight="700">Aksi ke-1 : ???</text>
  <rect x="544" y="336" width="176" height="58" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="10"/>
  <text x="632" y="371" text-anchor="middle" fill="#334155" font-size="16" font-weight="700">Aksi ke-2 : ???</text>

  <text x="400" y="528" text-anchor="middle" fill="#0f172a" font-size="17" font-weight="800">Apa yang terjadi saat program di atas dijalankan?</text>
`);

// 8. Soal No. 16: Segitiga Sama Sisi dengan Loop REPEAT 3 + 120 derajat
export const svgSegitigaLoop = toSvgDataUrl(`
  <rect width="800" height="600" fill="#f8fafc" rx="20"/>
  <rect x="24" y="24" width="752" height="552" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="18"/>
  <text x="400" y="74" text-anchor="middle" fill="#0f172a" font-size="23" font-weight="800">MENGGAMBAR SEGITIGA SAMA SISI DENGAN BLOK REPEAT</text>

  <!-- Segitiga di Kiri -->
  <rect x="52" y="118" width="360" height="340" fill="#eff6ff" stroke="#93c5fd" stroke-width="2" rx="16"/>
  <polygon points="232,165 112,375 352,375" fill="#dbeafe" stroke="#2563eb" stroke-width="5" stroke-linejoin="round"/>
  <text x="232" y="405" text-anchor="middle" fill="#1e3a8a" font-size="15" font-weight="800">3 Sisi Sama Panjang (50 Langkah)</text>

  <!-- Sudut Putar Luar 120 -->
  <line x1="352" y1="375" x2="404" y2="375" stroke="#e11d48" stroke-width="3" stroke-dasharray="5,4"/>
  <path d="M 380 375 A 30 30 0 0 0 338 350" fill="none" stroke="#e11d48" stroke-width="4"/>
  <text x="355" y="330" text-anchor="middle" fill="#be123c" font-size="17" font-weight="900">120°</text>
  <text x="232" y="148" text-anchor="middle" fill="#1d4ed8" font-size="14" font-weight="800">360° ÷ 3 sudut = 120°</text>

  <!-- Blok Kode di Kanan -->
  <rect x="440" y="118" width="308" height="340" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" rx="16"/>
  <text x="594" y="156" text-anchor="middle" fill="#334155" font-size="17" font-weight="800">SUSUNAN BLOK PERULANGAN</text>

  <rect x="466" y="182" width="256" height="225" fill="#f59e0b" rx="14"/>
  <text x="594" y="218" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="900">REPEAT [ ? ] kali</text>

  <rect x="492" y="238" width="214" height="58" fill="#2563eb" rx="10"/>
  <text x="599" y="273" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">Maju 50 langkah</text>

  <rect x="492" y="310" width="214" height="58" fill="#2563eb" rx="10"/>
  <text x="599" y="345" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">Putar [ ? ] derajat</text>

  <rect x="115" y="484" width="570" height="62" fill="#0f172a" rx="12"/>
  <text x="400" y="521" text-anchor="middle" fill="#ffffff" font-size="17" font-weight="800">Berapa jumlah REPEAT dan sudut Putar yang benar untuk segitiga?</text>
`);

// 9. Soal No. 17: Konsep Dasar AI vs Mesin Biasa
export const svgKonsepAI = toSvgDataUrl(`
  <rect width="800" height="600" fill="#f8fafc" rx="20"/>
  <rect x="24" y="24" width="752" height="552" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="18"/>
  <text x="400" y="76" text-anchor="middle" fill="#0f172a" font-size="24" font-weight="800">APA ITU KECERDASAN ARTIFISIAL (KA / AI)?</text>

  <!-- Kiri: Mesin Biasa -->
  <rect x="54" y="122" width="325" height="350" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2.5" rx="16"/>
  <rect x="54" y="122" width="325" height="54" fill="#64748b" rx="16"/>
  <text x="216" y="156" text-anchor="middle" fill="#ffffff" font-size="19" font-weight="800">MESIN BIASA</text>
  <circle cx="216" cy="252" r="46" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>
  <rect x="196" y="232" width="40" height="40" fill="#475569" rx="6"/>
  <text x="216" y="335" text-anchor="middle" fill="#1e293b" font-size="17" font-weight="800">Hanya Mengikuti</text>
  <text x="216" y="360" text-anchor="middle" fill="#1e293b" font-size="17" font-weight="800">Perintah Tetap</text>
  <text x="216" y="405" text-anchor="middle" fill="#475569" font-size="14" font-weight="600">Tidak bisa belajar sendiri</text>
  <text x="216" y="428" text-anchor="middle" fill="#475569" font-size="14" font-weight="600">dari pengalaman baru.</text>

  <!-- Kanan: Sistem AI -->
  <rect x="421" y="122" width="325" height="350" fill="#eff6ff" stroke="#2563eb" stroke-width="3" rx="16"/>
  <rect x="421" y="122" width="325" height="54" fill="#1d4ed8" rx="16"/>
  <text x="583" y="156" text-anchor="middle" fill="#ffffff" font-size="19" font-weight="800">KECERDASAN ARTIFISIAL (AI)</text>
  <circle cx="583" cy="252" r="46" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
  <circle cx="583" cy="252" r="22" fill="#2563eb"/>
  <circle cx="583" cy="252" r="8" fill="#facc15"/>
  <text x="583" y="335" text-anchor="middle" fill="#1e3a8a" font-size="17" font-weight="800">Belajar Pola dari Data</text>
  <text x="583" y="360" text-anchor="middle" fill="#1e3a8a" font-size="17" font-weight="800">&amp; Membuat Prediksi</text>
  <text x="583" y="405" text-anchor="middle" fill="#1d4ed8" font-size="14" font-weight="600">Mampu mengenali gambar,</text>
  <text x="583" y="428" text-anchor="middle" fill="#1d4ed8" font-size="14" font-weight="600">suara, dan teks manusia.</text>

  <text x="400" y="528" text-anchor="middle" fill="#0f172a" font-size="17" font-weight="800">Perbedaan utama Kecerdasan Artifisial (AI) dibandingkan mesin biasa</text>
`);

// 10. Soal No. 20: Perbandingan Lampu Timer vs Kamera Pintar AI
export const svgTimerVsAI = toSvgDataUrl(`
  <rect width="800" height="600" fill="#f8fafc" rx="20"/>
  <rect x="24" y="24" width="752" height="552" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="18"/>
  <text x="400" y="74" text-anchor="middle" fill="#0f172a" font-size="23" font-weight="800">PERBANDINGAN DUA ALAT OTOMATIS DI RUMAH</text>

  <!-- Alat 1: Lampu Timer -->
  <rect x="54" y="118" width="330" height="358" fill="#fffbeb" stroke="#f59e0b" stroke-width="2.5" rx="16"/>
  <text x="219" y="156" text-anchor="middle" fill="#92400e" font-size="19" font-weight="800">(1) LAMPU TERAS TIMER</text>
  <circle cx="219" cy="235" r="44" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
  <text x="219" y="242" text-anchor="middle" fill="#854d0e" font-size="18" font-weight="900">18:00</text>
  <rect x="82" y="305" width="274" height="140" fill="#ffffff" stroke="#fcd34d" stroke-width="2" rx="12"/>
  <text x="219" y="338" text-anchor="middle" fill="#1e293b" font-size="16" font-weight="800">Aturan Waktu Tetap:</text>
  <text x="219" y="368" text-anchor="middle" fill="#475569" font-size="15">Jika jam = 18.00 → Nyala</text>
  <text x="219" y="395" text-anchor="middle" fill="#475569" font-size="15">Jika jam = 06.00 → Padam</text>
  <text x="219" y="425" text-anchor="middle" fill="#b45309" font-size="13" font-weight="700">(Tidak mengenali objek sekitar)</text>

  <!-- Alat 2: Kamera Pintar AI -->
  <rect x="416" y="118" width="330" height="358" fill="#ecfdf5" stroke="#10b981" stroke-width="2.5" rx="16"/>
  <text x="581" y="156" text-anchor="middle" fill="#065f46" font-size="19" font-weight="800">(2) KAMERA PINTAR AI</text>
  <rect x="526" y="198" width="110" height="72" fill="#0f172a" rx="14"/>
  <circle cx="581" cy="234" r="22" fill="#38bdf8" stroke="#ffffff" stroke-width="3"/>
  <rect x="444" y="305" width="274" height="140" fill="#ffffff" stroke="#6ee7b7" stroke-width="2" rx="12"/>
  <text x="581" y="338" text-anchor="middle" fill="#1e293b" font-size="16" font-weight="800">Penglihatan Komputer (AI):</text>
  <text x="581" y="368" text-anchor="middle" fill="#475569" font-size="15">Membedakan Kucing vs Orang</text>
  <text x="581" y="395" text-anchor="middle" fill="#475569" font-size="15">dari pola gambar terlatih</text>
  <text x="581" y="425" text-anchor="middle" fill="#047857" font-size="13" font-weight="700">(Kirim pesan saat ada orang)</text>

  <text x="400" y="532" text-anchor="middle" fill="#0f172a" font-size="17" font-weight="800">Manakah pernyataan yang tepat tentang perbedaan kedua alat di atas?</text>
`);

// 11. Soal No. 21: Dampak Kualitas & Keberagaman Data Latih AI
export const svgKualitasDataLatih = toSvgDataUrl(`
  <rect width="800" height="600" fill="#f8fafc" rx="20"/>
  <rect x="24" y="24" width="752" height="552" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="18"/>
  <text x="400" y="72" text-anchor="middle" fill="#0f172a" font-size="22" font-weight="800">KASUS AI PEMILAH SAMPAH: DATA LATIH KURANG BERAGAM</text>

  <!-- Kolom 1: Data Latih Sempit -->
  <rect x="48" y="114" width="215" height="340" fill="#eff6ff" stroke="#3b82f6" stroke-width="2" rx="14"/>
  <text x="155" y="148" text-anchor="middle" fill="#1e40af" font-size="16" font-weight="800">DATA LATIH DIBERIKAN</text>
  <rect x="78" y="175" width="154" height="125" fill="#ffffff" stroke="#93c5fd" stroke-width="2" rx="12"/>
  <rect x="135" y="195" width="40" height="75" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5" rx="8"/>
  <rect x="145" y="185" width="20" height="10" fill="#0284c7" rx="2"/>
  <text x="155" y="290" text-anchor="middle" fill="#0369a1" font-size="13" font-weight="800">500 Foto Botol Bening</text>

  <rect x="78" y="320" width="154" height="110" fill="#fee2e2" stroke="#f87171" stroke-width="2" rx="12"/>
  <text x="155" y="358" text-anchor="middle" fill="#b91c1c" font-size="14" font-weight="800">TIDAK ADA CONTOH:</text>
  <text x="155" y="384" text-anchor="middle" fill="#991b1b" font-size="13">• Kantong kresek</text>
  <text x="155" y="406" text-anchor="middle" fill="#991b1b" font-size="13">• Gelas plastik warna</text>

  <!-- Panah -->
  <path d="M 272 284 L 316 284" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>
  <polygon points="316,272 336,284 316,296" fill="#2563eb"/>

  <!-- Kolom 2: Model AI -->
  <rect x="342" y="190" width="140" height="190" fill="#0f172a" rx="16"/>
  <circle cx="412" cy="260" r="34" fill="#2563eb"/>
  <text x="412" y="267" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="900">AI</text>
  <text x="412" y="322" text-anchor="middle" fill="#93c5fd" font-size="13" font-weight="700">Hanya kenal ciri</text>
  <text x="412" y="342" text-anchor="middle" fill="#93c5fd" font-size="13" font-weight="700">"botol bening"</text>

  <!-- Panah -->
  <path d="M 490 284 L 534 284" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>
  <polygon points="534,272 554,284 534,296" fill="#2563eb"/>

  <!-- Kolom 3: Hasil Uji -->
  <rect x="560" y="114" width="192" height="340" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" rx="14"/>
  <text x="656" y="148" text-anchor="middle" fill="#1e293b" font-size="16" font-weight="800">SAAT DIUJI</text>
  <rect x="578" y="175" width="156" height="115" fill="#ecfdf5" stroke="#10b981" stroke-width="2" rx="12"/>
  <text x="656" y="216" text-anchor="middle" fill="#065f46" font-size="15" font-weight="800">Botol Bening</text>
  <text x="656" y="255" text-anchor="middle" fill="#059669" font-size="22" font-weight="900">✓ TEPAT</text>

  <rect x="578" y="314" width="156" height="115" fill="#fffbeb" stroke="#f59e0b" stroke-width="2.5" rx="12"/>
  <text x="656" y="352" text-anchor="middle" fill="#92400e" font-size="14" font-weight="800">Kresek &amp; Gelas</text>
  <text x="656" y="374" text-anchor="middle" fill="#92400e" font-size="14" font-weight="800">Plastik Warna</text>
  <text x="656" y="410" text-anchor="middle" fill="#d97706" font-size="22" font-weight="900">? BINGUNG</text>

  <text x="400" y="518" text-anchor="middle" fill="#0f172a" font-size="17" font-weight="800">Apa akibat jika data latih yang diberikan kurang beragam?</text>
`);

// 12. Soal No. 22: Etika Kejujuran Akademik vs Plagiarisme AI
export const svgKejujuranAI = toSvgDataUrl(`
  <rect width="800" height="600" fill="#f8fafc" rx="20"/>
  <rect x="24" y="24" width="752" height="552" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="18"/>
  <text x="400" y="74" text-anchor="middle" fill="#0f172a" font-size="23" font-weight="800">ETIKA PENGGUNAAN AI UNTUK TUGAS SEKOLAH</text>

  <!-- Kiri: Sikap Salah (Plagiarisme) -->
  <rect x="52" y="118" width="332" height="360" fill="#fff1f2" stroke="#f43f5e" stroke-width="2.5" rx="16"/>
  <rect x="52" y="118" width="332" height="52" fill="#e11d48" rx="16"/>
  <text x="218" y="151" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">✗ SALAH (TIDAK ETIS)</text>
  <rect x="86" y="198" width="264" height="72" fill="#ffffff" stroke="#fda4af" stroke-width="2" rx="12"/>
  <text x="218" y="228" text-anchor="middle" fill="#881337" font-size="15" font-weight="800">1. Minta AI tulis seluruh cerita</text>
  <text x="218" y="252" text-anchor="middle" fill="#9f1239" font-size="14">tanpa berusaha menulis sendiri</text>
  <rect x="86" y="290" width="264" height="72" fill="#ffffff" stroke="#fda4af" stroke-width="2" rx="12"/>
  <text x="218" y="320" text-anchor="middle" fill="#881337" font-size="15" font-weight="800">2. Salin tempel &amp; akui sebagai</text>
  <text x="218" y="344" text-anchor="middle" fill="#9f1239" font-size="14">karya asli pribadi (Plagiarisme)</text>
  <text x="218" y="418" text-anchor="middle" fill="#be123c" font-size="15" font-weight="800">Menghambat kreativitas</text>
  <text x="218" y="442" text-anchor="middle" fill="#be123c" font-size="15" font-weight="800">&amp; melanggar kejujuran!</text>

  <!-- Kanan: Sikap Benar -->
  <rect x="416" y="118" width="332" height="360" fill="#ecfdf5" stroke="#10b981" stroke-width="2.5" rx="16"/>
  <rect x="416" y="118" width="332" height="52" fill="#059669" rx="16"/>
  <text x="582" y="151" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">✓ BENAR (BIJAK &amp; JUJUR)</text>
  <rect x="450" y="198" width="264" height="72" fill="#ffffff" stroke="#6ee7b7" stroke-width="2" rx="12"/>
  <text x="582" y="228" text-anchor="middle" fill="#065f46" font-size="15" font-weight="800">1. Gunakan AI untuk cari</text>
  <text x="582" y="252" text-anchor="middle" fill="#047857" font-size="14">inspirasi topik &amp; kerangka ide</text>
  <rect x="450" y="290" width="264" height="72" fill="#ffffff" stroke="#6ee7b7" stroke-width="2" rx="12"/>
  <text x="582" y="320" text-anchor="middle" fill="#065f46" font-size="15" font-weight="800">2. Tulis cerita sendiri</text>
  <text x="582" y="344" text-anchor="middle" fill="#047857" font-size="14">dengan kata-kata &amp; pikiran sendiri</text>
  <text x="582" y="418" text-anchor="middle" fill="#047857" font-size="15" font-weight="800">Melatih kemampuan berpikir</text>
  <text x="582" y="442" text-anchor="middle" fill="#047857" font-size="15" font-weight="800">&amp; menjaga kejujuran akademik!</text>

  <text x="400" y="532" text-anchor="middle" fill="#0f172a" font-size="17" font-weight="800">Mengapa menyalin mentah seluruh jawaban AI sebagai karya sendiri tidak etis?</text>
`);

// 13. Soal No. 25: Etika Izin & Tanggung Jawab Edit Foto/Suara AI
export const svgEtikaIzinAI = toSvgDataUrl(`
  <rect width="800" height="600" fill="#f8fafc" rx="20"/>
  <rect x="24" y="24" width="752" height="552" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="18"/>
  <text x="400" y="74" text-anchor="middle" fill="#0f172a" font-size="23" font-weight="800">ATURAN ETIKA SAAT MENGGUNAKAN AI EDIT FOTO &amp; SUARA</text>

  <!-- Kiri: Dilarang -->
  <rect x="52" y="120" width="332" height="348" fill="#fff1f2" stroke="#f43f5e" stroke-width="2.5" rx="16"/>
  <rect x="52" y="120" width="332" height="52" fill="#e11d48" rx="16"/>
  <text x="218" y="153" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">✗ DILARANG DILAKUKAN</text>
  <circle cx="218" cy="240" r="44" fill="#ffe4e6" stroke="#e11d48" stroke-width="3"/>
  <text x="218" y="248" text-anchor="middle" fill="#be123c" font-size="26" font-weight="900">NO</text>
  <text x="218" y="324" text-anchor="middle" fill="#881337" font-size="16" font-weight="800">• Mengedit foto teman jadi</text>
  <text x="218" y="348" text-anchor="middle" fill="#881337" font-size="16" font-weight="800">  aneh untuk mengejek</text>
  <text x="218" y="388" text-anchor="middle" fill="#9f1239" font-size="15" font-weight="700">• Meniru suara orang lain</text>
  <text x="218" y="412" text-anchor="middle" fill="#9f1239" font-size="15" font-weight="700">  untuk menipu / tanpa izin</text>

  <!-- Kanan: Dianjurkan -->
  <rect x="416" y="120" width="332" height="348" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" rx="16"/>
  <rect x="416" y="120" width="332" height="52" fill="#1d4ed8" rx="16"/>
  <text x="582" y="153" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">✓ SIKAP BERTANGGUNG JAWAB</text>
  <circle cx="582" cy="240" r="44" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
  <text x="582" y="249" text-anchor="middle" fill="#1d4ed8" font-size="24" font-weight="900">IZIN</text>
  <text x="582" y="324" text-anchor="middle" fill="#1e3a8a" font-size="16" font-weight="800">• Minta izin terlebih dahulu</text>
  <text x="582" y="348" text-anchor="middle" fill="#1e3a8a" font-size="16" font-weight="800">  jika memakai foto teman</text>
  <text x="582" y="388" text-anchor="middle" fill="#1d4ed8" font-size="15" font-weight="700">• Gunakan hanya untuk karya</text>
  <text x="582" y="412" text-anchor="middle" fill="#1d4ed8" font-size="15" font-weight="700">  kreatif, sopan, dan positif</text>

  <text x="400" y="528" text-anchor="middle" fill="#0f172a" font-size="17" font-weight="800">Pilihlah aturan etika yang wajib dipatuhi saat memakai AI pengubah foto!</text>
`);
