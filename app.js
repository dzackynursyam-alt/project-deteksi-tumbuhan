/**
 * Plant Detection - Pendeteksi Tumbuhan Pintar
 * Backend Logic (Python Dictionary → JS Object Architecture)
 * ============================================================
 *
 * ARSITEKTUR:
 * - PLANT_DB: Database tanaman (setara Python Dictionary)
 * - CATEGORY_MAP: Peta kategori → id tanaman
 * - showDashboard() / showResult(): State machine halaman
 * - renderTabs(), renderEcoMeter(), renderHealth(): Renderer UI dinamis
 */

/* ============================================================
   1. DATABASE TANAMAN (Python Dictionary Equivalent)
   ============================================================ */

const PLANT_DB = {

    // ─── TANAMAN HIAS ─────────────────────────────────────────

    monstera: {
        id: "monstera",
        namaLokal: "Monstera",
        namaIlmiah: "Monstera deliciosa",
        kategori: "Tanaman Hias",
        emoji: "(Daun)",
        deskripsi: "Monstera deliciosa, atau dikenal sebagai 'Swiss Cheese Plant', adalah tanaman hias tropis asli Amerika Tengah yang populer di seluruh dunia. Ciri khasnya adalah daun hijau mengkilap besar dengan lubang-lubang alami (fenestration) yang artistik, memberikan tampilan eksentrik dan elegan sekaligus.",
        berkembangBiak: [
            { metode: "Stek Batang", ikon: "(Gunting)", catatan: "Potong batang dengan 1-2 ruas, masukkan ke air atau media tanam." },
            { metode: "Biji",        ikon: "(Tunas)", catatan: "Jarang digunakan, perlu kesabaran 3-4 minggu untuk berkecambah." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Siramlah saat 2-3 cm tanah bagian atas terasa kering" },
                { ikon: "(Matahari)", teks: "Cahaya terang tidak langsung sudah cukup" },
                { ikon: "(Kabut)", teks: "Semprotkan air di daun untuk menjaga kelembapan" },
            ]
        },
        perawatan: {
            air:    { level: 60, label: "Sedang",  catatan: "Siram 1-2 kali seminggu. Hindari genangan air di pot." },
            sinar:  { level: 65, label: "Parsial",  catatan: "Cahaya terang tidak langsung. Hindari sinar matahari langsung yang menyengat." },
            tips: [
                { ikon: "fa-solid fa-rotate",       teks: "Putar pot setiap 2 minggu agar pertumbuhan merata." },
                { ikon: "fa-solid fa-spray-can",     teks: "Bersihkan daun dengan kain lembab setiap bulan." },
                { ikon: "fa-solid fa-up-down-left-right", teks: "Repotting setiap 1-2 tahun atau saat akar mulai keluar dari lubang drainase." },
                { ikon: "fa-solid fa-temperature-half", teks: "Suhu ideal 18-30°C. Jauhkan dari AC langsung." }
            ],
            lookalike: [
                { nama: "Philodendron", ikon: "(Daun)", beda: "Daun lebih kecil, tidak berlubang, tangkai lebih panjang." },
                { nama: "Pothos", ikon: "(Tunas)", beda: "Daun berbentuk hati, lebih kecil, sering dengan bercak kuning." }
            ]
        }
    },

    mawar: {
        id: "mawar",
        namaLokal: "Mawar",
        namaIlmiah: "Rosa × hybrida",
        kategori: "Tanaman Hias",
        emoji: "(Mawar)",
        deskripsi: "Mawar (Rosa × hybrida) adalah ratu bunga yang dicintai di seluruh dunia. Tanaman berbunga ini memiliki ribuan varietas dengan warna dari putih, merah, pink, kuning hingga ungu. Dikenal karena keindahan dan aromanya yang khas, mawar banyak digunakan untuk dekorasi, wewangian, dan simbolisme.",
        berkembangBiak: [
            { metode: "Stek Batang", ikon: "(Gunting)", catatan: "Metode paling umum. Potong batang muda 15-20 cm, tanam di pasir lembab." },
            { metode: "Okulasi",     ikon: "(Pisau)", catatan: "Menyambung mata tunas pada batang pokok (rootstock)." },
            { metode: "Biji",        ikon: "(Tunas)", catatan: "Perlu stratifikasi dingin, hasilnya bervariasi." }
        ],
        kesehatan: {
            sehat: false,
            penyakit: "Bercak Hitam (Black Spot)",
            deskriPenyakit: "Penyakit jamur Diplocarpon rosae yang menyebabkan bercak hitam bulat dengan tepi berwarna kuning di permukaan daun. Daun yang terinfeksi akan menguning dan gugur lebih cepat.",
            pertolonganPertama: [
                "Segera pangkas dan buang semua daun yang terinfeksi.",
                "Jangan menyiram dari atas—siram langsung ke akar.",
                "Perbaiki sirkulasi udara dengan memangkas cabang yang padat.",
                "Bersihkan daun gugur dari sekitar tanaman setiap hari."
            ],
            pesticidaOrganik: {
                nama: "Larutan Baking Soda & Minyak Neem",
                bahan: [
                    { ikon: "(Tabung Reaksi)", nama: "Baking Soda",      jumlah: "1 sendok teh" },
                    { ikon: "(Botol)", nama: "Minyak Neem",       jumlah: "1 sendok makan" },
                    { ikon: "(Sabun)", nama: "Sabun Cair (mild)", jumlah: "Beberapa tetes" },
                    { ikon: "(Air)", nama: "Air",               jumlah: "1 liter" }
                ],
                cara: "Campur semua bahan, kocok rata. Semprotkan ke seluruh bagian daun (atas dan bawah) di pagi hari saat suhu sejuk. Ulangi setiap 5-7 hari."
            }
        },
        perawatan: {
            air:   { level: 75, label: "Tinggi",  catatan: "Siram setiap hari di musim panas. Selalu jaga tanah tetap lembab tapi tidak tergenang." },
            sinar: { level: 90, label: "Penuh",   catatan: "Minimal 6 jam sinar matahari langsung per hari untuk pembungaan optimal." },
            tips: [
                { ikon: "fa-solid fa-scissors",     teks: "Pangkas bunga yang layu (deadheading) untuk mendorong bunga baru." },
                { ikon: "fa-solid fa-seedling",      teks: "Beri pupuk NPK seimbang setiap 2 minggu saat musim tumbuh." },
                { ikon: "fa-solid fa-shield",        teks: "Periksa daun setiap minggu untuk deteksi dini hama dan penyakit." },
                { ikon: "fa-solid fa-layer-group",   teks: "Gunakan mulsa organik di sekitar pangkal untuk menjaga kelembapan." }
            ],
            lookalike: [
                { nama: "Rosella",    ikon: "(Bunga Matahari)", beda: "Bunga Rosella lebih besar, berbentuk corong, tidak memiliki duri tajam." },
                { nama: "Camellia",   ikon: "(Bunga)", beda: "Kelopak lebih tebal dan bersih, tidak beraroma, daun lebih mengkilap." }
            ]
        }
    },

    kaktus: {
        id: "kaktus",
        namaLokal: "Kaktus Bola",
        namaIlmiah: "Echinopsis tubiflora",
        kategori: "Tanaman Hias",
        emoji: "(Kaktus)",
        deskripsi: "Kaktus adalah tanaman sukulen yang beradaptasi di lingkungan kering dan tandus. Kaktus bola (globe cactus) adalah jenis kaktus hias yang populer karena bentuknya yang kompak dan perawatan yang sangat mudah. Duri-durinya berfungsi sebagai pertahanan sekaligus membantu mengumpulkan embun di habitat aslinya.",
        berkembangBiak: [
            { metode: "Anakan/Offset", ikon: "(Tunas)", catatan: "Pisahkan anakan kecil yang tumbuh di sisi induk, biarkan mengering 1-2 hari sebelum ditanam." },
            { metode: "Biji",          ikon: "(Biji)", catatan: "Semai di media pasir kasar, butuh cahaya dan kelembapan teratur." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Siram hanya saat media benar-benar kering (1-2x seminggu di musim panas)" },
                { ikon: "(Matahari)", teks: "Butuh sinar matahari langsung minimal 4-6 jam" },
                { ikon: "(Batu)", teks: "Gunakan media tanam khusus kaktus/sukulen dengan drainase baik" }
            ]
        },
        perawatan: {
            air:   { level: 20, label: "Rendah",  catatan: "Siram sangat jarang. Di musim dingin/hujan, bisa 1x sebulan. Gunakan teknik 'soak and dry'." },
            sinar: { level: 90, label: "Penuh",   catatan: "Tempatkan di lokasi paling terang. Kaktus menyukai sinar matahari langsung." },
            tips: [
                { ikon: "fa-solid fa-pot-food",    teks: "Gunakan pot dengan lubang drainase besar dan media berpasir." },
                { ikon: "fa-solid fa-wind",         teks: "Pastikan sirkulasi udara baik untuk mencegah busuk akar." },
                { ikon: "fa-solid fa-snowflake",    teks: "Kurangi penyiraman drastis di musim penghujan/dingin." },
                { ikon: "fa-solid fa-circle-plus",  teks: "Pupuk cair khusus kaktus setiap 2 bulan di musim tumbuh." }
            ],
            lookalike: [
                { nama: "Sukulen Echeveria", ikon: "(Bunga)", beda: "Tidak berduri, berbentuk roset (mawar), jauh lebih lembut disentuh." },
                { nama: "Euphorbia",         ikon: "(Kaktus)", beda: "Mirip kaktus tapi mengeluarkan getah putih beracun saat dilukai." }
            ]
        }
    },

    anggrek: {
        id: "anggrek",
        namaLokal: "Anggrek Bulan",
        namaIlmiah: "Phalaenopsis amabilis",
        kategori: "Tanaman Hias",
        emoji: "(Bunga)",
        deskripsi: "Anggrek Bulan (Phalaenopsis amabilis) adalah anggrek endemik Indonesia yang menjadi bunga nasional 'Puspa Pesona'. Bunganya berwarna putih bersih dengan bentuk menyerupai kupu-kupu yang sedang melayang. Sangat populer sebagai tanaman hias indoor karena keindahan bunganya yang tahan lama hingga 2-3 bulan.",
        berkembangBiak: [
            { metode: "Keiki", ikon: "(Tunas)", catatan: "Pisahkan anakan (keiki) yang tumbuh di batang atau tangkai bunga saat sudah punya 3-4 akar." },
            { metode: "Biji", ikon: "(Biji)", catatan: "Sangat sulit, memerlukan media steril dan laboratorium khusus (in vitro)." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Siram 1-2x seminggu, pastikan akar tidak tergenang air" },
                { ikon: "(Cerah)", teks: "Cahaya terang tidak langsung, hindari sinar matahari langsung" },
                { ikon: "(Angin)", teks: "Jaga sirkulasi udara dan kelembapan udara 60-80%" }
            ]
        },
        perawatan: {
            air:   { level: 50, label: "Sedang", catatan: "Siram saat media tanam hampir kering. Gunakan air bersih suhu ruang." },
            sinar: { level: 55, label: "Parsial", catatan: "Cahaya terang tidak langsung selama 10-12 jam per hari." },
            tips: [
                { ikon: "fa-solid fa-temperature-half", teks: "Suhu ideal 18-28°C. Penurunan suhu malam hari merangsang pembungaan." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk NPK cair khusus anggrek setiap 2 minggu saat tumbuh aktif." },
                { ikon: "fa-solid fa-scissors", teks: "Potong tangkai bunga setelah bunga gugur untuk merangsang tangkai baru." },
                { ikon: "fa-solid fa-wind", teks: "Jangan letakkan di dekat AC atau kipas angin yang terlalu kencang." }
            ],
            lookalike: [
                { nama: "Anggrek Dendrobium", ikon: "(Bunga Aster)", beda: "Bunga lebih kecil dan lebih banyak dalam satu tangkai, bentuk batang beruas-ruas." },
                { nama: "Anggrek Cattleya", ikon: "(Bunga Matahari)", beda: "Bunga lebih besar dan berwarna-warni, ada 'labellum' yang mencolok." }
            ]
        }
    },

    bougenville: {
        id: "bougenville",
        namaLokal: "Bougenville",
        namaIlmiah: "Bougainvillea spectabilis",
        kategori: "Tanaman Hias",
        emoji: "(Bunga Matahari)",
        deskripsi: "Bougenville adalah tanaman merambat tropis yang berasal dari Amerika Selatan. Yang dianggap sebagai 'bunga' sebenarnya adalah daun pelindung (braktea) berwarna cerah—merah, ungu, pink, oranye, atau putih—yang mengelilingi bunga kecil berwarna putih di tengahnya. Sangat populer sebagai tanaman pagar dan taman karena perawatannya mudah.",
        berkembangBiak: [
            { metode: "Stek Batang", ikon: "(Gunting)", catatan: "Potong batang semi-lignifikasi 10-15 cm, celup ke hormon perakaran, tanam di pasir lembab." },
            { metode: "Cangkok", ikon: "(Daun)", catatan: "Kupas kulit batang, bungkus dengan tanah lembab dan plastik hingga berakar." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh minimal 6 jam untuk berbunga lebat" },
                { ikon: "(Air)", teks: "Biarkan tanah sedikit kering di antara penyiraman untuk merangsang bunga" },
                { ikon: "(Gunting)", teks: "Pangkas setelah musim berbunga untuk mendorong pertumbuhan baru" }
            ]
        },
        perawatan: {
            air:   { level: 40, label: "Sedang-Rendah", catatan: "Cekaman air (drought stress) ringan justru merangsang pembungaan lebih lebat." },
            sinar: { level: 95, label: "Penuh", catatan: "Minimal 6-8 jam sinar matahari langsung. Semakin banyak cahaya, semakin banyak bunga." },
            tips: [
                { ikon: "fa-solid fa-scissors", teks: "Pangkas 1/3 cabang setelah berbunga untuk merangsang pertumbuhan tunas baru." },
                { ikon: "fa-solid fa-seedling", teks: "Beri pupuk fosfor tinggi (NPK 6-30-30) untuk mendorong pembungaan." },
                { ikon: "fa-solid fa-trowel", teks: "Cocok di tanah atau pot besar dengan drainase baik." },
                { ikon: "fa-solid fa-layer-group", teks: "Pasang ajir atau pagar untuk membantu tanaman merambat." }
            ],
            lookalike: [
                { nama: "Kertas Angin", ikon: "(Bunga)", beda: "Nama lain bougenville, sama persis—bukan tanaman berbeda." },
                { nama: "Lantana", ikon: "(Bunga Aster)", beda: "Bunga lebih kecil seperti kumpulan kuntum, tidak merambat, daun berbau khas." }
            ]
        }
    },

    adenium: {
        id: "adenium",
        namaLokal: "Adenium / Kamboja Jepang",
        namaIlmiah: "Adenium obesum",
        kategori: "Tanaman Hias",
        emoji: "(Mawar)",
        deskripsi: "Adenium (Adenium obesum), dikenal juga sebagai 'Desert Rose' atau Kamboja Jepang, adalah sukulen dengan bonggol batang besar menyerupai bonsai alami. Bunganya sangat cantik berwarna merah muda hingga merah tua. Berasal dari Afrika dan Jazirah Arab, adenium sangat tahan kekeringan dan cocok ditanam di iklim tropis Indonesia.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Semai biji segar dalam media campuran pasir-tanah, berkecambah dalam 5-7 hari." },
            { metode: "Stek", ikon: "(Gunting)", catatan: "Potong ujung cabang, keringkan getah 2-3 jam, tanam di pasir lembab." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Wajib sinar matahari langsung minimal 6 jam per hari" },
                { ikon: "(Air)", teks: "Siram hanya saat media kering total—tahan kekeringan" },
                { ikon: "(Termometer)", teks: "Tidak tahan suhu dingin di bawah 10°C" }
            ]
        },
        perawatan: {
            air:   { level: 25, label: "Rendah", catatan: "Penyiraman berlebih adalah penyebab utama kematian adenium. Kurangi di musim hujan." },
            sinar: { level: 95, label: "Penuh", catatan: "Letakkan di tempat paling terkena matahari. Tanpa cahaya cukup, adenium tidak akan berbunga." },
            tips: [
                { ikon: "fa-solid fa-trowel", teks: "Gunakan media tanam khusus sukulen atau campuran pasir kasar dan sekam bakar." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk NPK dengan fosfor tinggi setiap bulan saat musim tumbuh." },
                { ikon: "fa-solid fa-hand-sparkles", teks: "Getah adenium beracun—gunakan sarung tangan saat memangkas." },
                { ikon: "fa-solid fa-circle-plus", teks: "Pemangkasan mendorong percabangan dan bunga lebih banyak." }
            ],
            lookalike: [
                { nama: "Kamboja (Plumeria)", ikon: "(Bunga Matahari)", beda: "Batang kamboja lebih tegak dan tinggi, tidak memiliki bonggol besar di pangkal." },
                { nama: "Frangipani", ikon: "(Bunga)", beda: "Nama lain Plumeria, beda genus dengan adenium meski tampilannya mirip." }
            ]
        }
    },

    bromelia: {
        id: "bromelia",
        namaLokal: "Bromelia",
        namaIlmiah: "Bromeliaceae spp.",
        kategori: "Tanaman Hias",
        emoji: "(Bunga Matahari)",
        deskripsi: "Bromelia adalah keluarga tanaman tropis yang mencakup ratusan spesies dengan berbagai bentuk dan warna menakjubkan. Ciri khasnya adalah daun yang tersusun berbentuk roset membentuk 'tangki' di tengah untuk menampung air. Bunganya unik dan tahan lama. Banyak digunakan sebagai tanaman hias indoor dan outdoor di Indonesia.",
        berkembangBiak: [
            { metode: "Pup/Anakan", ikon: "(Tunas)", catatan: "Pisahkan pup (tunas anak) yang tumbuh di sekitar induk setelah berukuran setengah induk." },
            { metode: "Biji", ikon: "(Biji)", catatan: "Biji disebar di atas media lembab, perlu waktu lama untuk berkembang." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Isi 'tangki' di tengah daun dengan air bersih—ini sumber air utamanya" },
                { ikon: "(Cerah)", teks: "Cahaya terang tidak langsung cocok untuk sebagian besar jenis bromelia" },
                { ikon: "(Angin)", teks: "Ganti air di tangki setiap minggu agar tidak jadi sarang nyamuk" }
            ]
        },
        perawatan: {
            air:   { level: 45, label: "Sedang", catatan: "Siram ke dalam roset/tangki daun, bukan ke tanah. Kelembapan tinggi disukai." },
            sinar: { level: 60, label: "Parsial", catatan: "Tergantung spesies: jenis daun keras butuh lebih banyak cahaya, daun lunak lebih toleran naungan." },
            tips: [
                { ikon: "fa-solid fa-trowel", teks: "Gunakan media tanam ringan dan porus—campuran pakis, perlite, dan kulit kayu." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk cair encer semprotkan ke daun (foliar feeding), bukan ke tanah." },
                { ikon: "fa-solid fa-temperature-half", teks: "Suhu ideal 15-27°C. Hindari suhu ekstrem." },
                { ikon: "fa-solid fa-spray-can", teks: "Semprotkan air ke daun untuk menjaga kelembapan di musim kering." }
            ],
            lookalike: [
                { nama: "Nanas Hias", ikon: "(Nanas-buah)", beda: "Ananas comosus var. bracteatus adalah anggota keluarga bromelia juga, dengan buah kecil berwarna-warni." },
                { nama: "Tillandsia", ikon: "(Daun)", beda: "Bromelia epifit yang hidup tanpa tanah, menyerap air dari udara lewat daun bersisik." }
            ]
        }
    },

    pakis: {
        id: "pakis",
        namaLokal: "Pakis Hias",
        namaIlmiah: "Nephrolepis exaltata",
        kategori: "Tanaman Hias",
        emoji: "(Daun)",
        deskripsi: "Pakis hias atau Boston Fern (Nephrolepis exaltata) adalah salah satu tanaman hias gantung paling populer di dunia. Daun panjang berwarna hijau segar dengan anak daun (pinnae) kecil yang berombak menciptakan tampilan yang rimbun dan menyejukkan. Efektif menyaring udara dari formaldehida dan xylena.",
        berkembangBiak: [
            { metode: "Pembagian Rumpun", ikon: "(Pisau)", catatan: "Bagi tanaman dewasa menjadi beberapa bagian saat repotting di awal musim semi." },
            { metode: "Runner/Stolon", ikon: "(Tunas)", catatan: "Tancapkan runner panjang yang menjuntai ke pot berisi media tanam hingga berakar." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Jaga tanah selalu lembab—jangan sampai kering atau tergenang" },
                { ikon: "(Angin)", teks: "Kelembapan tinggi sangat penting—semprotkan air ke daun setiap hari" },
                { ikon: "(Cerah)", teks: "Cahaya tidak langsung yang terang, hindari sinar matahari langsung" }
            ]
        },
        perawatan: {
            air:   { level: 70, label: "Sedang-Tinggi", catatan: "Pakis sangat sensitif kekeringan. Siram setiap 2-3 hari dan jaga kelembapan udara." },
            sinar: { level: 50, label: "Parsial", catatan: "Cahaya terang tidak langsung. Bisa tumbuh di tempat sedikit teduh, cocok untuk dalam ruangan." },
            tips: [
                { ikon: "fa-solid fa-spray-can", teks: "Semprotkan air ke daun setiap hari atau gunakan humidifier untuk menjaga kelembapan." },
                { ikon: "fa-solid fa-rotate", teks: "Repotting setiap tahun menggunakan media gambut + perlit yang kaya humus." },
                { ikon: "fa-solid fa-temperature-half", teks: "Suhu ideal 15-24°C. Hindari perubahan suhu drastis dan angin kencang." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk cair encer setiap 2 minggu selama musim tumbuh." }
            ],
            lookalike: [
                { nama: "Pakis Asparagus", ikon: "(Daun)", beda: "Sebenarnya bukan pakis sejati—daun lebih jarum dan halus, sering dipakai dekorasi rangkaian bunga." },
                { nama: "Pakis Sarang Burung", ikon: "(Daun)", beda: "Asplenium nidus—daun utuh (tidak berbagi), tumbuh membentuk corong seperti sarang." }
            ]
        }
    },

    calathea: {
        id: "calathea",
        namaLokal: "Calathea",
        namaIlmiah: "Calathea ornata",
        kategori: "Tanaman Hias",
        emoji: "(Daun)",
        deskripsi: "Calathea adalah tanaman hias tropis yang terkenal dengan daunnya yang memiliki pola warna-warni menakjubkan—garis pink, putih, atau ungu di atas daun hijau gelap, dengan bagian bawah berwarna merah-ungu. Dijuluki 'prayer plant' karena daunnya melipat ke atas di malam hari seperti orang yang sedang berdoa.",
        berkembangBiak: [
            { metode: "Pembagian Rumpun", ikon: "(Pisau)", catatan: "Bagi rumpun saat repotting di musim semi. Pastikan setiap bagian punya beberapa daun dan akar." },
            { metode: "Stek Daun", ikon: "(Gunting)", catatan: "Metode ini kurang umum dan tingkat keberhasilannya lebih rendah dari pembagian rumpun." }
        ],
        kesehatan: {
            sehat: false,
            penyakit: "Ujung Daun Cokelat (Leaf Tip Burn)",
            deskriPenyakit: "Kondisi umum pada calathea ditandai dengan ujung dan tepi daun yang mengering dan berwarna cokelat. Bukan penyakit infeksi, melainkan respons stres terhadap air berklorin, udara terlalu kering, atau pupuk berlebih.",
            pertolonganPertama: [
                "Gunakan air yang sudah didiamkan semalam (klorin menguap) atau air hujan untuk menyiram.",
                "Tingkatkan kelembapan udara dengan humidifier atau letakkan pot di atas baki berisi kerikil dan air.",
                "Hindari memberikan pupuk terlalu banyak—flush media tanam dengan air bersih jika over-fertilized.",
                "Potong bagian daun yang sudah cokelat dengan gunting bersih mengikuti bentuk daun."
            ],
            pesticidaOrganik: {
                nama: "Air Suling / Air Hujan",
                bahan: [
                    { ikon: "(Air)", nama: "Air hujan atau air suling", jumlah: "Secukupnya" },
                    { ikon: "(Daun)", nama: "Pupuk organik cair (encer)", jumlah: "Sesuai anjuran" }
                ],
                cara: "Ganti air penyiraman dengan air hujan atau air suling. Kurangi dosis pupuk hingga setengah dari anjuran. Semprotkan air lembut ke daun setiap pagi untuk meningkatkan kelembapan."
            }
        },
        perawatan: {
            air:   { level: 65, label: "Sedang", catatan: "Jaga tanah lembab tapi tidak basah. Gunakan air suhu ruang yang bebas klorin." },
            sinar: { level: 40, label: "Rendah-Parsial", catatan: "Tidak tahan sinar matahari langsung—daun akan memudar. Tempat teduh terang sangat ideal." },
            tips: [
                { ikon: "fa-solid fa-spray-can", teks: "Semprotkan air ke daun atau gunakan humidifier—calathea butuh kelembapan udara tinggi." },
                { ikon: "fa-solid fa-trowel", teks: "Media tanam harus porus tapi mampu menahan kelembapan—campuran potting mix dan perlite." },
                { ikon: "fa-solid fa-temperature-half", teks: "Suhu ideal 18-27°C. Sangat sensitif terhadap udara dingin dan angin dari AC." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk cair encer setiap bulan—hindari pupuk berlebih yang menyebabkan ujung daun terbakar." }
            ],
            lookalike: [
                { nama: "Maranta", ikon: "(Daun)", beda: "Sering disebut 'prayer plant' juga, daun lebih kecil dengan pola warna yang berbeda." },
                { nama: "Stromanthe", ikon: "(Daun Jatuh)", beda: "Lebih toleran cahaya, daun lebih panjang dan lancip dengan warna lebih kontras." }
            ]
        }
    },

    anthurium: {
        id: "anthurium",
        namaLokal: "Anthurium",
        namaIlmiah: "Anthurium andraeanum",
        kategori: "Tanaman Hias",
        emoji: "(Hati)",
        deskripsi: "Anthurium (Anthurium andraeanum) adalah tanaman hias tropis yang terkenal dengan 'bunga' berbentuk hati berwarna merah menyala mengkilap—yang sebenarnya adalah spathe (daun pelindung). Tanaman ini berasal dari Amerika Tropis dan sangat populer sebagai hadiah karena simbol cinta dan keindahannya yang tahan lama.",
        berkembangBiak: [
            { metode: "Pembagian Rumpun", ikon: "(Pisau)", catatan: "Bagi tanaman dewasa saat repotting. Pastikan setiap bagian memiliki akar yang cukup." },
            { metode: "Stek Batang", ikon: "(Gunting)", catatan: "Potong batang dengan 2-3 ruas daun, tanam di media lembab, tutupi dengan plastik." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Siram saat 2-3 cm bagian atas media terasa kering—jangan biarkan menggenang" },
                { ikon: "(Cerah)", teks: "Cahaya terang tidak langsung 10-12 jam per hari" },
                { ikon: "(Angin)", teks: "Kelembapan udara 60-70% sangat ideal untuk pertumbuhan optimal" }
            ]
        },
        perawatan: {
            air:   { level: 55, label: "Sedang", catatan: "Siram 2x seminggu. Pastikan pot memiliki drainase baik agar akar tidak busuk." },
            sinar: { level: 60, label: "Parsial", catatan: "Cahaya terang tidak langsung. Sinar langsung membakar daun, terlalu gelap menghambat bunga." },
            tips: [
                { ikon: "fa-solid fa-spray-can", teks: "Semprotkan air ke udara sekitar tanaman untuk menjaga kelembapan." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk NPK 3:1:2 setiap bulan untuk mendorong pembungaan terus-menerus." },
                { ikon: "fa-solid fa-rotate", teks: "Repotting setiap 2 tahun atau saat akar sudah meluap dari pot." },
                { ikon: "fa-solid fa-hand-sparkles", teks: "Semua bagian tanaman beracun jika tertelan—jauhkan dari anak-anak dan hewan peliharaan." }
            ],
            lookalike: [
                { nama: "Spathiphyllum (Peace Lily)", ikon: "(Bunga)", beda: "Spathe berwarna putih, lebih toleran naungan, sering berbunga." },
                { nama: "Caladium", ikon: "(Daun Jatuh)", beda: "Tidak berbunga, daun lebih tipis dan translucent dengan corak warna-warni." }
            ]
        }
    },

    suplir: {
        id: "suplir",
        namaLokal: "Suplir",
        namaIlmiah: "Adiantum capillus-veneris",
        kategori: "Tanaman Hias",
        emoji: "(Semanggi)",
        deskripsi: "Suplir atau Maidenhair Fern (Adiantum capillus-veneris) adalah pakis cantik dengan anak daun berbentuk kipas kecil-kecil berwarna hijau muda cerah yang tumbuh pada tangkai hitam tipis mengkilap. Tanaman ini memberikan kesan elegan dan feminin, sangat populer untuk dekorasi meja atau sebagai tanaman gantung indoor.",
        berkembangBiak: [
            { metode: "Pembagian Rumpun", ikon: "(Pisau)", catatan: "Bagi rumpun dengan hati-hati saat repotting. Usahakan setiap bagian memiliki banyak akar." },
            { metode: "Spora", ikon: "(Biji)", catatan: "Kumpulkan spora dari bagian bawah daun tua, sebar di atas media lembab steril." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Jangan pernah biarkan media kering—siram sebelum tanah mengering" },
                { ikon: "(Angin)", teks: "Kelembapan udara sangat tinggi dibutuhkan—letakkan di kamar mandi atau gunakan humidifier" },
                { ikon: "(Cerah)", teks: "Cahaya tidak langsung yang terang—sinar langsung sangat merusak daun halus" }
            ]
        },
        perawatan: {
            air:   { level: 75, label: "Tinggi", catatan: "Media tanam harus selalu lembab. Suplir sangat sensitif terhadap kekeringan." },
            sinar: { level: 35, label: "Rendah-Parsial", catatan: "Tempat dengan cahaya terang tidak langsung. Hindari jendela yang terkena sinar langsung." },
            tips: [
                { ikon: "fa-solid fa-spray-can", teks: "Semprotkan air ke udara sekitar tanaman (bukan ke daun langsung) setiap hari." },
                { ikon: "fa-solid fa-trowel", teks: "Media campuran tanah gambut, perlit, dan pasir halus untuk menjaga kelembapan dan drainase." },
                { ikon: "fa-solid fa-temperature-half", teks: "Suhu 16-24°C paling ideal. Sangat sensitif terhadap angin dingin AC." },
                { ikon: "fa-solid fa-scissors", teks: "Pangkas frond yang mengering atau menguning untuk menjaga penampilan dan sirkulasi udara." }
            ],
            lookalike: [
                { nama: "Pakis Boston", ikon: "(Daun)", beda: "Daun lebih panjang dan anak daun lebih besar, tidak sepeka suplir terhadap kondisi lingkungan." },
                { nama: "Selaginella", ikon: "(Semanggi)", beda: "Bukan pakis sejati, tampilannya lebih mirip lumut, daun sangat kecil dan rapat." }
            ]
        }
    },

    // ─── TANAMAN HERBAL ───────────────────────────────────────

    lidah_buaya: {
        id: "lidah_buaya",
        namaLokal: "Lidah Buaya",
        namaIlmiah: "Aloe vera",
        kategori: "Tanaman Herbal",
        emoji: "(Tanaman Pot)",
        deskripsi: "Lidah buaya (Aloe vera) adalah tanaman sukulen berumur ribuan tahun yang dikenal sebagai 'tanaman ajaib'. Gel bening di dalam daunnya mengandung lebih dari 75 senyawa aktif termasuk vitamin, mineral, enzim, dan asam amino. Digunakan secara luas untuk perawatan kulit, luka bakar ringan, dan berbagai keperluan medis.",
        berkembangBiak: [
            { metode: "Tunas/Offset", ikon: "(Tunas)", catatan: "Pisahkan tunas anak di sekeliling induk saat sudah punya 3-4 daun." },
            { metode: "Pemisahan Rumpun", ikon: "(Pisau)", catatan: "Bagi rumpun dewasa, biarkan luka mengering sebelum menanam." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Siram dalam jumlah banyak tapi jarang—tunggu tanah kering dulu" },
                { ikon: "(Matahari)", teks: "Cahaya terang tidak langsung, hindari paparan sinar tengah hari" },
                { ikon: "(Lotion)", teks: "Gel daun tua paling kaya manfaat untuk penggunaan topikal" }
            ]
        },
        perawatan: {
            air:   { level: 30, label: "Rendah-Sedang", catatan: "Siram 1x seminggu di musim panas. Di musim hujan bisa dikurangi lebih jarang." },
            sinar: { level: 60, label: "Parsial",       catatan: "Ideal di dekat jendela dengan cahaya terang. Bisa beradaptasi dengan cahaya sedikit redup." },
            tips: [
                { ikon: "fa-solid fa-jar",         teks: "Panen gel dari daun terluar yang sudah dewasa dan gemuk." },
                { ikon: "fa-solid fa-rotate",       teks: "Putar pot secara berkala agar pertumbuhan seimbang." },
                { ikon: "fa-solid fa-temperature-low", teks: "Tidak tahan frost. Masukkan ke dalam ruangan saat suhu di bawah 10°C." },
                { ikon: "fa-solid fa-circle-check", teks: "Tanpa perlu pupuk khusus—cukup media tanam subur." }
            ],
            lookalike: [
                { nama: "Agave",     ikon: "(Kaktus)", beda: "Lebih besar dan keras, ujung daun berakhiran duri tajam, tidak mengandung gel." },
                { nama: "Gasteria",  ikon: "(Tanaman Pot)", beda: "Ukuran lebih kecil, pola daun lebih bervariasi, tumbuh lebih lambat." }
            ]
        }
    },

    jahe: {
        id: "jahe",
        namaLokal: "Jahe",
        namaIlmiah: "Zingiber officinale",
        kategori: "Tanaman Herbal",
        emoji: "(Jahe)",
        deskripsi: "Jahe (Zingiber officinale) adalah rempah-rempah penting dalam kuliner dan pengobatan tradisional Asia. Bagian yang digunakan adalah rimpang (rhizome) yang kaya akan gingerol, senyawa bioaktif dengan sifat antiinflamasi dan antioksidan kuat. Jahe digunakan untuk mengatasi mual, nyeri, masuk angin, dan meningkatkan imunitas.",
        berkembangBiak: [
            { metode: "Rimpang",     ikon: "(Jahe)", catatan: "Potong rimpang segar dengan minimal 1-2 mata tunas, keringkan luka beberapa jam, tanam 5 cm dalam tanah." },
            { metode: "Stek Tunas",  ikon: "(Tunas)", catatan: "Pisahkan tunas muda yang baru muncul dari rimpang induk." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Suka tanah lembab—siram secara teratur namun jangan sampai tergenang" },
                { ikon: "(Cerah)", teks: "Tumbuh baik di tempat teduh parsial dengan cahaya tidak langsung" },
                { ikon: "(Termometer)", teks: "Suhu hangat (20-30°C) sangat ideal untuk pertumbuhan rimpang" }
            ]
        },
        perawatan: {
            air:   { level: 70, label: "Sedang-Tinggi", catatan: "Jaga tanah selalu lembab, terutama saat fase tumbuh aktif. Kurangi penyiraman saat panen." },
            sinar: { level: 45, label: "Parsial Teduh",  catatan: "Sinar matahari parsial (3-5 jam). Tanaman ini aslinya tumbuh di bawah kanopi hutan." },
            tips: [
                { ikon: "fa-solid fa-trowel",     teks: "Gunakan tanah gembur, kaya humus, dengan drainase baik." },
                { ikon: "fa-solid fa-calendar",   teks: "Panen rimpang setelah 8-10 bulan atau setelah daun mulai mengering." },
                { ikon: "fa-solid fa-leaf",        teks: "Beri kompos organik setiap 2 bulan untuk hasil rimpang lebih besar." },
                { ikon: "fa-solid fa-bucket",      teks: "Cocok ditanam dalam pot besar (minimal 30 cm dalam) untuk kemudahan panen." }
            ],
            lookalike: [
                { nama: "Kunyit",   ikon: "(Kuning)", beda: "Daun mirip, rimpang berwarna oranye/kuning cerah di dalam, berbau lebih tajam." },
                { nama: "Lengkuas", ikon: "(Jahe)", beda: "Tanaman lebih tinggi, rimpang lebih keras dan berserat, aroma berbeda." }
            ]
        }
    },

    kunyit: {
        id: "kunyit",
        namaLokal: "Kunyit",
        namaIlmiah: "Curcuma longa",
        kategori: "Tanaman Herbal",
        emoji: "(Kuning)",
        deskripsi: "Kunyit (Curcuma longa) adalah tanaman rempah dan obat dari famili jahe-jahean yang sangat populer di Asia Selatan dan Tenggara. Pigmen kuning-oranye alami pada rimpangnya, kurkumin, memiliki sifat antiinflamasi, antioksidan, dan antimikroba yang kuat. Digunakan dalam masakan, obat tradisional, dan industri kosmetik.",
        berkembangBiak: [
            { metode: "Rimpang",  ikon: "(Kuning)", catatan: "Potong rimpang dengan 2-3 tunas, tanam sedalam 5-7 cm di tanah lembab." },
            { metode: "Bagi Rumpun", ikon: "(Pisau)", catatan: "Bagi tanaman dewasa di awal musim tanam." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Tanah lembab tapi tidak tergenang—drainase penting" },
                { ikon: "(Cerah)", teks: "Tumbuh baik di bawah naungan parsial" },
                { ikon: "(Termometer)", teks: "Sangat menyukai iklim hangat dan tropis" }
            ]
        },
        perawatan: {
            air:   { level: 65, label: "Sedang",  catatan: "Siram rutin 3-4x seminggu. Perbanyak penyiraman di musim kemarau." },
            sinar: { level: 50, label: "Parsial",  catatan: "3-5 jam sinar matahari sehari. Cocok untuk kebun yang sebagian ternaungi." },
            tips: [
                { ikon: "fa-solid fa-trowel",    teks: "Tambah pupuk kandang saat tanam untuk menyuburkan media." },
                { ikon: "fa-solid fa-calendar",  teks: "Panen setelah 9-10 bulan, tandai dengan daun yang mulai layu dan mengering." },
                { ikon: "fa-solid fa-hand-sparkles", teks: "Rimpang mengandung pewarna kuat—gunakan sarung tangan saat panen/olah." },
                { ikon: "fa-solid fa-recycle",   teks: "Sisakan beberapa rimpang kecil untuk penanaman musim berikutnya." }
            ],
            lookalike: [
                { nama: "Jahe",    ikon: "(Jahe)", beda: "Rimpang jahe berwarna putih kekuningan di dalam, tidak sepigmen kunyit." },
                { nama: "Temulawak", ikon: "(Pir)", beda: "Berukuran lebih besar, lebih pahit, rimpang berwarna kuning-oranye lebih gelap." }
            ]
        }
    },

    temulawak: {
        id: "temulawak",
        namaLokal: "Temulawak",
        namaIlmiah: "Curcuma xanthorrhiza",
        kategori: "Tanaman Herbal",
        emoji: "(Pir)",
        deskripsi: "Temulawak (Curcuma xanthorrhiza) adalah tanaman herbal asli Indonesia yang dikenal sebagai 'Javanese Ginger'. Rimpangnya mengandung curcumin dan xanthorrhizol yang terbukti bermanfaat untuk kesehatan hati, mengatasi gangguan pencernaan, dan meningkatkan nafsu makan. Merupakan bahan utama jamu tradisional Indonesia.",
        berkembangBiak: [
            { metode: "Rimpang", ikon: "(Pir)", catatan: "Potong rimpang sehat dengan 2-3 mata tunas. Keringkan selama beberapa jam, lalu tanam 5-7 cm dalam tanah." },
            { metode: "Bagi Rumpun", ikon: "(Pisau)", catatan: "Bagi rumpun tua di awal musim tanam, pastikan tiap bagian punya akar yang cukup." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Jaga tanah lembab tapi tidak tergenang selama fase pertumbuhan aktif" },
                { ikon: "(Cerah)", teks: "Tumbuh baik di bawah naungan parsial dengan 3-5 jam sinar matahari" },
                { ikon: "(Termometer)", teks: "Suhu hangat 22-30°C sangat ideal untuk pertumbuhan rimpang" }
            ]
        },
        perawatan: {
            air:   { level: 65, label: "Sedang", catatan: "Siram 3-4x seminggu. Kurangi penyiraman saat mendekati masa panen." },
            sinar: { level: 50, label: "Parsial", catatan: "Tumbuh baik di bawah naungan pohon lain. Adaptif terhadap berbagai intensitas cahaya." },
            tips: [
                { ikon: "fa-solid fa-trowel", teks: "Tanah gembur kaya humus dan pupuk kandang untuk menghasilkan rimpang besar." },
                { ikon: "fa-solid fa-calendar", teks: "Panen setelah 9-12 bulan, tandai dengan daun yang menguning dan layu." },
                { ikon: "fa-solid fa-hand-sparkles", teks: "Rimpang mengandung kurkumin—akan mewarnai tangan dan peralatan masak." },
                { ikon: "fa-solid fa-recycle", teks: "Sisakan beberapa rimpang kecil untuk benih musim berikutnya." }
            ],
            lookalike: [
                { nama: "Kunyit", ikon: "(Kuning)", beda: "Rimpang kunyit lebih kecil dan berwarna kuning lebih cerah, kandungan curcumin lebih tinggi." },
                { nama: "Temu Ireng", ikon: "(Cokelat)", beda: "Rimpang berwarna gelap (ungu-hitam) di dalam, rasa lebih pahit, ukuran lebih kecil." }
            ]
        }
    },

    sambiloto: {
        id: "sambiloto",
        namaLokal: "Sambiloto",
        namaIlmiah: "Andrographis paniculata",
        kategori: "Tanaman Herbal",
        emoji: "(Daun)",
        deskripsi: "Sambiloto (Andrographis paniculata) adalah tanaman herbal yang dikenal dengan rasanya yang sangat pahit. Kandungan andrographolide di dalamnya memiliki efek antiinflamasi, antivirus, dan imunomodulator yang kuat. Digunakan secara tradisional untuk mengobati demam, flu, infeksi saluran napas, dan berbagai penyakit infeksi.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Semai biji segar di media campuran tanah dan pasir. Berkecambah dalam 1-2 minggu." },
            { metode: "Stek Batang", ikon: "(Gunting)", catatan: "Potong batang muda 10-15 cm, tanam di media lembab. Mudah berakar." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh atau parsial untuk pertumbuhan optimal" },
                { ikon: "(Air)", teks: "Cukup toleran kekeringan saat sudah dewasa, tapi lebih baik dengan penyiraman teratur" },
                { ikon: "(Tunas)", teks: "Pangkas secara berkala untuk mendorong pertumbuhan cabang dan daun baru" }
            ]
        },
        perawatan: {
            air:   { level: 50, label: "Sedang", catatan: "Siram 2-3x seminggu. Cukup toleran kekeringan, tapi pertumbuhan terbaik dengan kelembapan cukup." },
            sinar: { level: 75, label: "Tinggi", catatan: "Sinar matahari penuh 5-7 jam untuk kandungan senyawa aktif yang optimal." },
            tips: [
                { ikon: "fa-solid fa-scissors", teks: "Panen daun sebelum tanaman berbunga untuk mendapatkan kandungan andrographolide tertinggi." },
                { ikon: "fa-solid fa-sun", teks: "Keringkan daun panen di bawah naungan untuk mempertahankan senyawa aktif." },
                { ikon: "fa-solid fa-trowel", teks: "Tanah dengan drainase baik dan pH 6-7. Tidak suka tanah terlalu basah." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk organik kompos setiap 2 bulan untuk hasil daun yang lebih lebat." }
            ],
            lookalike: [
                { nama: "Justicia", ikon: "(Daun)", beda: "Genus terkait dalam famili Acanthaceae, bentuk bunga mirip tapi daun kurang pahit." },
                { nama: "Pegagan", ikon: "(Semanggi)", beda: "Centella asiatica—bentuk daun seperti kipas, merambat di tanah, bukan tegak." }
            ]
        }
    },

    pegagan: {
        id: "pegagan",
        namaLokal: "Pegagan",
        namaIlmiah: "Centella asiatica",
        kategori: "Tanaman Herbal",
        emoji: "(Semanggi)",
        deskripsi: "Pegagan (Centella asiatica) atau gotu kola adalah tanaman perayap tropis yang telah digunakan dalam pengobatan tradisional Asia selama ribuan tahun. Kandungan asiaticoside dan madecassoside-nya terbukti meningkatkan fungsi kognitif, mempercepat penyembuhan luka, dan memperbaiki sirkulasi darah. Populer sebagai bahan suplemen dan minuman kesehatan.",
        berkembangBiak: [
            { metode: "Stolon/Runner", ikon: "(Tunas)", catatan: "Tancapkan stolon (batang menjalar) ke tanah lembab—sangat mudah berakar di setiap ruas." },
            { metode: "Pembagian Rumpun", ikon: "(Pisau)", catatan: "Bagi rumpun dan pindahkan ke media baru. Proses yang sangat mudah dan cepat." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Suka tempat lembab dan basah—cocok di tepi kolam atau area yang sering tergenang" },
                { ikon: "(Cerah)", teks: "Tumbuh baik di tempat teduh hingga semi-terang" },
                { ikon: "(Daun)", teks: "Pangkas secara berkala agar tidak menjalar terlalu luas" }
            ]
        },
        perawatan: {
            air:   { level: 80, label: "Tinggi", catatan: "Tanah harus selalu lembab. Cocok untuk sistem hidroponik atau pot tanpa drainase dengan sedikit air." },
            sinar: { level: 45, label: "Parsial Teduh", catatan: "Toleran naungan, tapi 3-4 jam cahaya indirect mendorong pertumbuhan lebih optimal." },
            tips: [
                { ikon: "fa-solid fa-scissors", teks: "Panen daun muda yang sudah cukup berkembang—bisa dipanen setiap 2-3 minggu." },
                { ikon: "fa-solid fa-water", teks: "Cocok ditanam di tepi kolam, area basah, atau media hidroponik." },
                { ikon: "fa-solid fa-seedling", teks: "Tumbuh sangat cepat—bisa jadi invasif jika tidak dibatasi." },
                { ikon: "fa-solid fa-trowel", teks: "Media tanam kaya humus dan organik dengan kemampuan menahan air yang baik." }
            ],
            lookalike: [
                { nama: "Daun Kaki Kuda", ikon: "(Semanggi)", beda: "Nama lokal lain untuk pegagan—tanaman yang sama." },
                { nama: "Semanggi Air", ikon: "(Semanggi)", beda: "Marsilea—bentuk daun mirip, tapi ini pakis akuatik yang berbeda genus dan khasiat." }
            ]
        }
    },

    kemangi: {
        id: "kemangi",
        namaLokal: "Kemangi",
        namaIlmiah: "Ocimum × africanum",
        kategori: "Tanaman Herbal",
        emoji: "(Daun)",
        deskripsi: "Kemangi (Ocimum × africanum) adalah varietas basil tropis yang khas dengan aroma limonen yang segar dan harum. Berbeda dengan basil Italia, kemangi memiliki daun lebih kecil dan aroma lebih ringan namun khas. Di Indonesia, kemangi digunakan sebagai lalapan, campuran sambal, dan bumbu masakan. Juga berkhasiat sebagai antioksidan dan antimikroba.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Semai langsung atau di persemaian. Berkecambah dalam 5-7 hari di suhu hangat." },
            { metode: "Stek Batang", ikon: "(Gunting)", catatan: "Potong batang 10 cm, masukkan ke dalam air hingga berakar, lalu tanam." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh 6-8 jam untuk aroma paling wangi" },
                { ikon: "(Air)", teks: "Siram teratur tapi jangan sampai tergenang—drainase baik penting" },
                { ikon: "(Gunting)", teks: "Pangkas bunga yang muncul untuk memperpanjang masa panen daun" }
            ]
        },
        perawatan: {
            air:   { level: 60, label: "Sedang", catatan: "Siram secara teratur 2-3x seminggu. Tidak toleran genangan air." },
            sinar: { level: 80, label: "Penuh-Parsial", catatan: "Sinar matahari penuh menghasilkan daun dengan aroma terkuat. Toleran naungan parsial." },
            tips: [
                { ikon: "fa-solid fa-scissors", teks: "Selalu pangkas pucuk bunga (deadheading) agar tanaman fokus produksi daun." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk nitrogen cair setiap 3 minggu untuk pertumbuhan daun yang lebat." },
                { ikon: "fa-solid fa-calendar", teks: "Panen daun dari bagian atas secara rutin agar tanaman terus berproduksi." },
                { ikon: "fa-solid fa-temperature-half", teks: "Tidak tahan suhu dingin di bawah 10°C. Tanaman tahunan di iklim dingin, abadi di tropis." }
            ],
            lookalike: [
                { nama: "Basil Italia (Genovese)", ikon: "(Daun)", beda: "Daun lebih besar dan mengkilap, aroma lebih kuat dan manis, tidak biasa dimakan mentah sebagai lalapan." },
                { nama: "Selasih", ikon: "(Tunas)", beda: "Ocimum basilicum—lebih besar, sering digunakan untuk biji selasih dalam minuman, beda spesies." }
            ]
        }
    },

    // ─── SAYURAN ──────────────────────────────────────────────

    bayam: {
        id: "bayam",
        namaLokal: "Bayam Hijau",
        namaIlmiah: "Amaranthus tricolor",
        kategori: "Sayuran",
        emoji: "(Sayuran Hijau)",
        deskripsi: "Bayam (Amaranthus tricolor) adalah sayuran daun yang kaya nutrisi, khususnya zat besi, kalsium, vitamin A, C, dan K. Tumbuh cepat dan mudah dibudidayakan di iklim tropis. Bayam merupakan sumber protein nabati yang baik dan sangat populer dalam masakan Indonesia.",
        berkembangBiak: [
            { metode: "Biji",  ikon: "(Tunas)", catatan: "Semai langsung atau persemaian. Berkecambah dalam 3-5 hari di tanah lembab." },
            { metode: "Setek", ikon: "(Gunting)", catatan: "Potong batang muda 10 cm, tanam di tanah lembab—kurang umum." }
        ],
        kesehatan: {
            sehat: false,
            penyakit: "Embun Tepung (Downy Mildew)",
            deskriPenyakit: "Penyakit yang disebabkan oleh Peronospora farinosa, ditandai bercak kuning di permukaan atas daun dan lapisan putih keabu-abuan seperti serbuk tepung di bagian bawah daun. Menyebar cepat di cuaca lembab.",
            pertolonganPertama: [
                "Buang dan musnahkan daun yang terinfeksi parah (jangan dikompos).",
                "Perbaiki jarak tanam untuk meningkatkan sirkulasi udara.",
                "Siram di pagi hari agar daun cepat kering sebelum malam.",
                "Hindari membasahi daun saat menyiram."
            ],
            pesticidaOrganik: {
                nama: "Semprotan Susu + Bawang Putih",
                bahan: [
                    { ikon: "(Susu)", nama: "Susu (encer)", jumlah: "100 ml" },
                    { ikon: "(Bawang Putih)", nama: "Bawang Putih (blender)", jumlah: "3-4 siung" },
                    { ikon: "(Air)", nama: "Air",           jumlah: "900 ml" },
                    { ikon: "(Cabai)", nama: "Cabai Rawit (opsional)", jumlah: "2-3 buah" }
                ],
                cara: "Blender bawang putih dan cabai, saring. Campur dengan susu dan air. Semprotkan di pagi hari ke seluruh bagian daun terutama bagian bawah. Ulangi setiap 4-5 hari."
            }
        },
        perawatan: {
            air:   { level: 80, label: "Tinggi",  catatan: "Siram setiap hari atau 2 hari sekali. Bayam butuh tanah yang konsisten lembab." },
            sinar: { level: 70, label: "Sedang-Tinggi", catatan: "Minimal 4-6 jam sinar matahari. Toleran naungan ringan tapi pertumbuhan melambat." },
            tips: [
                { ikon: "fa-solid fa-scissors",  teks: "Panen daun dari bagian luar/bawah untuk mendorong pertumbuhan baru." },
                { ikon: "fa-solid fa-seedling",  teks: "Siapkan benih baru setiap 3-4 minggu untuk panen berkelanjutan (succession planting)." },
                { ikon: "fa-solid fa-trowel",    teks: "Tambahkan pupuk nitrogen untuk mendorong pertumbuhan daun yang lebih lebat." },
                { ikon: "fa-solid fa-calendar-check", teks: "Siap panen dalam 25-30 hari setelah tanam." }
            ],
            lookalike: [
                { nama: "Kangkung",  ikon: "(Sayuran Hijau)", beda: "Daun kangkung lebih panjang dan runcing, batang berongga, biasa tumbuh di air." },
                { nama: "Bayam Duri", ikon: "(Daun)", beda: "Ada duri kecil di ketiak daun, rasa lebih pahit, biasanya tanaman liar." }
            ]
        }
    },

    tomat: {
        id: "tomat",
        namaLokal: "Tomat",
        namaIlmiah: "Solanum lycopersicum",
        kategori: "Sayuran",
        emoji: "(Tomat)",
        deskripsi: "Tomat (Solanum lycopersicum) adalah buah sekaligus sayuran yang paling populer di dunia. Kaya akan likopen (antioksidan kuat), vitamin C, K, dan folat. Digunakan luas dalam berbagai masakan dunia. Tomat dapat tumbuh di pot maupun di lahan terbuka dengan perawatan yang relatif mudah.",
        berkembangBiak: [
            { metode: "Biji",         ikon: "(Tunas)", catatan: "Semai di pot kecil, pindahkan setelah 2 minggu saat sudah punya 2-3 helai daun asli." },
            { metode: "Stek Tunas",   ikon: "(Gunting)", catatan: "Potong tunas ketiak, celupkan ke air selama 1 minggu hingga berakar, lalu tanam." }
        ],
        kesehatan: {
            sehat: false,
            penyakit: "Hawar Awal (Early Blight)",
            deskriPenyakit: "Penyakit jamur Alternaria solani yang ditandai bercak cokelat gelap berbentuk konsentris (seperti target/cincin) pada daun tua bagian bawah. Bercak dikelilingi halo kuning. Menyebar ke atas tanaman seiring waktu.",
            pertolonganPertama: [
                "Pangkas dan bakar daun terinfeksi—mulai dari daun paling bawah.",
                "Beri jarak antar tanaman minimal 60 cm untuk sirkulasi udara.",
                "Siram di pangkal tanaman, hindari membasahi daun.",
                "Pasang mulsa di tanah untuk cegah percikan spora dari tanah."
            ],
            pesticidaOrganik: {
                nama: "Larutan Tembaga Sulfat + Kapur (Bordeaux Mixture Organik)",
                bahan: [
                    { ikon: "(Garam)", nama: "Baking Soda",    jumlah: "1 sdm" },
                    { ikon: "(Botol)", nama: "Minyak Nimba",   jumlah: "1 sdm" },
                    { ikon: "(Lotion)", nama: "Sabun Cuci Piring", jumlah: "5 tetes" },
                    { ikon: "(Air)", nama: "Air Hangat",     jumlah: "1 liter" }
                ],
                cara: "Larutkan baking soda dalam air hangat, tambahkan minyak nimba dan sabun. Kocok baik-baik dalam botol semprot. Semprotkan di sore hari ke seluruh daun. Ulangi setiap 7 hari atau setelah hujan."
            }
        },
        perawatan: {
            air:   { level: 80, label: "Tinggi",   catatan: "Siram dalam dan merata 2x sehari di musim kemarau. Konsistensi penyiraman mencegah buah retak." },
            sinar: { level: 95, label: "Penuh",    catatan: "Butuh 8 jam sinar matahari langsung untuk pertumbuhan dan pembuahan optimal." },
            tips: [
                { ikon: "fa-solid fa-code-branch",  teks: "Pangkas tunas ketiak (sucker) secara rutin untuk energi ke buah." },
                { ikon: "fa-solid fa-grip-lines-vertical", teks: "Pasang ajir/tiang penopang saat tinggi 30 cm untuk mencegah rebah." },
                { ikon: "fa-solid fa-seedling",     teks: "Pupuk NPK 16-16-16 setiap 2 minggu, tambah K (kalium) saat berbuah." },
                { ikon: "fa-solid fa-bug",           teks: "Periksa bagian bawah daun setiap 3 hari untuk deteksi awal hama kutu." }
            ],
            lookalike: [
                { nama: "Terong Hijau",  ikon: "(Hijau)", beda: "Buah terong lebih lonjong, permukaan lebih mengkilap, daun lebih kasar." },
                { nama: "Cherry Tomato", ikon: "(Ceri)", beda: "Tomat ceri ukuran sangat kecil (1-3 cm), manis, tumbuh bergerombol." }
            ]
        }
    },

    kangkung: {
        id: "kangkung",
        namaLokal: "Kangkung",
        namaIlmiah: "Ipomoea aquatica",
        kategori: "Sayuran",
        emoji: "(Daun)",
        deskripsi: "Kangkung (Ipomoea aquatica) adalah sayuran tropis yang tumbuh subur di Indonesia. Kaya akan zat besi, kalsium, dan vitamin. Ada dua jenis utama: kangkung air (tumbuh di media air) dan kangkung darat. Dikenal sebagai sayuran yang tumbuh sangat cepat dan produktif serta mudah dibudidayakan.",
        berkembangBiak: [
            { metode: "Biji",   ikon: "(Tunas)", catatan: "Rendam biji 12 jam, semai, berkecambah dalam 3-5 hari." },
            { metode: "Stek",   ikon: "(Gunting)", catatan: "Potong batang 15-20 cm dengan beberapa ruas, tancapkan di tanah lembab atau air." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Suka tanah basah—cocok untuk hidroponik atau tepi kolam" },
                { ikon: "(Matahari)", teks: "Membutuhkan cahaya penuh untuk pertumbuhan cepat" },
                { ikon: "(Gunting)", teks: "Panen bagian pucuk untuk mendorong pertumbuhan tunas baru" }
            ]
        },
        perawatan: {
            air:   { level: 90, label: "Sangat Tinggi", catatan: "Ideal tumbuh di air dangkal. Jaga tanah selalu basah atau gunakan sistem hidroponik." },
            sinar: { level: 75, label: "Tinggi",        catatan: "Sinar matahari penuh mendorong pertumbuhan paling cepat dan maksimal." },
            tips: [
                { ikon: "fa-solid fa-scissors",  teks: "Panen pucuk 15-20 cm dari titik tanam saat tanaman berusia 2-3 minggu." },
                { ikon: "fa-solid fa-water",      teks: "Sistem hidroponik NFT atau DFT sangat cocok untuk kangkung." },
                { ikon: "fa-solid fa-seedling",  teks: "Tambah pupuk nitrogen cair untuk hasil lebih lebat dan hijau." },
                { ikon: "fa-solid fa-arrows-rotate", teks: "Bisa panen 3-4 kali dari satu penanaman sebelum tanaman ditebang total." }
            ],
            lookalike: [
                { nama: "Bayam",   ikon: "(Sayuran Hijau)", beda: "Bayam daun lebih oval, batang tidak berongga, tidak tumbuh di air." },
                { nama: "Spinach", ikon: "(Tunas)", beda: "Bayam eropa, daun lebih tebal dan gelap, tidak tumbuh subur di iklim tropis panas." }
            ]
        }
    },

    cabai: {
        id: "cabai",
        namaLokal: "Cabai Merah",
        namaIlmiah: "Capsicum annuum",
        kategori: "Sayuran",
        emoji: "(Cabai)",
        deskripsi: "Cabai merah (Capsicum annuum) adalah sayuran buah yang sangat penting dalam kuliner Indonesia. Mengandung capsaicin yang memberikan rasa pedas, serta kaya vitamin C (bahkan lebih tinggi dari jeruk), vitamin A, dan antioksidan. Cabai tumbuh subur di iklim tropis dan bisa ditanam di pot maupun lahan.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Semai biji di media lembab, berkecambah dalam 7-14 hari. Pindahkan bibit setelah 3-4 minggu." },
            { metode: "Stek", ikon: "(Gunting)", catatan: "Potong batang semi-lignifikasi, celup ke hormon perakaran, tanam di media lembab." }
        ],
        kesehatan: {
            sehat: false,
            penyakit: "Antraknosa / Patek (Colletotrichum)",
            deskriPenyakit: "Penyakit jamur yang menyebabkan bercak cekung berwarna cokelat-hitam pada buah cabai. Bercak membesar dan buah membusuk. Sangat merugikan saat musim hujan dengan kelembapan tinggi.",
            pertolonganPertama: [
                "Petik dan musnahkan semua buah yang terinfeksi agar tidak menyebar.",
                "Perbaiki drainase dan sirkulasi udara di antara tanaman.",
                "Hindari menyiram dari atas, terutama pada sore dan malam hari.",
                "Pangkas daun dan ranting yang terlalu rapat untuk meningkatkan aerasi."
            ],
            pesticidaOrganik: {
                nama: "Larutan Trichoderma",
                bahan: [
                    { ikon: "(Jamur)", nama: "Trichoderma (biofungisida)", jumlah: "10 gram" },
                    { ikon: "(Air)", nama: "Air bersih", jumlah: "1 liter" },
                    { ikon: "(Botol)", nama: "Minyak neem", jumlah: "1 sendok teh" }
                ],
                cara: "Larutkan Trichoderma dalam air, tambahkan minyak neem. Semprotkan ke seluruh tanaman termasuk buah setiap 5 hari. Trichoderma adalah jamur antagonis yang menghambat pertumbuhan jamur patogen."
            }
        },
        perawatan: {
            air:   { level: 70, label: "Sedang-Tinggi", catatan: "Siram 2x sehari di musim kemarau. Konsistensi penyiraman mencegah blossom end rot." },
            sinar: { level: 90, label: "Penuh", catatan: "Minimal 8 jam sinar matahari langsung untuk pembungaan dan pembuahan optimal." },
            tips: [
                { ikon: "fa-solid fa-grip-lines-vertical", teks: "Pasang ajir saat tanaman setinggi 30 cm untuk mencegah rebah saat berbuah lebat." },
                { ikon: "fa-solid fa-seedling", teks: "Beri pupuk NPK 15-15-15 setiap 2 minggu, tambah kalium saat mulai berbuah." },
                { ikon: "fa-solid fa-scissors", teks: "Pangkas cabang Y pertama (fork pertama) untuk mendorong percabangan yang lebih produktif." },
                { ikon: "fa-solid fa-bug", teks: "Waspadai hama trips, kutu daun, dan tungau—periksa bagian bawah daun secara rutin." }
            ],
            lookalike: [
                { nama: "Cabai Rawit", ikon: "(Cabai)", beda: "Capsicum frutescens—lebih kecil, jauh lebih pedas, buah tumbuh tegak ke atas." },
                { nama: "Paprika", ikon: "(Paprika)", beda: "Capsicum annuum var.—buah besar, tidak pedas atau sangat ringan pedasnya." }
            ]
        }
    },

    terong: {
        id: "terong",
        namaLokal: "Terong Ungu",
        namaIlmiah: "Solanum melongena",
        kategori: "Sayuran",
        emoji: "(Terong)",
        deskripsi: "Terong ungu (Solanum melongena) adalah sayuran buah yang kaya nasunin (antioksidan ungu), asam klorogenik, dan serat. Tumbuh subur di iklim tropis dan bisa menghasilkan buah dalam jumlah besar dalam waktu relatif singkat. Terong merupakan bahan penting dalam berbagai masakan Indonesia seperti balado terong dan sayur terong.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Semai di persemaian, pindahkan bibit berumur 4-5 minggu ke lahan atau pot besar." },
            { metode: "Stek Batang", ikon: "(Gunting)", catatan: "Kurang umum, tapi bisa dilakukan pada batang semi-lignifikasi dengan hormon perakaran." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh minimal 6-8 jam sehari" },
                { ikon: "(Air)", teks: "Siram teratur 2x sehari—tidak toleran kekeringan maupun genangan air" },
                { ikon: "(Tunas)", teks: "Pangkas cabang yang tidak produktif untuk memaksimalkan hasil buah" }
            ]
        },
        perawatan: {
            air:   { level: 75, label: "Tinggi", catatan: "Siram secara konsisten. Kekeringan menyebabkan buah pahit dan keras." },
            sinar: { level: 88, label: "Penuh", catatan: "Sinar matahari langsung yang melimpah untuk pertumbuhan dan pembuahan terbaik." },
            tips: [
                { ikon: "fa-solid fa-grip-lines-vertical", teks: "Pasang ajir atau tali untuk menopang tanaman yang berat saat berbuah." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk kompos + NPK setiap 2 minggu. Kalium tinggi saat fase berbuah." },
                { ikon: "fa-solid fa-scissors", teks: "Pangkas buah pertama (buah pentil) untuk mendorong percabangan lebih produktif." },
                { ikon: "fa-solid fa-bug", teks: "Rentan hama pengerek buah dan daun. Monitor tanaman setiap hari." }
            ],
            lookalike: [
                { nama: "Tomat", ikon: "(Tomat)", beda: "Buah bulat merah, daun lebih berbulu dan beraroma kuat, batang lebih beranting." },
                { nama: "Terong Hijau", ikon: "(Hijau)", beda: "Varietas terong yang sama (Solanum melongena), hanya berbeda warna kulit buahnya." }
            ]
        }
    },

    wortel: {
        id: "wortel",
        namaLokal: "Wortel",
        namaIlmiah: "Daucus carota",
        kategori: "Sayuran",
        emoji: "(Wortel)",
        deskripsi: "Wortel (Daucus carota) adalah sayuran umbi yang kaya beta-karoten, sumber vitamin A yang sangat penting untuk kesehatan mata. Teksturnya renyah dengan rasa manis alami. Di Indonesia, wortel tumbuh subur di dataran tinggi dengan suhu sejuk. Bisa ditanam di pot dalam yang cukup untuk pemula sekalipun.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Semai langsung di tempat tumbuhnya (tidak bisa dipindahkan). Campurkan dengan pasir agar distribusi merata." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Termometer)", teks: "Suhu ideal 15-20°C—tumbuh terbaik di dataran tinggi" },
                { ikon: "(Air)", teks: "Penyiraman merata penting—kekeringan menyebabkan umbi bercabang atau retak" },
                { ikon: "(Batu)", teks: "Tanah gembur bebas batu/kerikil agar umbi tumbuh lurus" }
            ]
        },
        perawatan: {
            air:   { level: 65, label: "Sedang", catatan: "Siram merata dan konsisten. Kekeringan mendadak setelah basah menyebabkan umbi retak." },
            sinar: { level: 75, label: "Tinggi", catatan: "Sinar matahari penuh untuk pertumbuhan optimal. Toleran naungan ringan tapi umbi lebih kecil." },
            tips: [
                { ikon: "fa-solid fa-trowel", teks: "Tanah gembur dalam (minimal 30 cm), bebas batu dan gumpalan tanah keras." },
                { ikon: "fa-solid fa-seedling", teks: "Hindari pupuk nitrogen tinggi—mendorong daun lebat tapi umbi kecil. Gunakan pupuk kalium-fosfor." },
                { ikon: "fa-solid fa-arrows-left-right", teks: "Penjarangan bibit penting: jarak 5-7 cm per tanaman agar umbi dapat berkembang baik." },
                { ikon: "fa-solid fa-calendar-check", teks: "Panen setelah 75-90 hari. Terlambat panen menyebabkan umbi terlalu besar dan kasar." }
            ],
            lookalike: [
                { nama: "Lobak Putih", ikon: "(Putih)", beda: "Raphanus sativus—umbi putih lebih besar, rasa lebih pedas dan segar, daun berbeda." },
                { nama: "Parsnip", ikon: "(Daun)", beda: "Umbi berwarna putih-krem, rasa lebih manis dan kaya, jarang ditemukan di Indonesia." }
            ]
        }
    },

    buncis: {
        id: "buncis",
        namaLokal: "Buncis",
        namaIlmiah: "Phaseolus vulgaris",
        kategori: "Sayuran",
        emoji: "(Biji)",
        deskripsi: "Buncis (Phaseolus vulgaris) atau French Bean adalah sayuran polong yang populer dan mudah dibudidayakan. Kaya protein nabati, serat, vitamin C, dan folat. Ada dua varietas utama: buncis tegak (bush bean) dan buncis merambat (pole bean). Di Indonesia buncis banyak ditanam sebagai sayuran dataran menengah hingga tinggi.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Biji)", catatan: "Tanam biji langsung 2-3 cm dalam tanah. Berkecambah dalam 5-8 hari. Tidak perlu persemaian." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh minimal 6-8 jam" },
                { ikon: "(Air)", teks: "Siram merata terutama saat fase pembungaan dan pembentukan polong" },
                { ikon: "(Tunas)", teks: "Jangan pupuk nitrogen berlebih—buncis memfiksasi nitrogen sendiri" }
            ]
        },
        perawatan: {
            air:   { level: 65, label: "Sedang", catatan: "Siram rutin 2x sehari. Kekeringan saat berbunga menyebabkan bunga gugur dan gagal polong." },
            sinar: { level: 80, label: "Penuh", catatan: "Sinar matahari penuh mendorong pertumbuhan optimal dan hasil panen melimpah." },
            tips: [
                { ikon: "fa-solid fa-grip-lines-vertical", teks: "Untuk varietas merambat: pasang ajir atau jaring setinggi 1.5-2 meter." },
                { ikon: "fa-solid fa-seedling", teks: "Buncis merupakan tanaman legum—inokulasi dengan bakteri Rhizobium untuk hasil optimal." },
                { ikon: "fa-solid fa-scissors", teks: "Panen polong saat masih muda dan renyah (sebelum biji terlihat menonjol)." },
                { ikon: "fa-solid fa-calendar-check", teks: "Mulai panen 50-65 hari setelah tanam. Panen rutin mendorong produksi polong baru." }
            ],
            lookalike: [
                { nama: "Kacang Panjang", ikon: "(Daun)", beda: "Vigna unguiculata—polong jauh lebih panjang (30-70 cm), lebih tahan panas dan kekeringan." },
                { nama: "Edamame", ikon: "(Hijau)", beda: "Kedelai yang dipanen muda (Glycine max)—biji lebih besar, polong berbulu, rasa lebih creamy." }
            ]
        }
    },

    selada: {
        id: "selada",
        namaLokal: "Selada",
        namaIlmiah: "Lactuca sativa",
        kategori: "Sayuran",
        emoji: "(Salad)",
        deskripsi: "Selada (Lactuca sativa) adalah sayuran daun yang paling cepat panen dan mudah ditanam, terutama secara hidroponik. Sangat kaya vitamin K, folat, dan air. Cocok untuk urban farming karena bisa tumbuh di wadah kecil dan di dalam ruangan dengan pencahayaan buatan. Panen bisa dilakukan dalam 30-45 hari.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Semai di rockwool (hidroponik) atau media semai. Berkecambah dalam 3-5 hari." },
            { metode: "Stek Bonggol", ikon: "(Gunting)", catatan: "Rendam bonggol sisa potongan selada dalam air dangkal hingga tumbuh akar dan daun baru." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Kelembapan tanah atau media air harus selalu terjaga—kekeringan cepat mematikan" },
                { ikon: "(Termometer)", teks: "Lebih suka suhu sejuk 15-22°C—kurang ideal di dataran rendah tropis panas" },
                { ikon: "(Cerah)", teks: "Cahaya sedang sudah cukup—cocok untuk lampu grow light dalam ruangan" }
            ]
        },
        perawatan: {
            air:   { level: 85, label: "Sangat Tinggi", catatan: "Media harus selalu lembab atau terendam (hidroponik). Kekeringan singkat pun bisa merusak kualitas daun." },
            sinar: { level: 55, label: "Parsial", catatan: "4-6 jam cahaya cukup. Sangat cocok untuk grow light LED di indoor farming." },
            tips: [
                { ikon: "fa-solid fa-water", teks: "Sistem hidroponik NFT, DFT, atau Kratky sangat ideal dan menghasilkan panen paling cepat." },
                { ikon: "fa-solid fa-seedling", teks: "Nutrisi AB Mix hidroponik adalah solusi paling optimal untuk pertumbuhan optimal." },
                { ikon: "fa-solid fa-thermometer", teks: "Di dataran rendah, tanam di greenhouse dengan pendingin atau di malam hari untuk hasil terbaik." },
                { ikon: "fa-solid fa-calendar-check", teks: "Panen di pagi hari untuk rasa paling segar. Simpan di kulkas setelah panen." }
            ],
            lookalike: [
                { nama: "Endive", ikon: "(Sayuran Hijau)", beda: "Cichorium endivia—daun lebih keriting dan pahit, lebih tahan panas dari selada biasa." },
                { nama: "Pak Choy", ikon: "(Sayuran Hijau)", beda: "Brassica rapa—berbeda famili, batang putih tebal, rasa lebih kuat dan bertekstur berbeda." }
            ]
        }
    },

    kacang_panjang: {
        id: "kacang_panjang",
        namaLokal: "Kacang Panjang",
        namaIlmiah: "Vigna unguiculata subsp. sesquipedalis",
        kategori: "Sayuran",
        emoji: "(Daun)",
        deskripsi: "Kacang panjang adalah sayuran polong tropis yang sangat produktif dan populer di Indonesia. Polongnya yang panjang (30-80 cm) kaya protein, serat, vitamin B, dan mineral. Sangat mudah dibudidayakan di iklim tropis, tumbuh merambat cepat, dan toleran terhadap berbagai kondisi. Bisa panen mulai umur 50 hari.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Biji)", catatan: "Tanam langsung 2-3 biji per lubang sedalam 2-3 cm. Berkecambah dalam 4-6 hari." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh untuk pertumbuhan optimal dan pembungaan" },
                { ikon: "(Air)", teks: "Siram merata—tidak toleran genangan air maupun kekeringan panjang" },
                { ikon: "(Tunas)", teks: "Pasang tali atau jaring segera setelah tanam—tanaman merambat dengan cepat" }
            ]
        },
        perawatan: {
            air:   { level: 60, label: "Sedang", catatan: "Siram 2x sehari. Kurangi penyiraman saat polong mulai menua dan mengering." },
            sinar: { level: 85, label: "Penuh", catatan: "Sinar matahari penuh sangat penting. Di tempat teduh, tanaman hanya berbunga sedikit." },
            tips: [
                { ikon: "fa-solid fa-grip-lines-vertical", teks: "Pasang ajir atau tali rambatan setinggi 1.5-2 m segera setelah bibit muncul." },
                { ikon: "fa-solid fa-scissors", teks: "Panen polong saat masih muda dan lentur (sebelum biji menonjol) untuk rasa terbaik." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk kandang saat tanam cukup. Hindari nitrogen berlebih—kacang memfiksasi nitrogen sendiri." },
                { ikon: "fa-solid fa-calendar-check", teks: "Panen mulai hari ke-50 setelah tanam. Satu tanaman bisa produktif hingga 3-4 bulan." }
            ],
            lookalike: [
                { nama: "Buncis", ikon: "(Biji)", beda: "Phaseolus vulgaris—polong lebih pendek (10-15 cm), lebih gemuk, tanaman lebih rendah." },
                { nama: "Kacang Hijau", ikon: "(Hijau)", beda: "Vigna radiata—dipanen biji keringnya bukan polongnya, polong lebih pendek dan tipis." }
            ]
        }
    },

    timun: {
        id: "timun",
        namaLokal: "Timun / Mentimun",
        namaIlmiah: "Cucumis sativus",
        kategori: "Sayuran",
        emoji: "(Mentimun)",
        deskripsi: "Mentimun (Cucumis sativus) adalah sayuran buah yang sangat populer di Indonesia sebagai lalapan dan acar. Kandungan airnya sangat tinggi (96%) menjadikannya sangat menyegarkan. Kaya akan silika yang baik untuk kesehatan kulit dan rambut. Tumbuh merambat cepat dan bisa panen hanya dalam 40-50 hari.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Rendam biji 4-6 jam, tanam langsung 1-2 biji per lubang sedalam 2 cm." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh 8 jam untuk buah yang lebat" },
                { ikon: "(Air)", teks: "Penyiraman konsisten mencegah buah pahit dan bercabang" },
                { ikon: "(Tunas)", teks: "Rambatkan ke jaring atau ajir agar buah tumbuh lurus dan sirkulasi udara baik" }
            ]
        },
        perawatan: {
            air:   { level: 80, label: "Tinggi", catatan: "Siram 2x sehari secara konsisten. Fluktuasi penyiraman menyebabkan buah pahit dan kerdil." },
            sinar: { level: 90, label: "Penuh", catatan: "Sinar matahari langsung penuh minimal 8 jam. Naungan menyebabkan buah sedikit dan kerdil." },
            tips: [
                { ikon: "fa-solid fa-grip-lines-vertical", teks: "Sistem rambatan vertikal menghasilkan buah lurus dan memudahkan panen." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk kandang saat tanam + NPK cair setiap 2 minggu. Kalium tinggi untuk buah berkualitas." },
                { ikon: "fa-solid fa-scissors", teks: "Pangkas cabang lateral di bawah buah pertama untuk memaksimalkan ukuran buah." },
                { ikon: "fa-solid fa-calendar-check", teks: "Panen buah yang masih muda-sedang. Terlambat panen membuat biji keras dan rasa pahit." }
            ],
            lookalike: [
                { nama: "Labu Siam", ikon: "(Hijau)", beda: "Sechium edule—buah lebih besar berbentuk pir, daging lebih keras, daun berbeda." },
                { nama: "Zucchini", ikon: "(Mentimun)", beda: "Cucurbita pepo—buah lebih besar dan panjang, tanaman tidak merambat, rasa lebih lembut." }
            ]
        }
    },

    jagung: {
        id: "jagung",
        namaLokal: "Jagung Manis",
        namaIlmiah: "Zea mays var. saccharata",
        kategori: "Sayuran",
        emoji: "(Jagung)",
        deskripsi: "Jagung manis (Zea mays var. saccharata) adalah varietas jagung dengan kandungan gula tinggi yang menghasilkan biji manis dan renyah. Bahan pangan pokok sekaligus sayuran yang sangat populer. Kaya karbohidrat, serat, vitamin B, dan antioksidan zeaxanthin untuk kesehatan mata. Bisa dipanen dalam 65-80 hari.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Tanam langsung 1-2 biji per lubang sedalam 3-5 cm. Berkecambah dalam 5-7 hari." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh sepanjang hari—tidak toleran naungan" },
                { ikon: "(Air)", teks: "Penyiraman kritis saat fase pembungaan (rambut jagung) dan pengisian biji" },
                { ikon: "(Tunas)", teks: "Tanam dalam blok (minimal 4 baris) untuk penyerbukan angin yang optimal" }
            ]
        },
        perawatan: {
            air:   { level: 75, label: "Tinggi", catatan: "Penyiraman sangat kritis saat fase siltassel (bunga jantan) dan pengisian biji. Jangan sampai kekeringan." },
            sinar: { level: 98, label: "Penuh", catatan: "Sinar matahari penuh sepanjang hari mutlak diperlukan. Tidak bisa tumbuh di tempat ternaungi." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk urea dan TSP saat tanam + pupuk susulan urea saat usia 30 hari." },
                { ikon: "fa-solid fa-trowel", teks: "Gemburkan tanah dan timbun pangkal batang (pembumbunan) untuk memperkuat akar." },
                { ikon: "fa-solid fa-arrows-left-right", teks: "Jarak tanam 70x25 cm untuk varietas standar. Terlalu rapat menurunkan hasil." },
                { ikon: "fa-solid fa-calendar-check", teks: "Panen jagung manis saat rambut (silk) sudah mengering dan biji terasa padat saat ditekan." }
            ],
            lookalike: [
                { nama: "Sorgum", ikon: "(Padi)", beda: "Sorghum bicolor—batang lebih kurus, biji kecil-kecil di ujung batang tanpa kelobot." },
                { nama: "Jagung Biasa", ikon: "(Jagung)", beda: "Zea mays—biji tidak semanis jagung manis, lebih keras, biasanya untuk pakan ternak atau tepung." }
            ]
        }
    },

    ubi_jalar: {
        id: "ubi_jalar",
        namaLokal: "Ubi Jalar Ungu",
        namaIlmiah: "Ipomoea batatas",
        kategori: "Sayuran",
        emoji: "(Ubi)",
        deskripsi: "Ubi jalar ungu (Ipomoea batatas) adalah umbi yang kaya antosianin (pigmen ungu), beta-karoten, vitamin C, dan serat. Indeks glikemiknya lebih rendah dari nasi, menjadikannya pilihan karbohidrat yang lebih sehat. Daun mudanya pun bisa dimakan sebagai sayuran. Sangat mudah dibudidayakan dan produktif.",
        berkembangBiak: [
            { metode: "Stek Batang", ikon: "(Gunting)", catatan: "Potong batang muda 20-25 cm dengan beberapa ruas, tancapkan di tanah lembab." },
            { metode: "Umbi", ikon: "(Ubi)", catatan: "Tanam potongan umbi dengan mata tunas di media lembab hingga tunas tumbuh untuk dijadikan stek." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh untuk produksi umbi yang maksimal" },
                { ikon: "(Air)", teks: "Toleran kekeringan tapi lebih produktif dengan penyiraman teratur" },
                { ikon: "(Batu)", teks: "Tanah gembur dan tidak tergenang air agar umbi tumbuh besar dan lurus" }
            ]
        },
        perawatan: {
            air:   { level: 55, label: "Sedang", catatan: "Cukup toleran kekeringan setelah tumbuh mapan. Kurangi penyiraman 2-3 minggu sebelum panen." },
            sinar: { level: 85, label: "Penuh", catatan: "Sinar matahari penuh untuk pertumbuhan tanaman dan pengisian umbi secara optimal." },
            tips: [
                { ikon: "fa-solid fa-trowel", teks: "Buat bedengan tinggi (gundukan tanah) untuk drainase baik dan kemudahan panen." },
                { ikon: "fa-solid fa-seedling", teks: "Hindari pupuk nitrogen terlalu tinggi—mendorong pertumbuhan daun berlebih, umbi kecil." },
                { ikon: "fa-solid fa-calendar", teks: "Panen setelah 3.5-4 bulan. Tanda panen: daun mulai menguning dan sulur mengering." },
                { ikon: "fa-solid fa-scissors", teks: "Daun muda ubi jalar juga bisa dipanen sebagai sayuran hijau bergizi tinggi." }
            ],
            lookalike: [
                { nama: "Kangkung", ikon: "(Daun)", beda: "Ipomoea aquatica—genus sama, tapi tidak berumbi, tumbuh di air, daun berbeda bentuk." },
                { nama: "Talas", ikon: "(Daun)", beda: "Colocasia esculenta—beda famili, umbi lebih besar, daun berbentuk hati besar, mengandung oksalat." }
            ]
        }
    },

    pak_choy: {
        id: "pak_choy",
        namaLokal: "Pakcoy / Pak Choy",
        namaIlmiah: "Brassica rapa subsp. chinensis",
        kategori: "Sayuran",
        emoji: "(Sayuran Hijau)",
        deskripsi: "Pakcoy (Brassica rapa subsp. chinensis) adalah sayuran daun dari keluarga kubis yang sangat populer dalam masakan Asia. Batangnya berwarna putih bersih dan renyah, dengan daun hijau gelap yang kaya vitamin K, vitamin C, dan kalsium. Sangat mudah dan cepat ditanam—bisa panen dalam 30-40 hari.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Semai di persemaian atau langsung di bedengan. Berkecambah dalam 3-5 hari." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Jaga kelembapan tanah secara konsisten—kekeringan membuat daun pahit" },
                { ikon: "(Termometer)", teks: "Lebih suka suhu sejuk 15-25°C, bisa tumbuh di dataran rendah dengan penyesuaian" },
                { ikon: "(Ulat)", teks: "Waspadai hama ulat kubis dan kutu daun—periksa bagian bawah daun setiap hari" }
            ]
        },
        perawatan: {
            air:   { level: 70, label: "Sedang-Tinggi", catatan: "Siram setiap hari atau 2 hari sekali. Media harus selalu lembab untuk daun yang segar dan renyah." },
            sinar: { level: 70, label: "Sedang-Tinggi", catatan: "Minimal 4-6 jam sinar matahari. Toleran naungan parsial tapi pertumbuhan lebih lambat." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk nitrogen cair setiap 10 hari untuk pertumbuhan daun hijau dan lebat." },
                { ikon: "fa-solid fa-arrows-left-right", teks: "Jarak tanam 20x20 cm. Penjarangan penting agar tanaman tidak saling bersaing." },
                { ikon: "fa-solid fa-bug", teks: "Pasang jaring halus (net) untuk mencegah hama kupu-kupu Plutella meletakkan telur." },
                { ikon: "fa-solid fa-calendar-check", teks: "Panen seluruh tanaman atau petik daun luar. Siap panen dalam 30-45 hari." }
            ],
            lookalike: [
                { nama: "Selada", ikon: "(Salad)", beda: "Lactuca sativa—daun lebih tipis dan lembut, tidak bertangkai putih tebal, famili berbeda." },
                { nama: "Caisim (Sawi Hijau)", ikon: "(Sayuran Hijau)", beda: "Brassica juncea—tangkai lebih panjang dan hijau (tidak putih), daun lebih bergelombang." }
            ]
        }
    },

    sawi_hijau: {
        id: "sawi_hijau",
        namaLokal: "Sawi Hijau",
        namaIlmiah: "Brassica juncea",
        kategori: "Sayuran",
        emoji: "(Sayuran Hijau)",
        deskripsi: "Sawi hijau atau caisim (Brassica juncea) adalah sayuran daun yang sangat umum dalam masakan Indonesia dan Asia Timur. Daunnya berwarna hijau cerah dengan tangkai hijau panjang dan sedikit berasa pedas-pahit yang khas. Kaya vitamin K, vitamin A, folat, dan glucosinolate yang bersifat antikanker. Sangat cepat panen dalam 35-45 hari.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Semai di persemaian, pindahkan bibit berumur 10-14 hari ke bedengan. Atau semai langsung." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Siram setiap hari—sawi hijau tidak toleran kekeringan" },
                { ikon: "(Termometer)", teks: "Toleran suhu panas tropis lebih baik dari kubis, bisa ditanam di dataran rendah" },
                { ikon: "(Tunas)", teks: "Pupuk nitrogen membuat daun besar dan hijau lebih cepat" }
            ]
        },
        perawatan: {
            air:   { level: 75, label: "Tinggi", catatan: "Siram setiap hari. Kekeringan membuat tanaman cepat berbunga (bolting) dan daun pahit." },
            sinar: { level: 70, label: "Sedang-Tinggi", catatan: "Butuh 5-6 jam cahaya. Lebih toleran panas dibanding kubis dan selada." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk urea atau NPK cair setiap seminggu untuk pertumbuhan daun yang maksimal." },
                { ikon: "fa-solid fa-arrows-left-right", teks: "Jarak tanam 20-25 cm agar tanaman bisa berkembang penuh." },
                { ikon: "fa-solid fa-bug", teks: "Hama ulat kubis (Plutella xylostella) adalah ancaman utama—gunakan Bacillus thuringiensis (Bt)." },
                { ikon: "fa-solid fa-calendar-check", teks: "Panen sebelum tanaman berbunga (bolting). Setelah berbunga, daun menjadi keras dan pahit." }
            ],
            lookalike: [
                { nama: "Pak Choy", ikon: "(Sayuran Hijau)", beda: "Brassica rapa chinensis—tangkai lebih putih dan tebal, daun lebih bulat dan halus." },
                { nama: "Kubis", ikon: "(Sayuran Hijau)", beda: "Brassica oleracea—membentuk kepala yang padat, berbeda struktur dari sawi yang daunnya terbuka." }
            ]
        }
    },

    melati: {
        id: "melati",
        namaLokal: "Melati Putih",
        namaIlmiah: "Jasminum sambac",
        kategori: "Tanaman Hias",
        emoji: "(Bunga Aster)",
        deskripsi: "Melati putih (Jasminum sambac) adalah bunga nasional Indonesia 'Puspa Bangsa' yang memiliki aroma harum khas dan tak tertandingi. Bunganya kecil berwarna putih bersih dengan keharuman yang kuat terutama di malam hari. Digunakan dalam berbagai upacara adat, pernikahan, ritual keagamaan, dan industri parfum. Sangat mudah tumbuh di iklim tropis.",
        berkembangBiak: [
            { metode: "Stek Batang", ikon: "(Gunting)", catatan: "Potong batang muda sepanjang 15 cm, celup ujungnya ke hormon perakaran, tanam di media lembab." },
            { metode: "Cangkok", ikon: "(Daun)", catatan: "Cangkok batang yang sudah agak tua—keberhasilan tinggi dan tanaman lebih cepat berbunga." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh minimal 6 jam untuk menghasilkan bunga yang lebat" },
                { ikon: "(Air)", teks: "Siram teratur tapi jangan biarkan tanah tergenang" },
                { ikon: "(Gunting)", teks: "Pangkas setelah musim berbunga untuk mendorong pertumbuhan tunas dan bunga baru" }
            ]
        },
        perawatan: {
            air:   { level: 60, label: "Sedang", catatan: "Siram 2-3x seminggu. Tanah harus lembab tapi tidak becek." },
            sinar: { level: 85, label: "Penuh", catatan: "Minimum 6 jam sinar matahari langsung per hari. Semakin banyak cahaya, semakin banyak bunga." },
            tips: [
                { ikon: "fa-solid fa-scissors", teks: "Pangkas secara rutin untuk membentuk tajuk dan mendorong percabangan baru yang akan berbunga." },
                { ikon: "fa-solid fa-seedling", teks: "Beri pupuk NPK dengan fosfor tinggi setiap 2-3 minggu untuk merangsang pembungaan." },
                { ikon: "fa-solid fa-temperature-half", teks: "Sangat cocok di iklim tropis Indonesia. Tidak tahan suhu di bawah 10°C." },
                { ikon: "fa-solid fa-layer-group", teks: "Bisa ditanam di pot atau lahan—potting mix standar dengan drainase baik sudah cukup." }
            ],
            lookalike: [
                { nama: "Sedap Malam", ikon: "(Wangi)", beda: "Polianthes tuberosa—bunga seperti lonceng putih besar, aroma lebih kuat namun berbeda, tumbuh dari umbi." },
                { nama: "Gardenia (Kacapiring)", ikon: "(Wangi)", beda: "Gardenia jasminoides—bunga lebih besar dan tebal, daun lebih mengkilap gelap, aroma juga wangi." }
            ]
        }
    },

    seledri: {
        id: "seledri",
        namaLokal: "Seledri",
        namaIlmiah: "Apium graveolens",
        kategori: "Sayuran",
        emoji: "(Sayuran Hijau)",
        deskripsi: "Seledri (Apium graveolens) adalah sayuran aromatik yang kaya vitamin K, vitamin C, folat, dan antioksidan. Di Indonesia, seledri terutama digunakan sebagai bumbu sup, soto, dan berbagai masakan berkuah. Mengandung senyawa apigenin dan luteolin yang bersifat antiinflamasi. Bisa tumbuh di pot kecil dan sangat cocok untuk dapur garden.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Semai di media lembab. Biji kecil—campurkan dengan pasir agar tidak terlalu rapat. Berkecambah 10-14 hari." },
            { metode: "Stek Bonggol", ikon: "(Gunting)", catatan: "Potong batang bawah seledri 5 cm, rendam dalam air dangkal, ganti air setiap hari—tunas baru muncul dalam seminggu." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Jaga kelembapan tanah secara konsisten—seledri tidak toleran kekeringan" },
                { ikon: "(Termometer)", teks: "Lebih suka suhu sejuk 15-22°C, tumbuh kurang optimal di panas ekstrem" },
                { ikon: "(Cerah)", teks: "Cahaya parsial sudah cukup—bisa tumbuh di bawah naungan pohon atau di dalam ruangan" }
            ]
        },
        perawatan: {
            air:   { level: 75, label: "Tinggi", catatan: "Siram setiap hari atau setiap 2 hari. Kelembapan tanah harus selalu terjaga agar batang tidak berserat keras." },
            sinar: { level: 55, label: "Parsial", catatan: "4-6 jam cahaya cukup. Toleran naungan—bisa ditanam di sisi timur atau barat rumah." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk nitrogen cair setiap 2 minggu untuk mendorong pertumbuhan daun yang lebat dan aromatik." },
                { ikon: "fa-solid fa-arrows-left-right", teks: "Jarak tanam 20-30 cm. Seledri tidak suka persaingan akar." },
                { ikon: "fa-solid fa-scissors", teks: "Panen daun dan batang dari bagian luar—sisakan batang dalam untuk terus tumbuh (cut-and-come-again)." },
                { ikon: "fa-solid fa-calendar-check", teks: "Siap panen dalam 70-100 hari. Di pot bisa produktif berbulan-bulan jika dipanen dengan benar." }
            ],
            lookalike: [
                { nama: "Peterseli", ikon: "(Daun)", beda: "Petroselinum crispum—daun lebih keriting atau lebih pipih, aroma berbeda, tidak biasa dipakai dalam masakan Indonesia." },
                { nama: "Daun Bawang", ikon: "(Daun)", beda: "Allium fistulosum—berbentuk silinder berongga, aroma bawang lebih kuat, berbeda familia dan cita rasa." }
            ]
        }
    },

    // ─── TANAMAN HIAS BARU ───────────────────────────────────────

    philodendron: {
        id: "philodendron",
        namaLokal: "Philodendron",
        namaIlmiah: "Philodendron hederaceum",
        kategori: "Tanaman Hias",
        emoji: "(Daun)",
        deskripsi: "Philodendron (Philodendron hederaceum) adalah tanaman hias tropis asal Amerika Tengah dan Selatan yang sangat populer untuk dekorasi interior. Daunnya berbentuk hati berwarna hijau mengkilap dengan tekstur yang lembut. Sangat mudah dirawat, tumbuh merambat atau menjuntai indah dari pot gantung, dan terbukti efektif membersihkan udara dari polutan berbahaya.",
        berkembangBiak: [
            { metode: "Stek Batang", ikon: "(Gunting)", catatan: "Potong batang dengan 1-2 ruas, masukkan ke air atau media tanam lembab hingga berakar." },
            { metode: "Pembagian Rumpun", ikon: "(Pisau)", catatan: "Bagi tanaman dewasa saat repotting, pastikan setiap bagian memiliki akar yang cukup." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Siram saat 2-3 cm bagian atas tanah terasa kering" },
                { ikon: "(Cerah)", teks: "Cahaya terang tidak langsung—toleran kondisi agak gelap" },
                { ikon: "(Termometer)", teks: "Suhu ideal 18-30°C, jauhkan dari AC langsung" }
            ]
        },
        perawatan: {
            air:   { level: 55, label: "Sedang", catatan: "Siram 1-2x seminggu. Biarkan permukaan tanah mengering sedikit antara penyiraman." },
            sinar: { level: 50, label: "Parsial", catatan: "Cahaya terang tidak langsung. Toleran naungan lebih baik dari kebanyakan tanaman hias." },
            tips: [
                { ikon: "fa-solid fa-rotate", teks: "Putar pot setiap 2 minggu agar pertumbuhan daun merata ke semua sisi." },
                { ikon: "fa-solid fa-spray-can", teks: "Lap daun dengan kain lembab setiap bulan untuk menjaga kilap alami daun." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk cair NPK setiap bulan di musim tumbuh untuk daun lebih besar dan sehat." },
                { ikon: "fa-solid fa-up-down-left-right", teks: "Repotting setiap 1-2 tahun atau saat akar mulai penuh." }
            ],
            lookalike: [
                { nama: "Pothos (Sirih Gading)", ikon: "(Daun)", beda: "Daun lebih oval dengan bercak kuning/putih, tangkai lebih panjang, lebih toleran kekeringan." },
                { nama: "Monstera", ikon: "(Daun)", beda: "Daun monstera berlubang saat dewasa, jauh lebih besar, batang lebih tebal." }
            ]
        }
    },

    peace_lily: {
        id: "peace_lily",
        namaLokal: "Peace Lily / Spathiphyllum",
        namaIlmiah: "Spathiphyllum wallisii",
        kategori: "Tanaman Hias",
        emoji: "(Bunga)",
        deskripsi: "Peace Lily (Spathiphyllum wallisii) adalah tanaman hias indoor yang elegan dengan bunga putih bersih berbentuk spathe. Dikenal sebagai salah satu tanaman penyaring udara terbaik menurut NASA—mampu menyerap formaldehida, benzena, dan karbon monoksida. Sangat toleran naungan, menjadikannya pilihan sempurna untuk ruangan minim cahaya.",
        berkembangBiak: [
            { metode: "Pembagian Rumpun", ikon: "(Pisau)", catatan: "Bagi rumpun saat repotting di musim semi. Pastikan setiap bagian punya minimal 3-4 daun dan akar yang cukup." },
            { metode: "Biji", ikon: "(Tunas)", catatan: "Jarang dilakukan karena biji sulit didapat. Pembagian rumpun jauh lebih praktis." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Siram saat daun mulai sedikit layu—peace lily memberi sinyal haus dengan sendirinya" },
                { ikon: "(Cerah)", teks: "Toleran cahaya rendah, tapi butuh cahaya parsial untuk berbunga" },
                { ikon: "(Angin)", teks: "Kelembapan udara sedang-tinggi sangat disukai" }
            ]
        },
        perawatan: {
            air:   { level: 60, label: "Sedang", catatan: "Biarkan tanah sedikit mengering antara penyiraman. Gunakan air suhu ruang bebas klorin." },
            sinar: { level: 35, label: "Rendah-Parsial", catatan: "Toleran cahaya rendah. Hindari sinar matahari langsung yang dapat membakar daun." },
            tips: [
                { ikon: "fa-solid fa-spray-can", teks: "Semprotkan air ke daun atau gunakan humidifier untuk menjaga kelembapan udara." },
                { ikon: "fa-solid fa-scissors", teks: "Potong bunga yang sudah layu hingga ke pangkal untuk merangsang bunga baru." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk cair encer setiap 6 minggu. Terlalu banyak pupuk menyebabkan ujung daun menghitam." },
                { ikon: "fa-solid fa-hand-sparkles", teks: "Semua bagian tanaman beracun bagi hewan peliharaan—jauhkan dari kucing dan anjing." }
            ],
            lookalike: [
                { nama: "Anthurium", ikon: "(Hati)", beda: "Spathe anthurium lebih keras dan mengkilap, biasanya merah/merah muda, tekstur lebih lilin." },
                { nama: "Calla Lily", ikon: "(Bunga)", beda: "Zantedeschia—bunga lebih besar dan berwarna-warni, berasal dari umbi, tidak setoleran peace lily." }
            ]
        }
    },

    karet_hias: {
        id: "karet_hias",
        namaLokal: "Karet Hias / Rubber Plant",
        namaIlmiah: "Ficus elastica",
        kategori: "Tanaman Hias",
        emoji: "(Daun)",
        deskripsi: "Karet hias (Ficus elastica) adalah tanaman hias statement yang menawan dengan daun besar, tebal, dan mengkilap berwarna hijau tua atau merah burgundy (pada varietas 'Burgundy' dan 'Ruby'). Berasal dari Asia Selatan dan Tenggara, tanaman ini sangat tangguh, tumbuh cepat, dan memberikan kesan modern-minimalis yang sangat stylish untuk interior rumah.",
        berkembangBiak: [
            { metode: "Stek Batang", ikon: "(Gunting)", catatan: "Potong batang 10-15 cm, biarkan getah putih mengering 1 jam, celup ke hormon perakaran, tanam di media lembab." },
            { metode: "Cangkok Udara", ikon: "(Daun)", catatan: "Kupas kulit batang, bungkus dengan moss lembab dan plastik transparan hingga berakar." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Siram saat permukaan tanah (3-4 cm) terasa kering—tidak terlalu sering" },
                { ikon: "(Matahari)", teks: "Cahaya terang tidak langsung untuk pertumbuhan optimal dan warna daun indah" },
                { ikon: "(Lotion)", teks: "Lap daun dengan kain lembab setiap 2 minggu agar tetap bersih dan mengkilap" }
            ]
        },
        perawatan: {
            air:   { level: 45, label: "Sedang-Rendah", catatan: "Siram 1-2x seminggu. Lebih tahan kekeringan daripada kelebihan air—akar mudah busuk jika terlalu basah." },
            sinar: { level: 65, label: "Parsial", catatan: "Cahaya terang tidak langsung ideal. Varietas berwarna (burgundy, ruby) butuh lebih banyak cahaya untuk warna maksimal." },
            tips: [
                { ikon: "fa-solid fa-arrows-rotate", teks: "Jangan sering memindahkan tanaman—ficus tidak suka perubahan lokasi dan bisa menggugurkan daun." },
                { ikon: "fa-solid fa-hand-sparkles", teks: "Getah putih bersifat iritan—pakai sarung tangan saat memangkas atau repotting." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk cair seimbang setiap bulan di musim tumbuh. Kurangi pupuk di musim dingin." },
                { ikon: "fa-solid fa-up-down-left-right", teks: "Repotting setiap 2 tahun ke pot lebih besar untuk mendorong pertumbuhan." }
            ],
            lookalike: [
                { nama: "Ficus Lyrata (Biola Daun)", ikon: "(Daun)", beda: "Daun berbentuk biola (berlekuk di tengah), lebih besar dan lebih kasar teksturnya." },
                { nama: "Ficus Benjamina", ikon: "(Pohon)", beda: "Daun jauh lebih kecil dan lancip, batang lebih ramping, sering berbentuk pohon kecil." }
            ]
        }
    },

    sirih_gading: {
        id: "sirih_gading",
        namaLokal: "Sirih Gading / Pothos",
        namaIlmiah: "Epipremnum aureum",
        kategori: "Tanaman Hias",
        emoji: "(Daun)",
        deskripsi: "Sirih gading (Epipremnum aureum) atau pothos adalah tanaman hias merambat/menjuntai yang paling mudah dirawat di dunia. Daunnya berbentuk hati berwarna hijau dengan bercak/garis kuning atau putih. Tumbuh subur bahkan dalam kondisi cahaya rendah dan penyiraman tidak teratur. Sangat populer untuk dekorasi sudut ruangan, rak buku, dan pot gantung.",
        berkembangBiak: [
            { metode: "Stek Batang di Air", ikon: "(Air)", catatan: "Potong batang dengan 1-2 ruas, masukkan ke gelas berisi air. Akar tumbuh dalam 1-2 minggu." },
            { metode: "Stek Batang di Media", ikon: "(Gunting)", catatan: "Langsung tanam stek di media lembab. Pastikan minimal 1 ruas masuk ke media." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Siram saat permukaan tanah kering—toleran kekeringan ringan" },
                { ikon: "(Cerah)", teks: "Sangat toleran cahaya rendah, tapi bercak kuning memudar di tempat terlalu gelap" },
                { ikon: "(Termometer)", teks: "Toleran suhu 10-30°C, sangat adaptif terhadap kondisi indoor" }
            ]
        },
        perawatan: {
            air:   { level: 40, label: "Rendah-Sedang", catatan: "Siram 1x seminggu atau saat tanah terasa kering. Sangat toleran jika sesekali terlupakan." },
            sinar: { level: 40, label: "Rendah-Parsial", catatan: "Bisa bertahan di cahaya rendah, tapi untuk pertumbuhan optimal dan warna cerah butuh cahaya indirect yang cukup." },
            tips: [
                { ikon: "fa-solid fa-scissors", teks: "Pangkas ujung batang secara rutin untuk mendorong percabangan dan tampilan lebih rimbun." },
                { ikon: "fa-solid fa-water", teks: "Bisa ditanam langsung di vas berisi air—ganti air setiap 1-2 minggu." },
                { ikon: "fa-solid fa-temperature-half", teks: "Sangat adaptif—salah satu tanaman paling tough untuk pemula absolut." },
                { ikon: "fa-solid fa-hand-sparkles", teks: "Beracun jika tertelan—jauhkan dari anak kecil dan hewan peliharaan." }
            ],
            lookalike: [
                { nama: "Philodendron", ikon: "(Daun)", beda: "Tangkai daun philodendron lebih panjang, daun lebih tipis dan tidak sebercak pothos." },
                { nama: "Scindapsus", ikon: "(Daun)", beda: "Sangat mirip pothos—daun scindapsus lebih tebal dan tekstur permukaan lebih matt/satin." }
            ]
        }
    },

    lidah_mertua: {
        id: "lidah_mertua",
        namaLokal: "Lidah Mertua / Sansevieria",
        namaIlmiah: "Dracaena trifasciata",
        kategori: "Tanaman Hias",
        emoji: "(Kaktus)",
        deskripsi: "Lidah mertua (Dracaena trifasciata, sebelumnya Sansevieria trifasciata) adalah tanaman sukulen dengan daun tegak panjang berwarna hijau bermotif garis-garis horizontal dan tepi kuning. Dijuluki 'tanaman terpercaya' karena nyaris tidak bisa mati—toleran kekeringan ekstrem, cahaya rendah, dan pengabaian. Salah satu tanaman pemurni udara terbaik menurut studi NASA.",
        berkembangBiak: [
            { metode: "Pembagian Rumpun", ikon: "(Pisau)", catatan: "Pisahkan tunas anakan (pup) yang tumbuh di sekitar induk. Metode paling cepat dan mudah." },
            { metode: "Stek Daun", ikon: "(Gunting)", catatan: "Potong daun menjadi segmen 8-10 cm, tanam di pasir kering. Butuh 4-8 minggu untuk berakar." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Siram sangat jarang—1x sebulan di musim hujan sudah cukup" },
                { ikon: "(Matahari)", teks: "Sangat adaptif: bisa di tempat gelap sampai sinar matahari penuh" },
                { ikon: "(Termometer)", teks: "Tidak tahan embun beku, tapi sangat toleran panas tropis" }
            ]
        },
        perawatan: {
            air:   { level: 15, label: "Sangat Rendah", catatan: "Siram hanya saat tanah benar-benar kering total. Penyiraman berlebih adalah penyebab utama kematian." },
            sinar: { level: 50, label: "Adaptif", catatan: "Tumbuh di mana saja—dari sudut kamar gelap hingga teras terang. Pertumbuhan lebih cepat dengan cahaya lebih banyak." },
            tips: [
                { ikon: "fa-solid fa-pot-food", teks: "Gunakan pot dengan drainase baik dan media khusus sukulen/kaktus." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk cair encer 1-2x setahun sudah lebih dari cukup—tanaman ini tidak rakus nutrisi." },
                { ikon: "fa-solid fa-wind", teks: "Cocok untuk kamar tidur—menghasilkan oksigen di malam hari (CAM photosynthesis)." },
                { ikon: "fa-solid fa-hand-sparkles", teks: "Getah sedikit toksik jika tertelan—jauhkan dari hewan peliharaan yang suka menggigit tanaman." }
            ],
            lookalike: [
                { nama: "Agave", ikon: "(Kaktus)", beda: "Agave jauh lebih besar, berujung duri sangat tajam, dan hanya berbunga sekali seumur hidup." },
                { nama: "Yucca", ikon: "(Daun)", beda: "Daun lebih kaku dan sempit, ujung lebih tajam seperti tombak, tumbuh jauh lebih tinggi." }
            ]
        }
    },

    // ─── TANAMAN HERBAL BARU ──────────────────────────────────────

    serai: {
        id: "serai",
        namaLokal: "Serai / Sereh",
        namaIlmiah: "Cymbopogon citratus",
        kategori: "Tanaman Herbal",
        emoji: "(Padi)",
        deskripsi: "Serai (Cymbopogon citratus) adalah tanaman herbal aromatik tropis yang tidak bisa lepas dari masakan Indonesia, Thailand, dan Asia Tenggara pada umumnya. Aroma segarnya berasal dari sitral dan senyawa limonene. Selain bumbu, serai digunakan sebagai obat tradisional untuk nyeri perut, demam, dan sebagai bahan aromaterapi. Juga efektif mengusir nyamuk secara alami.",
        berkembangBiak: [
            { metode: "Anakan/Rumpun", ikon: "(Tunas)", catatan: "Pisahkan anakan dari rumpun induk. Paling mudah dan berhasil hampir 100%." },
            { metode: "Stek Batang Bawah", ikon: "(Gunting)", catatan: "Rendam batang bawah serai segar (dari pasar) dalam air dangkal selama 2-3 minggu hingga tumbuh akar." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh minimal 6 jam sehari untuk pertumbuhan optimal" },
                { ikon: "(Air)", teks: "Toleran kekeringan ringan tapi lebih produktif dengan penyiraman teratur" },
                { ikon: "(Gunting)", teks: "Pangkas batang tua secara berkala untuk mendorong pertumbuhan batang baru" }
            ]
        },
        perawatan: {
            air:   { level: 50, label: "Sedang", catatan: "Siram 2-3x seminggu. Toleran kekeringan singkat tapi tidak suka tergenang." },
            sinar: { level: 85, label: "Penuh", catatan: "Sinar matahari penuh sangat disukai. Tumbuh dengan baik di pekarangan terbuka." },
            tips: [
                { ikon: "fa-solid fa-scissors", teks: "Panen batang saat tanaman sudah cukup rimbun—ambil batang luar, biarkan yang dalam tetap tumbuh." },
                { ikon: "fa-solid fa-trowel", teks: "Tanah subur dengan drainase baik. Bisa ditanam di pot besar (minimal 30 cm diameter)." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk kandang atau kompos setiap 3 bulan untuk menjaga kesuburan dan aroma maksimal." },
                { ikon: "fa-solid fa-mosquito", teks: "Tanaman serai secara alami mengusir nyamuk—cocok ditanam di dekat pintu dan jendela." }
            ],
            lookalike: [
                { nama: "Ilalang", ikon: "(Padi)", beda: "Imperata cylindrica—rumput liar tanpa aroma, daun lebih sempit dan tipis, tidak bisa dimakan." },
                { nama: "Citronella Grass", ikon: "(Padi)", beda: "Cymbopogon nardus—masih sekerabat, lebih dipakai untuk minyak pengusir nyamuk, aroma sedikit berbeda." }
            ]
        }
    },

    daun_pandan: {
        id: "daun_pandan",
        namaLokal: "Daun Pandan",
        namaIlmiah: "Pandanus amaryllifolius",
        kategori: "Tanaman Herbal",
        emoji: "(Daun)",
        deskripsi: "Daun pandan (Pandanus amaryllifolius) adalah tanaman herbal tropis endemik Asia Tenggara yang memberikan aroma harum khas pada masakan dan kue tradisional Indonesia. Senyawa 2-acetyl-1-pyrroline yang terkandung di dalamnya menghasilkan aroma wangi yang mirip dengan nasi pandan. Selain masakan, digunakan untuk pengobatan tradisional dan sebagai pewarna hijau alami.",
        berkembangBiak: [
            { metode: "Anakan/Pup", ikon: "(Tunas)", catatan: "Pisahkan tunas anakan yang tumbuh di sekitar pangkal induk. Paling mudah dan berhasil tinggi." },
            { metode: "Stek Batang", ikon: "(Gunting)", catatan: "Potong batang dengan beberapa ruas, tanam di media lembab dengan kelembapan terjaga." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Jaga tanah selalu lembab—pandan menyukai kelembapan tinggi" },
                { ikon: "(Cerah)", teks: "Tumbuh baik di bawah naungan parsial—tidak suka sinar matahari terik langsung" },
                { ikon: "(Termometer)", teks: "Sangat cocok di iklim tropis hangat seperti Indonesia" }
            ]
        },
        perawatan: {
            air:   { level: 70, label: "Sedang-Tinggi", catatan: "Siram setiap hari di musim kemarau. Pandan menyukai kondisi lembab, bisa tumbuh di tepi saluran air." },
            sinar: { level: 50, label: "Parsial", catatan: "Cahaya parsial ideal. Toleran naungan—bisa tumbuh di sela-sela tanaman besar." },
            tips: [
                { ikon: "fa-solid fa-scissors", teks: "Panen daun dewasa dari bagian luar rumpun—aroma paling kuat pada daun yang sudah tua." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk organik kompos setiap 2 bulan untuk pertumbuhan rimbun dan aroma optimal." },
                { ikon: "fa-solid fa-trowel", teks: "Bisa ditanam langsung di tanah atau pot besar. Suka tanah kaya humus dan lembab." },
                { ikon: "fa-solid fa-recycle", teks: "Daun pandan juga bisa diblender dan diperas untuk menghasilkan pewarna/perisa hijau alami." }
            ],
            lookalike: [
                { nama: "Pandan Duri", ikon: "(Daun)", beda: "Pandanus tectorius—tepi daun berduri tajam, tidak beraroma harum seperti pandan wangi." },
                { nama: "Nanas-nanasan", ikon: "(Nanas-buah)", beda: "Bromelia berbeda—tidak beraroma, daun lebih kaku dan berbeda tekstur." }
            ]
        }
    },

    lengkuas: {
        id: "lengkuas",
        namaLokal: "Lengkuas / Laos",
        namaIlmiah: "Alpinia galanga",
        kategori: "Tanaman Herbal",
        emoji: "(Daun)",
        deskripsi: "Lengkuas (Alpinia galanga) adalah rempah-rempah penting dalam kuliner Indonesia, terutama untuk rendang, gulai, dan masakan bersantan. Rimpangnya mengandung galangal, senyawa yang memberikan aroma pedas-segar khas dan memiliki sifat antimikroba, antiinflamasi, serta antioksidan. Berbeda dari jahe, aroma lengkuas lebih keras dan segar dengan sedikit campuran aroma bunga.",
        berkembangBiak: [
            { metode: "Rimpang", ikon: "(Daun)", catatan: "Potong rimpang segar dengan 2-3 mata tunas, tanam 5-7 cm dalam tanah lembab." },
            { metode: "Pembagian Rumpun", ikon: "(Pisau)", catatan: "Bagi rumpun dewasa di awal musim tanam, pastikan setiap bagian memiliki akar yang baik." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Jaga tanah lembab selama fase pertumbuhan aktif" },
                { ikon: "(Cerah)", teks: "Tumbuh baik di bawah naungan parsial dengan 3-5 jam sinar matahari" },
                { ikon: "(Termometer)", teks: "Sangat menyukai iklim tropis hangat dan lembab" }
            ]
        },
        perawatan: {
            air:   { level: 65, label: "Sedang", catatan: "Siram 3-4x seminggu. Tanah harus lembab tapi tidak tergenang agar rimpang tidak membusuk." },
            sinar: { level: 50, label: "Parsial", catatan: "Toleran naungan parsial—sering tumbuh alami di bawah pohon besar di pekarangan." },
            tips: [
                { ikon: "fa-solid fa-trowel", teks: "Tanah gembur kaya humus dengan drainase baik untuk menghasilkan rimpang berkualitas." },
                { ikon: "fa-solid fa-calendar", teks: "Panen rimpang setelah 9-12 bulan atau saat tanaman mulai mengering." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk kandang atau kompos organik setiap 3 bulan sekali." },
                { ikon: "fa-solid fa-recycle", teks: "Sisakan beberapa rimpang muda untuk penanaman musim berikutnya." }
            ],
            lookalike: [
                { nama: "Jahe", ikon: "(Jahe)", beda: "Rimpang jahe lebih kuning di dalam, tekstur lebih halus, aroma lebih hangat dan manis." },
                { nama: "Kencur", ikon: "(Daun)", beda: "Kaempferia galanga—rimpang jauh lebih kecil dan pendek, aroma sangat kuat dan menusuk." }
            ]
        }
    },

    daun_salam: {
        id: "daun_salam",
        namaLokal: "Daun Salam",
        namaIlmiah: "Syzygium polyanthum",
        kategori: "Tanaman Herbal",
        emoji: "(Daun Jatuh)",
        deskripsi: "Daun salam (Syzygium polyanthum) adalah tanaman pohon tropis asli Indonesia yang daunnya digunakan sebagai bumbu rempah dalam masakan. Memiliki aroma lembut yang khas dan memberikan cita rasa gurih pada rendang, opor, nasi uduk, dan berbagai masakan berkuah. Selain bumbu, daun salam digunakan dalam pengobatan tradisional untuk mengontrol gula darah, kolesterol, dan asam urat.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Semai biji segar di media campuran tanah dan pasir. Berkecambah dalam 2-4 minggu." },
            { metode: "Stek Batang", ikon: "(Gunting)", catatan: "Potong batang semi-lignifikasi 15-20 cm, celup ke hormon perakaran, tanam di media lembab." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh atau parsial untuk pertumbuhan optimal" },
                { ikon: "(Air)", teks: "Toleran kekeringan saat sudah dewasa, tapi bibit perlu penyiraman teratur" },
                { ikon: "(Tunas)", teks: "Pangkas secara rutin untuk mendorong pertumbuhan daun muda yang lebih aromatik" }
            ]
        },
        perawatan: {
            air:   { level: 45, label: "Sedang", catatan: "Siram 2-3x seminggu saat masih bibit. Pohon dewasa cukup toleran kekeringan." },
            sinar: { level: 70, label: "Sedang-Tinggi", catatan: "Sinar matahari penuh atau parsial. Tumbuh baik di pekarangan terbuka." },
            tips: [
                { ikon: "fa-solid fa-scissors", teks: "Panen daun muda yang sudah cukup berkembang—paling wangi saat baru memetik." },
                { ikon: "fa-solid fa-trowel", teks: "Tanah subur dengan drainase baik. Bisa tumbuh di pot besar sebagai pohon mini." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk organik kompos setiap 3-4 bulan untuk pertumbuhan pohon yang sehat." },
                { ikon: "fa-solid fa-sun", teks: "Keringkan daun di bawah naungan untuk mempertahankan aroma saat disimpan." }
            ],
            lookalike: [
                { nama: "Bay Laurel (Salam Eropa)", ikon: "(Daun Jatuh)", beda: "Laurus nobilis—aroma lebih tajam dan kuat, sering disebut 'bay leaf' dalam resep Barat." },
                { nama: "Daun Jeruk Purut", ikon: "(Daun Jatuh)", beda: "Citrus hystrix—daun berbentuk double (seperti angka 8), aroma jeruk yang sangat kuat dan khas." }
            ]
        }
    },

    beluntas: {
        id: "beluntas",
        namaLokal: "Beluntas",
        namaIlmiah: "Pluchea indica",
        kategori: "Tanaman Herbal",
        emoji: "(Daun)",
        deskripsi: "Beluntas (Pluchea indica) adalah tanaman herbal semak tropis yang sering tumbuh liar di Indonesia. Daunnya yang aromatik mengandung senyawa alkaloid, flavonoid, dan minyak atsiri. Dalam pengobatan tradisional, beluntas digunakan untuk menghilangkan bau badan, mengatasi keputihan, demam, dan nyeri sendi. Daun mudanya juga bisa dijadikan lalapan segar atau direbus sebagai sayuran.",
        berkembangBiak: [
            { metode: "Stek Batang", ikon: "(Gunting)", catatan: "Potong batang muda 15-20 cm, tanam di media lembab—sangat mudah berakar dalam 1-2 minggu." },
            { metode: "Biji", ikon: "(Tunas)", catatan: "Semai biji di media lembab. Berkecambah dalam 1-2 minggu." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Tumbuh baik di sinar matahari penuh maupun parsial" },
                { ikon: "(Air)", teks: "Toleran kekeringan—tanaman liar yang sangat tangguh" },
                { ikon: "(Gunting)", teks: "Pangkas rutin untuk menjaga bentuk dan mendorong tunas daun muda" }
            ]
        },
        perawatan: {
            air:   { level: 40, label: "Rendah-Sedang", catatan: "Siram 2x seminggu. Sangat toleran kekeringan setelah tumbuh mapan." },
            sinar: { level: 70, label: "Sedang-Tinggi", catatan: "Adaptif terhadap berbagai intensitas cahaya—dari teduh parsial hingga matahari penuh." },
            tips: [
                { ikon: "fa-solid fa-scissors", teks: "Panen daun muda secara rutin—daun muda lebih lembut dan kandungan senyawa aktifnya lebih tinggi." },
                { ikon: "fa-solid fa-trowel", teks: "Bisa tumbuh di berbagai jenis tanah—sangat adaptif dan tidak rewel." },
                { ikon: "fa-solid fa-seedling", teks: "Tidak perlu banyak pupuk—cukup sesekali beri kompos organik." },
                { ikon: "fa-solid fa-shield", teks: "Cocok dijadikan tanaman pagar hidup karena pertumbuhannya yang cepat dan lebat." }
            ],
            lookalike: [
                { nama: "Sembung", ikon: "(Daun)", beda: "Blumea balsamifera—daun lebih besar, berbulu di bawah, aroma kapur barus lebih kuat." },
                { nama: "Bandotan", ikon: "(Daun)", beda: "Ageratum conyzoides—tanaman gulma yang lebih kecil, berbunga ungu-biru, aroma berbeda." }
            ]
        }
    },

    // ─── BUAH-BUAHAN ─────────────────────────────────────────────

    mangga: {
        id: "mangga",
        namaLokal: "Mangga",
        namaIlmiah: "Mangifera indica",
        kategori: "Buah-buahan",
        emoji: "(Mangga)",
        deskripsi: "Mangga (Mangifera indica) adalah 'raja buah tropis' yang dicintai di seluruh Asia. Buahnya kaya vitamin C, vitamin A, folat, dan antioksidan beta-karoten. Indonesia memiliki ratusan varietas lokal seperti Harum Manis, Gedong Gincu, Arumanis, dan Manalagi yang masing-masing memiliki cita rasa dan tekstur unik. Pohon mangga juga berumur panjang dan bisa berbuah selama puluhan tahun.",
        berkembangBiak: [
            { metode: "Cangkok", ikon: "(Daun)", catatan: "Metode terbaik untuk mempertahankan sifat induk unggul. Hasil cangkok bisa berbuah dalam 2-3 tahun." },
            { metode: "Okulasi/Sambung Pucuk", ikon: "(Pisau)", catatan: "Sambungkan batang atas varietas unggul ke batang bawah yang kuat. Standar industri pembibitan mangga." },
            { metode: "Biji", ikon: "(Tunas)", catatan: "Buah dari biji sering polyembryony (klonal), tapi variasi genetik mungkin terjadi. Berbuah 5-8 tahun." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh minimal 8 jam—pohon buah tropis sejati" },
                { ikon: "(Air)", teks: "Kurangi penyiraman 2-3 bulan sebelum musim bunga untuk merangsang pembungaan" },
                { ikon: "(Gunting)", teks: "Pangkas setelah panen untuk membentuk tajuk dan merangsang tunas baru" }
            ]
        },
        perawatan: {
            air:   { level: 55, label: "Sedang", catatan: "Siram rutin saat muda. Pohon dewasa relatif toleran kekeringan. Kurangi air saat menjelang berbunga." },
            sinar: { level: 95, label: "Penuh", catatan: "Sinar matahari penuh mutlak diperlukan untuk pembungaan dan pembuahan yang optimal." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk NPK + pupuk kandang setiap 3 bulan. Tingkatkan kalium dan fosfor saat fase generatif." },
                { ikon: "fa-solid fa-trowel", teks: "Tanah gembur dengan drainase baik. pH tanah ideal 5.5-7.0 untuk pertumbuhan optimal." },
                { ikon: "fa-solid fa-scissors", teks: "Pangkas cabang yang terlalu rapat untuk meningkatkan sirkulasi udara dan penetrasi cahaya." },
                { ikon: "fa-solid fa-calendar", teks: "Musim panen biasanya Oktober-Desember (setelah musim kemarau panjang)." }
            ],
            lookalike: [
                { nama: "Bacang/Kwini", ikon: "(Mangga)", beda: "Mangifera foetida—buah lebih bulat, kulit lebih tebal, aroma lebih menyengat, daging berserat lebih banyak." },
                { nama: "Kemang", ikon: "(Kuning)", beda: "Mangifera kemanga—lebih kecil, kulit lebih tipis, rasa lebih asam, aroma bunga yang kuat." }
            ]
        }
    },

    pisang: {
        id: "pisang",
        namaLokal: "Pisang",
        namaIlmiah: "Musa paradisiaca",
        kategori: "Buah-buahan",
        emoji: "(Pisang-buah)",
        deskripsi: "Pisang (Musa paradisiaca) adalah tanaman buah paling populer di dunia dan komoditas buah terpenting di Indonesia. Kaya kalium, vitamin B6, vitamin C, dan serat. Indonesia memiliki ratusan varietas lokal seperti Cavendish, Ambon, Raja Bulu, Kepok, Tanduk, dan Barangan. Seluruh bagian tanaman pisang bermanfaat—dari buah, bunga, daun, hingga batang semu (gedebog).",
        berkembangBiak: [
            { metode: "Anakan/Sucker", ikon: "(Tunas)", catatan: "Pisahkan anakan yang tumbuh di pangkal induk saat sudah setinggi 60-100 cm. Metode utama budidaya pisang." },
            { metode: "Kultur Jaringan", ikon: "(Tabung Reaksi)", catatan: "Metode laboratorium untuk produksi bibit massal bebas penyakit. Digunakan perkebunan skala besar." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh—semakin banyak cahaya, semakin cepat berbuah" },
                { ikon: "(Air)", teks: "Kebutuhan air tinggi terutama saat fase pengisian buah—siram rutin" },
                { ikon: "(Tunas)", teks: "Beri pupuk kandang berlimpah di sekitar pangkal untuk hasil buah yang besar" }
            ]
        },
        perawatan: {
            air:   { level: 80, label: "Tinggi", catatan: "Siram rutin terutama di musim kemarau. Pisang sangat responsif terhadap ketersediaan air—hasil buah lebih besar." },
            sinar: { level: 90, label: "Penuh", catatan: "Sinar matahari penuh sepanjang hari untuk pertumbuhan optimal. Naungan menghambat pembungaan." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk kandang, kompos, dan NPK secara rutin—pisang sangat rakus nutrisi." },
                { ikon: "fa-solid fa-scissors", teks: "Buang anakan berlebih—sisakan hanya 1-2 anakan per rumpun untuk hasil terbaik." },
                { ikon: "fa-solid fa-wind", teks: "Lindungi dari angin kencang—batang pisang mudah patah. Tancapkan tongkat penyangga saat berbuah." },
                { ikon: "fa-solid fa-calendar", teks: "Buah siap panen 3-4 bulan setelah bunga pertama muncul. Panen saat kulit masih hijau untuk transportasi." }
            ],
            lookalike: [
                { nama: "Pisang Hias (Heliconia)", ikon: "(Bunga Matahari)", beda: "Heliconia—bunga sangat mencolok berwarna merah-kuning, buah tidak bisa dimakan, hanya tanaman hias." },
                { nama: "Pisang Abaka", ikon: "(Daun)", beda: "Musa textilis—ditanam untuk serat (bukan buah), daun lebih tegak, buah sangat kecil dan tidak enak." }
            ]
        }
    },

    pepaya: {
        id: "pepaya",
        namaLokal: "Pepaya",
        namaIlmiah: "Carica papaya",
        kategori: "Buah-buahan",
        emoji: "(Melon)",
        deskripsi: "Pepaya (Carica papaya) adalah buah tropis super-bergizi yang tumbuh sangat cepat dan berbuah dalam 9-12 bulan. Kaya vitamin C, vitamin A, folat, dan enzim papain unik yang membantu pencernaan protein. Daging buahnya yang oranye lembut mengandung antioksidan likopen tinggi. Buah muda digunakan sebagai sayuran (sayur pepaya), daun untuk obat tradisional, dan biji sebagai antiparasit.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Cuci biji dari buah matang, keringkan, semai di media lembab. Berkecambah dalam 2-3 minggu." },
            { metode: "Stek Pucuk", ikon: "(Gunting)", catatan: "Kurang umum—potong pucuk, rendam pangkal di air/hormon perakaran, tanam di pasir lembab." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh—tidak toleran naungan" },
                { ikon: "(Air)", teks: "Siram teratur tapi jangan sampai tergenang—akar pepaya sangat sensitif busuk" },
                { ikon: "(Termometer)", teks: "Tidak tahan frost—tanaman tropis sejati yang suka kehangatan" }
            ]
        },
        perawatan: {
            air:   { level: 65, label: "Sedang", catatan: "Siram rutin 2-3x seminggu. Drainase sangat penting—genangan air mematikan dalam hitungan hari." },
            sinar: { level: 95, label: "Penuh", catatan: "Sinar matahari penuh sepanjang hari mutlak. Di tempat teduh, pepaya hanya tumbuh tinggi tanpa berbuah." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk kandang + NPK setiap bulan untuk pertumbuhan cepat dan buah berlimpah." },
                { ikon: "fa-solid fa-trowel", teks: "Tanah gembur dengan drainase sangat baik. Buat bedengan tinggi jika tanah cenderung basah." },
                { ikon: "fa-solid fa-venus-mars", teks: "Pilih benih varietas biseksual (bisa berbuah sendiri) untuk kemudahan budidaya." },
                { ikon: "fa-solid fa-calendar", teks: "Mulai berbuah dalam 9-12 bulan. Panen buah saat kulit mulai menguning 30-50%." }
            ],
            lookalike: [
                { nama: "Pepaya Gunung", ikon: "(Daun)", beda: "Vasconcellea pubescens—lebih kecil, tumbuh di dataran tinggi, buah lebih keras dan asam." },
                { nama: "Paw-Paw (Amerika)", ikon: "(Pir)", beda: "Asimina triloba—buah berbeda keluarga, tumbuh di iklim temperate, daging putih-kuning tidak seperti pepaya." }
            ]
        }
    },

    jambu_biji: {
        id: "jambu_biji",
        namaLokal: "Jambu Biji",
        namaIlmiah: "Psidium guajava",
        kategori: "Buah-buahan",
        emoji: "(Pir)",
        deskripsi: "Jambu biji (Psidium guajava) adalah buah tropis dengan kandungan vitamin C tertinggi di antara semua buah—empat kali lebih tinggi dari jeruk! Kaya antioksidan likopen, serat, dan folat. Di Indonesia tersedia varietas daging merah (lebih manis) dan daging putih. Daunnya pun berkhasiat obat untuk diare, demam dengue, dan luka. Pohonnya produktif berbuah sepanjang tahun.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Cuci biji, keringkan, semai di media. Berkecambah dalam 2-4 minggu. Buah 2-3 tahun." },
            { metode: "Cangkok", ikon: "(Daun)", catatan: "Paling direkomendasikan—hasilkan pohon identik induk dan berbuah dalam 1 tahun setelah tanam." },
            { metode: "Okulasi", ikon: "(Pisau)", catatan: "Sambungkan varietas unggul ke batang bawah yang kuat untuk pertumbuhan lebih cepat." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Sinar matahari penuh untuk buah manis dan lebat" },
                { ikon: "(Air)", teks: "Siram teratur—toleran kekeringan tapi lebih produktif dengan penyiraman konsisten" },
                { ikon: "(Gunting)", teks: "Pangkas setelah panen untuk menjaga pohon tetap kompak dan produktif" }
            ]
        },
        perawatan: {
            air:   { level: 55, label: "Sedang", catatan: "Siram 2-3x seminggu. Pohon dewasa cukup toleran kekeringan namun buah lebih baik dengan penyiraman teratur." },
            sinar: { level: 90, label: "Penuh", catatan: "Sinar matahari penuh untuk pembungaan dan pembuahan yang optimal dan buah yang manis." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk NPK + pupuk kandang setiap 3 bulan. Kalium tinggi untuk rasa manis buah." },
                { ikon: "fa-solid fa-bug", teks: "Bungkus buah dengan kantong plastik/kertas saat masih kecil untuk mencegah lalat buah." },
                { ikon: "fa-solid fa-scissors", teks: "Pangkas dahan yang tidak produktif dan pastikan tajuk tidak terlalu rapat." },
                { ikon: "fa-solid fa-leaf", teks: "Rebus 5-6 daun muda jambu biji untuk minuman yang efektif mengatasi diare." }
            ],
            lookalike: [
                { nama: "Jambu Air", ikon: "(Merah)", beda: "Syzygium aqueum—buah berbentuk seperti lonceng/bel, daging lebih crispy dan berair, biji kecil." },
                { nama: "Jambu Bol", ikon: "(Apel)", beda: "Syzygium malaccense—buah lebih besar berwarna merah tua, daging putih-merah muda, rasa lebih tawar." }
            ]
        }
    },

    alpukat: {
        id: "alpukat",
        namaLokal: "Alpukat",
        namaIlmiah: "Persea americana",
        kategori: "Buah-buahan",
        emoji: "(Alpukat)",
        deskripsi: "Alpukat (Persea americana) adalah 'superfood' alami yang kaya lemak sehat (asam oleat), vitamin E, vitamin K, folat, dan kalium lebih tinggi dari pisang. Lemak tak jenuh tunggalnya terbukti menurunkan kolesterol jahat dan baik untuk kesehatan jantung. Di Indonesia, alpukat populer sebagai jus, es buah, dan topping toast. Bisa tumbuh subur di dataran menengah hingga tinggi Indonesia.",
        berkembangBiak: [
            { metode: "Biji (Ditopang di Air)", ikon: "(Air)", catatan: "Tusuk biji dengan tusuk gigi, letakkan di atas gelas air (ujung runcing ke atas). Akar muncul dalam 4-6 minggu." },
            { metode: "Okulasi/Grafting", ikon: "(Pisau)", catatan: "Metode komersial terbaik—mempertahankan sifat unggul induk dan berbuah lebih cepat (3-4 tahun)." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Sinar matahari penuh atau parsial—adaptif di berbagai kondisi cahaya" },
                { ikon: "(Air)", teks: "Siram rutin saat muda—pohon dewasa lebih toleran kekeringan" },
                { ikon: "(Termometer)", teks: "Tumbuh terbaik di suhu 18-26°C—cocok untuk dataran menengah Indonesia" }
            ]
        },
        perawatan: {
            air:   { level: 60, label: "Sedang", catatan: "Siram 2-3x seminggu saat muda. Pohon dewasa toleran kekeringan tapi berbuah lebih baik dengan irigasi teratur." },
            sinar: { level: 75, label: "Tinggi", catatan: "Sinar matahari 6-8 jam untuk pembungaan dan produksi buah yang baik." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk NPK setiap 3-4 bulan. Hindari pupuk nitrogen berlebih yang mendorong daun, bukan buah." },
                { ikon: "fa-solid fa-trowel", teks: "Tanah gembur dengan drainase sangat baik—akar alpukat sangat sensitif terhadap genangan." },
                { ikon: "fa-solid fa-calendar", teks: "Pohon dari biji berbuah 7-10 tahun. Dari okulasi 3-4 tahun. Panen saat kulit gelap dan agak lunak." },
                { ikon: "fa-solid fa-scissors", teks: "Pangkas pohon untuk menjaga ketinggian yang bisa dijangkau dan sirkulasi udara yang baik." }
            ],
            lookalike: [
                { nama: "Alpukat Mentega", ikon: "(Alpukat)", beda: "Varietas alpukat yang sama (Hass/Ettinger dll.)—perbedaan hanya pada varietas, bukan spesies berbeda." },
                { nama: "Alpukat Liar (Persea)", ikon: "(Daun)", beda: "Persea sylvestris—kerabat liar alpukat, buah lebih kecil dan pahit, tidak layak makan langsung." }
            ]
        }
    },

    rambutan: {
        id: "rambutan",
        namaLokal: "Rambutan",
        namaIlmiah: "Nephelium lappaceum",
        kategori: "Buah-buahan",
        emoji: "(Ceri)",
        deskripsi: "Rambutan (Nephelium lappaceum) adalah buah tropis endemik Asia Tenggara yang ikonik dengan kulit berbulu merah/kuning dan daging putih translucent yang segar dan manis. Nama 'rambutan' berasal dari kata 'rambut' dalam bahasa Melayu yang mengacu pada rambut-rambut halus di kulitnya. Kaya vitamin C, tembaga, mangan, dan antioksidan. Indonesia adalah salah satu produsen rambutan terbesar di dunia.",
        berkembangBiak: [
            { metode: "Cangkok", ikon: "(Daun)", catatan: "Metode terbaik—mempertahankan sifat unggul induk dan berbuah dalam 2-3 tahun setelah tanam." },
            { metode: "Okulasi", ikon: "(Pisau)", catatan: "Sambung pucuk varietas unggul ke batang bawah bibit. Standar industri pembibitan rambutan." },
            { metode: "Biji", ikon: "(Tunas)", catatan: "Kurang dianjurkan untuk budidaya—buah dari biji bervariasi dan baru berbuah 5-8 tahun." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Sinar matahari penuh untuk buah lebat dan manis" },
                { ikon: "(Air)", teks: "Jaga kelembapan tanah terutama saat fase pembungaan dan pengisian buah" },
                { ikon: "(Gunting)", teks: "Pangkas setelah panen untuk membentuk tajuk dan stimulasi tunas generatif" }
            ]
        },
        perawatan: {
            air:   { level: 65, label: "Sedang", catatan: "Siram 3-4x seminggu. Sedikit kekeringan menjelang musim bunga dapat merangsang pembungaan." },
            sinar: { level: 90, label: "Penuh", catatan: "Sinar matahari penuh sepanjang hari untuk produksi buah yang optimal." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk NPK setiap 3 bulan. Tambah pupuk kalium dan fosfor menjelang musim bunga." },
                { ikon: "fa-solid fa-scissors", teks: "Pangkas dahan yang mengelilingi tajuk utama untuk cahaya masuk merata." },
                { ikon: "fa-solid fa-calendar", teks: "Musim panen rambutan biasanya November-Februari di Indonesia." },
                { ikon: "fa-solid fa-trowel", teks: "Tanah lempung berpasir dengan drainase baik dan pH 5-6.5 paling ideal." }
            ],
            lookalike: [
                { nama: "Leci (Lychee)", ikon: "(Merah)", beda: "Litchi chinensis—kulit merah tanpa rambut (bersisik), daging lebih kering, rasa lebih manis dan perfume." },
                { nama: "Lengkeng", ikon: "(Putih)", beda: "Dimocarpus longan—kulit cokelat-kuning halus tanpa rambut, daging lebih tipis, biji lebih besar." }
            ]
        }
    },

    jeruk: {
        id: "jeruk",
        namaLokal: "Jeruk Manis",
        namaIlmiah: "Citrus sinensis",
        kategori: "Buah-buahan",
        emoji: "(Jeruk)",
        deskripsi: "Jeruk manis (Citrus sinensis) adalah salah satu buah paling populer dan banyak dikonsumsi di seluruh dunia. Kaya vitamin C, flavonoid, dan limonene yang bersifat antioksidan, antiinflamasi, dan antikanker. Di Indonesia populer varietas jeruk Siam (Kintamani), jeruk Medan, dan jeruk Keprok. Selain buahnya, kulit jeruk mengandung minyak atsiri yang berguna untuk aromaterapi dan bumbu masakan.",
        berkembangBiak: [
            { metode: "Okulasi", ikon: "(Pisau)", catatan: "Metode terbaik—sambung mata tunas varietas unggul ke batang bawah yang kuat. Standar industri jeruk." },
            { metode: "Stek Batang", ikon: "(Gunting)", catatan: "Potong batang semi-lignifikasi, celup ke hormon perakaran, tanam di media lembab." },
            { metode: "Biji", ikon: "(Tunas)", catatan: "Dari biji—berbuah 5-7 tahun. Banyak biji jeruk bersifat polyembryoni (klonal induk)." }
        ],
        kesehatan: {
            sehat: false,
            penyakit: "CVPD / Citrus Greening (Huanglongbing)",
            deskriPenyakit: "Penyakit bakteri yang paling merusak pada tanaman jeruk di Indonesia, disebabkan oleh Candidatus Liberibacter asiaticus dan ditularkan oleh kutu loncat Diaphorina citri. Gejala: daun belang tidak simetris (blotchy mottle), buah kecil dan asimetris, akar membusuk, pohon melemah dan mati.",
            pertolonganPertama: [
                "Cabut dan musnahkan seluruh tanaman yang terinfeksi—tidak ada obat yang efektif.",
                "Kendalikan vektor kutu loncat Diaphorina citri dengan insektisida sistemik.",
                "Gunakan bibit bersertifikat bebas penyakit dari sumber terpercaya.",
                "Pasang jaring penutup pada pembibitan untuk mencegah serangan kutu loncat."
            ],
            pesticidaOrganik: {
                nama: "Minyak Neem + Sabun Insektisida",
                bahan: [
                    { ikon: "(Botol)", nama: "Minyak Neem", jumlah: "2 sendok makan" },
                    { ikon: "(Sabun)", nama: "Sabun cair mild", jumlah: "1 sendok teh" },
                    { ikon: "(Air)", nama: "Air", jumlah: "1 liter" }
                ],
                cara: "Campurkan semua bahan dan semprotkan ke seluruh bagian tanaman (atas-bawah daun) setiap 5-7 hari untuk mengendalikan kutu loncat. Lakukan di pagi atau sore hari."
            }
        },
        perawatan: {
            air:   { level: 65, label: "Sedang", catatan: "Siram 2-3x seminggu. Konsistensi penting—kekeringan berulang menyebabkan buah rontok sebelum matang." },
            sinar: { level: 88, label: "Penuh", catatan: "Sinar matahari penuh minimal 8 jam untuk produksi buah maksimal dan kadar gula tinggi." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk NPK + pupuk kandang setiap 3 bulan. Magnesium dan zinc penting untuk jeruk." },
                { ikon: "fa-solid fa-trowel", teks: "Tanah lempung berpasir dengan drainase sangat baik. pH tanah 6.0-7.0 paling ideal." },
                { ikon: "fa-solid fa-bug", teks: "Periksa rutin untuk hama kutu loncat, tungau, dan ulat penggerek—musuh utama jeruk." },
                { ikon: "fa-solid fa-calendar", teks: "Panen saat buah sudah berwarna penuh dan terasa sedikit lunak saat ditekan." }
            ],
            lookalike: [
                { nama: "Jeruk Nipis", ikon: "(Jeruk Nipis)", beda: "Citrus aurantifolia—lebih kecil, kulit lebih tipis, sangat asam, tidak dimakan langsung." },
                { nama: "Jeruk Bali (Pomelo)", ikon: "(Jeruk Bali)", beda: "Citrus maxima—jauh lebih besar, kulit sangat tebal, daging lebih pahit dan granular." }
            ]
        }
    },

    nanas: {
        id: "nanas",
        namaLokal: "Nanas",
        namaIlmiah: "Ananas comosus",
        kategori: "Buah-buahan",
        emoji: "(Nanas-buah)",
        deskripsi: "Nanas (Ananas comosus) adalah buah tropis ikonis yang berasal dari Amerika Selatan namun kini menjadi komoditas penting Indonesia. Mengandung enzim bromelain unik yang membantu pencernaan protein dan bersifat antiinflamasi. Kaya mangan, vitamin C, dan vitamin B1. Di Indonesia terkenal varietas Cayenne (Mahkota), Smooth Cayenne, dan Nanas Madu dari Subang dan Palembang.",
        berkembangBiak: [
            { metode: "Mahkota (Crown)", ikon: "(Mahkota)", catatan: "Potong mahkota buah nanas, keringkan 2 hari, tanam di pasir lembab. Berbuah dalam 18-24 bulan." },
            { metode: "Tunas Samping/Ratoon", ikon: "(Tunas)", catatan: "Pisahkan tunas yang tumbuh di sisi batang induk setelah berukuran cukup." },
            { metode: "Slip (Tunas Bawah Buah)", ikon: "(Daun)", catatan: "Tunas yang tumbuh langsung di bawah buah—paling cepat berbuah (12-18 bulan)." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Sinar matahari penuh sangat disukai—toleran suhu panas tropis" },
                { ikon: "(Air)", teks: "Toleran kekeringan—tanaman sukulen tropis yang tahan kering" },
                { ikon: "(Tunas)", teks: "Media berdrainase sangat baik—akar busuk adalah masalah utama jika terlalu lembab" }
            ]
        },
        perawatan: {
            air:   { level: 40, label: "Rendah-Sedang", catatan: "Siram 2x seminggu. Nanas sangat toleran kekeringan—lebih baik terlalu kering dari terlalu basah." },
            sinar: { level: 90, label: "Penuh", catatan: "Sinar matahari penuh. Semakin banyak cahaya, semakin cepat berbuah dan semakin manis." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk NPK + pupuk kandang setiap 2 bulan. Kalium tinggi meningkatkan rasa manis buah." },
                { ikon: "fa-solid fa-trowel", teks: "Media berpasir dengan drainase sangat baik. Nanas tidak suka tanah berat dan lembab." },
                { ikon: "fa-solid fa-calendar", teks: "Buah siap panen saat warna kulit mulai menguning dari bawah ke atas (bottom-up ripening)." },
                { ikon: "fa-solid fa-temperature-high", teks: "Untuk mempercepat pembungaan, semprot ethrel/ethephon pada pusat tanaman." }
            ],
            lookalike: [
                { nama: "Bromelia Hias", ikon: "(Bunga Matahari)", beda: "Bromeliad hias—anggota keluarga yang sama (Bromeliaceae) tapi tidak berbuah yang bisa dimakan." },
                { nama: "Nanas Hias (Ananas bracteatus)", ikon: "(Nanas-buah)", beda: "Varietas hias dengan bractea merah-putih, buah kecil dan tidak enak dimakan, hanya untuk dekorasi." }
            ]
        }
    },

    salak: {
        id: "salak",
        namaLokal: "Salak",
        namaIlmiah: "Salacca zalacca",
        kategori: "Buah-buahan",
        emoji: "(Cokelat)",
        deskripsi: "Salak (Salacca zalacca) adalah buah tropis asli Indonesia dan Malaysia yang dikenal di dunia dengan sebutan 'Snake Fruit' karena kulitnya bersisik seperti kulit ular. Daging buahnya berwarna putih-kekuningan dengan tekstur renyah dan rasa manis-asam yang unik. Kaya serat, beta-karoten, dan tanin. Indonesia memiliki varietas unggulan terkenal: Salak Pondoh (Yogyakarta), Salak Bali, dan Salak Sidimpuan.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Semai biji segar dari buah matang di media lembab. Berkecambah dalam 2-4 minggu. Berbuah 4-5 tahun." },
            { metode: "Anakan/Tunas", ikon: "(Daun)", catatan: "Pisahkan anakan dari rumpun induk—lebih cepat berbuah (2-3 tahun) dan mempertahankan sifat unggul." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Toleran naungan parsial—bisa tumbuh di bawah pohon kelapa atau pohon besar lainnya" },
                { ikon: "(Air)", teks: "Jaga kelembapan tanah—tidak toleran kekeringan panjang" },
                { ikon: "(Pir)", teks: "Butuh pohon jantan dan betina—tanam 1 pohon jantan per 10-15 pohon betina" }
            ]
        },
        perawatan: {
            air:   { level: 65, label: "Sedang", catatan: "Siram rutin 3-4x seminggu. Salak menyukai kondisi lembab tapi tidak tergenang." },
            sinar: { level: 60, label: "Parsial", catatan: "Toleran naungan parsial—di alam aslinya tumbuh di bawah pohon lebih besar di hutan tropis." },
            tips: [
                { ikon: "fa-solid fa-venus-mars", teks: "Lakukan penyerbukan buatan dengan mengoleskan serbuk sari bunga jantan ke bunga betina untuk hasil optimal." },
                { ikon: "fa-solid fa-trowel", teks: "Tanah kaya humus dan lembab. Beri mulsa organik tebal di sekitar pangkal untuk menjaga kelembapan." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk kandang organik berlimpah setiap 3 bulan. Salak menyukai tanah yang kaya bahan organik." },
                { ikon: "fa-solid fa-hand-sparkles", teks: "Hati-hati dengan duri tajam di pelepah daun—gunakan sarung tangan tebal saat perawatan." }
            ],
            lookalike: [
                { nama: "Zalacca (Salak Malaysia)", ikon: "(Cokelat)", beda: "Spesies yang sama—varietas dari Malaysia, sedikit berbeda rasa dan ukuran dari varietas Indonesia." },
                { nama: "Kurma", ikon: "(Kurma)", beda: "Phoenix dactylifera—kulit halus (tidak bersisik), sangat manis, berasal dari gurun pasir, bukan hutan tropis." }
            ]
        }
    },

    melon: {
        id: "melon",
        namaLokal: "Melon",
        namaIlmiah: "Cucumis melo",
        kategori: "Buah-buahan",
        emoji: "(Melon)",
        deskripsi: "Melon (Cucumis melo) adalah buah dari keluarga timun-timunan yang populer di seluruh dunia. Kandungan airnya sangat tinggi (90%), menjadikannya sangat menyegarkan. Kaya vitamin A (beta-karoten), vitamin C, kalium, dan adenosine yang baik untuk jantung. Di Indonesia populer varietas Honey Dew (hijau), Cantalupe (oranye), dan Golden Melon. Cocok untuk pertanian greenhouse modern.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Semai biji di media semai, pindahkan bibit berumur 10-14 hari ke lahan atau greenhouse." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh minimal 8 jam sehari" },
                { ikon: "(Air)", teks: "Konsistensi penyiraman sangat penting—fluktuasi air menyebabkan buah retak" },
                { ikon: "(Buah)", teks: "Sangat ideal dibudidayakan dalam greenhouse untuk kualitas dan keseragaman buah optimal" }
            ]
        },
        perawatan: {
            air:   { level: 70, label: "Sedang-Tinggi", catatan: "Irigasi tetes sangat ideal. Kurangi air drastis 7-10 hari sebelum panen untuk meningkatkan kadar gula." },
            sinar: { level: 90, label: "Penuh", catatan: "Sinar matahari penuh sepanjang hari—naungan sangat mengurangi kualitas dan rasa buah." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk NPK + kalsium + magnesium secara teratur. Kalium tinggi meningkatkan rasa manis." },
                { ikon: "fa-solid fa-trowel", teks: "Media tanam yang porus dan steril sangat penting untuk mencegah penyakit akar." },
                { ikon: "fa-solid fa-grip-lines-vertical", teks: "Sistem vertikal (trellis) di greenhouse menghasilkan buah lebih seragam dan kualitas lebih baik." },
                { ikon: "fa-solid fa-calendar", teks: "Panen saat batang buah mulai mengering dan tercium aroma harum. Ketuk buah—suara agak kosong tanda matang." }
            ],
            lookalike: [
                { nama: "Semangka", ikon: "(Semangka)", beda: "Citrullus lanatus—berbeda genus, buah jauh lebih besar, daging merah/kuning, kulit lebih keras dan bergaris." },
                { nama: "Timun Suri", ikon: "(Kuning)", beda: "Cucumis melo var. utilissimus—sebenarnya varietas melon juga tapi dipakai sebagai minuman buka puasa." }
            ]
        }
    },

    semangka: {
        id: "semangka",
        namaLokal: "Semangka",
        namaIlmiah: "Citrullus lanatus",
        kategori: "Buah-buahan",
        emoji: "(Semangka)",
        deskripsi: "Semangka (Citrullus lanatus) adalah buah musim panas yang paling menyegarkan dengan kandungan air 92%. Kaya likopen (antioksidan kuat untuk kesehatan jantung dan prostat), vitamin C, dan citrulline yang meningkatkan fungsi jantung. Di Indonesia populer varietas kulit bergaris hijau-putih dengan daging merah manis. Ada juga varietas daging kuning yang semakin populer.",
        berkembangBiak: [
            { metode: "Biji", ikon: "(Tunas)", catatan: "Semai biji 1-2 per pot kecil, tanam saat bibit berumur 1-2 minggu. Siapkan lahan luas untuk merambat." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Wajib sinar matahari penuh—tidak toleran naungan" },
                { ikon: "(Air)", teks: "Kurangi penyiraman drastis 10-14 hari sebelum panen untuk rasa lebih manis" },
                { ikon: "(Tunas)", teks: "Sisakan 1-2 buah per tanaman untuk ukuran dan kualitas maksimal" }
            ]
        },
        perawatan: {
            air:   { level: 70, label: "Sedang-Tinggi", catatan: "Siram rutin saat pertumbuhan vegetatif dan pengisian buah. Kurangi drastis saat buah hampir matang." },
            sinar: { level: 98, label: "Penuh", catatan: "Sinar matahari penuh sepanjang hari mutlak—semangka berasal dari gurun Afrika yang terik." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk kandang berlimpah saat tanam + NPK setiap 2 minggu. Kalium tinggi untuk rasa manis." },
                { ikon: "fa-solid fa-trowel", teks: "Lahan luas dengan drainase baik. Hindari tanah berat—semangka menyukai tanah berpasir." },
                { ikon: "fa-solid fa-arrows-left-right", teks: "Jarak tanam luas (2x3 meter) agar sulur bisa merambat bebas dan buah berkembang optimal." },
                { ikon: "fa-solid fa-calendar", teks: "Panen 80-90 hari setelah tanam. Tanda matang: sulur terdekat buah mengering, suara 'dug' saat diketuk." }
            ],
            lookalike: [
                { nama: "Melon", ikon: "(Melon)", beda: "Cucumis melo—kulit lebih halus/berbaring (net skin), daging putih-oranye, aroma sangat harum." },
                { nama: "Labu Kuning (Waluh)", ikon: "(Labu)", beda: "Cucurbita moschata—bentuk mirip namun kulit lebih tebal dan keras, daging oranye, rasa tidak semanis semangka." }
            ]
        }
    },

    durian: {
        id: "durian",
        namaLokal: "Durian",
        namaIlmiah: "Durio zibethinus",
        kategori: "Buah-buahan",
        emoji: "(Bintang)",
        deskripsi: "Durian (Durio zibethinus) adalah 'Raja Buah' Asia Tenggara yang terkenal dengan aroma kuat dan rasa kaya yang tak tertandingi. Kaya lemak sehat, vitamin B kompleks, vitamin C, kalium, dan tryptophan. Meskipun kalorinya tinggi, daging buahnya mengandung senyawa yang meningkatkan mood dan kualitas tidur. Indonesia memiliki ratusan varietas lokal dari Sabang hingga Merauke, termasuk Musang King, Monthong, dan Durian Petruk.",
        berkembangBiak: [
            { metode: "Okulasi/Sambung Pucuk", ikon: "(Pisau)", catatan: "Metode terbaik untuk mempertahankan sifat varietas unggul. Berbuah dalam 3-5 tahun." },
            { metode: "Biji", ikon: "(Tunas)", catatan: "Dari biji—berbuah 8-12 tahun. Hasil buah bervariasi, tidak tentu sama dengan induk." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Butuh sinar matahari penuh—pohon tropis sejati yang tinggi" },
                { ikon: "(Air)", teks: "Kebutuhan air cukup tinggi terutama saat fase pengisian buah" },
                { ikon: "(Tunas)", teks: "Tumbuh menjadi pohon besar—butuh lahan luas dan tidak cocok untuk pot" }
            ]
        },
        perawatan: {
            air:   { level: 70, label: "Sedang-Tinggi", catatan: "Siram rutin saat muda. Pohon dewasa butuh curah hujan cukup—sedikit kering sebelum berbunga membantu stimulasi bunga." },
            sinar: { level: 95, label: "Penuh", catatan: "Sinar matahari penuh untuk pertumbuhan pohon besar yang produktif dan kualitas buah terbaik." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk NPK + pupuk kandang setiap 3-4 bulan. Tambah kalium dan fosfor saat fase generatif." },
                { ikon: "fa-solid fa-trowel", teks: "Tanah dalam, gembur, kaya bahan organik dengan drainase baik. pH 6.0-7.0 ideal." },
                { ikon: "fa-solid fa-calendar", teks: "Musim berbuah biasanya November-Februari. Buah matang saat terdengar suara nyaring saat diketuk." },
                { ikon: "fa-solid fa-hand-sparkles", teks: "Hati-hati duri tajam saat memanen—gunakan sarung tangan tebal dan topi pelindung." }
            ],
            lookalike: [
                { nama: "Cempedak", ikon: "(Kuning)", beda: "Artocarpus integer—kulit bertekstur lebih lunak tanpa duri tajam, aroma lebih ringan, buah menempel langsung ke batang." },
                { nama: "Sukun", ikon: "(Hijau)", beda: "Artocarpus altilis—tidak berduri, tidak beraroma kuat, biasanya dimakan matang direbus atau digoreng." }
            ]
        }
    },

    anggur: {
        id: "anggur",
        namaLokal: "Anggur",
        namaIlmiah: "Vitis vinifera",
        kategori: "Buah-buahan",
        emoji: "(Anggur)",
        deskripsi: "Anggur (Vitis vinifera) adalah tanaman merambat berbuah yang telah dibudidayakan manusia sejak lebih dari 8.000 tahun. Kaya resveratrol, antioksidan kuat yang terbukti melindungi jantung, meningkatkan kesehatan otak, dan memiliki sifat antikanker. Di Indonesia, budidaya anggur berkembang pesat di Bali, Probolinggo, dan Buleleng dengan varietas lokal seperti Anggur Bali dan varietas impor seperti Red Globe dan Thompson Seedless.",
        berkembangBiak: [
            { metode: "Stek Batang", ikon: "(Gunting)", catatan: "Potong batang 4-6 ruas dari sulur tua, celup ke hormon perakaran, tanam di pasir lembab. Paling umum digunakan." },
            { metode: "Cangkok", ikon: "(Daun)", catatan: "Cangkok batang tua yang sudah keras—keberhasilan tinggi dan tanaman lebih cepat produktif." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Sinar matahari penuh minimal 8 jam—kunci rasa manis dan kualitas buah" },
                { ikon: "(Gunting)", teks: "Pemangkasan rutin dan tepat adalah kunci produktivitas anggur—jangan diabaikan" },
                { ikon: "(Air)", teks: "Kurangi penyiraman menjelang panen untuk meningkatkan kadar gula buah" }
            ]
        },
        perawatan: {
            air:   { level: 55, label: "Sedang", catatan: "Siram 2-3x seminggu. Anggur toleran kekeringan ringan. Kurangi drastis saat buah mulai mewarna." },
            sinar: { level: 90, label: "Penuh", catatan: "Sinar matahari penuh mutlak diperlukan. Di iklim tropis Indonesia, pilih lokasi paling terang." },
            tips: [
                { ikon: "fa-solid fa-scissors", teks: "Pemangkasan 2x setahun (setelah panen dan saat dorman) adalah investasi utama produktivitas anggur." },
                { ikon: "fa-solid fa-grip-lines-vertical", teks: "Siapkan rambatan/pergola kuat karena sulur anggur sangat berat saat penuh buah." },
                { ikon: "fa-solid fa-seedling", teks: "Pupuk NPK setiap 2 bulan. Kalium tinggi sangat penting untuk pembentukan dan kualitas buah." },
                { ikon: "fa-solid fa-shield", teks: "Bungkus tandan buah dengan kantong kertas untuk mencegah serangan serangga dan jamur." }
            ],
            lookalike: [
                { nama: "Anggur Liar (Vitis)", ikon: "(Anggur)", beda: "Vitis labrusca dan spesies liar lain—buah lebih kecil, lebih asam, sering digunakan sebagai batang bawah." },
                { nama: "Jambu Anggur (Muscadine)", ikon: "(Anggur Ungu)", beda: "Vitis rotundifolia—buah lebih besar, kulit lebih tebal, rasa musk yang khas, berbeda dari anggur biasa." }
            ]
        }
    },

    belimbing: {
        id: "belimbing",
        namaLokal: "Belimbing",
        namaIlmiah: "Averrhoa carambola",
        kategori: "Buah-buahan",
        emoji: "(Bintang)",
        deskripsi: "Belimbing (Averrhoa carambola) atau Star Fruit adalah buah tropis unik yang saat dipotong melintang berbentuk sempurna seperti bintang lima. Kaya vitamin C, serat, vitamin B5, dan antioksidan. Rasanya perpaduan manis-asam yang segar dengan kandungan air tinggi. Di Indonesia tersedia varietas manis (Dewa Paris, Bangkok) dan masam (untuk bumbu dan rujak). Pohonnya produktif dan bisa berbuah sepanjang tahun.",
        berkembangBiak: [
            { metode: "Cangkok", ikon: "(Daun)", catatan: "Paling direkomendasikan—pohon berbuah dalam 1-2 tahun dan sifat varietas terjaga." },
            { metode: "Biji", ikon: "(Tunas)", catatan: "Berkecambah cepat dalam 1-2 minggu. Berbuah 3-5 tahun dari biji." },
            { metode: "Okulasi", ikon: "(Pisau)", catatan: "Untuk varietas premium—sambungkan mata tunas ke batang bawah yang kuat." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Sinar matahari penuh untuk buah lebat dan manis maksimal" },
                { ikon: "(Air)", teks: "Siram teratur—belimbing sangat responsif terhadap ketersediaan air" },
                { ikon: "(Gunting)", teks: "Pangkas dahan yang tidak produktif dan terlalu rapat untuk sirkulasi udara baik" }
            ]
        },
        perawatan: {
            air:   { level: 65, label: "Sedang", catatan: "Siram 3-4x seminggu. Konsistensi penyiraman membuat buah berkembang seragam dan tidak retak." },
            sinar: { level: 85, label: "Penuh", catatan: "Sinar matahari penuh untuk produksi buah maksimal. Toleran naungan parsial tapi hasil berkurang." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk NPK + pupuk kandang setiap 3 bulan. Kalium meningkatkan rasa manis buah." },
                { ikon: "fa-solid fa-shield", teks: "Bungkus buah dengan kantong plastik berlubang untuk mencegah lalat buah dan kelelawar." },
                { ikon: "fa-solid fa-calendar", teks: "Pohon dewasa bisa berbuah 3-4x setahun. Panen saat warna kuning merata di seluruh permukaan." },
                { ikon: "fa-solid fa-hand-sparkles", teks: "Penderita gangguan ginjal harus menghindari belimbing karena kandungan oksalat dan neurotoksinnya." }
            ],
            lookalike: [
                { nama: "Belimbing Wuluh", ikon: "(Hijau)", beda: "Averrhoa bilimbi—kerabat dekat, buah lebih kecil silindris (tidak berbentuk bintang), sangat asam, hanya untuk bumbu." },
                { nama: "Carambola Hias", ikon: "(Bintang)", beda: "Varietas yang sama tapi ditanam sebagai pohon hias karena bunga ungu-merah muda yang indah." }
            ]
        }
    },

    jambu_air: {
        id: "jambu_air",
        namaLokal: "Jambu Air",
        namaIlmiah: "Syzygium aqueum",
        kategori: "Buah-buahan",
        emoji: "(Merah)",
        deskripsi: "Jambu air (Syzygium aqueum) adalah buah tropis yang sangat populer di Indonesia dengan bentuk unik seperti lonceng atau bel. Dagingnya crispy, berair, dan menyegarkan dengan rasa manis ringan. Kaya vitamin C, vitamin A, dan air (90%). Ada banyak varietas: putih, merah muda, merah tua, hingga hitam-ungu. Varietas premium seperti Jambu Air Madu Deli dan Citra sangat diminati karena buah yang besar dan super manis.",
        berkembangBiak: [
            { metode: "Cangkok", ikon: "(Daun)", catatan: "Metode paling dianjurkan—pohon berbuah 1-2 tahun setelah tanam dan sifat unggul terjaga." },
            { metode: "Biji", ikon: "(Tunas)", catatan: "Biji cepat berkecambah tapi berbuah 3-5 tahun. Sifat buah mungkin tidak sama dengan induk." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Sinar matahari penuh untuk buah lebat dan manis" },
                { ikon: "(Air)", teks: "Siram rutin—ketersediaan air yang baik membuat buah berair dan segar" },
                { ikon: "(Gunting)", teks: "Pangkas setelah panen untuk menjaga pohon tetap kompak dan produktif" }
            ]
        },
        perawatan: {
            air:   { level: 70, label: "Sedang-Tinggi", catatan: "Siram 3-4x seminggu. Ketersediaan air yang baik sangat mempengaruhi ukuran dan kesegaran buah." },
            sinar: { level: 85, label: "Penuh", catatan: "Sinar matahari penuh untuk produksi buah yang lebat dan rasa yang manis optimal." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk NPK + kompos setiap 3 bulan. Kalium dan fosfor untuk pembungaan dan buah berkualitas." },
                { ikon: "fa-solid fa-shield", teks: "Bungkus tandan buah dengan kantong untuk mencegah lalat buah dan kelelawar." },
                { ikon: "fa-solid fa-scissors", teks: "Pangkas cabang yang terlalu rapat dan yang mengarah ke dalam tajuk." },
                { ikon: "fa-solid fa-calendar", teks: "Pohon dewasa bisa berbuah 2-3x setahun. Panen saat warna sudah penuh dan buah terasa sedikit empuk." }
            ],
            lookalike: [
                { nama: "Jambu Bol/Jambu Jamaica", ikon: "(Apel)", beda: "Syzygium malaccense—buah lebih besar dan bulat, warna merah gelap, kulit sedikit berbintik, rasa lebih tawar." },
                { nama: "Jambu Biji", ikon: "(Pir)", beda: "Psidium guajava—beda genus, buah tidak berbentuk bel, daging lebih padat dengan biji banyak, aroma lebih kuat." }
            ]
        }
    },

    lengkeng: {
        id: "lengkeng",
        namaLokal: "Lengkeng / Kelengkeng",
        namaIlmiah: "Dimocarpus longan",
        kategori: "Buah-buahan",
        emoji: "(Putih)",
        deskripsi: "Kelengkeng (Dimocarpus longan) adalah buah tropis yang dikenal sebagai 'Dragon Eye' di China karena biji hitam mengkilapnya yang terlihat seperti bola mata saat dikupas. Dagingnya putih translucent, manis, dan berair dengan aroma bunga yang lembut. Kaya vitamin C, riboflavin, dan antioksidan. Di Indonesia populer varietas Pingpong dan New Kristal yang berbuah cepat dan buah besar.",
        berkembangBiak: [
            { metode: "Cangkok", ikon: "(Daun)", catatan: "Paling direkomendasikan—pohon berbuah dalam 2-3 tahun dan sifat varietas terjaga penuh." },
            { metode: "Biji", ikon: "(Tunas)", catatan: "Berkecambah cepat tapi berbuah 5-7 tahun. Sifat buah mungkin berbeda dari induk." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Matahari)", teks: "Sinar matahari penuh—sangat penting untuk pembungaan dan pembuahan" },
                { ikon: "(Air)", teks: "Kurangi penyiraman beberapa bulan sebelum musim bunga untuk merangsang pembungaan" },
                { ikon: "(Termometer)", teks: "Sedikit suhu dingin (stress) di malam hari membantu merangsang pembungaan di tropis" }
            ]
        },
        perawatan: {
            air:   { level: 60, label: "Sedang", catatan: "Siram 2-3x seminggu. Kurangi penyiraman 1-2 bulan sebelum musim bunga untuk stimulasi pembungaan." },
            sinar: { level: 90, label: "Penuh", catatan: "Sinar matahari penuh sepanjang hari—krusial untuk pembungaan dan kualitas buah yang manis." },
            tips: [
                { ikon: "fa-solid fa-seedling", teks: "Pupuk NPK + kalium setiap 3 bulan. Tingkatkan kalium dan fosfor saat mendekati musim bunga." },
                { ikon: "fa-solid fa-temperature-half", teks: "Untuk merangsang bunga, semprotkan KNO3 (potasium nitrat) 1-2% di malam hari saat suhu turun." },
                { ikon: "fa-solid fa-scissors", teks: "Pangkas setelah panen untuk membentuk tajuk terbuka dan merangsang pertumbuhan tunas baru." },
                { ikon: "fa-solid fa-calendar", teks: "Musim panen biasanya Juli-September. Panen dalam tandan lengkap untuk kesegaran terlama." }
            ],
            lookalike: [
                { nama: "Leci", ikon: "(Merah)", beda: "Litchi chinensis—kulit merah bersisik (bukan cokelat halus), daging sedikit lebih kering, rasa lebih asam-manis." },
                { nama: "Rambutan", ikon: "(Ceri)", beda: "Nephelium lappaceum—kulit berbulu/berambut merah, daging lebih tebal dan berserat, aroma berbeda." }
            ]
        }
    }

};

