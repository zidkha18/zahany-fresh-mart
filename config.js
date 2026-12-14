/* ============================================================
   TETAPAN APP ZAHANY FRESH MART
   Ubah di sini sahaja. Selepas pasang Google Apps Script,
   tampal URL Web App pada SCRIPT_URL.
   Jika SCRIPT_URL kosong, app berjalan dalam MOD DEMO
   (data hanya disimpan dalam pelayar ini).
   ============================================================ */
window.ZF_CONFIG = {
  SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbzgdYGxGuxz5JlA2co0eJNc95FxbQU6eDcmBB3vsI5KVx17pjd_b0HbQqpBi63iAR0E/exec',                       // cth: 'https://script.google.com/macros/s/AKfy..../exec'
  NAMA: 'Zahany Fresh Mart Enterprise',
  WA: '0128315188',                     // nombor WhatsApp tempahan

  // Jenis pelanggan -> lajur harga yang digunakan
  JENIS: [
    { id: 'awam',     nama: 'Orang awam',          harga: 'hargaAwam' },
    { id: 'restoran', nama: 'Restoran / katering', harga: 'hargaRestoran' },
    { id: 'peniaga',  nama: 'Peniaga / kedai',     harga: 'hargaPeniaga' }
  ],

  SUMBER: ['Facebook', 'Instagram', 'TikTok', 'WhatsApp', 'Kawan / saudara', 'Flyer / banner', 'Lalu depan kedai', 'Pelanggan tetap', 'Lain-lain'],
  MASA: ['Pagi (8–11 pg)', 'Tengah hari (11 pg–2 ptg)', 'Petang (2–6 ptg)'],

  // Senarai produk CONTOH (harga contoh). Selepas Google Sheet dipasang,
  // harga diambil dari tab "Produk" dan boleh diubah setiap hari di halaman staf.
  PRODUK_CONTOH: [
    { kod: 'P01', nama: 'Ayam bulat (proses)',        unit: 'kg',   hargaAwam: 10.50, hargaRestoran: 9.90,  hargaPeniaga: 9.60,  pilihan: 'Bulat,Potong 4,Potong 8,Potong 12,Potong 14,Potong 16', aktif: 'Ya' },
    { kod: 'P02', nama: 'Ayam kampung (proses)',      unit: 'kg',   hargaAwam: 19.00, hargaRestoran: 17.50, hargaPeniaga: 17.00, pilihan: 'Bulat,Potong 4,Potong 8,Potong 12', aktif: 'Ya' },
    { kod: 'P03', nama: 'Ayam tua / pencen',          unit: 'kg',   hargaAwam: 9.00,  hargaRestoran: 8.50,  hargaPeniaga: 8.20,  pilihan: 'Bulat,Potong 8,Potong 12', aktif: 'Ya' },
    { kod: 'P04', nama: 'Ayam golek (2 ekor/kg)',     unit: 'ekor', hargaAwam: 14.00, hargaRestoran: 13.00, hargaPeniaga: 12.50, pilihan: '', aktif: 'Ya' },
    { kod: 'P05', nama: 'Isi dada (tanpa tulang)',    unit: 'kg',   hargaAwam: 16.00, hargaRestoran: 14.80, hargaPeniaga: 14.50, pilihan: 'Berkulit,Tanpa kulit,Potong dadu,Hiris nipis', aktif: 'Ya' },
    { kod: 'P06', nama: 'Isi peha (tanpa tulang)',    unit: 'kg',   hargaAwam: 17.00, hargaRestoran: 15.80, hargaPeniaga: 15.50, pilihan: 'Berkulit,Tanpa kulit,Potong dadu', aktif: 'Ya' },
    { kod: 'P07', nama: 'Dada bertulang',             unit: 'kg',   hargaAwam: 12.00, hargaRestoran: 11.20, hargaPeniaga: 11.00, pilihan: '', aktif: 'Ya' },
    { kod: 'P08', nama: 'Peha penuh',                 unit: 'kg',   hargaAwam: 12.50, hargaRestoran: 11.80, hargaPeniaga: 11.50, pilihan: 'Penuh,Potong 2', aktif: 'Ya' },
    { kod: 'P09', nama: 'Drumstick',                  unit: 'kg',   hargaAwam: 13.00, hargaRestoran: 12.20, hargaPeniaga: 12.00, pilihan: '', aktif: 'Ya' },
    { kod: 'P10', nama: 'Kepak penuh',                unit: 'kg',   hargaAwam: 14.00, hargaRestoran: 13.20, hargaPeniaga: 13.00, pilihan: 'Penuh,Potong 3', aktif: 'Ya' },
    { kod: 'P11', nama: 'Kepak tengah',               unit: 'kg',   hargaAwam: 18.00, hargaRestoran: 16.80, hargaPeniaga: 16.50, pilihan: '', aktif: 'Ya' },
    { kod: 'P12', nama: 'Ceker / kaki',               unit: 'kg',   hargaAwam: 7.00,  hargaRestoran: 6.30,  hargaPeniaga: 6.00,  pilihan: 'Biasa,Buang kuku', aktif: 'Ya' },
    { kod: 'P13', nama: 'Kepala & leher',             unit: 'kg',   hargaAwam: 3.50,  hargaRestoran: 3.00,  hargaPeniaga: 2.80,  pilihan: '', aktif: 'Ya' },
    { kod: 'P14', nama: 'Hati',                       unit: 'kg',   hargaAwam: 8.00,  hargaRestoran: 7.30,  hargaPeniaga: 7.00,  pilihan: '', aktif: 'Ya' },
    { kod: 'P15', nama: 'Hempedal',                   unit: 'kg',   hargaAwam: 9.00,  hargaRestoran: 8.30,  hargaPeniaga: 8.00,  pilihan: '', aktif: 'Ya' },
    { kod: 'P16', nama: 'Hati & hempedal campur',     unit: 'kg',   hargaAwam: 8.50,  hargaRestoran: 7.80,  hargaPeniaga: 7.50,  pilihan: '', aktif: 'Ya' },
    { kod: 'P17', nama: 'Tulang / rangka (sup)',      unit: 'kg',   hargaAwam: 4.00,  hargaRestoran: 3.50,  hargaPeniaga: 3.20,  pilihan: '', aktif: 'Ya' },
    { kod: 'P18', nama: 'Kulit ayam',                 unit: 'kg',   hargaAwam: 5.00,  hargaRestoran: 4.30,  hargaPeniaga: 4.00,  pilihan: '', aktif: 'Ya' },
    { kod: 'P19', nama: 'Telur ayam gred A (30 biji)',unit: 'papan',hargaAwam: 13.50, hargaRestoran: 12.80, hargaPeniaga: 12.50, pilihan: '', aktif: 'Ya' }
  ]
};
