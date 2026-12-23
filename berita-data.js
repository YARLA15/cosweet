/**
 * =============================================================================
 *  COSWEET - PUSAT DATA & KONTEN BERITA EDUKASI (berita-data.js)
 * =============================================================================
 *  Halo Developer! File ini dibuat khusus untuk mempermudah pengelolaan berita.
 *  
 *  KEUNTUNGAN SISTEM INI:
 *  1. Satu Tempat untuk Semua: Judul, ringkasan, gambar, dan isi artikel diatur di sini.
 *  2. Otomatis Sinkron: Mengubah teks di sini langsung mengubah tampilan di Card Berita
 *     maupun Pop-up Modal Baca secara bersamaan.
 *  3. Mudah Menambah Berita: Cukup duplikasi (copy-paste) salah satu objek artikel
 *     di bawah untuk menambah berita baru ke-4, ke-5, dst.
 * 
 *  CARA MENGEDIT CEPAT:
 *  - Cukup ubah teks di dalam tanda kutip "..."
 *  - Tekan Ctrl + S untuk menyimpan, lalu refresh browser Anda!
 * =============================================================================
 */

var BERITA_DATA = [
    {
        id: "berita-kolaborasi-telkom",
        kategori: "Kolaborasi",
        tags: ["Kolaborasi", "Komunitas"],
        kategoriIcon: "fa-handshake",
        tanggal: "23 Des 2026",
        tanggalLengkap: "23 Desember 2026",
        dateline: "",
        waktuBaca: "4 Menit Baca",
        penulis: "Tim Digitalisasi CoSweet & Telkom University",
        inisialPenulis: "TU",
        keteranganPenulis: "Kolaborasi Akademisi & UMKM • 23 Desember 2026",
        gambar: "assets/berita/berita-kolaborasi-telkom.jpg",
        captionGambar: "Foto bersama pemilik dan tim CoSweet dengan mahasiswa S1 Bisnis Digital Telkom University Purwokerto di area produksi CoSweet, Karanglewas, Banyumas.",
        judul: "Kolaborasi Digitalisasi UMKM: Tim Mahasiswa Telkom University Dampingi CoSweet di Karanglewas",
        ringkasan: "Sinergi mahasiswa S1 Bisnis Digital Telkom University Purwokerto bersama CoSweet memperkuat ekosistem digital gula kelapa organik Banyumas.",
        konten: [
            {
                tipe: "pembuka",
                teks: "<strong>KARANGLEWAS, BANYUMAS —</strong> Mahasiswa Program Studi S1 Bisnis Digital Telkom University Purwokerto mendampingi PT Sistema Organis Agrinaya (CoSweet) melalui proyek mata kuliah Manajemen Proyek Digital. Kunjungan lapangan dilakukan bersama pemilik CoSweet, Elly Anggraeni, dan tim produksi di Karanglewas, Banyumas, untuk menyelaraskan kebutuhan kanal daring dengan operasional usaha."
            },
            {
                tipe: "paragraf",
                teks: "Pendampingan ini mengarah pada penguatan identitas merek serta perluasan jangkauan gula kelapa organik Banyumas, termasuk varian granula dan kubus, bagi pembeli domestik maupun mitra ekspor."
            },
            {
                tipe: "subjudul",
                teks: "Fokus Pengembangan Ekosistem Digital"
            },
            {
                tipe: "paragraf",
                teks: "Di bawah koordinasi <strong>Raynaldi Raton Racitra</strong> selaku manajer proyek, tim menyiapkan empat paket keluaran utama:"
            },
            {
                tipe: "list",
                items: [
                    "<strong>Website profil dan katalog produk:</strong> pembaruan halaman resmi dengan katalog, informasi sertifikasi, rubrik berita (<em>Our News</em>), dukungan bahasa Indonesia dan Inggris, serta tautan WhatsApp.",
                    "<strong>Strategi konten dan pemasaran digital:</strong> perumusan pilar konten edukatif untuk Instagram (<a href=\"https://www.instagram.com/cosweetcosweet/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-forest font-semibold underline underline-offset-2\">@cosweetcosweet</a>), naskah dan video pendek (Reels), serta acuan desain kampanye.",
                    "<strong>Graphic Standard Manual (GSM):</strong> pedoman tata letak, tipografi, dan palet warna alami agar identitas visual konsisten di tiap kanal.",
                    "<strong>Standard Operating Procedure (SOP):</strong> alur pengelolaan media sosial dan aset digital untuk keberlanjutan kerja tim internal mitra."
                ]
            },
            {
                tipe: "subjudul",
                teks: "Sinergi Akademisi dan Pelaku Usaha"
            },
            {
                tipe: "paragraf",
                teks: "Pertemuan di area produksi mempertemukan perencana konten, perancang antarmuka, dan pengembang web dengan kondisi kerja mitra, termasuk alur pengolahan nira kelapa dan standar mutu ekspor. Hasil penyelarasan ini menjadi dasar perapian katalog, pengujian tautan, serta serah terima panduan pada akhir periode proyek."
            },
            {
                tipe: "galeri",
                items: [
                    {
                        src: "assets/berita/berita-kolaborasi-telkom.jpg",
                        caption: "Kebersamaan pemilik CoSweet, tim produksi, dan mahasiswa S1 Bisnis Digital Telkom University Purwokerto di Karanglewas."
                    },
                    {
                        src: "assets/berita/kolaborasi-telkom-pose-c.jpg",
                        caption: "Pose huruf \"C\" sebagai simbol dukungan ekosistem digital untuk CoSweet."
                    }
                ]
            },
            {
                tipe: "paragraf",
                teks: "Informasi produk dan kerja sama distribusi tersedia melalui WhatsApp (<a href=\"https://wa.me/6282243607877\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-forest font-semibold underline underline-offset-2\">+62 822 4360 7877</a>) atau akun Instagram <a href=\"https://www.instagram.com/cosweetcosweet/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-forest font-semibold underline underline-offset-2\">@cosweetcosweet</a>."
            },
            {
                tipe: "highlight",
                judul: "Tim Proyek Mahasiswa (S1 Bisnis Digital Telkom University Purwokerto):",
                teks: "<br>• <strong>Manajer Proyek:</strong> Raynaldi Raton Racitra<br>• <strong>Anggota Tim:</strong> Adi Restu Pratama, Aditya Prasetyo T, Chesta Azami, Ghinaatha Dzaki A., Martina Tiara, Dian Puspita Sari, dan Mardiana N."
            }
        ]
    },
    {
        id: "berita-ekspor",
        kategori: "Ekspor Global",
        tags: ["Ekspor", "Global"],
        kategoriIcon: "fa-earth-americas",
        tanggal: "19 Des 2026",
        tanggalLengkap: "19 Desember 2026",
        dateline: "Karanglewas, Banyumas",
        waktuBaca: "5 Menit Baca",
        penulis: "Tim Ekspor & Global Trade CoSweet",
        inisialPenulis: "EX",
        keteranganPenulis: "Kabar Ekspor CoSweet • 19 Desember 2026",
        gambar: "assets/berita/ekspor/gudang-ekspor-cosweet.jpg",
        captionGambar: "Ratusan karton gula kelapa organik CoSweet berlabel Product of Indonesia tertata rapi di gudang ekspor, siap diberangkatkan ke berbagai negara tujuan.",
        judul: "Gula Kelapa CoSweet Tembus Pasar Ekspor: Dari Banyumas Menuju Amerika, Eropa, hingga Oseania",
        ringkasan: "Bukti kualitas kelas dunia: gula kelapa alami CoSweet kini resmi menembus pasar ekspor ke Amerika Serikat (New Jersey), Prancis, Australia, New Zealand, Dominika, dan Meksiko.",
        konten: [
            {
                tipe: "pembuka",
                teks: "Sebuah tonggak sejarah membanggakan bagi UMKM asli Banyumas: <strong>CoSweet</strong> resmi memperluas jangkauan ekspor gula kelapa organik murni ke lintas benua—mulai dari <strong>Amerika Serikat (termasuk hub distribusi New Jersey), Prancis, Australia, New Zealand, Dominika, hingga Meksiko</strong>."
            },
            {
                tipe: "subjudul",
                teks: "1. Menjangkau 4 Kawasan Strategis Dunia"
            },
            {
                tipe: "paragraf",
                teks: "Permintaan global terhadap pemanis alami berindeks glikemik rendah (<em>Low GI</em>) dan bebas bahan kimia terus meningkat pesat. Berkat konsistensi mutu serta kelengkapan sertifikasi internasional, produk gula kelapa CoSweet berhasil dipercaya oleh para importir, distributor bahan pangan organik, dan industri F&amp;B di berbagai negara tujuan:"
            },
            {
                tipe: "list",
                items: [
                    "<strong>Amerika Utara (Amerika Serikat &amp; New Jersey, Meksiko):</strong> Memasok pasar ritel organik serta manufaktur makanan sehat, termasuk pengiriman reguler melalui jalur pelabuhan pantai timur di <strong>New Jersey</strong> dan kemasan ekspor berlabel <em>Azúcar de Coco</em> untuk pasar <strong>Meksiko</strong>.",
                    "<strong>Karibia (Dominika):</strong> Memenuhi kebutuhan pemanis alami premium untuk sektor kuliner dan distribusi pangan di kawasan Karibia.",
                    "<strong>Eropa (Prancis):</strong> Menjawab standar ketat konsumen Eropa yang mengutamakan produk organik bersertifikat EU Organic dan Fair Trade.",
                    "<strong>Oseania (Australia &amp; New Zealand):</strong> Menjadi pilihan favorit bagi kafe, bakery sehat, dan konsumen gaya hidup organik di Australia serta Selandia Baru."
                ]
            },
            {
                tipe: "highlight",
                judul: "Standar Ekspor Tanpa Kompromi:",
                teks: "Setiap kontainer pengiriman CoSweet melalui kontrol kualitas berlapis—mulai dari kadar air di bawah 2%, standar higienitas <strong>HACCP &amp; ISO 22000</strong>, hingga kepatuhan sertifikasi <strong>USDA Organic, EU Organic, BIOSUISSE, Fair Trade, dan Halal</strong>."
            },
            {
                tipe: "subjudul",
                teks: "2. Dokumentasi Pengiriman &amp; Stuffing Kontainer Ekspor"
            },
            {
                tipe: "paragraf",
                teks: "Seluruh proses pengemasan palet (<em>palletizing</em>), pelabelan batch ekspor (<em>traceability</em>), hingga pemuatan (<em>stuffing</em>) ke dalam kontainer laut 20 kaki dilakukan secara teliti langsung dari fasilitas produksi kami agar kualitas produk tetap prima sepanjang pelayaran internasional."
            },
            {
                tipe: "galeri",
                items: [
                    {
                        src: "assets/berita/ekspor/kontainer-ekspor-one.jpg",
                        caption: "Tim CoSweet merayakan keberhasilan pemuatan kontainer ekspor Ocean Network Express (ONE)."
                    },
                    {
                        src: "assets/berita/ekspor/pelepasan-ekspor-tim.jpg",
                        caption: "Pelepasan muatan ekspor gula kelapa organik dalam kemasan palet bersegel rapi."
                    },
                    {
                        src: "assets/berita/ekspor/palet-azucar-de-coco.jpg",
                        caption: "Palet karton ekspor berlabel Azúcar de Coco yang siap dikirim ke pasar Amerika Latin."
                    },
                    {
                        src: "assets/berita/ekspor/stuffing-kontainer-ekspor.jpg",
                        caption: "Proses stuffing ratusan karton gula kelapa organik ke dalam kontainer pengiriman laut."
                    }
                ]
            },
            {
                tipe: "subjudul",
                teks: "3. Membawa Kesejahteraan bagi Penderes Lokal Banyumas"
            },
            {
                tipe: "paragraf",
                teks: "Keberhasilan menembus pasar ekspor Amerika, Prancis, Australia, New Zealand, Dominika, Meksiko, hingga New Jersey bukan sekadar pencapaian bisnis, melainkan kemenangan bersama ratusan petani penderes kelapa di Karanglewas dan Banyumas. Setiap kilogram gula yang dikirim ke luar negeri turut membuka peluang ekonomi yang lebih stabil dan berkelanjutan bagi masyarakat desa."
            },
            {
                tipe: "tips",
                judul: "Tertarik Bermitra atau Impor Produk CoSweet?",
                icon: "fa-ship",
                teks: "CoSweet melayani pemesanan ekspor dalam kemasan bulk (karung 25kg), karton industri, maupun private label (OEM) dengan dokumen ekspor lengkap. Hubungi tim kami melalui tombol WhatsApp untuk permintaan sampel dan penawaran harga FOB/CIF."
            }
        ]
    },
    {
        id: "berita-1",
        kategori: "Kesehatan",
        tags: ["Kesehatan", "Nutrisi"],
        kategoriIcon: "fa-heart-pulse",
        tanggal: "10 Sep 2026",
        tanggalLengkap: "10 September 2026",
        dateline: "Banyumas",
        waktuBaca: "4 Menit Baca",
        penulis: "Tim Edukasi Nutrisi CoSweet",
        inisialPenulis: "CS",
        keteranganPenulis: "Ditinjau oleh Ahli Pangan • 10 September 2026",
        gambar: "assets/berita/berita-manfaat-gula-kelapa.jpg",
        captionGambar: "Pemanis alami gula kelapa mempertahankan kandungan nutrisi esensial yang hilang pada proses pemurnian gula tebu rafinasi.",
        judul: "Manfaat Gula Kelapa Alami dibanding Gula Pasir untuk Gaya Hidup Sehat",
        ringkasan: "Kenali keunggulan gula kelapa alami dengan indeks glikemik rendah, serat prebiotik inulin, dan kaya mineral esensial untuk menjaga kestabilan energi tubuh.",
        konten: [
            {
                tipe: "pembuka",
                teks: "Dalam beberapa tahun terakhir, kesadaran masyarakat akan bahaya konsumsi gula berlebih semakin meningkat. Gula kelapa alami (coconut sugar) asal Banyumas kini menjadi primadona sebagai alternatif pemanis alami yang jauh lebih ramah terhadap metabolisme tubuh."
            },
            {
                tipe: "subjudul",
                teks: "1. Indeks Glikemik Rendah (Low GI)"
            },
            {
                tipe: "paragraf",
                teks: "Salah satu keunggulan terbesar gula kelapa alami adalah skor <strong>Indeks Glikemik (GI) yang rendah, yakni berkisar 35</strong>, berbanding jauh dengan gula pasir tebu yang memiliki GI antara 65 hingga 70."
            },
            {
                tipe: "highlight",
                judul: "Mengapa Skor GI Penting?",
                teks: "Indeks Glikemik mengukur seberapa cepat makanan memicu kenaikan gula darah. Makanan dengan GI rendah diserap secara perlahan, sehingga tidak menimbulkan lonjakan gula darah dan penurunan energi drastis (<em>sugar crash</em>)."
            },
            {
                tipe: "subjudul",
                teks: "2. Mengandung Serat Prebiotik Inulin"
            },
            {
                tipe: "paragraf",
                teks: "Gula kelapa alami mengandung serat larut bernama <strong>Inulin</strong>. Serat ini memperlambat penyerapan glukosa ke dalam aliran darah sekaligus bertindak sebagai makanan bagi bakteri baik di saluran pencernaan, membantu memelihara kesehatan usus."
            },
            {
                tipe: "subjudul",
                teks: "3. Kaya Mineral Esensial & Antioksidan"
            },
            {
                tipe: "paragraf",
                teks: "Berbeda dengan gula pasir putih yang melalui proses rafinasi kimiawi hingga hanya menyisakan kalori kosong, gula kelapa diproses secara minimal sehingga tetap mempertahankan mikronutrien penting:"
            },
            {
                tipe: "list",
                items: [
                    "<strong>Kalium (Potassium):</strong> Membantu mengontrol tekanan darah dan keseimbangan elektrolit.",
                    "<strong>Magnesium:</strong> Mendukung fungsi saraf, kontraksi otot, dan metabolisme energi.",
                    "<strong>Zat Besi & Seng (Zinc):</strong> Mendukung imunitas dan pembentukan sel darah merah.",
                    "<strong>Polifenol:</strong> Senyawa antioksidan alami penangkal radikal bebas."
                ]
            },
            {
                tipe: "subjudul",
                teks: "4. Bebas Bahan Kimia & Pengawet Sulfit"
            },
            {
                tipe: "paragraf",
                teks: "Gula kelapa alami <strong>CoSweet</strong> diproduksi dari nira murni Karanglewas tanpa pemutih sintetis, pengawet sulfit, atau campuran pemanis buatan. Cita rasanya gurih manis berpadu aroma karamel khas yang lembut."
            },
            {
                tipe: "tips",
                judul: "Tips Sehat Sehari-hari:",
                icon: "fa-lightbulb",
                teks: "Gunakan 1 sendok teh gula semut kristal CoSweet untuk secangkir kopi hitam, teh hijau, atau seduhan jahe hangat Anda. Anda mendapatkan kenikmatan manis alami dengan ketenangan pikiran."
            }
        ]
    },
    {
        id: "berita-2",
        kategori: "Resep & Baking",
        tags: ["Resep", "Baking"],
        kategoriIcon: "fa-cake-candles",
        tanggal: "05 Sep 2026",
        tanggalLengkap: "05 September 2026",
        dateline: "Dapur CoSweet",
        waktuBaca: "5 Menit Baca",
        penulis: "Chef Pastry & R&D CoSweet",
        inisialPenulis: "CK",
        keteranganPenulis: "Panduan Dapur Sehat • 05 September 2026",
        gambar: "assets/berita/berita-resep-kue.jpg",
        captionGambar: "Aroma karamel khas dari gula kelapa alami memberikan kedalaman rasa istimewa pada sajian kue keluarga.",
        judul: "Tips Praktis Mengganti Pemanis untuk Resep Kue & Pastry Sehat",
        ringkasan: "Ingin baking kue yang lebih sehat untuk keluarga? Berikut adalah panduan takaran konversi penggunaan gula kelapa kristal pengganti gula pasir dalam resep Anda.",
        konten: [
            {
                tipe: "pembuka",
                teks: "Membuat kue (baking) sehat tanpa mengorbankan kelezatan rasa kini bukan lagi hal yang mustahil. Gula kelapa kristal alami CoSweet adalah sahabat terbaik para pecinta pastry yang ingin mengurangi konsumsi gula rafinasi."
            },
            {
                tipe: "subjudul",
                teks: "1. Rasio Konversi 1:1 yang Sangat Mudah"
            },
            {
                tipe: "paragraf",
                teks: "Kabar baiknya, Anda tidak memerlukan rumus rumit! Gula kelapa kristal CoSweet memiliki tingkat kemanisan yang hampir sama dengan gula pasir putih, sehingga dapat diganti dengan rasio <strong>1:1 (1 cangkir gula pasir = 1 cangkir gula kelapa)</strong>."
            },
            {
                tipe: "subjudul",
                teks: "2. Karakteristik Rasa Karamel Hangat"
            },
            {
                tipe: "paragraf",
                teks: "Gula kelapa tidak berasa kelapa gurih melainkan memiliki profil rasa mirip <em>brown sugar</em> dengan sentuhan karamel hangat (<em>butterscotch note</em>). Sangat cocok untuk resep:"
            },
            {
                tipe: "list",
                items: [
                    "Fudgy Chocolate Brownies & Choco Chip Cookies",
                    "Bolu Pisang (Banana Bread) & Carrot Cake",
                    "Apple Cinnamon Pie & Oatmeal Muffin",
                    "Saus Karamel Sehat untuk Pancake & Waffle"
                ]
            },
            {
                tipe: "subjudul",
                teks: "3. Perhatikan Suhu Oven & Karamelisasi"
            },
            {
                tipe: "paragraf",
                teks: "Karena gula kelapa memiliki titik leleh dan titik karamelisasi sedikit lebih rendah dibanding sukrosa murni, ikuti tips berikut agar adonan tidak cepat gelap:"
            },
            {
                tipe: "grid-cards",
                cards: [
                    {
                        icon: "fa-temperature-arrow-down",
                        iconColor: "text-caramel",
                        judul: "Turunkan Suhu Oven",
                        teks: "Turunkan suhu oven sekitar 5°C - 10°C dari resep standar agar kue matang merata tanpa gosong."
                    },
                    {
                        icon: "fa-droplet",
                        iconColor: "text-blue-500",
                        judul: "Jaga Kelembapan",
                        teks: "Gula kelapa mengikat kelembapan dengan baik, menghasilkan tekstur cookies yang renyah di luar dan lembut di dalam."
                    }
                ]
            },
            {
                tipe: "subjudul",
                teks: "4. Resep Singkat: Healthy Banana Muffin"
            },
            {
                tipe: "resep",
                judul: "Bahan-Bahan Utama:",
                bahan: [
                    "3 buah pisang matang (dihaluskan)",
                    "100 gr Gula Semut CoSweet",
                    "1 butir telur & 60 ml minyak kelapa",
                    "150 gr tepung gandum utuh / tepung oat",
                    "1 sdt kayu manis bubuk & 1/2 sdt baking powder"
                ],
                catatan: "Panggang pada suhu 175°C selama 20-25 menit. Nikmati aroma karamel wangi yang menggugah selera!"
            }
        ]
    },
    {
        id: "berita-3",
        kategori: "Cerita Petani",
        tags: ["Petani", "Tradisi"],
        kategoriIcon: "fa-tree",
        tanggal: "28 Agu 2026",
        tanggalLengkap: "28 Agustus 2026",
        dateline: "Karanglewas",
        waktuBaca: "6 Menit Baca",
        penulis: "Tim Pemberdayaan Petani CoSweet",
        inisialPenulis: "KB",
        keteranganPenulis: "Liputan Lapangan Karanglewas • 28 Agustus 2026",
        gambar: "assets/berita/berita-penyadapan-nira.jpg",
        captionGambar: "Pemandangan pagi hari di perkebunan kelapa Karanglewas, Banyumas, tempat nira murni disadap setiap subuh.",
        judul: "Proses Penyadapan Nira di Karanglewas: Dedikasi & Tradisi Manis Banyumas",
        ringkasan: "Melihat lebih dekat keseharian para penderes nira kelapa di Karanglewas, Banyumas. Dedikasi mereka adalah kunci kualitas premium CoSweet.",
        konten: [
            {
                tipe: "pembuka",
                teks: "Saat fajar baru saja menyingsing di lereng barat Banyumas, derit bambu dan ayunan langkah para penderes kelapa (<em>penyadap nira</em>) telah memecah keheningan Karanglewas. Dari ketangguhan merekalah butiran manis CoSweet tercipta."
            },
            {
                tipe: "subjudul",
                teks: "1. Meniti Ketinggian 15-20 Meter Dua Kali Sehari"
            },
            {
                tipe: "paragraf",
                teks: "Pekerjaan penderes nira menuntut stamina prima dan ketelitian tinggi. Setiap hari, saat subuh dan menjelang senja, mereka memanjat puluhan pohon kelapa menjulang. Tanpa tali pengaman modern, hanya berbekal tangga bambu (<em>ondhe</em>) dan keberanian bertahun-tahun."
            },
            {
                tipe: "paragraf",
                teks: "Mayang bunga kelapa yang belum mekar disayat tipis dengan pisau arit yang sangat tajam. Tetes demi tetes cairan bening manis mengalir ke dalam bumbung bambu penampung (<em>pongkor</em>)."
            },
            {
                tipe: "subjudul",
                teks: "2. Inovasi Higienis Bebas Sulfit (Sulfit-Free)"
            },
            {
                tipe: "paragraf",
                teks: "Tantangan terbesar nira segar adalah mudahnya terfermentasi menjadi asam (tuak) jika terkena mikroba. Di masa lampau, banyak perajin menggunakan natrium metabisulfit kimiawi untuk mengawetkan."
            },
            {
                tipe: "highlight",
                judul: "Standar Alami CoSweet:",
                teks: "Petani mitra CoSweet diedukasi menggunakan ramuan alami dari ekstrak kulit manggis, kapur sirih murni, dan getah kayu nangka untuk menjaga pH nira tetap manis segar, menghasilkan produk akhir yang <strong>100% Alami & Bebas Sulfit</strong>."
            },
            {
                tipe: "subjudul",
                teks: "3. Evaporasi Tradisional Menjadi Kristal Emas"
            },
            {
                tipe: "paragraf",
                teks: "Nira segar yang terkumpul disaring rapat kemudian dimasak di atas wajan kuali besar menggunakan bahan bakar biomassa kayu bersih. Proses perebusan memakan waktu 3-4 jam dengan pengadukan berkesinambungan hingga air menguap dan tekstur berubah menjadi karamel kental (<em>pekat</em>)."
            },
            {
                tipe: "paragraf",
                teks: "Kuali kemudian diturunkan dan diaduk cepat dengan batok kelapa hingga terbentuk kristal-kristal halus yang harum. Setelah itu diayak (<em>disaring mesh</em>) dan dikeringkan higienis hingga kadar air di bawah 2%."
            },
            {
                tipe: "subjudul",
                teks: "4. Membangun Kesejahteraan Komunitas Banyumas"
            },
            {
                tipe: "paragraf",
                teks: "Didirikan oleh <strong>Elly Anggraeni pada tahun 2015</strong>, CoSweet memegang teguh prinsip <em>fair trade</em> (perdagangan berkeadilan). Kami membeli nira dan gula dengan harga premium yang stabil, menyediakan pelatihan higienitas, serta bantuan jaminan perlindungan bagi para penderes lokal di Karanglewas."
            }
        ]
    }
];