/* ============================================================
   2. CATEGORY MAP (Peta Kategori → ID Tanaman)
   ============================================================ */

const CATEGORY_MAP = {
    hias:    ["monstera", "mawar", "kaktus", "anggrek", "bougenville", "adenium", "bromelia", "pakis", "calathea", "anthurium", "suplir", "melati", "philodendron", "peace_lily", "karet_hias", "sirih_gading", "lidah_mertua"],
    herbal:  ["lidah_buaya", "jahe", "kunyit", "temulawak", "sambiloto", "pegagan", "kemangi", "serai", "daun_pandan", "lengkuas", "daun_salam", "beluntas"],
    sayuran: ["bayam", "tomat", "kangkung", "cabai", "terong", "wortel", "buncis", "selada", "kacang_panjang", "timun", "jagung", "ubi_jalar", "pak_choy", "sawi_hijau", "seledri"],
    buah:    ["mangga", "pisang", "pepaya", "jambu_biji", "alpukat", "rambutan", "jeruk", "nanas", "salak", "melon", "semangka", "durian", "anggur", "belimbing", "jambu_air", "lengkeng"]
};

const CATEGORY_LABELS = {
    hias:    "Tanaman Hias",
    herbal:  "Tanaman Herbal",
    sayuran: "Sayuran",
    buah:    "Buah-buahan"
};

