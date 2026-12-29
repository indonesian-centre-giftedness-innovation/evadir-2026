// FILE INI UNTUK MENGUBAH ISI PRESENTASI
// Warna
const G='#5dffa0',R='#ff6b8b',Y='#ffe45e',C='#4ff3ff',V='#c79bff';

// Pemain: n = nama, k = kunci foto, c = warna
const P=[{n:'Eki',k:'eki',c:C},{n:'Prass',k:'pras',c:Y},{n:'Rafli',k:'rafly',c:G},{n:'Pazri',k:'pazri',c:R}];

// Foto karakter (boleh diganti dengan gambar persegi lain)
const IMG = {
  eki: 'assets/eki.png',
  pras: 'assets/pras.png',
  rafly: 'assets/rafly.png',
  pazri: 'assets/pazri.png',
};

// Slide per pemain, urutannya sama dengan daftar P di atas.
// Bentuk slide: [judul, [[judul kotak, [poin, poin]], ...], 1 jika SWOT / 0 jika bukan]
const DATA = [
  [
    [
      "REFLECT",
      [
        [
          "BERHASIL",
          [
            "Dashboard terintegrasi untuk 3 lembaga",
            "Kurasi dan nilai juri di satu tempat",
            "QR event, absensi, surat, dan guidebook"
          ]
        ],
        [
          "KURANG",
          [
            "Perubahan sistem telat dikabarkan",
            "Koordinasi divisi juga antardivisi belum rapi"
          ]
        ]
      ],
      0
    ],
    [
      "REFLECT",
      [
        [
          "SEBAB",
          [
            "Atur waktu & tenaga belum matang",
            "Standar Puspresnas kadang berubah"
          ]
        ],
        [
          "DAMPAK",
          [
            "Hasil kurang rapi & tersosialisasi",
            "Fitur baru belum dipakai merata"
          ]
        ],
        [
          "PEMBELAJARAN",
          [
            "Cek waktu & tenaga sebelum sanggup"
          ]
        ]
      ],
      0
    ],
    [
      "RESOLVE",
      [
        [
          "STRENGTHS",
          [
            "Pengalaman di pengembangan software",
            "Suka bikin sistem yang dipakai tim",
            "Terus improve saat standar berubah"
          ]
        ],
        [
          "WEAKNESSES",
          [
            "Koordinasi dengan tim masih lemah",
            "Penyaluran informasi belum lancar",
            "Banyak kerja bertumpu pada saya"
          ]
        ]
      ],
      0
    ],
    [
      "RESOLVE",
      [
        [
          "OPPORTUNITIES",
          [
            "Sistem bikin kerja lebih efisien",
            "3 lembaga pakai dashboard yang sama",
            "2027 fokus di divisi RnD & IT"
          ]
        ],
        [
          "THREATS",
          [
            "Product knowledge SDM belum merata",
            "Event padat, waktu sosialisasi sempit"
          ]
        ]
      ],
      0
    ],
    [
      "EXECUTE",
      [
        [
          "BUAT VIDEO TUTORIAL (PRIORITAS)",
          [
            "Fitur penting dulu, end-to-end:",
            "Pendaftaran, pembayaran, dan rekap data",
            "Penjurian dan rekap nilai",
            "Pembuatan dan publikasi sertifikat peserta, juri, dan lainnya"
          ]
        ],
        [
          "SIMPAN DI SATU TEMPAT",
          [
            "Video, tutorial, dan teks broadcast",
            "Tim admin tinggal buka dan bagikan"
          ]
        ],
        [
          "SOSIALISASI",
          [
            "Video baru langsung dibagikan ke tim, juri, dan peserta",
            "Perubahan sistem dikabarkan sebelum dipakai"
          ]
        ]
      ],
      0
    ],
    [
      "EXECUTE",
      [
        [
          "PIC & CADANGAN TIAP FITUR",
          [
            "Supaya nggak bertumpu di saya",
            "PIC ikut membuat video fiturnya",
            "Panduan singkat untuk 6 fitur utama",
            "Target selesai Juni"
          ]
        ],
        [
          "TARGET",
          [
            "Video alur pendaftaran sampai sertifikat selesai lebih dulu",
            "Tiap video dibagikan maksimal 1 minggu setelah jadi"
          ]
        ]
      ],
      0
    ],
    [
      "EXECUTE",
      [
        [
          "ONE DAY ONE TIPS",
          [
            "Tiap hari kerja, mulai 4 Januari",
            "Satu tips atau kabar perubahan sistem"
          ]
        ],
        [
          "SESI BERBAGI TIAP BULAN",
          [
            "Mulai Februari, di luar minggu event"
          ]
        ]
      ],
      0
    ],
    [
      "EXECUTE",
      [
        [
          "TIM EVENT MINIMAL 2 ORANG",
          [
            "Print dan gladi dibagi sejak awal"
          ]
        ],
        [
          "CARA UKUR",
          [
            "Minimal 20 tips per bulan",
            "Dicek tiap bulan, bulan ke-3 dan ke-6"
          ]
        ]
      ],
      0
    ]
  ],
  [
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "BERHASIL:",
          [
            "MENJALANKAN TUGAS IT SUPPORT DALAM MENDUKUNG KEBUTUHAN OPERASIONAL DAN TEKNIS.",
            "MELAKUKAN QA (QUALITY ASSURANCE) UNTUK MEMASTIKAN SISTEM DAN WEBSITE BERJALAN SESUAI KEBUTUHAN.",
            "MELAKUKAN MAINTENANCE PERANGKAT KOMPUTER DAN JARINGAN.",
            "MENDUKUNG KELANCARAN OPERASIONAL EVENT ONLINE MAUPUN OFFLINE SEBAGAI OPERATOR VMIX DAN OBS.",
            "MELAKUKAN PENGELOLAAN, PEMBARUAN, DAN PERBAIKAN WEBSITE.",
            "MEMBANTU MENANGANI KENDALA TEKNIS AGAR TIDAK MENGHAMBAT PEKERJAAN TIM MAUPUN JALANNYA EVENT."
          ]
        ]
      ],
      0
    ],
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "KURANG:",
          [
            "DOKUMENTASI MAINTENANCE DAN TROUBLESHOOTING BELUM SEPENUHNYA TERSTRUKTUR.",
            "MONITORING EVENT DAN SISTEM MASIH PERLU DITINGKATKAN.",
            "BEBERAPA PEKERJAAN TEKNIS MASIH BERSIFAT REAKTIF ATAU MENUNGGU ADANYA KENDALA.",
            "PENGEMBANGAN WEBSITE DAN PENINGKATAN KUALITAS SISTEM BELUM MAKSIMAL.",
            "PERLU MENINGKATKAN KOORDINASI DAN PERSIAPAN TEKNIS SEBELUM PELAKSANAAN EVENT."
          ]
        ]
      ],
      0
    ],
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "SEBAB:",
          [
            "BANYAKNYA TANGGUNG JAWAB PEKERJAAN YANG HARUS DITANGANI SECARA BERSAMAAN.",
            "PERUBAHAN KEBUTUHAN DAN KONDISI TEKNIS YANG TERKADANG TERJADI SECARA MENDADAK.",
            "KETERBATASAN WAKTU UNTUK MELAKUKAN PENGEMBANGAN DAN EVALUASI SISTEM SECARA MENYELURUH."
          ]
        ]
      ],
      0
    ],
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "DAMPAK:",
          [
            "BEBERAPA PEKERJAAN MEMBUTUHKAN WAKTU PENYELESAIAN LEBIH LAMA.",
            "POTENSI KENDALA TEKNIS MASIH DAPAT TERJADI SAAT OPERASIONAL MAUPUN EVENT.",
            "PROSES TROUBLESHOOTING TERKADANG MEMBUTUHKAN PENGECEKAN BERULANG.",
            "PENGEMBANGAN SISTEM DAN WEBSITE BELUM BERJALAN SEOPTIMAL YANG DIHARAPKAN."
          ]
        ]
      ],
      0
    ],
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "BELAJAR:",
          [
            "PENTINGNYA MELAKUKAN PERSIAPAN DAN PENGECEKAN TEKNIS SEBELUM PEKERJAAN MAUPUN EVENT DIMULAI.",
            "PERLUNYA DOKUMENTASI SETIAP KENDALA DAN SOLUSI AGAR MASALAH YANG SAMA TIDAK TERULANG.",
            "MENINGKATKAN KEMAMPUAN TROUBLESHOOTING, QA, SERVER MANAGEMENT, DAN PENGELOLAAN WEBSITE.",
            "PENTINGNYA KOMUNIKASI DAN KOORDINASI DENGAN DIVISI LAIN.",
            "TIDAK HANYA MENYELESAIKAN MASALAH, TETAPI JUGA MELAKUKAN PENCEGAHAN SEBELUM MASALAH TERJADI."
          ]
        ]
      ],
      0
    ],
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "S (STRENGTHS):",
          [
            "MEMILIKI KEMAMPUAN TEKNIS DI BERBAGAI BIDANG IT, MULAI DARI QA, MAINTENANCE, SERVER LOKAL, WEBSITE, HINGGA OPERASIONAL VMIX DAN OBS UNTUK EVENT ONLINE MAUPUN OFFLINE, SERTA MAMPU BERADAPTASI DAN MENANGANI TROUBLESHOOTING."
          ]
        ],
        [
          "W (WEAKNESSES) :",
          [
            "DOKUMENTASI TEKNIS, SOP, MONITORING SISTEM, DAN PEMBAGIAN PRIORITAS PEKERJAAN MASIH PERLU DITINGKATKAN AGAR PEKERJAAN LEBIH TERSTRUKTUR DAN EFISIEN."
          ]
        ],
        [
          "O (OPPORTUNITIES) :",
          [
            "MEMILIKI PELUANG UNTUK MENGEMBANGKAN INFRASTRUKTUR IT, MENINGKATKAN KUALITAS WEBSITE, MEMBANGUN SISTEM MONITORING SERVER, SERTA MENINGKATKAN KEMAMPUAN DAN KUALITAS PRODUKSI EVENT."
          ]
        ],
        [
          "T (THREATS) :",
          [
            "RISIKO GANGGUAN SERVER, JARINGAN, DAN PERANGKAT, KENDALA ALAT UNTUK EVENT"
          ]
        ]
      ],
      1
    ],
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "6 BULAN KEDEPAN :",
          [
            "1.SYSTEM RELIABILITY: MENINGKATKAN KESTABILAN SERVER, JARINGAN, DAN PERANGKAT IT.",
            "2.QUALITY ASSURANCE: MEMASTIKAN WEBSITE, BARANG DAN SISTEM MELALUI PROSES PENGUJIAN SEBELUM DEPLOY.",
            "3.PREVENTIVE MAINTENANCE: MENGURANGI RISIKO KERUSAKAN MELALUI PERAWATAN RUTIN.",
            "4.EVENT PRODUCTION: MENINGKATKAN KESIAPAN DAN KUALITAS TEKNIS EVENT ONLINE MAUPUN OFFLINE.",
            "5.DOCUMENTATION & SOP: MEMBANGUN DOKUMENTASI DAN STANDAR KERJA IT YANG LEBIH TERSTRUKTUR."
          ]
        ]
      ],
      0
    ]
  ],
  [
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "BERHASIL:",
          [
            "MEMBUAT WEB2 PORTAL DAN DASHBOARD ICGI YANG SUDAH TERINTEGRASI",
            "MENYESUAIKAN TAMPILAN DAN FITUR WEBSITE DENGAN KEBUTUHAN SETIAP EVENT",
            "MEMPERBAIKI BUG DAN ERROR PADA WEBSITE",
            "MENDUKUNG JALANNYA EVENT SEBAGAI OPERATOR"
          ]
        ],
        [
          "KURANG:",
          [
            "WEBSITE SAAT INI BELUM SEO, SEHINGGA BELUM MUDAH DITEMUKAN DI GOOGLE.",
            "KEMAMPUAN MENGOPERASIKAN SOUND MIXER MASIH PERLU DITINGKATKAN.",
            "DOKUMENTASI KODE DAN PANDUAN FITUR BELUM LENGKAP.",
            "BELUM ADA SISTEM KHUSUS UNTUK MENGURANGI KESALAHAN DAN MISKOMUNIKASI EVENT."
          ]
        ]
      ],
      0
    ],
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "SEBAB:",
          [
            "PEMBUATAN WEBSITE LEBIH FOKUS PADA TAMPILAN DAN FITUR, BELUM PADA SEO.",
            "LEBIH BANYAK MENGERJAKAN WEBSITE DIBANDING TEKNIS AUDIO.",
            "JADWAL EVENT PADAT, SEHINGGA WAKTU UNTUK BELAJAR DAN PENGEMBANGAN TERBATAS.",
            "KEBUTUHAN SETIAP EVENT BERBEDA DAN BISA BERUBAH MENDADAK."
          ]
        ],
        [
          "DAMPAK:",
          [
            "PELANGGAN LEBIH SULIT MENEMUKAN WEBSITE MELALUI GOOGLE.",
            "MASIH BERGANTUNG PADA SOUNDMAN LAIN SAAT ADA KENDALA AUDIO.",
            "RISIKO SALAH INFORMASI SAAT EVENT LEBIH BESAR.",
            "TIM MASIH BERGANTUNG PADA PROGRAMMER UNTUK MEMAHAMI FITUR."
          ]
        ]
      ],
      0
    ],
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "BELAJAR:",
          [
            "PERSIAPAN DAN UJI COBA PERANGKAT SEBELUM ACARA PENTING AGAR KENDALA BISA DICEGAH ATAU CEPAT DITANGANI.",
            "LATIHAN RUTIN MENGGUNAKAN SOUND MIXER DIPERLUKAN UNTUK MENJAGA KUALITAS AUDIO SELAMA EVENT.",
            "PENGEMBANGAN WEBSITE PERLU MENGUTAMAKAN KEBUTUHAN DAN KEMUDAHAN PESERTA, BUKAN HANYA TAMPILAN UI."
          ]
        ]
      ],
      0
    ],
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "S (STRENGTHS):",
          [
            "MENGUASAI PEMBUATAN WEBSITE, PORTAL, DAN DASHBOARD YANG TERINTEGRASI.",
            "BERPENGALAMAN SEBAGAI OPERATOR, SEHINGGA PAHAM KEBUTUHAN EVENT DARI SISI PROGRAM MAUPUN LAPANGAN.",
            "MAMPU MENYESUAIKAN TAMPILAN DAN FITUR WEBSITE UNTUK SETIAP EVENT.",
            "MAMPU MENCARI DAN MEMPERBAIKI BUG ATAU ERROR PADA WEBSITE."
          ]
        ],
        [
          "W (WEAKNESSES):",
          [
            "WEBSITE BELUM SEO, SEHINGGA SULIT DITEMUKAN DI GOOGLE.",
            "KEMAMPUAN SOUND MIXER MASIH TERBATAS DAN BERGANTUNG PADA SOUNDMAN LAIN.",
            "DOKUMENTASI KODE DAN PANDUAN FITUR BELUM LENGKAP.",
            "PENGEMBANGAN WEBSITE MASIH LEBIH FOKUS KE TAMPILAN DAN FITUR DARIPADA KEMUDAHAN PESERTA."
          ]
        ],
        [
          "O (OPPORTUNITIES):",
          [
            "SEO DAPAT MENJANGKAU LEBIH BANYAK PELANGGAN MELALUI GOOGLE.",
            "PLUGIN OBS DAN VMIX DAPAT MEMPERMUDAH OPERATOR DAN MENGURANGI KESALAHAN EVENT.",
            "PANDUAN FITUR MEMBUAT TIM BISA MEMAKAI WEBSITE TANPA SELALU MENUNGGU PROGRAMMER.",
            "SETIAP EVENT MENJADI KESEMPATAN PRAKTIK SOUND MIXER DAN MENDAPAT MASUKAN PESERTA."
          ]
        ],
        [
          "T (THREATS):",
          [
            "JADWAL EVENT PADAT, WAKTU BELAJAR DAN PENGEMBANGAN MENJADI SEMPIT.",
            "PERUBAHAN KEBUTUHAN MENDADAK BERISIKO MENIMBULKAN BUG DAN MISKOMUNIKASI.",
            "KENDALA ALAT, AUDIO, ATAU JARINGAN DAPAT MENGGANGGU JALANNYA EVENT.",
            "WEBSITE LAIN LEBIH MUDAH DITEMUKAN PELANGGAN DI GOOGLE."
          ]
        ]
      ],
      1
    ],
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "6 BULAN KE DEPAN:",
          [
            "PLUGIN OBS & VMIX: MEMBUAT PLUGIN UNTUK EVENT ONLINE MAUPUN OFFLINE AGAR MENGURANGI KESALAHAN DAN MEMPERMUDAH OPERATOR.",
            "SEO WEBSITE: MENGOPTIMALKAN WEBSITE AGAR MUDAH DITEMUKAN PELANGGAN DI GOOGLE.",
            "WEB EVENT: MENG-UPGRADE TAMPILAN DAN FITUR, DILENGKAPI PANDUAN SINGKAT.",
            "SOUND MIXER: BELAJAR DASAR AUDIO DAN PRAKTIK SEBELUM EVENT."
          ]
        ]
      ],
      0
    ]
  ],
  [
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "BERHASIL:",
          [
            "Mendukung beberapa event sebagai operator",
            "Membuat fitur sesuai kebutuhan event IYORA olympiad",
            "menyesuaikan tampilan ui website event dan official iyora",
            "Membantu Keperluan dari administrasi iyora maupun pdd iyora"
          ]
        ],
        [
          "KURANG:",
          [
            "masih ada kendala pada saat menjadi operator",
            "Kemampuan Mengoprasikan sound mixer masih perlu di tingkatkan.",
            "hanya berfokus pada ui tanpa melihat kebutuhan peserta pada website",
            "Belum Proaktif untuk menanyakan kebutuhan event kepada PM"
          ]
        ]
      ],
      0
    ],
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "SEBAB:",
          [
            "belum cukup proaktif menanyakan dan mengonfirmasi kebutuhan teknis event",
            "Belum terbiasa mengantisipasi dan menangani kendala teknis secara cepat saat acara berlangsung.",
            "Pemahaman dan jam latihan menggunakan sound mixer masih terbatas.",
            "Belum menggali kebutuhan peserta melalui masukan atau uji coba sebelum membuat tampilan website."
          ]
        ],
        [
          "DAMPAK:",
          [
            "kurangya persiapan kebutuhan event",
            "Kelancaran acara dapat terganggu dan penanganan kendala menjadi lebih lama.",
            "Kualitas audio berisiko kurang optimal, misalnya suara terlalu kecil, tidak seimbang, atau muncul feedback.",
            "Website terlihat menarik, tetapi peserta bisa kesulitan menemukan informasi atau menggunakan fitur yang dibutuhkan."
          ]
        ]
      ],
      0
    ],
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "PEMBELAJARAN :",
          [
            "PERSIAPAN DAN UJI COBA PERANGKAT SEBELUM ACARA AGAR KENDALA BISA DICEGAH ATAU CEPAT DITANGANI.",
            "LATIHAN MENGGUNAKAN SOUND MIXER DIPERLUKAN UNTUK MENJAGA KUALITAS AUDIO SELAMA EVENT.",
            "PENGEMBANGAN WEBSITE PERLU MENGUTAMAKAN KEBUTUHAN DAN KEMUDAHAN PESERTA, BUKAN HANYA TAMPILAN UI.",
            "INISIATIF DAN KOMUNIKASI YANG PROAKTIF",
            "PERSIAPAN DAN MANAJEMEN WAKTU YANG BAIK MENINGKATKAN KUALITAS HASIL KERJA.",
            "MALU BERTANYA SESAT DI JALAN"
          ]
        ]
      ],
      0
    ],
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "S (Strengths):",
          [
            "Mampu mendukung berbagai event sebagai operator. beradaptasi dan membangun fitur sesuai kebutuhan event IYORA olympiad",
            "Mampu menyesuaikan tampilan UI website event dan official.",
            "Mampu mengoperasikan software OBS dan vMix."
          ]
        ],
        [
          "W (Weaknesses) :",
          [
            "Ketelitian dan ketenangan saat menjadi operator event masih perlu ditingkatkan.",
            "Pengembangan website masih berfokus pada UI, belum pada kebutuhan peserta.",
            "Kemampuan mengoperasikan sound mixer masih perlu ditingkatkan."
          ]
        ],
        [
          "O (Opportunities) :",
          [
            "Event mendatang menjadi kesempatan untuk melatih kemampuan operator",
            "lakukan ceklist apa saja yang di butuhkan peserta pada website.",
            "mengoprasikan audio mixer pada saat di beberapa event agar."
          ]
        ],
        [
          "T (Threats) :",
          [
            "Perubahan kebutuhan yang mendadak dapat mempersempit waktu persiapan.",
            "peserta bisa kesulitan menemukan informasi atau menggunakan fitur yang dibutuhkan",
            "Perbedaan jenis dan tata letak sound mixer di tiap venue dapat menyulitkan pengaturan audio saat acara berlangsung."
          ]
        ]
      ],
      1
    ],
    [
      "REFLECT,RESOLVE & EXECUTE",
      [
        [
          "6 BULAN KE DEPAN :",
          [
            "MEMPERBAIKI UI DAN FITUR WEBSITE SESUAI KEBUTUHAN",
            "MEMBUAT CEKLIST KEBUTUHAN EVENT OLYMPIAD 2027",
            "MEMBUAT SESI UJIAN BUKA TUTUP OTOMATIS",
            "NETWORK INFRASTRUCTURE",
            "NETWORK MAINTENANCE"
          ]
        ]
      ],
      0
    ]
  ]
];