// Pastikan BERITA_DATA langsung dapat diakses global (Indonesia)
window.BERITA_DATA = BERITA_DATA;

// =============================================================================
//  ENGLISH VERSION OF NEWS & EDUCATIONAL ARTICLES (FOR INTERNATIONAL MARKET)
// =============================================================================
var BERITA_DATA_EN = [
    {
        id: "berita-kolaborasi-telkom",
        kategori: "Collaboration",
        tags: ["Collaboration", "Community"],
        kategoriIcon: "fa-handshake",
        tanggal: "23 Dec 2026",
        tanggalLengkap: "December 23, 2026",
        dateline: "",
        waktuBaca: "4 Min Read",
        penulis: "CoSweet & Telkom University Digitalization Team",
        inisialPenulis: "TU",
        keteranganPenulis: "University–MSME Collaboration • December 23, 2026",
        gambar: "assets/berita/berita-kolaborasi-telkom.jpg",
        captionGambar: "Group photo of CoSweet's owner and production team with Digital Business undergraduate students from Telkom University Purwokerto in Karanglewas, Banyumas.",
        judul: "MSME Digitalization Collaboration: Telkom University Students Mentor CoSweet in Karanglewas",
        ringkasan: "Digital Business students from Telkom University Purwokerto partner with CoSweet to strengthen the digital ecosystem of Banyumas organic coconut sugar.",
        konten: [
            {
                tipe: "pembuka",
                teks: "<strong>KARANGLEWAS, BANYUMAS —</strong> Undergraduate Digital Business students from Telkom University Purwokerto mentored PT Sistema Organis Agrinaya (CoSweet) as part of a Digital Project Management course. A field visit was carried out with CoSweet owner Elly Anggraeni and the production team in Karanglewas, Banyumas, to align digital channels with real-world operations."
            },
            {
                tipe: "paragraf",
                teks: "The mentoring initiative focuses on strengthening brand identity and expanding the reach of Banyumas organic coconut sugar—including granulated and cubed varieties—for both domestic buyers and international export partners."
            },
            {
                tipe: "subjudul",
                teks: "Digital Ecosystem Development Focus"
            },
            {
                tipe: "paragraf",
                teks: "Coordinated by <strong>Raynaldi Raton Racitra</strong> as Project Manager, the team prepared four core deliverables:"
            },
            {
                tipe: "list",
                items: [
                    "<strong>Company profile &amp; product catalog website:</strong> upgrading the official site with product catalogs, certification details, the <em>Our News</em> section, Indonesian &amp; English language support, and direct WhatsApp links.",
                    "<strong>Content &amp; digital marketing strategy:</strong> establishing educational content pillars for Instagram (<a href=\"https://www.instagram.com/cosweetcosweet/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-forest font-semibold underline underline-offset-2\">@cosweetcosweet</a>), short-form video scripts (Reels), and campaign design references.",
                    "<strong>Graphic Standard Manual (GSM):</strong> defining layout, typography, and natural color palette guidelines to ensure consistent visual identity across every channel.",
                    "<strong>Standard Operating Procedure (SOP):</strong> structuring social media and digital asset workflows for sustainable day-to-day execution by the partner's internal team."
                ]
            },
            {
                tipe: "subjudul",
                teks: "Synergy Between Academia and Industry"
            },
            {
                tipe: "paragraf",
                teks: "The on-site session brought content planners, UI designers, and web developers directly into the production environment—observing coconut sap processing and export quality standards firsthand. These findings guided catalog refinement, link verification, and guideline handover at the end of the project."
            },
            {
                tipe: "galeri",
                items: [
                    {
                        src: "assets/berita/berita-kolaborasi-telkom.jpg",
                        caption: "CoSweet's owner, production team, and Telkom University Purwokerto Digital Business students at the Karanglewas facility."
                    },
                    {
                        src: "assets/berita/kolaborasi-telkom-pose-c.jpg",
                        caption: "Forming the letter \"C\" in support of CoSweet's growing digital ecosystem."
                    }
                ]
            },
            {
                tipe: "paragraf",
                teks: "Product inquiries and distribution partnerships are available via WhatsApp (<a href=\"https://wa.me/6282243607877\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-forest font-semibold underline underline-offset-2\">+62 822 4360 7877</a>) or Instagram <a href=\"https://www.instagram.com/cosweetcosweet/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-forest font-semibold underline underline-offset-2\">@cosweetcosweet</a>."
            },
            {
                tipe: "highlight",
                judul: "Student Project Team (Digital Business, Telkom University Purwokerto):",
                teks: "<br>• <strong>Project Manager:</strong> Raynaldi Raton Racitra<br>• <strong>Team Members:</strong> Adi Restu Pratama, Aditya Prasetyo T, Chesta Azami, Ghinaatha Dzaki A., Martina Tiara, Dian Puspita Sari, and Mardiana N."
            }
        ]
    },
    {
        id: "berita-ekspor",
        kategori: "Global Export",
        tags: ["Export", "Global"],
        kategoriIcon: "fa-earth-americas",
        tanggal: "19 Dec 2026",
        tanggalLengkap: "December 19, 2026",
        dateline: "Karanglewas, Banyumas",
        waktuBaca: "5 Min Read",
        penulis: "CoSweet Export & Global Trade Team",
        inisialPenulis: "EX",
        keteranganPenulis: "CoSweet Export Milestone • December 19, 2026",
        gambar: "assets/berita/ekspor/gudang-ekspor-cosweet.jpg",
        captionGambar: "Hundreds of export cartons of CoSweet Organic Coconut Sugar labeled Product of Indonesia, palletized and ready for international ocean freight.",
        judul: "CoSweet Coconut Sugar Expands Globally: Exporting to the USA, France, Australia, New Zealand, Dominica & Mexico",
        ringkasan: "A proud milestone for Indonesian organic agriculture: CoSweet now exports export-grade coconut sugar to the United States (New Jersey), France, Australia, New Zealand, Dominica, and Mexico.",
        konten: [
            {
                tipe: "pembuka",
                teks: "Marking a major international milestone from Banyumas, Central Java, <strong>CoSweet</strong> has successfully penetrated global export markets across four major regions—shipping pure organic coconut sugar to the <strong>United States (including the New Jersey distribution hub), France, Australia, New Zealand, Dominica, and Mexico</strong>."
            },
            {
                tipe: "subjudul",
                teks: "1. Reaching Key International Markets Across Continents"
            },
            {
                tipe: "paragraf",
                teks: "Global demand for natural, low-glycemic (<em>Low GI</em>), unrefined sweeteners continues to surge. Backed by strict quality control and comprehensive international certifications, CoSweet has earned the trust of organic importers, distributors, and food manufacturers worldwide:"
            },
            {
                tipe: "list",
                items: [
                    "<strong>North America (United States &amp; New Jersey, Mexico):</strong> Supplying organic retailers and health-food manufacturers, including regular East Coast port shipments into <strong>New Jersey</strong> and dedicated <em>Azúcar de Coco</em> export packaging for <strong>Mexico</strong>.",
                    "<strong>Caribbean (Dominica):</strong> Delivering pure natural coconut sweeteners to meet growing culinary and retail demand across the Caribbean.",
                    "<strong>Europe (France):</strong> Meeting rigorous European food safety and organic standards under EU Organic and Fair Trade compliance.",
                    "<strong>Oceania (Australia &amp; New Zealand):</strong> Trusted by health-conscious cafés, artisan bakeries, and organic brands across Australia and New Zealand."
                ]
            },
            {
                tipe: "highlight",
                judul: "Uncompromising Export Standards:",
                teks: "Every export container undergoes multi-stage quality verification—maintaining moisture levels below 2%, <strong>HACCP &amp; ISO 22000</strong> food safety protocols, and full compliance with <strong>USDA Organic, EU Organic, BIOSUISSE, Fair Trade, and Halal</strong> certifications."
            },
            {
                tipe: "subjudul",
                teks: "2. Export Packing &amp; Container Loading Highlights"
            },
            {
                tipe: "paragraf",
                teks: "From hygienic palletizing and full batch-lot traceability labeling to 20ft ocean container stuffing, every shipment is carefully prepared at our facility to ensure peak freshness and aroma upon arrival at destination ports."
            },
            {
                tipe: "galeri",
                items: [
                    {
                        src: "assets/berita/ekspor/kontainer-ekspor-one.jpg",
                        caption: "The CoSweet team celebrating the completion of an Ocean Network Express (ONE) export container shipment."
                    },
                    {
                        src: "assets/berita/ekspor/pelepasan-ekspor-tim.jpg",
                        caption: "Team send-off in front of a loaded container filled with shrink-wrapped export pallets."
                    },
                    {
                        src: "assets/berita/ekspor/palet-azucar-de-coco.jpg",
                        caption: "Export-ready pallet labeled Azúcar de Coco bound for Latin American markets."
                    },
                    {
                        src: "assets/berita/ekspor/stuffing-kontainer-ekspor.jpg",
                        caption: "Careful container stuffing of export-grade organic coconut sugar cartons for sea freight."
                    }
                ]
            },
            {
                tipe: "subjudul",
                teks: "3. Empowering Local Coconut Sap Farmers in Banyumas"
            },
            {
                tipe: "paragraf",
                teks: "Reaching markets in the United States, New Jersey, France, Australia, New Zealand, Dominica, and Mexico is more than a commercial achievement—it is a shared victory for hundreds of local coconut sap farmers in Karanglewas, Banyumas. Every export shipment directly strengthens Fair Trade livelihoods and sustainable rural agriculture."
            },
            {
                tipe: "tips",
                judul: "Looking for an Export Partner or Private Label (OEM)?",
                icon: "fa-ship",
                teks: "CoSweet supplies bulk 25kg bags, export master cartons, and custom retail private-label packaging with complete export documentation (COA, Phytosanitary, COO, Organic Certificates). Reach out via WhatsApp for samples and FOB/CIF quotations."
            }
        ]
    },
    {
        id: "berita-1",
        kategori: "Health & Wellness",
        tags: ["Health", "Nutrition"],
        kategoriIcon: "fa-heart-pulse",
        tanggal: "10 Sep 2026",
        tanggalLengkap: "September 10, 2026",
        dateline: "Banyumas",
        waktuBaca: "4 Min Read",
        penulis: "CoSweet Nutrition Education Team",
        inisialPenulis: "CS",
        keteranganPenulis: "Reviewed by Food Scientists • September 10, 2026",
        gambar: "assets/berita/berita-manfaat-gula-kelapa.jpg",
        captionGambar: "Natural coconut sugar retains essential micronutrients that are stripped away during refined cane sugar processing.",
        judul: "Benefits of Organic Coconut Sugar vs. White Sugar for a Healthier Lifestyle",
        ringkasan: "Discover the advantages of natural coconut sugar—featuring a low glycemic index, prebiotic inulin fiber, and rich essential minerals for steady daily energy.",
        konten: [
            {
                tipe: "pembuka",
                teks: "In recent years, global awareness of the health risks associated with excess refined sugar has grown rapidly. Organic coconut sugar from Banyumas, Indonesia has emerged as a premier natural sweetener that is far gentler on the body's metabolism."
            },
            {
                tipe: "subjudul",
                teks: "1. Low Glycemic Index (Low GI)"
            },
            {
                tipe: "paragraf",
                teks: "One of the greatest advantages of natural coconut sugar is its <strong>low Glycemic Index (GI) score of around 35</strong>, compared to refined white cane sugar which typically ranges between 65 and 70."
            },
            {
                tipe: "highlight",
                judul: "Why Does GI Matter?",
                teks: "The Glycemic Index measures how quickly a food raises blood glucose levels. Low-GI foods are absorbed gradually, helping prevent sudden blood sugar spikes and subsequent energy crashes (<em>sugar crash</em>)."
            },
            {
                tipe: "subjudul",
                teks: "2. Rich in Prebiotic Inulin Fiber"
            },
            {
                tipe: "paragraf",
                teks: "Organic coconut sugar naturally contains a soluble dietary fiber called <strong>Inulin</strong>. Inulin helps slow glucose absorption into the bloodstream while acting as nourishment for beneficial gut bacteria to support digestive wellness."
            },
            {
                tipe: "subjudul",
                teks: "3. Packed with Essential Minerals &amp; Antioxidants"
            },
            {
                tipe: "paragraf",
                teks: "Unlike heavily refined white sugar that leaves behind only empty calories, minimally processed coconut sugar preserves valuable natural micronutrients:"
            },
            {
                tipe: "list",
                items: [
                    "<strong>Potassium:</strong> Supports healthy blood pressure and electrolyte balance.",
                    "<strong>Magnesium:</strong> Essential for nerve function, muscle relaxation, and energy metabolism.",
                    "<strong>Iron &amp; Zinc:</strong> Supports immune defense and healthy red blood cell production.",
                    "<strong>Polyphenols:</strong> Natural plant antioxidants that help combat free radicals."
                ]
            },
            {
                tipe: "subjudul",
                teks: "4. Chemical-Free &amp; Sulfite-Free"
            },
            {
                tipe: "paragraf",
                teks: "<strong>CoSweet</strong> organic coconut sugar is crafted from pure Karanglewas coconut blossom nectar without synthetic bleaching agents, sulfite preservatives, or artificial additives—delivering a smooth, rich caramel taste."
            },
            {
                tipe: "tips",
                judul: "Daily Wellness Tip:",
                icon: "fa-lightbulb",
                teks: "Stir 1 teaspoon of CoSweet Coconut Sugar Powder into your morning black coffee, matcha, green tea, or warm ginger infusion for natural sweetness with peace of mind."
            }
        ]
    },
    {
        id: "berita-2",
        kategori: "Recipes & Baking",
        tags: ["Recipes", "Baking"],
        kategoriIcon: "fa-cake-candles",
        tanggal: "05 Sep 2026",
        tanggalLengkap: "September 05, 2026",
        dateline: "CoSweet Kitchen",
        waktuBaca: "5 Min Read",
        penulis: "CoSweet Pastry & R&D Chef",
        inisialPenulis: "CK",
        keteranganPenulis: "Healthy Kitchen Guide • September 05, 2026",
        gambar: "assets/berita/berita-resep-kue.jpg",
        captionGambar: "The warm caramel notes of natural coconut sugar add exceptional depth of flavor to wholesome homemade bakes.",
        judul: "Practical Tips for Swapping Refined Sugar with Coconut Sugar in Healthy Baking",
        ringkasan: "Want to bake healthier treats for your family or café menu? Here is your practical conversion guide for replacing white sugar with organic coconut sugar.",
        konten: [
            {
                tipe: "pembuka",
                teks: "Wholesome baking without sacrificing rich, indulgent flavor is easier than ever. CoSweet Organic Coconut Sugar Powder is the go-to companion for pastry chefs and home bakers looking to move away from refined white sugar."
            },
            {
                tipe: "subjudul",
                teks: "1. Effortless 1:1 Conversion Ratio"
            },
            {
                tipe: "paragraf",
                teks: "The best part? No complicated formulas needed! CoSweet crystalline coconut sugar matches the sweetness profile of standard granulated sugar, making it a simple <strong>1:1 swap (1 cup white sugar = 1 cup coconut sugar)</strong>."
            },
            {
                tipe: "subjudul",
                teks: "2. Warm Caramel &amp; Butterscotch Flavor Profile"
            },
            {
                tipe: "paragraf",
                teks: "Coconut sugar does not taste strongly of coconut—instead, it offers a deep, warm <em>brown sugar</em> and <em>butterscotch</em> aroma that pairs wonderfully with:"
            },
            {
                tipe: "list",
                items: [
                    "Fudgy Chocolate Brownies &amp; Soft Chocolate Chip Cookies",
                    "Banana Bread &amp; Spiced Carrot Cake",
                    "Apple Cinnamon Pie &amp; Whole-Grain Oatmeal Muffins",
                    "Wholesome Caramel Sauce for Pancakes &amp; Waffles"
                ]
            },
            {
                tipe: "subjudul",
                teks: "3. Watch Your Oven Temperature &amp; Caramelization"
            },
            {
                tipe: "paragraf",
                teks: "Because coconut sugar caramelizes at a slightly lower temperature than pure sucrose, keep these two pro tips in mind for golden, even bakes:"
            },
            {
                tipe: "grid-cards",
                cards: [
                    {
                        icon: "fa-temperature-arrow-down",
                        iconColor: "text-caramel",
                        judul: "Lower Oven Temp Slightly",
                        teks: "Reduce your oven temperature by 5°C–10°C (10°F–15°F) from standard recipes to ensure even baking without over-browning."
                    },
                    {
                        icon: "fa-droplet",
                        iconColor: "text-blue-500",
                        judul: "Locks in Moisture",
                        teks: "Coconut sugar retains moisture naturally, creating cookies with delightfully crisp edges and soft, chewy centers."
                    }
                ]
            },
            {
                tipe: "subjudul",
                teks: "4. Quick Recipe: Healthy Banana Muffins"
            },
            {
                tipe: "resep",
                judul: "Key Ingredients:",
                bahan: [
                    "3 ripe bananas (mashed)",
                    "100g CoSweet Coconut Sugar Powder",
                    "1 egg &amp; 60ml melted coconut oil",
                    "150g whole-wheat flour or oat flour",
                    "1 tsp ground cinnamon &amp; 1/2 tsp baking powder"
                ],
                catatan: "Bake at 175°C (350°F) for 20–25 minutes. Enjoy the irresistible warm caramel aroma straight from the oven!"
            }
        ]
    },
    {
        id: "berita-3",
        kategori: "Farmer Stories",
        tags: ["Farmers", "Heritage"],
        kategoriIcon: "fa-tree",
        tanggal: "28 Aug 2026",
        tanggalLengkap: "August 28, 2026",
        dateline: "Karanglewas",
        waktuBaca: "6 Min Read",
        penulis: "CoSweet Farmer Empowerment Team",
        inisialPenulis: "KB",
        keteranganPenulis: "Field Report from Karanglewas • August 28, 2026",
        gambar: "assets/berita/berita-penyadapan-nira.jpg",
        captionGambar: "Early morning across the lush coconut groves of Karanglewas, Banyumas, where pure blossom nectar is harvested at dawn.",
        judul: "Coconut Nectar Tapping in Karanglewas: Dedication &amp; Sweet Banyumas Heritage",
        ringkasan: "Step inside the daily life of traditional coconut sap tappers in Karanglewas, Banyumas—whose dedication is the heart of CoSweet's export-grade quality.",
        konten: [
            {
                tipe: "pembuka",
                teks: "As dawn breaks over the western slopes of Banyumas, Central Java, the quiet morning air of Karanglewas comes alive with the footsteps of skilled coconut sap tappers (<em>penderes</em>). Their craftsmanship is where every golden crystal of CoSweet begins."
            },
            {
                tipe: "subjudul",
                teks: "1. Climbing 15–20 Meters Twice a Day"
            },
            {
                tipe: "paragraf",
                teks: "Harvesting pure coconut blossom nectar requires remarkable stamina and precision. Every morning at dawn and again at dusk, farmers climb dozens of towering coconut palms with practiced agility and generations of local wisdom."
            },
            {
                tipe: "paragraf",
                teks: "Unopened coconut blossom buds are delicately sliced with a razor-sharp tapping knife, allowing crystal-clear sweet nectar to drip slowly into clean bamboo collection vessels (<em>pongkor</em>)."
            },
            {
                tipe: "subjudul",
                teks: "2. Hygienic &amp; 100% Sulfite-Free Innovation"
            },
            {
                tipe: "paragraf",
                teks: "Fresh coconut nectar naturally ferments quickly when exposed to ambient microbes. Historically, conventional producers relied on chemical sodium metabisulfite to halt fermentation."
            },
            {
                tipe: "highlight",
                judul: "The CoSweet Natural Standard:",
                teks: "CoSweet partner farmers are trained to use 100% botanical stabilizers—mangosteen rind extract, food-grade natural lime, and jackfruit wood sap—preserving fresh nectar pH naturally so the finished sugar is <strong>100% Organic &amp; Sulfite-Free</strong>."
            },
            {
                tipe: "subjudul",
                teks: "3. Gentle Evaporation into Golden Crystals"
            },
            {
                tipe: "paragraf",
                teks: "Collected nectar is finely filtered and gently simmered in wide open pans over clean biomass heat for 3–4 hours with continuous stirring until moisture evaporates into a thick, aromatic caramel."
            },
            {
                tipe: "paragraf",
                teks: "The pan is then lifted off the heat and hand-stirred briskly using traditional coconut shells until fine, fragrant golden crystals form. Finally, the crystals are mesh-sieved and hygienically dried to under 2% moisture content for export stability."
            },
            {
                tipe: "subjudul",
                teks: "4. Uplifting the Banyumas Farming Community"
            },
            {
                tipe: "paragraf",
                teks: "Founded by <strong>Elly Anggraeni in 2015</strong>, CoSweet operates on core <em>Fair Trade</em> values—offering fair, stable premium pricing, ongoing hygiene training, and welfare support for local coconut sap farmers across Karanglewas and Banyumas."
            }
        ]
    }
];

window.BERITA_DATA_BY_LANG = {
    id: BERITA_DATA,
    en: BERITA_DATA_EN
};