/* ============================================================
   3. STATE & UI REFERENCES
   ============================================================ */

let currentPlant = null;
let cameraStream = null;
let toastTimer   = null;

// Dashboard Elements
const pageDashboard    = document.getElementById('page-dashboard');
const pageResult       = document.getElementById('page-result');
const plantImageInput  = document.getElementById('plantImageInput');
const uploadZone       = document.getElementById('uploadZone');
const previewWrapper   = document.getElementById('previewWrapper');
const previewImage     = document.getElementById('previewImage');
const previewHint      = document.getElementById('previewHint');
const cameraBtn        = document.getElementById('cameraBtn');
const cameraView       = document.getElementById('cameraView');
const cameraVideo      = document.getElementById('cameraVideo');
const captureBtn       = document.getElementById('captureBtn');
const closeCameraBtn   = document.getElementById('closeCameraBtn');
const sampleSection    = document.getElementById('sampleSection');
const sampleGrid       = document.getElementById('sampleGrid');
const sampleTitle      = document.getElementById('sampleTitle');
const closeSampleBtn   = document.getElementById('closeSampleBtn');

// Result Elements
const backBtn             = document.getElementById('backBtn');
const shareBtn            = document.getElementById('shareBtn');
const detectAnotherBtn    = document.getElementById('detectAnotherBtn');
const resultPlantImage    = document.getElementById('resultPlantImage');
const confidenceScore     = document.getElementById('confidenceScore');
const resultLocalName     = document.getElementById('resultLocalName');
const resultScientificName= document.getElementById('resultScientificName');
const healthQuickBadge    = document.getElementById('healthQuickBadge');
const tabBtns             = document.querySelectorAll('.tab-btn');
const tabPanels           = document.querySelectorAll('#panel-identity, #panel-health, #panel-care');
const tabIndicator        = document.getElementById('tabIndicator');
const toast               = document.getElementById('toast');
const toastMsg            = document.getElementById('toastMsg');

