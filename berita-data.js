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
        id: "berita-1",
        kategori: "Kesehatan",
        kategoriIcon: "fa-heart-pulse",
        tanggal: "10 Sep 2026",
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
        kategoriIcon: "fa-cake-candles",
        tanggal: "05 Sep 2026",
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
        kategoriIcon: "fa-tree",
        tanggal: "28 Agu 2026",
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
        id: "berita-1",
        kategori: "Health & Wellness",
        kategoriIcon: "fa-heart-pulse",
        tanggal: "10 Sep 2026",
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
        kategoriIcon: "fa-cake-candles",
        tanggal: "05 Sep 2026",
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
        kategoriIcon: "fa-tree",
        tanggal: "28 Aug 2026",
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