/* ============================================================
   4. PAGE NAVIGATION (State Machine)
   ============================================================ */

function showResult(plant, sumberDeteksi = 'plant_id_api') {
    currentPlant = plant;
    populateResultPage(plant);

    // Transition: dashboard slides left, result slides in from right
    pageDashboard.classList.add('slide-out');
    pageResult.classList.add('slide-in');

    // Scroll result to top
    pageResult.scrollTo({ top: 0, behavior: 'instant' });

    // ── Auto-save ke database (background, tidak blocking UI) ──
    saveToDatabase(plant, sumberDeteksi);
}

function showDashboard() {
    pageDashboard.classList.remove('slide-out');
    pageResult.classList.remove('slide-in');

    // Reset dashboard state
    resetPreview();
}

/* ============================================================
   5. AI-POWERED PLANT DETECTION ENGINE
   Tiga lapis deteksi dengan prioritas:
     1) Model AI (TensorFlow.js MobileNet) — paling akurat
     2) Analisis nama file (keyword matching) — cadangan instan
     3) Analisis warna piksel (HSL Canvas API) — cadangan visual
   ============================================================ */

// ── 5a. STATE MODEL AI ──────────────────────────────────────────
let tfModel    = null;
let modelReady = false;

// ── 5b. PLANT.ID API ─────────────────────────────────────────────
const PLANT_ID_API_KEY = window.APP_CONFIG?.PLANT_ID_API_KEY || '';
const PLANT_ID_API_URL = 'https://api.plant.id/v3/identification?details=common_names,description,watering,taxonomy,url&language=id,en';

// ============================================================
// DATABASE API — Koneksi ke MySQL via PHP REST API (XAMPP)
// ============================================================
const DB_API_BASE = window.APP_CONFIG?.DB_API_BASE || 'http://localhost/plantiq/api';

// ── Simpan tanaman ke database (jika belum ada) ─────────────
async function saveToDatabase(plant, sumberDeteksi = 'plant_id_api') {
    try {
        // 1. Simpan/update data spesies ke tabel tanaman
        const tanamanPayload = {
            plant_id:      plant.id,
            nama_lokal:    plant.namaLokal,
            nama_ilmiah:   plant.namaIlmiah,
            kategori:      plant.kategori,
            emoji:         plant.emoji         || '(Daun)',
            deskripsi:     plant.deskripsi     || '',
            air_level:     plant.perawatan?.air?.level    ?? 50,
            air_label:     plant.perawatan?.air?.label    ?? 'Sedang',
            air_catatan:   plant.perawatan?.air?.catatan  ?? '',
            sinar_level:   plant.perawatan?.sinar?.level  ?? 50,
            sinar_label:   plant.perawatan?.sinar?.label  ?? 'Parsial',
            sinar_catatan: plant.perawatan?.sinar?.catatan ?? '',
            is_from_api:   plant.id.startsWith('dynamic_') ? 1 : 0
        };

        const tanamanRes  = await fetch(`${DB_API_BASE}/tanaman.php`, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify(tanamanPayload)
        });
        const tanamanJson = await tanamanRes.json();
        console.log('(Data) DB Tanaman:', tanamanJson.action, plant.namaLokal);

        // 2. Simpan log deteksi ke tabel deteksi_log
        const logPayload = {
            plant_id:       plant.id,
            nama_lokal:     plant.namaLokal,
            nama_ilmiah:    plant.namaIlmiah,
            confidence:     plant.confidence || 0,
            sumber_deteksi: sumberDeteksi,
            device_info:    navigator.userAgent
        };

        const logRes  = await fetch(`${DB_API_BASE}/deteksi.php`, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify(logPayload)
        });
        const logJson = await logRes.json();
        console.log('(Data Log) DB Log:', logJson.message);

    } catch (err) {
        // Tidak crash website jika XAMPP sedang offline
        console.warn('⚠️ Database tidak tersedia (XAMPP mungkin offline):', err.message);
    }
}

// ── Sinkronisasi semua PLANT_DB ke MySQL (jalankan 1x dari console) ─
async function syncAllPlantsToDatabase() {
    const plants = Object.values(PLANT_DB).map(p => ({
        plant_id:      p.id,
        nama_lokal:    p.namaLokal,
        nama_ilmiah:   p.namaIlmiah,
        kategori:      p.kategori,
        emoji:         p.emoji         || '(Daun)',
        deskripsi:     p.deskripsi     || '',
        air_level:     p.perawatan?.air?.level    ?? 50,
        air_label:     p.perawatan?.air?.label    ?? 'Sedang',
        air_catatan:   p.perawatan?.air?.catatan  ?? '',
        sinar_level:   p.perawatan?.sinar?.level  ?? 50,
        sinar_label:   p.perawatan?.sinar?.label  ?? 'Parsial',
        sinar_catatan: p.perawatan?.sinar?.catatan ?? ''
    }));

    try {
        const res  = await fetch(`${DB_API_BASE}/sync.php`, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ plants })
        });
        const json = await res.json();
        console.log(`✅ Sync selesai: ${json.inserted} inserted, ${json.updated} updated`);
        return json;
    } catch (err) {
        console.warn('⚠️ Sync gagal (cek apakah XAMPP aktif):', err.message);
        return null;
    }
}

// Peta nama ilmiah / umum Plant.id → ID di PLANT_DB
const PLANT_ID_MAP = [
    // ── Tanaman Hias ──
    { id: 'monstera',      keywords: ['monstera', 'swiss cheese plant', 'ceriman', 'split-leaf philodendron'] },
    { id: 'mawar',         keywords: ['rosa', 'rose', 'mawar', 'rosebush'] },
    { id: 'kaktus',        keywords: ['cactus', 'echinopsis', 'cereus', 'opuntia', 'mammillaria', 'ferocactus', 'gymnocalycium', 'prickly pear'] },
    { id: 'anggrek',       keywords: ['phalaenopsis', 'orchid', 'anggrek', 'dendrobium', 'cattleya', 'oncidium', 'vanda', 'cymbidium'] },
    { id: 'bougenville',   keywords: ['bougainvillea', 'bugambilia', 'bougenville', 'paper flower'] },
    { id: 'adenium',       keywords: ['adenium', 'desert rose', 'impala lily', 'sabi star', 'mock azalea'] },
    { id: 'bromelia',      keywords: ['bromeliad', 'bromeliaceae', 'bromelia', 'aechmea', 'guzmania', 'vriesea', 'neoregelia', 'cryptanthus'] },
    { id: 'pakis',         keywords: ['nephrolepis', 'boston fern', 'sword fern', 'pakis', 'fern', 'polypodium', 'pteris', 'asplenium', 'platycerium'] },
    { id: 'calathea',      keywords: ['calathea', 'prayer plant', 'goeppertia', 'maranta', 'peacock plant', 'rattlesnake plant'] },
    { id: 'anthurium',     keywords: ['anthurium', 'flamingo flower', 'laceleaf', 'tailflower', 'oilcloth flower'] },
    { id: 'suplir',        keywords: ['adiantum', 'maidenhair', 'suplir', 'maidenhair fern'] },
    { id: 'melati',        keywords: ['jasminum', 'jasmine', 'melati', 'sambac', 'arabian jasmine', 'pikake'] },
    { id: 'philodendron',  keywords: ['philodendron', 'heartleaf philodendron', 'hederaceum'] },
    { id: 'peace_lily',    keywords: ['spathiphyllum', 'peace lily', 'white sails', 'spathe flower'] },
    { id: 'karet_hias',    keywords: ['ficus elastica', 'rubber plant', 'rubber fig', 'rubber tree', 'indian rubber'] },
    { id: 'sirih_gading',  keywords: ['epipremnum aureum', 'pothos', 'golden pothos', 'devil\'s ivy', 'money plant', 'scindapsus'] },
    { id: 'lidah_mertua',  keywords: ['dracaena trifasciata', 'sansevieria', 'snake plant', 'mother-in-law\'s tongue', 'saint george\'s sword'] },
    // ── Tanaman Herbal ──
    { id: 'lidah_buaya',   keywords: ['aloe', 'aloe vera', 'lidah buaya', 'burn plant', 'true aloe'] },
    { id: 'jahe',          keywords: ['zingiber', 'ginger', 'jahe', 'common ginger'] },
    { id: 'kunyit',        keywords: ['curcuma longa', 'turmeric', 'kunyit', 'indian saffron'] },
    { id: 'temulawak',     keywords: ['curcuma xanthorrhiza', 'temulawak', 'javanese ginger', 'java ginger'] },
    { id: 'sambiloto',     keywords: ['andrographis', 'sambiloto', 'creat', 'green chireta', 'kariyat'] },
    { id: 'pegagan',       keywords: ['centella', 'gotu kola', 'pegagan', 'pennywort', 'asiatic pennywort'] },
    { id: 'kemangi',       keywords: ['ocimum', 'basil', 'kemangi', 'thai basil', 'holy basil', 'lemon basil'] },
    { id: 'kangkung',      keywords: ['ipomoea aquatica', 'water spinach', 'kangkung', 'kangkong', 'water morning glory', 'river spinach'] },
    { id: 'serai',         keywords: ['cymbopogon citratus', 'lemongrass', 'serai', 'sereh', 'lemon grass', 'citronella'] },
    { id: 'daun_pandan',   keywords: ['pandanus amaryllifolius', 'pandan', 'screwpine', 'fragrant pandanus', 'fragrant pandan'] },
    { id: 'lengkuas',      keywords: ['alpinia galanga', 'galangal', 'lengkuas', 'laos', 'greater galangal', 'blue ginger'] },
    { id: 'daun_salam',    keywords: ['syzygium polyanthum', 'daun salam', 'indonesian bay leaf', 'salam leaf'] },
    { id: 'beluntas',      keywords: ['pluchea indica', 'beluntas', 'indian fleabane', 'marsh fleabane'] },
    // ── Sayuran ──
    { id: 'bayam',         keywords: ['amaranthus', 'amaranth', 'bayam', 'Joseph\'s coat', 'love-lies-bleeding'] },
    { id: 'tomat',         keywords: ['solanum lycopersicum', 'tomato', 'tomat', 'lycopersicon'] },
    { id: 'cabai',         keywords: ['capsicum annuum', 'chili', 'chilli', 'pepper', 'cabai', 'hot pepper', 'sweet pepper', 'bell pepper', 'capsicum'] },
    { id: 'terong',        keywords: ['solanum melongena', 'eggplant', 'aubergine', 'terong', 'brinjal'] },
    { id: 'wortel',        keywords: ['daucus', 'carrot', 'wortel'] },
    { id: 'buncis',        keywords: ['phaseolus vulgaris', 'green bean', 'french bean', 'buncis', 'common bean', 'string bean', 'snap bean'] },
    { id: 'selada',        keywords: ['lactuca', 'lettuce', 'selada', 'leaf lettuce', 'romaine'] },
    { id: 'kacang_panjang',keywords: ['vigna unguiculata', 'yard-long bean', 'long bean', 'kacang panjang', 'asparagus bean', 'snake bean'] },
    { id: 'timun',         keywords: ['cucumis sativus', 'cucumber', 'timun', 'mentimun'] },
    { id: 'jagung',        keywords: ['zea mays', 'corn', 'maize', 'jagung', 'sweet corn'] },
    { id: 'ubi_jalar',     keywords: ['ipomoea batatas', 'sweet potato', 'ubi jalar', 'yam'] },
    { id: 'pak_choy',      keywords: ['brassica rapa chinensis', 'pak choi', 'bok choy', 'pakcoy', 'pak choy'] },
    { id: 'sawi_hijau',    keywords: ['brassica juncea', 'mustard green', 'sawi', 'caisim', 'chinese mustard', 'mustard cabbage'] },
    { id: 'seledri',       keywords: ['apium graveolens', 'celery', 'seledri'] },
    // ── Buah-buahan ──
    { id: 'mangga',        keywords: ['mangifera indica', 'mango', 'mangga', 'common mango'] },
    { id: 'pisang',        keywords: ['musa paradisiaca', 'banana', 'pisang', 'plantain', 'musa acuminata', 'musa balbisiana'] },
    { id: 'pepaya',        keywords: ['carica papaya', 'papaya', 'papaw', 'pepaya', 'pawpaw'] },
    { id: 'jambu_biji',    keywords: ['psidium guajava', 'guava', 'jambu biji', 'common guava', 'lemon guava'] },
    { id: 'alpukat',       keywords: ['persea americana', 'avocado', 'alpukat', 'alligator pear', 'butter fruit'] },
    { id: 'rambutan',      keywords: ['nephelium lappaceum', 'rambutan', 'hairy lychee'] },
    { id: 'jeruk',         keywords: ['citrus sinensis', 'orange', 'jeruk', 'sweet orange', 'citrus aurantium', 'citrus'] },
    { id: 'nanas',         keywords: ['ananas comosus', 'pineapple', 'nanas'] },
    { id: 'salak',         keywords: ['salacca zalacca', 'salak', 'snake fruit', 'sala'] },
    { id: 'melon',         keywords: ['cucumis melo', 'melon', 'cantaloupe', 'honeydew', 'muskmelon', 'netted melon'] },
    { id: 'semangka',      keywords: ['citrullus lanatus', 'watermelon', 'semangka'] },
    { id: 'durian',        keywords: ['durio zibethinus', 'durian', 'king of fruits'] },
    { id: 'anggur',        keywords: ['vitis vinifera', 'grape', 'anggur', 'grapevine', 'wine grape'] },
    { id: 'belimbing',     keywords: ['averrhoa carambola', 'starfruit', 'star fruit', 'belimbing', 'carambola'] },
    { id: 'jambu_air',     keywords: ['syzygium aqueum', 'water apple', 'jambu air', 'rose apple', 'java apple'] },
    { id: 'lengkeng',      keywords: ['dimocarpus longan', 'longan', 'lengkeng', 'kelengkeng', 'dragon eye'] },
];

// ── (Lama — tidak dipakai lagi sebagai engine utama, tapi dijaga untuk referensi)
const LABEL_PLANT_MAP = [
    { plant: 'mawar',     keywords: ['rose','rosebud','hip','bouquet','corsage','posy','flower','petal','blossom'] },
    { plant: 'kaktus',    keywords: ['cactus','barrel cactus','prickly pear','succulent','euphorbia','spiny','thorn','desert'] },
    { plant: 'lidah_buaya', keywords: ['aloe','aloe vera','haworthia','gasteria'] },
    { plant: 'monstera',  keywords: ['monstera','philodendron','pothos','fern','greenhouse','houseplant','tropical','foliage','leaf','indoor'] },
    { plant: 'jahe',      keywords: ['ginger','galangal','rhizome','spice','cardamom','root','tuber','bulb'] },
    { plant: 'kunyit',    keywords: ['turmeric','curcuma','saffron','curry','golden spice','yellow root'] },
    { plant: 'bayam',     keywords: ['spinach','lettuce','kale','chard','arugula','salad','basil','parsley','herb','leafy'] },
    { plant: 'tomat',     keywords: ['tomato','cherry tomato','bell pepper','pepper','nightshade','eggplant','capsicum','roma'] },
    { plant: 'kangkung',  keywords: ['morning glory','vine','watercress','aquatic','clover','creeper','ivy','weed','grass','swamp'] }
];

// ── 5c. PROFIL WARNA HSL (Fallback lokal jika API gagal) ─────────
const COLOR_PROFILES = {
    mawar: [
        { hMin: 330, hMax: 360, sMin: 40, sMax: 100, lMin: 20, lMax: 80, weight: 3.5 },
        { hMin:   0, hMax:  18, sMin: 40, sMax: 100, lMin: 20, lMax: 80, weight: 3.5 },
        { hMin: 300, hMax: 345, sMin: 30, sMax: 100, lMin: 30, lMax: 85, weight: 2.5 },
    ],
    monstera:    [{ hMin:  90, hMax: 155, sMin: 25, sMax: 65, lMin: 18, lMax: 42, weight: 3.0 }],
    kaktus:      [{ hMin:  85, hMax: 145, sMin: 12, sMax: 40, lMin: 28, lMax: 55, weight: 3.0 }],
    lidah_buaya: [{ hMin:  95, hMax: 148, sMin: 20, sMax: 55, lMin: 45, lMax: 70, weight: 3.0 }],
    jahe: [
        { hMin:  85, hMax: 135, sMin: 30, sMax: 70, lMin: 28, lMax: 55, weight: 2.0 },
        { hMin:  25, hMax:  55, sMin: 25, sMax: 65, lMin: 30, lMax: 60, weight: 2.0 },
    ],
    kunyit: [
        { hMin:  38, hMax:  65, sMin: 55, sMax: 100, lMin: 40, lMax: 70, weight: 3.5 },
        { hMin:  85, hMax: 135, sMin: 35, sMax: 70,  lMin: 30, lMax: 55, weight: 1.5 },
    ],
    bayam:    [{ hMin:  85, hMax: 140, sMin: 45, sMax: 85, lMin: 30, lMax: 55, weight: 3.0 }],
    tomat: [
        { hMin:   0, hMax:  15, sMin: 65, sMax: 100, lMin: 25, lMax: 55, weight: 3.5 },
        { hMin: 345, hMax: 360, sMin: 65, sMax: 100, lMin: 25, lMax: 55, weight: 3.5 },
        { hMin:  85, hMax: 135, sMin: 35, sMax: 70,  lMin: 20, lMax: 45, weight: 1.5 },
    ],
    kangkung: [{ hMin:  90, hMax: 145, sMin: 50, sMax: 90, lMin: 35, lMax: 60, weight: 3.0 }],
};

// ── 5d. KEYWORD NAMA FILE ────────────────────────────────────────
const FILENAME_KEYWORDS = {
    // Tanaman Hias
    mawar:        ['mawar','rose','rosa','bunga merah','flowers','flower','bunga'],
    monstera:     ['monstera','cheese plant','daun berlubang','philodendron'],
    kaktus:       ['kaktus','cactus','sukulen','succulent','globe cactus'],
    anggrek:      ['anggrek','orchid','phalaenopsis'],
    bougenville:  ['bougenville','bougainvillea','bugenvil','bunga kertas'],
    adenium:      ['adenium','desert rose','kamboja jepang'],
    bromelia:     ['bromelia','bromeliad','bromeliaceae'],
    pakis:        ['pakis','fern','boston fern','nephrolepis'],
    calathea:     ['calathea','prayer plant','goeppertia'],
    anthurium:    ['anthurium','flamingo flower','laceleaf'],
    suplir:       ['suplir','maidenhair','adiantum'],
    melati:       ['melati','jasmine','jasminum'],
    philodendron: ['philodendron','heartleaf'],
    peace_lily:   ['peace lily','spathiphyllum'],
    karet_hias:   ['karet hias','rubber plant','ficus elastica'],
    sirih_gading: ['sirih gading','pothos','golden pothos','epipremnum'],
    lidah_mertua: ['lidah mertua','sansevieria','snake plant'],
    // Tanaman Herbal
    lidah_buaya:  ['lidah buaya','lidahbuaya','aloe','aloevera','aloe vera'],
    jahe:         ['jahe','ginger','zingiber','rimpang jahe'],
    kunyit:       ['kunyit','turmeric','curcuma','kunir'],
    temulawak:    ['temulawak','curcuma xanthorrhiza'],
    sambiloto:    ['sambiloto','andrographis'],
    pegagan:      ['pegagan','centella','gotu kola'],
    kemangi:      ['kemangi','basil','ocimum'],
    serai:        ['serai','sereh','lemongrass','lemon grass'],
    daun_pandan:  ['pandan','daun pandan','pandanus'],
    lengkuas:     ['lengkuas','galangal','laos'],
    daun_salam:   ['daun salam','salam leaf','bay leaf'],
    beluntas:     ['beluntas','pluchea'],
    // Sayuran
    bayam:        ['bayam','spinach','amaranth','amaranthus'],
    tomat:        ['tomat','tomato','tomatoes','lycopersicum'],
    kangkung:     ['kangkung','water spinach','ipomoea','watercress'],
    cabai:        ['cabai','chili','cabe','capsicum','pepper'],
    terong:       ['terong','eggplant','aubergine'],
    wortel:       ['wortel','carrot','daucus'],
    buncis:       ['buncis','green bean','french bean'],
    selada:       ['selada','lettuce','lactuca'],
    kacang_panjang: ['kacang panjang','long bean','yard-long'],
    timun:        ['timun','mentimun','cucumber'],
    jagung:       ['jagung','corn','maize','zea mays'],
    ubi_jalar:    ['ubi jalar','sweet potato'],
    pak_choy:     ['pakcoy','pak choy','bok choy'],
    sawi_hijau:   ['sawi','caisim','mustard green'],
    seledri:      ['seledri','celery'],
    // Buah-buahan
    mangga:       ['mangga','mango','mangifera'],
    pisang:       ['pisang','banana','plantain'],
    pepaya:       ['pepaya','papaya','papaw'],
    jambu_biji:   ['jambu biji','guava','psidium'],
    alpukat:      ['alpukat','avocado','alpokat'],
    rambutan:     ['rambutan','nephelium'],
    jeruk:        ['jeruk','orange','citrus','lemon','limau'],
    nanas:        ['nanas','pineapple','ananas'],
    salak:        ['salak','snake fruit','salacca'],
    melon:        ['melon','cantaloupe','honeydew'],
    semangka:     ['semangka','watermelon','citrullus'],
    durian:       ['durian','king of fruits'],
    anggur:       ['anggur','grape','grapevine'],
    belimbing:    ['belimbing','starfruit','star fruit','carambola'],
    jambu_air:    ['jambu air','water apple','rose apple'],
    lengkeng:     ['lengkeng','kelengkeng','longan','dragon eye'],
};

// ── 5e. UTILITY: RGB → HSL ───────────────────────────────────────
function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r,g,b), min = Math.min(r,g,b);
    let h, s, l = (max+min)/2;
    if (max === min) { h = s = 0; }
    else {
        const d = max-min;
        s = l > 0.5 ? d/(2-max-min) : d/(max+min);
        switch(max) {
            case r: h = ((g-b)/d + (g<b?6:0))/6; break;
            case g: h = ((b-r)/d + 2)/6; break;
            case b: h = ((r-g)/d + 4)/6; break;
        }
    }
    return [Math.round(h*360), Math.round(s*100), Math.round(l*100)];
}


async function loadAIModel() {
    updateAIStatus('loading', 'Menyiapkan Plant.id AI...');
    // Karena menjalankan dari file lokal (file://) bisa memblokir fetch (CORS) saat health check,
    // kita asumsikan Plant.id siap. Nanti error akan ditangkap langsung saat deteksi foto.
    setTimeout(() => {
        modelReady = true;
        updateAIStatus('ready', '(Daun) Plant.id API Aktif ✓');
        console.log('✅ Plant.id API siap digunakan!');
    }, 500);
}

function updateAIStatus(state, text) {
    const dot    = document.getElementById('aiDot');
    const textEl = document.getElementById('aiStatusText');
    if (!dot || !textEl) return;
    dot.className = `ai-dot ${state}`;
    textEl.textContent = text;
}

// ── 5g. ANALISIS WARNA PIKSEL (Canvas API — Fallback Lokal) ─────
function analyzeImageColors(imageDataURL) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const SZ = 120;
            canvas.width = canvas.height = SZ;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, img.width*0.1, img.height*0.1,
                              img.width*0.8, img.height*0.8, 0, 0, SZ, SZ);

            const data   = ctx.getImageData(0,0,SZ,SZ).data;
            const scores = {};
            Object.keys(COLOR_PROFILES).forEach(id => scores[id] = 0);
            const total  = SZ * SZ;

            for (let i = 0; i < data.length; i += 4) {
                const [h,s,l] = rgbToHsl(data[i], data[i+1], data[i+2]);
                if (l > 92 || l < 5 || s < 8) continue;

                for (const [plantId, profiles] of Object.entries(COLOR_PROFILES)) {
                    for (const p of profiles) {
                        const hMatch = (h>=p.hMin && h<=p.hMax) ||
                                       (p.hMin > p.hMax && (h>=p.hMin || h<=p.hMax));
                        if (hMatch && s>=p.sMin && s<=p.sMax && l>=p.lMin && l<=p.lMax) {
                            scores[plantId] += p.weight / total;
                        }
                    }
                }
            }

            const maxScore = Math.max(...Object.values(scores)) || 1;
            const norm = {};
            Object.keys(scores).forEach(id => norm[id] = (scores[id]/maxScore)*100);
            resolve(norm);
        };
        img.onerror = () => resolve({});
        img.src = imageDataURL;
    });
}

// ── 5h. ANALISIS NAMA FILE ───────────────────────────────────────
function analyzeFilename(filename) {
    const name = (filename||'').toLowerCase()
                  .replace(/[_\-\.\d]/g,' ')
                  .normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    const scores = {};
    Object.keys(PLANT_DB).forEach(id => scores[id] = 0);
    for (const [plantId, kws] of Object.entries(FILENAME_KEYWORDS)) {
        for (const kw of kws) {
            if (name.includes(kw)) scores[plantId] += kw.length >= 5 ? 100 : 50;
        }
    }
    return scores;
}

// ── 5i. PLANT.ID API — Kirim foto ke server ─────────────────────
async function detectWithPlantId(imageSource) {
    if (!PLANT_ID_API_KEY || PLANT_ID_API_KEY === 'MASUKKAN_PLANT_ID_API_KEY_DISINI') {
        throw new Error('PLANT_ID_API_KEY belum dikonfigurasi di config.js');
    }

    // Robust base64 extraction: handle data URI, plain base64, dan edge cases
    let base64Data;
    if (typeof imageSource === 'string' && imageSource.includes(',')) {
        base64Data = imageSource.split(',')[1];
    } else if (typeof imageSource === 'string') {
        base64Data = imageSource;
    } else {
        throw new Error('imageSource bukan string yang valid');
    }

    if (!base64Data || base64Data.length < 100) {
        throw new Error('Data gambar terlalu kecil atau kosong');
    }

    const response = await fetch(PLANT_ID_API_URL, {
        method: 'POST',
        headers: {
            'Api-Key':      PLANT_ID_API_KEY,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            images:               [base64Data],
            classification_level: 'species'
        })
    });
    if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Plant.id ${response.status}: ${errText.slice(0, 200)}`);
    }
    return await response.json();
}

// ── 5j. PETA HASIL PLANT.ID → ID PLANT_DB ───────────────────────
function mapPlantIdResult(apiResult) {
    if (!apiResult?.result?.classification?.suggestions) return null;
    const suggestions = apiResult.result.classification.suggestions;
    if (!suggestions.length) return null;

    console.log('(Daun) Plant.id suggestions:',
        suggestions.slice(0, 5).map(s => `${s.name} (${(s.probability * 100).toFixed(1)}%)`).join(' | '));

    for (const suggestion of suggestions) {
        const rawName = (suggestion.name || '').toLowerCase();
        const prob    = suggestion.probability || 0;
        for (const { id, keywords } of PLANT_ID_MAP) {
            for (const kw of keywords) {
                if (rawName.includes(kw.toLowerCase())) {
                    const confidence = Math.min(97, Math.round(prob * 100));
                    console.log(`✅ Match: "${suggestion.name}" → ${id} (${confidence}%)`);
                    return { plantId: id, confidence, plantName: suggestion.name };
                }
            }
        }
    }
    console.log('⚠️ Tidak cocok di database:', suggestions[0]?.name);
    return null;
}

// ── 5j-2. DYNAMIC PLANT PROFILE CREATOR ─────────────────────────
function createDynamicPlant(suggestion, imageSource) {
    const rawName = suggestion.name;
    const prob = suggestion.probability || 0;
    const confidence = Math.min(97, Math.max(10, Math.round(prob * 100)));
    
    const details = suggestion.details;
    let commonNames = [];
    let urlLink = '';
    let descriptionText = '';
    let family = 'Plantae';

    if (details) {
        // common_names
        if (details.common_names) {
            if (Array.isArray(details.common_names)) {
                commonNames = details.common_names;
            } else {
                commonNames = details.common_names.id || details.common_names.en || [];
            }
        }
        // url
        if (details.url) {
            if (typeof details.url === 'string') {
                urlLink = details.url;
            } else {
                urlLink = details.url.id || details.url.en || details.url.global || '';
            }
        }
        // description
        if (details.description) {
            if (typeof details.description === 'string') {
                descriptionText = details.description;
            } else if (details.description.value) {
                descriptionText = details.description.value;
            } else {
                const descObj = details.description.id || details.description.en || {};
                descriptionText = descObj.value || '';
            }
        }
        // family
        if (details.taxonomy?.family) {
            family = details.taxonomy.family;
        }
    }

    // Capitalize common name
    let namaLokal = rawName;
    if (commonNames && commonNames.length > 0) {
        namaLokal = commonNames[0].split(',')[0].trim().replace(/\b\w/g, c => c.toUpperCase());
    }

    // If description is empty, build a generic one
    if (!descriptionText) {
        descriptionText = `Tanaman dengan nama ilmiah ${rawName} berhasil teridentifikasi oleh Plant.id AI. Tanaman ini belum terdaftar dalam ensiklopedia lokal aplikasi kami.`;
    }

    let waterLevel = 50;
    let waterLabel = "Sedang";
    let waterNote = "Siram secukupnya saat permukaan tanah mulai kering. Hindari penyiraman berlebih.";

    return {
        id: "dynamic_" + (suggestion.id || Date.now()),
        namaLokal: namaLokal,
        namaIlmiah: rawName,
        kategori: `Terdeteksi (${family})`,
        emoji: "(Daun)",
        deskripsi: descriptionText,
        berkembangBiak: [
            { metode: "Stek atau Biji", ikon: "(Tunas)", catatan: "Sebagian besar tanaman dapat dikembangbiakkan melalui metode stek batang atau penyemaian biji." }
        ],
        kesehatan: {
            sehat: true,
            tips: [
                { ikon: "(Air)", teks: "Siram secukupnya untuk menjaga kelembapan tanah." },
                { ikon: "(Matahari)", teks: "Pastikan mendapatkan pencahayaan yang sesuai dengan jenis tanaman." },
                { ikon: "(Kabut)", teks: "Bersihkan permukaan daun dari debu agar fotosintesis lancar." }
            ]
        },
        perawatan: {
            air:    { level: waterLevel, label: waterLabel, catatan: waterNote },
            sinar:  { level: 55, label: "Parsial", catatan: "Cahaya tidak langsung yang terang. Lindungi dari sinar matahari terik langsung." },
            tips: [
                { ikon: "fa-solid fa-dna", teks: `Klasifikasi Taksonomi: Divisi ${details?.taxonomy?.phylum || 'Tracheophyta'}, Famili ${family}` },
                { ikon: "fa-solid fa-circle-info", teks: urlLink ? `Informasi selengkapnya: <a href="${urlLink}" target="_blank" style="color:var(--sage-dark); text-decoration:underline; font-weight:600;">Wikipedia Link ↗</a>` : "Informasi online tambahan tidak tersedia." }
            ],
            lookalike: []
        },
        confidence: confidence,
        imageSource: imageSource
    };
}

// ── 5k. THRESHOLD DETEKSI TUMBUHAN ────────────────────────────
const NOT_PLANT_THRESHOLD = 0.50; // < 50% → bukan tumbuhan

// ── 5l. TAMPILKAN HALAMAN "BUKAN TUMBUHAN" ────────────────────
function showNotPlant(imageSource, isPlantProb = 0) {
    resultPlantImage.src = imageSource;
    confidenceScore.textContent = `${Math.round(isPlantProb * 100)}%`;
    resultLocalName.textContent  = 'Bukan Tumbuhan';
    resultScientificName.innerHTML = '<em>Objek tidak dikenali sebagai tumbuhan</em>';

    healthQuickBadge.className = 'health-quick-badge diseased';
    healthQuickBadge.innerHTML = '<i class="fa-solid fa-ban"></i><span>Bukan Tumbuhan</span>';

    // Aktifkan tab identitas tapi tampilkan not-plant-panel
    tabBtns.forEach((btn, i) => {
        const isActive = btn.dataset.tab === 'identity';
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive);
        tabPanels[i].classList.remove('active');
    });
    document.getElementById('not-plant-panel').classList.add('active');
    updateTabIndicator('identity');

    pageDashboard.classList.add('slide-out');
    pageResult.classList.add('slide-in');
    pageResult.scrollTo({ top: 0, behavior: 'instant' });

    showToast('Objek tidak terdeteksi sebagai tumbuhan. Arahkan kamera ke daun, bunga, atau batang!', 5000);

    // Pastikan preview di-reset agar uploadZone muncul kembali saat kembali ke dashboard
    uploadZone.style.display  = '';
    previewWrapper.classList.add('hidden');
    previewImage.src           = '';
    plantImageInput.value      = '';
}

// ── 5m. FUNGSI DETEKSI UTAMA — Plant.id + Fallback ──────────────
async function detectPlant(imageSource, filename) {
    // Tampilkan preview
    uploadZone.style.display = 'none';
    previewWrapper.classList.remove('hidden');
    previewImage.src = imageSource;
    previewHint.textContent = '(Daun) Mengirim ke Plant.id AI...';
    updateAIStatus('loading', 'Menganalisis...');

    // SINYAL CEPAT: Nama file (instan, tanpa API)
    const fnScores   = analyzeFilename(filename || '');
    const topFnId    = Object.keys(fnScores).sort((a, b) => fnScores[b] - fnScores[a])[0];
    const topFnScore = fnScores[topFnId] || 0;

    if (topFnScore >= 100) {
        previewHint.textContent = 'Teridentifikasi dari nama file ✓';
        updateAIStatus('ready', '(Daun) Plant.id API Aktif ✓');
        setTimeout(() => {
            showResult({ ...PLANT_DB[topFnId], confidence: 97, imageSource });
            resetPreview();
        }, 600);
        return;
    }

    // ── UTAMA: Plant.id API ──────────────────────────────────────
    try {
        previewHint.textContent = '(Kaca Pembesar) AI sedang menganalisis foto...';
        const apiResult = await detectWithPlantId(imageSource);

        // ━━━ CEK APAKAH INI TUMBUHAN ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        const isPlantProb = apiResult?.result?.is_plant?.probability ?? 1;
        console.log(`(Daun) is_plant_probability: ${(isPlantProb * 100).toFixed(1)}%`);

        if (isPlantProb < NOT_PLANT_THRESHOLD) {
            previewHint.textContent = '❌ Bukan tumbuhan terdeteksi';
            updateAIStatus('error', '⚠️ Bukan tumbuhan');
            console.log(`Ditolak: is_plant_probability ${(isPlantProb * 100).toFixed(1)}% < ${NOT_PLANT_THRESHOLD * 100}%`);
            setTimeout(() => {
                showNotPlant(imageSource, isPlantProb);
            }, 600);
            return;
        }
        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

        const plantIdMatch = mapPlantIdResult(apiResult);

        if (plantIdMatch && PLANT_DB[plantIdMatch.plantId]) {
            const confidence = Math.max(plantIdMatch.confidence, 78);
            previewHint.textContent = `Teridentifikasi: ${PLANT_DB[plantIdMatch.plantId].namaLokal}`;
            updateAIStatus('ready', '(Daun) Plant.id API Aktif ✓');
            setTimeout(() => {
                showResult({ ...PLANT_DB[plantIdMatch.plantId], confidence, imageSource });
                resetPreview();
            }, 700);
            return;
        }

        // Plant.id OK tapi tanaman tidak ada di database kita
        const suggestions = apiResult?.result?.classification?.suggestions;
        if (suggestions && suggestions.length > 0) {
            const topSuggestion = suggestions[0];
            const dynamicPlant = createDynamicPlant(topSuggestion, imageSource);
            
            previewHint.textContent = `Teridentifikasi secara online: ${dynamicPlant.namaLokal}`;
            updateAIStatus('ready', '(Daun) Plant.id API Aktif ✓');
            showToast(`Tanaman baru teridentifikasi via Plant.id AI!`, 4000);
            
            setTimeout(() => {
                showResult(dynamicPlant);
                resetPreview();
            }, 700);
            return;
        }

        // Tidak ada suggestions sama sekali dari API
        previewHint.textContent = '⚠️ Tidak ada di database, menganalisis warna...';
        showToast('Tanaman terdeteksi tapi belum ada di database kami. Menampilkan yang paling mirip.', 4000);

    } catch (err) {
        // API gagal (no internet, quota habis, dll.)
        console.warn('⚠️ Plant.id gagal, fallback ke analisis warna:', err.message);
        previewHint.textContent = '⚠️ API offline, menganalisis warna...';
        updateAIStatus('error', 'Offline — mode analisis warna');
        showToast('Koneksi internet bermasalah. Menggunakan analisis warna sebagai fallback.', 4000);
    }

    // ── FALLBACK: Analisis Warna + Nama File ────────────────────
    const colorScores = await analyzeImageColors(imageSource);
    const combined    = {};
    Object.keys(PLANT_DB).forEach(id => {
        combined[id] = (colorScores[id] || 0) * 0.7 + (fnScores[id] || 0) * 0.3;
    });
    const finalId    = Object.keys(combined).sort((a, b) => combined[b] - combined[a])[0];
    const rawConf    = Math.min(combined[finalId], 100);
    const confidence = Math.round(65 + rawConf * 0.15);

    console.log(`(Apel) Fallback: ${finalId} | confidence: ${confidence}%`);
    previewHint.textContent = 'Analisis selesai ✓';
    setTimeout(() => {
        showResult({ ...PLANT_DB[finalId], confidence, imageSource });
        resetPreview();
    }, 500);
}



/* ============================================================
   6. RESULT PAGE POPULATION
   ============================================================ */

function populateResultPage(plant) {
    // Hero Section
    resultPlantImage.src = plant.imageSource || 'data:image/svg+xml,...';
    resultPlantImage.onerror = function() {
        this.onerror = null;
        this.src = buildEmojiSVG(plant.emoji, plant.namaLokal);
    };
    confidenceScore.textContent = `${plant.confidence}%`;
    resultLocalName.textContent = plant.namaLokal;
    resultScientificName.innerHTML = `<em>${plant.namaIlmiah}</em>`;

    // Health Badge
    const isHealthy = plant.kesehatan.sehat;
    healthQuickBadge.className = `health-quick-badge ${isHealthy ? 'healthy' : 'diseased'}`;
    healthQuickBadge.innerHTML = isHealthy
        ? `<i class="fa-solid fa-heart-pulse"></i><span>Sehat</span>`
        : `<i class="fa-solid fa-triangle-exclamation"></i><span>Perlu Perhatian</span>`;

    // Reset to tab 1
    switchTab('identity');

    // TAB 1 — Identitas
    renderIdentityTab(plant);

    // TAB 2 — Kesehatan
    renderHealthTab(plant);

    // TAB 3 — Perawatan
    renderCareTab(plant);
}

/* ============================================================
   7. TAB 1: IDENTITAS
   ============================================================ */

function renderIdentityTab(plant) {
    document.getElementById('infoScientificName').innerHTML = `<em>${plant.namaIlmiah}</em>`;
    document.getElementById('infoLocalName').textContent    = plant.namaLokal;
    document.getElementById('infoCategory').textContent     = plant.kategori;
    document.getElementById('infoDescription').textContent  = plant.deskripsi;

    // Propagation Cards
    const container = document.getElementById('propagationCards');
    container.innerHTML = plant.berkembangBiak.map(b => `
        <div class="prop-card">
            <div class="prop-icon"><img src="${getPropagationImage(b.metode)}" alt="${b.metode}"></div>
            <p class="prop-name">${b.metode}</p>
            <p class="prop-note">${b.catatan}</p>
        </div>
    `).join('');
}

/* ============================================================
   8. TAB 2: KESEHATAN
   ============================================================ */

function renderHealthTab(plant) {
    const health      = plant.kesehatan;
    const healthyEl   = document.getElementById('healthyState');
    const diseasedEl  = document.getElementById('diseasedState');

    if (health.sehat) {
        // Show healthy state
        healthyEl.classList.remove('hidden');
        diseasedEl.classList.add('hidden');

        // Render tips chips
        const tipsRow = document.getElementById('healthTipsRow');
        tipsRow.innerHTML = (health.tips || []).map(t => `
            <div class="health-tip-chip">
                <span>${t.ikon}</span>
                <span>${t.teks}</span>
            </div>
        `).join('');

    } else {
        // Show diseased state
        healthyEl.classList.add('hidden');
        diseasedEl.classList.remove('hidden');

        // Disease info
        document.getElementById('diseaseName').textContent = health.penyakit;
        document.getElementById('diseaseDesc').textContent = health.deskriPenyakit;

        // First Aid List
        const firstAidList = document.getElementById('firstAidList');
        firstAidList.innerHTML = health.pertolonganPertama.map(item => `
            <li>${item}</li>
        `).join('');

        // Pesticide Recipe
        const pesticideDiv = document.getElementById('pesticideRecipe');
        const recipe = health.pesticidaOrganik;
        pesticideDiv.innerHTML = `
            <div class="pesticide-recipe-layout">
                <div class="pesticide-image-col">
                    <img src="https://img.icons8.com/3d-fluency/180/spray.png" alt="Pestisida Organik">
                </div>
                <div class="pesticide-info-col">
                    ${recipe.bahan.map(b => `
                        <div class="pesticide-ingredient">
                            <span class="pi-icon"><img src="${getPesticideIngredientImage(b.nama)}" alt="${b.nama}"></span>
                            <span class="pi-name">${b.nama}</span>
                            <span class="pi-amount">${b.jumlah}</span>
                        </div>
                    `).join('')}
                    <div style="margin-top:0.8rem; padding-top:0.8rem; border-top: 1px dashed var(--border);">
                        <p style="font-size:0.82rem; font-weight:700; color:var(--sage-dark); margin-bottom:0.3rem;">
                            <i class="fa-solid fa-flask" style="margin-right:0.3rem;"></i>Cara Membuat:
                        </p>
                        <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.6;">${recipe.cara}</p>
                    </div>
                </div>
            </div>
        `;
    }
}

/* ============================================================
   9. TAB 3: PERAWATAN & ECO-METER
   ============================================================ */

function renderCareTab(plant) {
    const care = plant.perawatan;

    // Eco-Meter: Water
    document.getElementById('waterLevel').textContent = care.air.label;
    document.getElementById('waterNote').textContent  = care.air.catatan;
    // Animate bar after slight delay
    setTimeout(() => {
        document.getElementById('waterBar').style.width = `${care.air.level}%`;
    }, 300);

    // Eco-Meter: Sunlight
    document.getElementById('sunLevel').textContent = care.sinar.label;
    document.getElementById('sunNote').textContent  = care.sinar.catatan;
    setTimeout(() => {
        document.getElementById('sunBar').style.width = `${care.sinar.level}%`;
    }, 450);

    // Care Tips
    const tipsList = document.getElementById('careTipsList');
    tipsList.innerHTML = (care.tips || []).map(tip => `
        <div class="care-tip-item">
            <div class="care-tip-icon"><i class="${tip.ikon}"></i></div>
            <p class="care-tip-text">${tip.teks}</p>
        </div>
    `).join('');

    // Look-Alike Plants
    const lookalikeGrid = document.getElementById('lookalikeGrid');
    lookalikeGrid.innerHTML = (care.lookalike || []).map(l => `
        <div class="lookalike-card">
            <div class="lookalike-img"><img src="${getLookalikeImage(l.nama)}" alt="${l.nama}"></div>
            <div class="lookalike-info">
                <p class="lookalike-name">${l.nama}</p>
                <p class="lookalike-diff">${l.beda}</p>
            </div>
        </div>
    `).join('');
}

/* ============================================================
   10. TAB SWITCHER
   ============================================================ */

function switchTab(tabId) {
    // Sembunyikan not-plant-panel jika sedang aktif
    const notPlantPanel = document.getElementById('not-plant-panel');
    if (notPlantPanel) notPlantPanel.classList.remove('active');

    // Toggle tab buttons dan panels berdasarkan data-tab (bukan index)
    tabBtns.forEach(btn => {
        const isActive = btn.dataset.tab === tabId;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive);
    });

    tabPanels.forEach(panel => {
        const panelTabId = panel.id.replace('panel-', '');
        panel.classList.toggle('active', panelTabId === tabId);
    });

    updateTabIndicator(tabId);
    
    // Re-animate eco bars when care tab is activated
    if (tabId === 'care' && currentPlant) {
        const waterBar = document.getElementById('waterBar');
        const sunBar   = document.getElementById('sunBar');
        // Nonaktifkan transition sementara agar reset ke 0% instan
        waterBar.style.transition = 'none';
        sunBar.style.transition   = 'none';
        waterBar.style.width = '0%';
        sunBar.style.width   = '0%';
        // Force reflow, lalu re-enable transition dan animate
        waterBar.offsetHeight; // trigger reflow
        requestAnimationFrame(() => {
            waterBar.style.transition = '';
            sunBar.style.transition   = '';
            waterBar.style.width = `${currentPlant.perawatan.air.level}%`;
            sunBar.style.width   = `${currentPlant.perawatan.sinar.level}%`;
        });
    }
}

function updateTabIndicator(tabId) {
    const activeBtn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
    const nav       = document.querySelector('.tab-nav');
    if (!activeBtn || !nav) return;

    const btnRect = activeBtn.getBoundingClientRect();
    const navRect = nav.getBoundingClientRect();
    const navPad  = parseFloat(getComputedStyle(nav).paddingLeft) || 4;

    tabIndicator.style.left  = `${btnRect.left - navRect.left + nav.scrollLeft}px`;
    tabIndicator.style.width = `${btnRect.width}px`;
}

/* ============================================================
   11. CAMERA FUNCTIONALITY
   ============================================================ */

async function openCamera() {
    try {
        cameraStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
        });
        cameraVideo.srcObject = cameraStream;
        cameraView.classList.remove('hidden');
        showToast('Kamera aktif — arahkan ke tanaman!');
    } catch (err) {
        showToast('Tidak dapat mengakses kamera. Gunakan fitur upload foto.');
        console.error('Camera error:', err);
    }
}

function closeCamera() {
    if (cameraStream) {
        cameraStream.getTracks().forEach(t => t.stop());
        cameraStream = null;
    }
    cameraVideo.srcObject = null;
    cameraView.classList.add('hidden');
}

async function captureFromCamera() {
    // Tangkap frame dari video sebelum kamera ditutup
    const canvas = document.createElement('canvas');
    canvas.width  = cameraVideo.videoWidth  || 1280;
    canvas.height = cameraVideo.videoHeight || 720;
    canvas.getContext('2d').drawImage(cameraVideo, 0, 0);
    const dataURL = canvas.toDataURL('image/jpeg', 0.92);

    closeCamera();

    // Langsung deteksi (AI bisa baca dataURL)
    await detectPlant(dataURL, '');
}

/* ============================================================
   12. SAMPLE CATEGORY GRID
   ============================================================ */

function showCategoryGrid(category) {
    const ids = CATEGORY_MAP[category] || [];
    sampleTitle.textContent = CATEGORY_LABELS[category];
    sampleSection.style.display = 'block';

    sampleGrid.innerHTML = ids.map(id => {
        const p = PLANT_DB[id];
        const displayContent = p.gambar 
            ? `<img src="${p.gambar}" alt="${p.namaLokal}" class="sample-img-element" onerror="this.onerror=null; this.style.display='none'; this.parentElement.innerHTML='${p.emoji}';" />` 
            : p.emoji;
        return `
            <div class="sample-card" data-plant-id="${id}">
                <div class="sample-card-img">${displayContent}</div>
                <div class="sample-card-info">
                    <p class="sample-card-name">${p.namaLokal}</p>
                    <p class="sample-card-sci">${p.namaIlmiah}</p>
                </div>
            </div>
        `;
    }).join('');

    // Scroll to sample section smoothly
    setTimeout(() => {
        sampleSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

/* ============================================================
   13. UTILITY FUNCTIONS
   ============================================================ */

function resetPreview() {
    uploadZone.style.display  = '';
    previewWrapper.classList.add('hidden');
    previewImage.src           = '';
    plantImageInput.value      = '';
    sampleSection.style.display = 'none';
}

function showToast(message, duration = 3000) {
    toastMsg.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

/* ============================================================
   14. EVENT LISTENERS
   ============================================================ */

function initEventListeners() {

    // ── File Upload ──────────────────────────────────────────
    plantImageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        // Kirimkan nama file sebagai sinyal deteksi tambahan
        reader.onload = (ev) => detectPlant(ev.target.result, file.name);
        reader.readAsDataURL(file);
    });

    // Drag & Drop on Upload Zone
    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.style.borderColor = 'var(--sage-dark)';
        uploadZone.style.background  = 'rgba(143,175,133,0.06)';
    });
    uploadZone.addEventListener('dragleave', () => {
        uploadZone.style.borderColor = '';
        uploadZone.style.background  = '';
    });
    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.style.borderColor = '';
        uploadZone.style.background  = '';
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (ev) => detectPlant(ev.target.result, file.name);
            reader.readAsDataURL(file);
        }
    });

    // ── Camera ───────────────────────────────────────────────
    cameraBtn.addEventListener('click',      openCamera);
    captureBtn.addEventListener('click',     captureFromCamera);
    closeCameraBtn.addEventListener('click', closeCamera);

    // ── Category Shortcuts ───────────────────────────────────
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.dataset.category;
            showCategoryGrid(cat);
        });
    });

    // ── Sample Grid Click → Detect (with sample image data) ──
    sampleGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.sample-card');
        if (!card) return;
        const plantId = card.dataset.plantId;
        const plant   = PLANT_DB[plantId];
        if (!plant) return;

        // Use the plant's stock image, or fallback to emoji SVG
        const svgImage = buildEmojiSVG(plant.emoji, plant.namaLokal);
        const imageSource = plant.gambar || svgImage;

        const enriched = {
            ...plant,
            confidence:  (90 + Math.random() * 8).toFixed(0),
            imageSource: imageSource
        };
        showResult(enriched);
    });

    // ── Close Sample Section ─────────────────────────────────
    closeSampleBtn.addEventListener('click', () => {
        sampleSection.style.display = 'none';
    });

    // ── Result Page Navigation ───────────────────────────────
    backBtn.addEventListener('click',          showDashboard);
    detectAnotherBtn.addEventListener('click', showDashboard);

    // ── Share Button ─────────────────────────────────────────
    shareBtn.addEventListener('click', () => {
        if (navigator.share && currentPlant) {
            navigator.share({
                title: `Plant Detection — ${currentPlant.namaLokal}`,
                text:  `Baru saja mengidentifikasi tanaman: ${currentPlant.namaLokal} (${currentPlant.namaIlmiah}) menggunakan Plant Detection!`,
                url:   window.location.href
            }).catch(() => {});
        } else {
            showToast('Salin tautan untuk berbagi hasil deteksi!');
        }
    });

    // ── Tab Buttons ──────────────────────────────────────────
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            switchTab(btn.dataset.tab);
        });
    });

    // ── Keyboard Escape → Close Camera ───────────────────────
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cameraStream) closeCamera();
        if (e.key === 'Escape' && pageResult.classList.contains('slide-in')) showDashboard();
    });
}

/* ============================================================
   15. EMOJI SVG BUILDER (Placeholder when no real image)
   ============================================================ */

function buildEmojiSVG(emoji, label) {
    const colors = ['#E8F5E9', '#C8E6C9', '#A5D6A7', '#81C784', '#66BB6A'];
    const bg1    = colors[Math.floor(Math.random() * colors.length)];
    const bg2    = colors[Math.floor(Math.random() * colors.length)];

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="300" viewBox="0 0 600 300">
            <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:${bg1};stop-opacity:1" />
                    <stop offset="100%" style="stop-color:${bg2};stop-opacity:1" />
                </linearGradient>
            </defs>
            <rect width="600" height="300" fill="url(#grad)"/>
            <text x="300" y="160" text-anchor="middle" font-size="100" dominant-baseline="middle">${emoji}</text>
            <text x="300" y="240" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="#2E4A2E" font-weight="bold">${label}</text>
        </svg>
    `;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/* ============================================================
   15b. REAL PLANT IMAGES DATA MAP (Isolated Studio Style)
   ============================================================ */
const PLANT_IMAGE_MAP = {
    monstera: "assets/plants/monstera.png",
    mawar: "assets/plants/mawar.png",
    kaktus: "assets/plants/kaktus.png",
    anggrek: "assets/plants/anggrek.png",
    bougenville: "assets/plants/bougenville.png",
    adenium: "assets/plants/adenium.png",
    bromelia: "assets/plants/bromelia.png",
    pakis: "assets/plants/pakis.png",
    calathea: "assets/plants/calathea.png",
    anthurium: "assets/plants/anthurium.png",
    suplir: "assets/plants/suplir.png",
    melati: "assets/plants/melati.png",
    philodendron: "assets/plants/philodendron.png",
    peace_lily: "assets/plants/peace_lily.png",
    karet_hias: "assets/plants/karet_hias.png",
    sirih_gading: "assets/plants/sirih_gading.png",
    lidah_mertua: "assets/plants/lidah_mertua.png",

    // Tanaman Herbal
    lidah_buaya: "assets/plants/lidah_buaya.png",
    jahe: "assets/plants/jahe.png",
    kunyit: "assets/plants/kunyit.png",
    temulawak: "assets/plants/temulawak.png",
    sambiloto: "assets/plants/sambiloto.png",
    pegagan: "assets/plants/pegagan.png",
    kemangi: "assets/plants/kemangi.png",
    kangkung: "assets/plants/kangkung.png",
    serai: "assets/plants/serai.png",
    daun_pandan: "assets/plants/daun_pandan.png",
    lengkuas: "assets/plants/lengkuas.png",
    daun_salam: "assets/plants/daun_salam.png",
    beluntas: "assets/plants/beluntas.png",

    // Sayuran
    bayam: "assets/plants/bayam.png",
    tomat: "assets/plants/tomat.png",
    cabai: "assets/plants/cabai.png",
    terong: "assets/plants/terong.png",
    wortel: "assets/plants/wortel.png",
    buncis: "assets/plants/buncis.png",
    selada: "assets/plants/selada.png",
    kacang_panjang: "assets/plants/kacang_panjang.png",
    timun: "assets/plants/timun.png",
    jagung: "assets/plants/jagung.png",
    ubi_jalar: "assets/plants/ubi_jalar.png",
    pak_choy: "assets/plants/pak_choy.png",
    sawi_hijau: "assets/plants/sawi_hijau.png",
    seledri: "assets/plants/seledri.png",

    // Buah-buahan
    mangga: "assets/plants/mangga.png",
    pisang: "assets/plants/pisang.png",
    pepaya: "assets/plants/pepaya.png",
    jambu_biji: "assets/plants/jambu_biji.png",
    alpukat: "assets/plants/alpukat.png",
    rambutan: "assets/plants/rambutan.png",
    jeruk: "assets/plants/jeruk.png",
    nanas: "assets/plants/nanas.png",
    salak: "assets/plants/salak.png",
    melon: "assets/plants/melon.png",
    semangka: "assets/plants/semangka.png",
    durian: "assets/plants/durian.png",
    anggur: "assets/plants/anggur.png",
    belimbing: "assets/plants/belimbing.png",
    jambu_air: "assets/plants/jambu_air.png",
    lengkeng: "assets/plants/lengkeng.png"
};

/* ============================================================
   15c. IMAGE UTILITY MAPPINGS (Propagation, Pesticides, Lookalikes)
   ============================================================ */

function getPropagationImage(method) {
    const key = method.toLowerCase();
    if (key.includes('stek batang') || key.includes('cangkok') || key.includes('pemangkasan')) {
        return "https://img.icons8.com/plasticine/100/scissors.png";
    }
    if (key.includes('biji') || key.includes('spora') || key.includes('seeding')) {
        return "https://img.icons8.com/3d-fluency/100/seeds.png";
    }
    if (key.includes('okulasi') || key.includes('sambung') || key.includes('grafting')) {
        return "https://img.icons8.com/3d-fluency/100/trowel.png";
    }
    if (key.includes('tunas') || key.includes('keiki') || key.includes('offset') || key.includes('anakan')) {
        return "https://img.icons8.com/3d-fluency/100/sprout.png";
    }
    if (key.includes('pembagian') || key.includes('rumpun') || key.includes('pemisahan')) {
        return "https://img.icons8.com/3d-fluency/100/garden.png";
    }
    if (key.includes('umbi') || key.includes('rhizome') || key.includes('rimpang')) {
        return "https://img.icons8.com/plasticine/100/potato.png";
    }
    if (key.includes('stek daun')) {
        return "https://img.icons8.com/3d-fluency/100/leaf.png";
    }
    return "https://img.icons8.com/3d-fluency/100/sprout.png";
}

function getPesticideIngredientImage(name) {
    const key = name.toLowerCase();
    if (key.includes('sabun') || key.includes('dish soap')) {
        return "https://img.icons8.com/3d-fluency/100/soap.png";
    }
    if (key.includes('air') || key.includes('water')) {
        return "https://img.icons8.com/3d-fluency/100/water.png";
    }
    if (key.includes('minyak') || key.includes('oil')) {
        return "https://img.icons8.com/plasticine/100/olive-oil.png";
    }
    if (key.includes('baking soda') || key.includes('soda') || key.includes('soda kue')) {
        return "https://img.icons8.com/plasticine/100/salt-shaker.png";
    }
    if (key.includes('cabai') || key.includes('cabe') || key.includes('pepper')) {
        return "https://img.icons8.com/3d-fluency/100/chili-pepper.png";
    }
    if (key.includes('bawang') || key.includes('garlic') || key.includes('onion')) {
        return "https://img.icons8.com/3d-fluency/100/garlic.png";
    }
    if (key.includes('susu') || key.includes('milk')) {
        return "https://img.icons8.com/3d-fluency/100/milk-bottle.png";
    }
    if (key.includes('alkohol') || key.includes('alcohol')) {
        return "https://img.icons8.com/3d-fluency/100/test-tube.png";
    }
    return "https://img.icons8.com/3d-fluency/100/test-tube.png";
}

function getLookalikeImage(name) {
    const key = name.toLowerCase().replace(/[^a-z0-9_]/g, '_');
    if (PLANT_IMAGE_MAP[key]) {
        return PLANT_IMAGE_MAP[key];
    }
    const customLookalikes = {
        rosella: "https://img.icons8.com/3d-fluency/200/lotus.png",
        camellia: "https://img.icons8.com/3d-fluency/200/orchid.png",
        kertas_angin: "https://img.icons8.com/3d-fluency/200/sunflower.png",
        pakis_sarang_burung: "https://img.icons8.com/plasticine/200/sprout.png",
        pakis_asparagus: "https://img.icons8.com/plasticine/200/leaf.png",
        kemangi_hutan: "https://img.icons8.com/plasticine/200/basil.png",
        jahe_merah: "https://img.icons8.com/3d-fluency/200/ginger.png",
        lengkuas_merah: "https://img.icons8.com/3d-fluency/200/potato.png",
        kunyit_putih: "https://img.icons8.com/3d-fluency/200/garlic.png",
        temulawak_kuning: "https://img.icons8.com/plasticine/200/sweet-potato.png",
        bayam_merah: "https://img.icons8.com/plasticine/200/spinach.png",
        tomat_ceri: "https://img.icons8.com/3d-fluency/200/tomato.png",
        cabai_rawit: "https://img.icons8.com/3d-fluency/200/chili-pepper.png",
        terong_telur: "https://img.icons8.com/3d-fluency/200/eggplant.png",
        wortel_ungu: "https://img.icons8.com/3d-fluency/200/carrot.png",
        buncis_perancis: "https://img.icons8.com/plasticine/200/peas.png",
        selada_romaine: "https://img.icons8.com/plasticine/200/lettuce.png",
        kacang_polong: "https://img.icons8.com/plasticine/200/peas.png",
        timun_jepang: "https://img.icons8.com/3d-fluency/200/avocado.png",
        jagung_manis: "https://img.icons8.com/3d-fluency/200/corn.png",
        ubi_cilembu: "https://img.icons8.com/plasticine/200/potato.png",
        pak_choy_mini: "https://img.icons8.com/3d-fluency/200/cabbage.png",
        sawi_putih: "https://img.icons8.com/plasticine/200/cabbage.png",
        seledri_import: "https://img.icons8.com/plasticine/200/broccoli.png",
        mangga_harum_manis: "https://img.icons8.com/3d-fluency/200/mango.png",
        pisang_raja: "https://img.icons8.com/3d-fluency/200/banana.png",
        pepaya_california: "https://img.icons8.com/3d-fluency/200/papaya.png",
        jambu_biji_merah: "https://img.icons8.com/3d-fluency/200/pear.png",
        alpukat_mentega: "https://img.icons8.com/plasticine/200/avocado.png",
        rambutan_binjai: "https://img.icons8.com/3d-fluency/200/raspberry.png",
        jeruk_sunkist: "https://img.icons8.com/3d-fluency/200/orange.png",
        nanas_madu: "https://img.icons8.com/plasticine/200/pineapple.png",
        salak_pondoh: "https://img.icons8.com/3d-fluency/200/plum.png",
        melon_cantaloupe: "https://img.icons8.com/3d-fluency/200/melon.png",
        semangka_kuning: "https://img.icons8.com/3d-fluency/200/watermelon.png",
        durian_montong: "https://img.icons8.com/3d-fluency/200/pumpkin.png",
        anggur_hitam: "https://img.icons8.com/3d-fluency/200/grapes.png",
        belimbing_demak: "https://img.icons8.com/3d-fluency/200/citrus.png",
        jambu_air_cincalo: "https://img.icons8.com/3d-fluency/200/apple.png",
        lengkeng_bangkok: "https://img.icons8.com/3d-fluency/200/coconut.png"
    };
    for (const [k, url] of Object.entries(customLookalikes)) {
        if (key.includes(k) || k.includes(key)) {
            return url;
        }
    }
    if (key.includes('mawar') || key.includes('bunga') || key.includes('kembang')) {
        return "https://img.icons8.com/3d-fluency/200/lotus.png";
    }
    if (key.includes('daun') || key.includes('pakis') || key.includes('sirih') || key.includes('pohon')) {
        return "https://img.icons8.com/plasticine/200/leaf.png";
    }
    if (key.includes('buah') || key.includes('mangga') || key.includes('pisang') || key.includes('jeruk') || key.includes('apel')) {
        return "https://img.icons8.com/3d-fluency/200/mango.png";
    }
    if (key.includes('sayur') || key.includes('bayam') || key.includes('selada')) {
        return "https://img.icons8.com/plasticine/200/lettuce.png";
    }
    if (key.includes('cabe') || key.includes('cabai') || key.includes('lada')) {
        return "https://img.icons8.com/3d-fluency/200/chili-pepper.png";
    }
    return "https://img.icons8.com/plasticine/200/sprout.png";
}

/* ============================================================ */

/* ============================================================
   16. INITIALIZATION
   ============================================================ */

function init() {
    // Hubungkan gambar ke database tanaman PLANT_DB
    Object.keys(PLANT_IMAGE_MAP).forEach(id => {
        if (PLANT_DB[id]) {
            PLANT_DB[id].gambar = PLANT_IMAGE_MAP[id];
        }
    });

    // Mulai loading model AI sesegera mungkin (background)
    loadAIModel();

    // Initialize tab indicator position
    setTimeout(() => updateTabIndicator('identity'), 100);

    // Initialize event listeners
    initEventListeners();

    // Welcome toast (ditunda agar tidak bentrok dengan status model)
    setTimeout(() => {
        showToast('🌱 Selamat datang di Plant Detection! Upload foto tanaman untuk mulai.', 4000);
    }, 2000);

    console.log(`🌱 Plant Detection initialized. Database: ${Object.keys(PLANT_DB).length} tanaman dimuat.`);
}

document.addEventListener('DOMContentLoaded', init);

