// Dibuat otomatis oleh `npm run bundle:edge`. Jangan diedit.

// src/data/items.ts
var list = [
  { id: "nasi", name: "Nasi Putih", kind: "bahan", price: 5e3, desc: "Pulen dan masih hangat." },
  { id: "telur", name: "Telur", kind: "bahan", price: 3e3, desc: "Telur ayam kampung segar." },
  { id: "cabai", name: "Cabai", kind: "bahan", price: 3e3, desc: "Sedikit saja sudah nendang." },
  { id: "bawang", name: "Bawang Merah", kind: "bahan", price: 3e3, desc: "Kunci semua masakan rumah." },
  { id: "tepung", name: "Tepung", kind: "bahan", price: 8e3, desc: "Lembut, untuk adonan." },
  { id: "susu", name: "Susu", kind: "bahan", price: 1e4, desc: "Susu segar dari desa sebelah." },
  { id: "ayam", name: "Ayam", kind: "bahan", price: 25e3, desc: "Paha ayam untuk kuah gurih." },
  { id: "wortel", name: "Wortel", kind: "bahan", price: 5e3, desc: "Manis dan renyah.", eat: 8 },
  { id: "mangga", name: "Mangga", kind: "bahan", price: 12e3, desc: "Harum manis dari pohon Bu Sari.", eat: 15 },
  { id: "tomat", name: "Tomat", kind: "bahan", price: 5e3, desc: "Merah, matang di pohon.", eat: 6 },
  { id: "kentang", name: "Kentang", kind: "bahan", price: 8e3, desc: "Cocok untuk kari yang kental." },
  { id: "stroberi", name: "Stroberi", kind: "bahan", price: 18e3, desc: "Asam manis, hiasan kue terbaik.", eat: 8 },
  { id: "ikan", name: "Ikan Nila", kind: "bahan", price: 2e4, desc: "Segar. Bisa juga kamu pancing sendiri di danau." },
  { id: "gula", name: "Gula", kind: "bahan", price: 7e3, desc: "Sejumput untuk hari yang pahit." },
  { id: "santan", name: "Santan", kind: "bahan", price: 6e3, desc: "Gurih, diperas pagi tadi." },
  { id: "mie", name: "Mie Telur", kind: "bahan", price: 6e3, desc: "Kenyal dan cepat matang." },
  { id: "spageti", name: "Spageti", kind: "bahan", price: 15e3, desc: "Untuk makan malam ala restoran." },
  { id: "roti", name: "Roti Tawar", kind: "bahan", price: 14e3, desc: "Empuk, baru keluar dari oven." },
  { id: "keju", name: "Keju", kind: "bahan", price: 18e3, desc: "Meleleh sempurna." },
  { id: "cokelat", name: "Cokelat", kind: "bahan", price: 15e3, desc: "Batangan cokelat untuk adonan.", eat: 6 },
  { id: "teh", name: "Teh Melati", kind: "minum", price: 6e3, desc: "Hangat dan menenangkan.", eat: 3, fx: { happiness: 8 }, use: "Minum" },
  { id: "kopi", name: "Kopi Susu", kind: "minum", price: 15e3, desc: "Penyelamat hari Senin.", eat: 3, fx: { energy: 16 }, use: "Minum" },
  { id: "jus", name: "Jus Jeruk", kind: "minum", price: 12e3, desc: "Segar, tanpa gula tambahan.", eat: 5, fx: { energy: 8, happiness: 4 }, use: "Minum" },
  { id: "keripik", name: "Keripik Singkong", kind: "camilan", price: 1e4, desc: "Teman menonton hujan.", eat: 10, fx: { happiness: 5 } },
  { id: "lemper", name: "Lemper Ayam", kind: "camilan", price: 8e3, desc: "Bungkus daun, isi ayam suwir.", eat: 18 },
  { id: "sabun", name: "Sabun Susu", kind: "rumah", price: 12e3, desc: "Wanginya lembut dan tahan lama.", fx: { hygiene: 25, happiness: 3 }, use: "Pakai" },
  { id: "lilin", name: "Lilin Vanila", kind: "rumah", price: 25e3, desc: "Membuat rumah terasa lebih pulang.", fx: { happiness: 14 }, use: "Nyalakan" },
  { id: "boneka", name: "Boneka Beruang", kind: "hadiah", price: 85e3, desc: "Untuk dipeluk saat kamu jauh." },
  { id: "kotak_cokelat", name: "Kotak Cokelat", kind: "hadiah", price: 55e3, desc: "Delapan rasa, satu perasaan." },
  { id: "buket", name: "Buket Kecil", kind: "hadiah", price: 45e3, desc: "Bunga pilihan dalam kertas krem." },
  { id: "buket_besar", name: "Buket Besar", kind: "hadiah", price: 12e4, desc: "Untuk hari yang tidak ingin dilupakan." },
  { id: "tulip", name: "Tulip", kind: "bunga", price: 15e3, desc: "Setangkai dari kebun sendiri." },
  { id: "matahari", name: "Bunga Matahari", kind: "bunga", price: 15e3, desc: "Selalu mencari cahaya." },
  { id: "lavender", name: "Lavender", kind: "bunga", price: 15e3, desc: "Harumnya membuat tidur nyenyak." },
  { id: "mawar", name: "Mawar", kind: "bunga", price: 18e3, desc: "Klasik, dan selalu berhasil." },
  { id: "bibit_wortel", name: "Bibit Wortel", kind: "bibit", price: 4e3, desc: "Panen dalam setengah hari game." },
  { id: "bibit_tomat", name: "Bibit Tomat", kind: "bibit", price: 5e3, desc: "Suka matahari dan sering disiram." },
  { id: "bibit_stroberi", name: "Bibit Stroberi", kind: "bibit", price: 8e3, desc: "Sabar sedikit, hasilnya manis." },
  { id: "bibit_tulip", name: "Bibit Tulip", kind: "bibit", price: 7e3, desc: "Mekar dalam warna senja." },
  { id: "bibit_matahari", name: "Bibit Matahari", kind: "bibit", price: 7e3, desc: "Tumbuh tinggi dan ceria." },
  { id: "bibit_lavender", name: "Bibit Lavender", kind: "bibit", price: 8e3, desc: "Pak Budi bilang ini anti galau." },
  { id: "bekal", name: "Bekal Piknik", kind: "camilan", price: 0, desc: "Masakanmu, dibungkus untuk piknik.", eat: 35, fx: { happiness: 6 } },
  { id: "keranjang", name: "Keranjang Mangga", kind: "quest", price: 0, desc: "Titipan Bu Sari untuk toko bunga Nina." },
  // Jajanan tukang keliling
  { id: "bakso", name: "Bakso Mie Ayam", kind: "camilan", price: 15e3, desc: "Kuah kaldu hangat, bakso kenyal, dan pangsit renyah dari Mang Bakso.", eat: 32, fx: { energy: 10, happiness: 14 }, use: "Makan" },
  { id: "tahu_bulat", name: "Tahu Bulat Dadakan", kind: "camilan", price: 12e3, desc: "Digoreng dadakan hangat-hangat, gurih renyah di luar lembut di dalam.", eat: 22, fx: { happiness: 12 }, use: "Makan" },
  { id: "nasgor_tek", name: "Nasi Goreng Tek-Tek", kind: "camilan", price: 18e3, desc: "Wangi bawang goreng & kecap manis khas gerobak malam Sunnyvale.", eat: 38, fx: { energy: 12, happiness: 15 }, use: "Makan" },
  // Produk eksklusif Shoppy (masuk Tas & bisa dipakai/dihadiahkan)
  { id: "kaos_couple", name: "Kaos Couple Sunnyvale", kind: "hadiah", price: 89e3, desc: "Katun adem krem & navy serasi berdua dari Shoppy.", fx: { happiness: 14 }, use: "Pakai" },
  { id: "hoodie_couple", name: "Hoodie Oversize Berdua", kind: "hadiah", price: 145e3, desc: "Lembut & hangat dipakai saat hujan atau jalan sore.", fx: { energy: 8, happiness: 18 }, use: "Pakai" },
  { id: "sandal_couple", name: "Sandal Rumah Couple", kind: "rumah", price: 48e3, desc: "Empuk anti licin untuk bersantai di ruang keluarga.", fx: { energy: 6, happiness: 10 }, use: "Pakai" },
  { id: "mug_couple", name: "Mug Pasangan Keramik", kind: "rumah", price: 55e3, desc: "Sepasang mug bertulis Dua Hati Satu Dunia.", fx: { happiness: 12 }, use: "Pakai" },
  { id: "piyama_couple", name: "Piyama Katun Pasangan", kind: "hadiah", price: 12e4, desc: "Satu set piyama lembut motif kotak pastel.", fx: { energy: 14, happiness: 15 }, use: "Pakai" },
  { id: "selimut_bayi", name: "Selimut Bayi Rajut", kind: "rumah", price: 78e3, desc: "Hangat dan lembut untuk tidur pulas si kecil.", fx: { happiness: 14 }, use: "Pakai" },
  // Kendaraan dari Shoppy (sepeda & motor)
  { id: "sepeda_sunny", name: "Sepeda Santai Sunny", kind: "rumah", price: 35e4, desc: "Sepeda ontel cozy dengan keranjang depan untuk keliling Sunnyvale.", fx: { energy: 12, happiness: 18 }, use: "Kendarai" },
  { id: "sepeda_pastel", name: "Sepeda Keranjang Pastel", kind: "rumah", price: 45e4, desc: "Sepeda manis warna pastel lengkap dengan bel dan keranjang bunga.", fx: { energy: 14, happiness: 22 }, use: "Kendarai" },
  { id: "motor_cozy", name: "Motor Matic Cozy", kind: "rumah", price: 18e5, desc: "Skuter matic krem-sage super nyaman untuk jalan berdua keliling desa.", fx: { energy: 18, happiness: 26 }, use: "Kendarai" },
  { id: "motor_ojol", name: "Motor Ojol SunnyJek", kind: "rumah", price: 22e5, desc: "Motor matic hijau lengkap jaket & helm siap narik orderan SunnyJek!", fx: { energy: 20, happiness: 28 }, use: "Kendarai" }
];
var ITEMS = Object.fromEntries(list.map((i) => [i.id, i]));
var AISLES = [
  { id: "sayur", name: "Sayur", icon: "leaf", items: ["wortel", "bawang", "cabai", "tomat", "kentang"] },
  { id: "buah", name: "Buah", icon: "fruit", items: ["mangga", "stroberi"] },
  { id: "daging", name: "Daging & Telur", icon: "fish", items: ["ayam", "telur", "ikan"] },
  { id: "dapur", name: "Bumbu & Dapur", icon: "cook", items: ["nasi", "tepung", "gula", "santan", "mie", "spageti", "roti", "keju", "cokelat"] },
  { id: "minum", name: "Minuman", icon: "cup", items: ["susu", "teh", "kopi", "jus"] },
  { id: "camilan", name: "Camilan", icon: "bowl", items: ["keripik", "lemper"] },
  { id: "rumah", name: "Rumah Tangga", icon: "home", items: ["sabun", "lilin"] },
  { id: "hadiah", name: "Hadiah", icon: "gift", items: ["boneka", "kotak_cokelat"] },
  { id: "tanaman", name: "Tanaman", icon: "flower", items: ["bibit_wortel", "bibit_tomat", "bibit_stroberi"] }
];
var SHOP_FLOWER = ["buket", "buket_besar", "mawar", "tulip", "matahari", "lavender", "bibit_tulip", "bibit_matahari", "bibit_lavender"];
var isFlower = (id) => id === "buket" || id === "buket_besar" || ITEMS[id]?.kind === "bunga";
var CROPS = {
  bibit_wortel: { grow: 480, gives: "wortel", n: 2 },
  bibit_tomat: { grow: 600, gives: "tomat", n: 3 },
  bibit_stroberi: { grow: 900, gives: "stroberi", n: 2 },
  bibit_tulip: { grow: 600, gives: "tulip", n: 2 },
  bibit_matahari: { grow: 720, gives: "matahari", n: 2 },
  bibit_lavender: { grow: 840, gives: "lavender", n: 2 }
};
var plotGrowth = (p, now) => p.seed ? Math.min(1, (p.grow + Math.max(0, now - p.at)) / CROPS[p.seed].grow) : 0;
var CAFE_MENU = [
  { id: "latte", name: "Latte Hati", price: 22e3, eat: 5, happy: 12, energy: 14, desc: "Busa berbentuk hati, selalu sedikit miring." },
  { id: "cokelat_panas", name: "Cokelat Panas", price: 2e4, eat: 8, happy: 16, energy: 4, desc: "Dengan marshmallow yang berenang." },
  { id: "teh_bunga", name: "Teh Bunga", price: 15e3, eat: 3, happy: 12, energy: 5, desc: "Racikan Nina, diseduh Kak Maya." },
  { id: "kue_iris", name: "Kue Stroberi", price: 28e3, eat: 22, happy: 18, energy: 3, desc: "Satu piring, dua garpu." }
];
var FISH = ["ikan"];

// src/data/recipes.ts
var list2 = [
  { id: "nasgor", name: "Nasi Goreng Spesial", need: ["nasi", "telur", "cabai", "bawang"], chop: ["cabai", "bawang"], hunger: 45, happiness: 14, desc: "Wangi bawang goreng, telur ceplok di atasnya.", panColor: "#E0A15E", stirText: "Aduk sampai nasinya kecokelatan" },
  { id: "ceplok", name: "Telur Ceplok", need: ["telur"], chop: [], hunger: 22, happiness: 8, desc: "Sederhana, pinggirnya renyah.", panColor: "#FBF1D8", stirText: "Goyang wajan pelan-pelan" },
  { id: "pancake", name: "Pancake Pagi", need: ["tepung", "telur", "susu"], chop: [], hunger: 35, happiness: 18, desc: "Tumpukan empuk dengan mentega leleh.", panColor: "#F3D9A0", stirText: "Aduk adonan sampai lembut" },
  { id: "sup", name: "Sup Ayam Hangat", need: ["ayam", "wortel", "bawang"], chop: ["ayam", "wortel", "bawang"], hunger: 50, happiness: 12, desc: "Obat segala lelah sepulang kerja.", panColor: "#F0C36B", stirText: "Aduk kuahnya pelan-pelan" },
  { id: "mie_goreng", name: "Mie Goreng", need: ["mie", "telur", "bawang"], chop: ["bawang"], hunger: 42, happiness: 14, desc: "Tengah malam pun tetap terasa benar.", panColor: "#D9964F", stirText: "Aduk sampai bumbunya rata" },
  { id: "sandwich", name: "Sandwich Piknik", need: ["roti", "telur", "tomat"], chop: ["tomat"], hunger: 32, happiness: 14, desc: "Paling enak dimakan di atas tikar.", panColor: "#F3D9A0", stirText: "Panggang rotinya sebentar" },
  { id: "sarapan", name: "Sarapan Nusantara", need: ["nasi", "santan", "telur", "cabai"], chop: ["cabai"], hunger: 52, happiness: 18, desc: "Nasi gurih, telur, dan sambal. Pagi yang lengkap.", panColor: "#FBF1D8", stirText: "Aduk nasi dan santannya", from: { npc: "sari", f: 40 } },
  { id: "pasta", name: "Pasta Tomat", need: ["spageti", "tomat", "keju"], chop: ["tomat", "keju"], hunger: 46, happiness: 18, desc: "Nyalakan lilin, matikan notifikasi.", panColor: "#D9743F", stirText: "Aduk sausnya sampai kental", from: { npc: "maya", f: 15 } },
  { id: "kari", name: "Kari Kentang", need: ["ayam", "kentang", "wortel", "santan"], chop: ["ayam", "kentang", "wortel"], hunger: 60, happiness: 16, desc: "Kental, hangat, dan cukup untuk dua hari.", panColor: "#D99A3F", stirText: "Aduk sampai santannya menyatu", from: { npc: "ratna", f: 20 } },
  { id: "kukis", name: "Kukis Cokelat", need: ["tepung", "gula", "cokelat"], chop: ["cokelat"], hunger: 22, happiness: 22, desc: "Renyah di luar, lembut di dalam.", panColor: "#D8AC7E", stirText: "Aduk adonan kukisnya", from: { npc: "maya", f: 35 } },
  { id: "kue_ultah", name: "Kue Ulang Tahun", need: ["tepung", "telur", "gula", "stroberi"], chop: ["stroberi"], hunger: 35, happiness: 34, desc: "Tidak harus menunggu ulang tahun.", panColor: "#F7E3DC", stirText: "Kocok sampai mengembang", from: { npc: "maya", f: 60 } },
  { id: "puding", name: "Puding Mangga", need: ["mangga", "susu"], chop: ["mangga"], hunger: 25, happiness: 28, desc: "Resep rahasia Bu Sari.", panColor: "#F6C65A", stirText: "Aduk sampai mengental", from: { npc: "sari", f: 999 } }
];
var RECIPES = Object.fromEntries(list2.map((r) => [r.id, r]));
var STARTER_RECIPES = list2.filter((r) => !r.from).map((r) => r.id);

// src/data/furniture.ts
var list3 = [
  { id: "kursi_santai", name: "Kursi Santai", size: [1, 1], h: 1, actions: ["sit"], seats: [[0, 0.2, 0.08]], price: 195e3 },
  { id: "sofa_awan", name: "Sofa Awan", size: [2.5, 1], h: 1, actions: ["sit"], seats: [[-0.5, 0.2, 0.08], [0.5, 0.2, 0.08]], price: 42e4 },
  { id: "karpet_bulat", name: "Karpet Jahit", size: [3, 3], h: 0.05, actions: [], flat: true, price: 16e4 },
  { id: "karpet_garis", name: "Karpet Garis", size: [2.5, 1.5], h: 0.05, actions: [], flat: true, price: 12e4 },
  { id: "meja_kopi", name: "Meja Kopi", size: [1.5, 1], h: 0.5, actions: [], price: 13e4 },
  { id: "radio", name: "Lemari Radio", size: [1.5, 0.5], h: 1.2, actions: ["radio"], price: 26e4 },
  { id: "rak_buku", name: "Rak Buku", size: [1.5, 0.5], h: 1.9, actions: ["read"], price: 225e3 },
  { id: "lampu_lantai", name: "Lampu Lantai", size: [0.5, 0.5], h: 1.7, actions: [], price: 14e4 },
  { id: "lampu_bintang", name: "Lampu Bintang", size: [0.5, 0.5], h: 1.9, actions: [] },
  { id: "pot_besar", name: "Monstera", size: [0.5, 0.5], h: 1.3, actions: ["water"], price: 75e3 },
  { id: "pot_bunga", name: "Pot Tulip", size: [0.5, 0.5], h: 0.8, actions: ["water"], price: 45e3 },
  { id: "meja_makan", name: "Meja Bekas", size: [2, 1.5], h: 0.75, actions: ["eatTable"], keep: true },
  { id: "kursi", name: "Kursi Makan", size: [0.5, 0.5], h: 0.9, actions: ["sit"], seats: [[0, 0.17, 0.04]], price: 65e3 },
  { id: "meja_jati", name: "Meja Makan Jati", size: [2, 1.5], h: 0.75, actions: ["eatTable"], keep: true, price: 35e4 },
  { id: "kasur_awan", name: "Kasur Awan", size: [2, 2.5], h: 1, actions: ["sleep", "rest"], seats: [[-0.42, 0.64, 0.35], [0.42, 0.64, 0.35]], keep: true, price: 48e4 },
  { id: "meja_kerja", name: "Meja Belajar", size: [1.5, 1], h: 1.1, actions: ["read"], price: 24e4 },
  { id: "cermin", name: "Cermin Lengkung", size: [1, 0.5], h: 1.8, actions: ["outfit"], price: 175e3 },
  { id: "rak_tanaman", name: "Rak Tanaman", size: [1, 0.5], h: 1.5, actions: ["water"], price: 185e3 },
  { id: "karpet_bunga", name: "Karpet Bunga", size: [2.5, 2.5], h: 0.05, actions: [], flat: true, price: 21e4, ch: 2 },
  { id: "akuarium", name: "Akuarium Mini", size: [1.5, 0.5], h: 1.3, actions: ["fish"], price: 38e4, ch: 2 },
  { id: "piano", name: "Piano Kayu", size: [1.5, 1], h: 1.3, actions: ["piano"], price: 65e4, ch: 2 },
  { id: "kursi_goyang", name: "Kursi Goyang", size: [1, 1], h: 1.1, actions: ["sit"], seats: [[0, 0.24, 0.05]], price: 29e4, ch: 2 },
  { id: "kulkas", name: "Kulkas Retro", size: [1, 1], h: 1.9, actions: ["fridge"], keep: true },
  { id: "kompor", name: "Kompor", size: [1, 1], h: 1.1, actions: ["cook", "recipes"], keep: true },
  { id: "wastafel", name: "Bak Cuci", size: [1.5, 1], h: 1.1, actions: ["wash"] },
  { id: "konter", name: "Konter Dapur", size: [1, 1], h: 0.9, actions: [] },
  { id: "kasur", name: "Kasur Bekas", size: [2, 2.5], h: 1, actions: ["sleep", "rest"], seats: [[-0.42, 0.58, 0.35], [0.42, 0.58, 0.35]], keep: true },
  { id: "nakas", name: "Nakas", size: [0.5, 0.5], h: 1, actions: [], price: 85e3 },
  { id: "lemari", name: "Lemari Baju", size: [1.5, 0.5], h: 1.9, actions: ["outfit"], keep: true },
  { id: "bak_mandi", name: "Bak Mandi", size: [1.5, 1], h: 0.8, actions: ["shower"], seats: [[0, 0.12, 0]], keep: true },
  { id: "toilet", name: "Toilet", size: [0.5, 1], h: 0.9, actions: ["toilet"], seats: [[0, 0.2, 0.12]] },
  // Koleksi furnitur tambahan
  { id: "tv_kayu", name: "TV & Meja Kayu", size: [1.5, 0.5], h: 1.3, actions: ["radio"], price: 52e4 },
  { id: "kipas_angin", name: "Kipas Angin Berdiri", size: [0.5, 0.5], h: 1.5, actions: [], price: 185e3 },
  { id: "rak_sepatu", name: "Rak Sepatu Kayu", size: [1, 0.5], h: 0.9, actions: [], price: 145e3 },
  { id: "mesin_cuci", name: "Mesin Cuci Mini", size: [1, 1], h: 1, actions: ["wash"], price: 49e4 },
  { id: "meja_rias", name: "Meja Rias Cermin", size: [1.5, 0.5], h: 1.6, actions: ["outfit"], price: 34e4 },
  { id: "ayunan_kayu", name: "Kursi Ayun Santai", size: [1.5, 1], h: 1.5, actions: ["sit"], seats: [[0, 0.28, 0.08]], price: 39e4 },
  { id: "lemari_kaca", name: "Lemari Pajangan", size: [1, 0.5], h: 1.9, actions: ["read"], price: 42e4 },
  { id: "dispenser", name: "Dispenser Galon", size: [0.5, 0.5], h: 1.4, actions: ["wash"], price: 21e4 },
  { id: "karpet_bintang", name: "Karpet Bintang", size: [2.5, 2.5], h: 0.05, actions: [], flat: true, price: 195e3 },
  { id: "kasur_tingkat", name: "Kasur Tingkat", size: [2, 2.5], h: 2, actions: ["sleep", "rest"], seats: [[-0.42, 0.58, 0.35], [0.42, 0.58, 0.35]], keep: true, price: 68e4 },
  { id: "jam_klasik", name: "Jam Berdiri Klasik", size: [0.5, 0.5], h: 2, actions: [], price: 31e4 },
  { id: "sofa_sudut", name: "Sofa L Keluarga", size: [2.5, 1.5], h: 1, actions: ["sit"], seats: [[-0.6, 0.2, 0.1], [0.4, 0.2, 0.1], [0.75, 0.2, 0.45]], price: 58e4 }
];
var FURNITURE = Object.fromEntries(list3.map((f) => [f.id, f]));
var SHOP_DECOR = list3.filter((f) => f.price).map((f) => f.id);
var S = [
  // ruang tamu
  ["karpet_bulat", -4, 2.5, 0],
  ["meja_kopi", -4.25, 2.5, 0],
  ["kursi_santai", -5.5, 3.5, 1],
  ["radio", -5.75, 0.25, 0],
  ["rak_buku", -2.75, 0.25, 0],
  ["pot_besar", -6.75, 0.75, 0],
  ["lampu_lantai", -6.75, 4.25, 0],
  // ruang makan
  ["karpet_garis", 4.25, 2.75, 0],
  ["meja_makan", 4, 2.25, 0],
  ["kursi", 3.25, 1.25, 0],
  ["kursi", 4.75, 1.25, 0],
  ["kursi", 3.25, 3.25, 2],
  ["kursi", 4.75, 3.25, 2],
  ["pot_bunga", 6.75, 4.25, 0],
  // dapur
  ["kulkas", 1.5, -4.5, 0],
  ["konter", 2.5, -4.5, 0],
  ["kompor", 3.5, -4.5, 0],
  ["wastafel", 4.75, -4.5, 0],
  ["konter", 6, -4.5, 0],
  // kamar
  ["kasur", -5, -3.75, 0],
  ["nakas", -6.25, -4.75, 0],
  ["nakas", -3.75, -4.75, 0],
  ["lemari", -2.75, -4.75, 0],
  ["pot_bunga", -6.75, -1.25, 0],
  // kamar mandi
  ["bak_mandi", -1.25, -4.5, 0],
  ["toilet", 0.25, -4.5, 0]
];
var STARTER_FURNITURE = S.map(([type, x, z, rot], i) => ({ id: `s${i}`, type, x, z, rot }));
var isTable = (t) => !!FURNITURE[t]?.actions.includes("eatTable");
var isBed = (t) => !!FURNITURE[t]?.actions.includes("sleep");
var lastOfKind = (list4, f) => {
  const d = FURNITURE[f.type];
  if (!d.keep) return false;
  const same = isTable(f.type) ? isTable : isBed(f.type) ? isBed : (t) => t === f.type;
  return !list4.some((o) => o.id !== f.id && same(o.type));
};
var TINTS = [["", "Asli", "#D8AC7E"], ["sage", "Sage", "#C6E0A6"], ["sky", "Langit", "#BFE0F5"], ["pink", "Merah Muda", "#FFC9C2"], ["butter", "Mentega", "#FFE69A"], ["kakao", "Kakao", "#B98F74"]];
var footprint = (f) => {
  const [w, d] = FURNITURE[f.type].size;
  return f.rot % 2 ? [d, w] : [w, d];
};

// src/data/missions.ts
var CHAPTERS = [
  {
    no: 1,
    title: "Awal yang Baru",
    subtitle: "Dua hati, satu dunia kecil.",
    intro: "Kunci rumah pertama kalian masih hangat di genggaman. Di luar, Sunnyvale baru saja bangun.",
    outro: "Rumah ini sekarang benar-benar milik kalian.",
    rewardCoins: 35e4,
    rewardFurn: "lampu_bintang",
    objectives: [
      { id: "rumah", title: "Kenali rumah barumu", hint: "Lihat-lihat dapur dan kamar, lalu sapa tetangga di sebelah kiri rumah.", coins: 4e4, rel: 10, pin: "sari", steps: [{ flag: "lihat_dapur", label: "Lihat dapur" }, { flag: "lihat_kamar", label: "Lihat kamar tidur" }, { flag: "sapa_sari", label: "Sapa Bu Sari" }] },
      { id: "belanja", title: "Belanja bahan segar", hint: "Supermarket Bu Ratna ada di Jalan Selatan, lurus lewat Taman Kota.", coins: 25e3, rel: 10, pin: "super", steps: [{ flag: "beli", label: "Beli bahan di supermarket", count: 3 }] },
      { id: "kerja", title: "Shift pertamamu", hint: "Rangkai buket untuk tiga pelanggan di toko bunga Nina. Pekerjaan lain juga boleh.", coins: 0, rel: 10, pin: "bunga", steps: [{ flag: "shift", label: "Selesaikan 1 shift kerja" }] },
      { id: "masak", title: "Masakan pertama di rumah", hint: "Pakai kompor di dapur. Hidangannya akan muncul di meja makan.", coins: 5e4, rel: 15, pin: "rumah", gift: "sofa_awan", steps: [{ flag: "masak", label: "Masak dan sajikan 1 hidangan" }] },
      { id: "bersama", title: "Rumah untuk berdua", hint: "Makan bersama, atau tinggalkan hidangan dengan pesan cinta. Sofa barumu ada di gudang Mode Tata.", coins: 75e3, rel: 25, pin: "rumah", steps: [{ flag: "makan_bersama", label: "Makan bersama / tinggalkan pesan" }, { flag: "sofa", label: "Letakkan Sofa Awan" }] }
    ]
  },
  {
    no: 2,
    title: "Membangun Rumah Kita",
    subtitle: "Sedikit demi sedikit, terasa pulang.",
    intro: "Meja bekas itu goyang, dan kasurnya berderit. Tapi malam ini kalian tertawa membayangkan rumah yang akan kalian isi berdua.",
    outro: "Meja penuh, tawa penuh. Tetangga pulang membawa kantong berisi sisa kue.",
    unlock: "Katalog lengkap Toko Furnitur, wallpaper, dan lantai premium kini terbuka.",
    rewardCoins: 6e5,
    rewardFurn: "rak_tanaman",
    objectives: [
      { id: "gaji", title: "Gaji pertama untuk rumah", hint: "Ada sembilan pekerjaan di desa. Coba yang membuatmu penasaran.", coins: 15e4, rel: 10, pin: "kantor", steps: [{ flag: "shift", label: "Selesaikan shift kerja", count: 2 }] },
      { id: "mebel", title: "Meja dan kasur baru", hint: "Pak Darto menjual Meja Makan Jati dan Kasur Awan di Toko Furnitur.", coins: 1e5, rel: 15, pin: "furnitur", steps: [{ flag: "beli_meja", label: "Beli meja makan baru" }, { flag: "beli_kasur", label: "Beli kasur baru" }] },
      { id: "tata", title: "Menata ruang keluarga", hint: "Buka Mode Tata di rumah. Ganti juga wallpaper atau lantainya, ada pilihan gratis.", coins: 75e3, rel: 15, pin: "rumah", steps: [{ flag: "tata", label: "Letakkan atau geser furnitur", count: 3 }, { flag: "gaya", label: "Ganti wallpaper atau lantai" }] },
      { id: "kebun", title: "Kebun kecil kita", hint: "Bibit dijual Nina dan Bu Ratna. Petaknya ada di halaman rumah.", coins: 75e3, rel: 15, pin: "rumah", steps: [{ flag: "tanam", label: "Tanam bibit di halaman", count: 3 }, { flag: "siram", label: "Siram tanaman", count: 3 }] },
      { id: "jamuan", title: "Makan malam tetangga", hint: "Sajikan satu hidangan, lalu ketuk meja makan dan pilih Undang tetangga.", coins: 12e4, rel: 30, pin: "rumah", steps: [{ flag: "masak", label: "Sajikan hidangan" }, { flag: "jamuan", label: "Undang tetangga makan malam" }] }
    ]
  },
  {
    no: 3,
    title: "Kencan Kecil Kita",
    subtitle: "Jarak boleh jauh, harinya tetap berdua.",
    intro: 'Kak Maya menyelipkan kartu di bawah pintu: "Rumah sudah rapi. Sekarang, kapan terakhir kali kalian pergi berkencan?"',
    outro: "Seratus lentera naik pelan. Di antara semuanya, kalian tahu persis mana yang milik kalian.",
    unlock: "Interaksi Menatap Bintang dan Kursi Goyang kini milik kalian.",
    rewardCoins: 85e4,
    rewardFurn: "kursi_goyang",
    objectives: [
      { id: "kafe", title: "Secangkir di Kafe Maya", hint: "Duduk di meja mana pun, lalu pesan sesuatu yang hangat.", coins: 35e3, rel: 15, pin: "kafe", steps: [{ flag: "kafe", label: "Pesan minuman atau kue di kafe" }] },
      { id: "bunga", title: "Bunga tanpa alasan", hint: "Beli buket di toko Nina. Berikan langsung, atau titipkan lewat Mode Kejutan di panel Keluarga.", coins: 35e3, rel: 20, pin: "bunga", steps: [{ flag: "beli_buket", label: "Beli buket" }, { flag: "beri_bunga", label: "Berikan atau titipkan bunga" }] },
      { id: "taman", title: "Sore di Taman Kota", hint: "Bangku taman punya pemandangan paling luas.", coins: 25e3, rel: 15, pin: "taman", steps: [{ flag: "bangku", label: "Duduk di bangku taman" }] },
      { id: "mancing", title: "Sabar di tepi danau", hint: "Dermaga danau ada di ujung barat daya desa. Tidak perlu buru-buru.", coins: 35e3, rel: 15, pin: "danau", steps: [{ flag: "ikan", label: "Tangkap ikan", count: 2 }] },
      { id: "piknik", title: "Bekal untuk berdua", hint: "Masak apa saja lalu pilih Bungkus untuk piknik. Gelar tikarnya di tepi danau.", coins: 5e4, rel: 20, pin: "danau", steps: [{ flag: "bekal", label: "Bungkus bekal piknik" }, { flag: "piknik", label: "Piknik di tepi danau" }] },
      { id: "foto", title: "Simpan yang ini", hint: "Buka Obrolan lalu pilih Foto. Hasilnya masuk ke Album.", coins: 35e3, rel: 15, steps: [{ flag: "foto", label: "Ambil foto kenangan" }] },
      { id: "lentera", title: "Malam festival lentera", hint: "Datang ke Alun-alun setelah pukul 18.00, tulis harapanmu, lalu lepaskan.", coins: 75e3, rel: 30, pin: "alun", steps: [{ flag: "lentera", label: "Terbangkan lentera di Alun-alun" }] }
    ]
  },
  {
    no: 4,
    title: "Kehadiran Baru",
    subtitle: "Rumah kecil kita makin ramai.",
    intro: "Meja makan masih rapi, halaman mulai hijau. Kini kalian siap menyambut anggota baru di keluarga kecil Sunnyvale.",
    outro: "Tangis kecil pertama memenuhi ruang tamu. Dunia terasa jauh lebih lengkap.",
    unlock: "Sistem Buah Hati dan Hewan Peliharaan siap dimainkan di panel Keluarga.",
    rewardCoins: 1e6,
    rewardFurn: "lampu_bintang",
    objectives: [
      { id: "hadir", title: "Sambut buah hati", hint: "Buka panel Keluarga lalu pilih tab Anak untuk memberi nama dan menyambut buah hati.", coins: 15e4, rel: 30, steps: [{ flag: "anak_hadir", label: "Sambut buah hati di panel Keluarga" }] },
      { id: "pet", title: "Teman berbulu", hint: "Buka tab Peliharaan di panel Keluarga untuk mengadopsi kucing, anjing, atau kelinci.", coins: 75e3, rel: 15, steps: [{ flag: "pet_adopsi", label: "Adopsi hewan peliharaan" }] },
      { id: "susu1", title: "Botol susu pertama", hint: "Rawat buah hati dengan memilih Beri susu di tab Anak.", coins: 5e4, rel: 20, steps: [{ flag: "anak_susu", label: "Berikan susu kepada buah hati" }] }
    ]
  },
  {
    no: 5,
    title: "Merawat Buah Hati",
    subtitle: "Hari-hari sibuk penuh tawa kecil.",
    intro: "Setiap senyum kecilnya menghapus lelah seharian. Kalian belajar berbagi tugas dengan penuh sabar.",
    outro: "Lilin ulang tahun pertama menyala lembut di atas meja.",
    unlock: "Tahap Balita dan aktivitas tumbuh bersama terbuka.",
    rewardCoins: 12e5,
    rewardFurn: "rak_tanaman",
    objectives: [
      { id: "rawat5", title: "Orang tua kompak", hint: "Lakukan perawatan buah hati bersama-sama dari tab Anak.", coins: 15e4, rel: 30, steps: [{ flag: "anak_rawat", label: "Rawat buah hati", count: 5 }] },
      { id: "dongeng", title: "Cerita sebelum tidur", hint: "Bacakan dongeng untuk buah hati saat sudah masuk tahap Bayi atau lebih.", coins: 8e4, rel: 20, steps: [{ flag: "anak_dongeng", label: "Bacakan dongeng" }] },
      { id: "pet2", title: "Sahabat kecil di rumah", hint: "Beri makan, mandikan, atau ajak main hewan peliharaan kalian.", coins: 6e4, rel: 15, steps: [{ flag: "pet_rawat", label: "Rawat hewan peliharaan", count: 2 }] }
    ]
  },
  {
    no: 6,
    title: "Tumbuh Bersama",
    subtitle: "Langkah kecil menuju dunia luas.",
    intro: "Waktu terasa cepat. Suara tawa di rumah kini makin nyaring dan penuh rasa ingin tahu.",
    outro: "Tas sekolah kecil tergantung rapi di dekat pintu.",
    unlock: "Persiapan usaha keluarga terbuka.",
    rewardCoins: 15e5,
    rewardFurn: "kursi_goyang",
    objectives: [
      { id: "rawat8", title: "Pendamping setia", hint: "Terus temani buah hati bermain, belajar, dan tumbuh di tab Anak.", coins: 2e5, rel: 35, steps: [{ flag: "anak_rawat", label: "Lanjutkan perawatan anak", count: 8 }] },
      { id: "daycare", title: "Kenal Daycare Sunnyvale", hint: "Coba titipkan sementara di Daycare saat kalian sibuk bekerja.", coins: 1e5, rel: 15, steps: [{ flag: "daycare", label: "Gunakan fitur Daycare" }] },
      { id: "foto_kel", title: "Potret keluarga", hint: "Abadikan momen keluarga lewat fitur Foto di menu Obrolan.", coins: 75e3, rel: 20, steps: [{ flag: "foto", label: "Ambil foto kenangan" }] }
    ]
  },
  {
    no: 7,
    title: "Usaha Keluarga Kita",
    subtitle: "Mimpi kecil yang tumbuh besar.",
    intro: "Warga Sunnyvale selalu senang mampir. Mungkin ini saat yang tepat membuka usaha kecil milik keluarga sendiri.",
    outro: "Papan nama usaha kalian bersinar hangat di sore hari.",
    unlock: "Pembangunan Rumah Impian makin dekat.",
    rewardCoins: 2e6,
    rewardFurn: "lampu_bintang",
    objectives: [
      { id: "biz_open", title: "Buka usaha pertama", hint: "Pilih jenis usaha di tab Usaha pada panel Keluarga.", coins: 2e5, rel: 25, steps: [{ flag: "biz_buka", label: "Buka usaha keluarga" }] },
      { id: "biz_sell", title: "Pelanggan pertama", hint: "Buka toko dan layani pelanggan desa sebanyak tiga kali.", coins: 25e4, rel: 30, steps: [{ flag: "biz_jual", label: "Layani pelanggan usaha", count: 3 }] },
      { id: "biz_up", title: "Naik kelas", hint: "Tingkatkan level usaha keluarga agar penghasilan makin besar.", coins: 3e5, rel: 35, steps: [{ flag: "biz_upgrade", label: "Upgrade usaha keluarga" }] }
    ]
  },
  {
    no: 8,
    title: "Rumah Impian Kita",
    subtitle: "Dari satu ruangan kecil menjadi istana hangat.",
    intro: "Semua kerja keras, surat cinta, dan tawa keluarga membawa kalian ke tahap ini.",
    outro: "Selamat! Rumah impian kalian di Sunnyvale Village akhirnya terwujud sepenuhnya.",
    rewardCoins: 3e6,
    rewardFurn: "kursi_goyang",
    objectives: [
      { id: "up1", title: "Langkah pertama bangunan", hint: "Buka tab Rumah di panel Keluarga untuk mulai memperluas rumah.", coins: 25e4, rel: 30, steps: [{ flag: "rumah_upgrade", label: "Upgrade tahap rumah" }] },
      { id: "biz5", title: "Usaha makin ramai", hint: "Terus kelola usaha keluarga untuk membantu tabungan rumah impian.", coins: 35e4, rel: 35, steps: [{ flag: "biz_jual", label: "Layani pelanggan usaha", count: 5 }] },
      { id: "dream", title: "Rumah Impian selesai", hint: "Capai tahap 4 (Rumah Impian) di tab Rumah panel Keluarga.", coins: 5e5, rel: 60, steps: [{ flag: "rumah_impian", label: "Capai Rumah Impian" }] }
    ]
  }
];
var chapterOf = (no) => CHAPTERS[Math.min(CHAPTERS.length, Math.max(1, no)) - 1];
var M = (cat, id, title, desc, ev, n, coins, rel, x = {}) => ({ cat, id, title, desc, ev, n, coins, rel, ...x });
var MISSIONS = [
  M("harian", "h_masak", "Dapur mengepul", "Masak satu hidangan hari ini.", "masak", 1, 35e3, 4, { pin: "rumah" }),
  M("harian", "h_siram", "Kebun tidak haus", "Siram tiga petak kebun.", "siram", 3, 25e3, 3, { pin: "rumah" }),
  M("harian", "h_kerja", "Satu shift saja", "Selesaikan satu shift di mana pun.", "shift", 1, 35e3, 3, { pin: "kantor" }),
  M("harian", "h_sapa", "Keliling menyapa", "Ngobrol dengan dua tetangga.", "ngobrol", 2, 25e3, 4, { pin: "alun" }),
  M("harian", "h_surat", "Kabar kecil", "Tulis satu surat untuk pasanganmu.", "surat", 1, 2e4, 6),
  M("harian", "h_belanja", "Isi kulkas", "Beli lima barang di supermarket.", "beli", 5, 25e3, 3, { pin: "super" }),
  M("harian", "h_ikan", "Tenang di dermaga", "Tangkap satu ikan di danau.", "ikan", 1, 3e4, 3, { pin: "danau" }),
  M("harian", "h_kafe", "Jeda sebentar", "Pesan sesuatu di Kafe Maya.", "kafe", 1, 25e3, 4, { pin: "kafe" }),
  M("pasangan", "p_surat", "Sekotak surat", "Kirim lima surat cinta.", "surat", 5, 9e4, 20),
  M("pasangan", "p_hati", "Sayang dari jauh", "Kirim sayang sepuluh kali.", "hati", 10, 6e4, 15),
  M("pasangan", "p_kejutan", "Sst, rahasia", "Siapkan dua kejutan lewat Mode Kejutan.", "kejutan", 2, 11e4, 25),
  M("pasangan", "p_foto", "Halaman album", "Simpan tiga foto di Album.", "foto", 3, 85e3, 20),
  M("pasangan", "p_masak", "Dimasakkan dengan cinta", "Tinggalkan pesan di samping tiga hidangan.", "pesan_meja", 3, 11e4, 25, { pin: "rumah" }),
  M("pasangan", "p_nabung", "Untuk nanti", "Tabung total Rp 500.000 ke tabungan keluarga.", "nabung", 5e5, 1e5, 20),
  M("pasangan", "p_hadiah", "Tanpa menunggu ulang tahun", "Titipkan atau berikan bunga dua kali.", "beri_bunga", 2, 85e3, 20, { pin: "bunga" }),
  M("pasangan", "p_piknik", "Tikar kotak-kotak", "Piknik di tepi danau dua kali.", "piknik", 2, 1e5, 25, { pin: "danau" }),
  // 20 Misi Pasangan Phase 4 (kontribusi bersama, progres tersimpan meski salah satu offline, reward sekali saja)
  M("pasangan", "cp_01", "Our First Breakfast", "Masak dan sajikan dua sarapan hangat bersama.", "masak", 2, 9e4, 20, { pin: "rumah" }),
  M("pasangan", "cp_02", "Sunset Date", "Kunjungi Kafe Maya dan pesan dua menu berdua.", "kafe", 2, 1e5, 22, { pin: "kafe" }),
  M("pasangan", "cp_03", "Secret Treasure", "Siapkan dua kejutan rahasia lewat Mode Kejutan.", "kejutan", 2, 12e4, 25),
  M("pasangan", "cp_04", "Couple Fishing", "Tangkap empat ikan bersama di dermaga danau.", "ikan", 4, 11e4, 20, { pin: "danau" }),
  M("pasangan", "cp_05", "Rainy Afternoon", "Makan bersama atau tinggalkan pesan di meja makan.", "makan_bersama", 2, 95e3, 22, { pin: "rumah" }),
  M("pasangan", "cp_06", "Our Dream Garden", "Tanam dan rawat kebun dengan menanam empat bibit.", "tanam", 4, 1e5, 20, { pin: "rumah" }),
  M("pasangan", "cp_07", "Midnight Walk", "Berjalan santai dan ngobrol dengan empat tetangga.", "ngobrol", 4, 9e4, 18, { pin: "alun" }),
  M("pasangan", "cp_08", "Little Anniversary", "Kirimkan dua buket bunga untuk merayakan hari kecil.", "beri_bunga", 2, 12e4, 28, { pin: "bunga" }),
  M("pasangan", "cp_09", "Our Family Dinner", "Undang tetangga makan malam bersama di rumah.", "jamuan", 1, 14e4, 25, { pin: "rumah" }),
  M("pasangan", "cp_10", "Home Makeover", "Tata atau geser enam furnitur dan ubah gaya ruang.", "tata", 6, 13e4, 22, { pin: "rumah" }),
  M("pasangan", "cp_11", "Couple Business", "Layani tiga pelanggan di usaha keluarga kalian.", "biz_jual", 3, 18e4, 28),
  M("pasangan", "cp_12", "Two Hearts Kitchen", "Bungkus dua bekal piknik dari dapur rumah.", "bekal", 2, 1e5, 22, { pin: "rumah" }),
  M("pasangan", "cp_13", "Village Festival", "Terbangkan dua lentera harapan di Alun-alun.", "lentera", 2, 13e4, 28, { pin: "alun" }),
  M("pasangan", "cp_14", "Time Capsule", "Tulis empat surat cinta yang tersimpan di kotak surat.", "surat", 4, 11e4, 25),
  M("pasangan", "cp_15", "Family Adventure", "Rawat buah hati bersama sebanyak enam kali.", "anak_rawat", 6, 18e4, 32),
  M("pasangan", "cp_16", "Our Photo Story", "Simpan empat foto kenangan di Album berdua.", "foto", 4, 12e4, 24),
  M("pasangan", "cp_17", "Starry Night", "Duduk menikmati suasana taman kota sebanyak dua kali.", "bangku", 2, 95e3, 22, { pin: "taman" }),
  M("pasangan", "cp_18", "Surprise Exchange", "Tinggalkan tiga catatan hangat di meja makan.", "pesan_meja", 3, 125e3, 26, { pin: "rumah" }),
  M("pasangan", "cp_19", "Picnic by the Lake", "Gelar piknik romantis di tepi danau tiga kali.", "piknik", 3, 15e4, 30, { pin: "danau" }),
  M("pasangan", "cp_20", "Our Little Universe", "Selesaikan enam shift kerja bersama demi masa depan.", "shift", 6, 25e4, 35, { pin: "kantor" }),
  M("tetangga", "t_sari", "Sup untuk Bu Sari", "Bu Sari sedang tidak enak badan. Masak Sup Ayam Hangat.", "masak:sup", 1, 9e4, 10, { npc: "sari" }),
  M("tetangga", "t_sari2", "Mangga musim ini", "Beli empat mangga supaya Bu Sari bisa membuat manisan.", "beli:mangga", 4, 11e4, 10, { npc: "sari", f: 25 }),
  M("tetangga", "t_budi", "Tiga petak hijau", "Pak Budi ingin melihatmu menanam tiga bibit.", "tanam", 3, 8e4, 10, { npc: "budi" }),
  M("tetangga", "t_budi2", "Panen perdana", "Panen tiga petak di kebun rumah.", "panen", 3, 13e4, 12, { npc: "budi", f: 20 }),
  M("tetangga", "t_raka", "Tumpukan hari Senin", "Bantu Raka: selesaikan satu shift Staf Kantor.", "shift:kantor", 1, 8e4, 8, { npc: "raka" }),
  M("tetangga", "t_raka2", "Kopi penyelamat", "Pesan dua menu di Kafe Maya sambil mendengar curhat Raka.", "kafe", 2, 95e3, 10, { npc: "raka", f: 20 }),
  M("tetangga", "t_nina", "Pesanan menumpuk", "Selesaikan satu shift Florist untuk Nina.", "shift:florist", 1, 8e4, 8, { npc: "nina" }),
  M("tetangga", "t_nina2", "Lentera untuk festival", "Terbangkan satu lentera di Alun-alun malam ini.", "lentera", 1, 12e4, 14, { npc: "nina", f: 20 }),
  M("tetangga", "t_darto", "Mata desainer", "Pak Darto butuh pendapat warna. Selesaikan satu shift Desainer.", "shift:desain", 1, 8e4, 8, { npc: "darto" }),
  M("tetangga", "t_darto2", "Kayu yang dirawat", "Ganti warna dua furnitur di Mode Tata.", "warna", 2, 11e4, 10, { npc: "darto", f: 20 }),
  M("tetangga", "t_ratna", "Kurir mendadak", "Antar belanjaan warga: satu shift Kurir.", "shift:kurir", 1, 8e4, 8, { npc: "ratna" }),
  M("tetangga", "t_ratna2", "Belanja bulanan", "Belanja dua belas barang di supermarket.", "beli", 12, 11e4, 10, { npc: "ratna", f: 20 }),
  M("tetangga", "t_hadi", "Resep dokter: tidur", "Tidur nyenyak satu malam sampai pagi.", "tidur", 1, 8e4, 10, { npc: "hadi" }),
  M("tetangga", "t_hadi2", "Kelas kecil", "Ajari anak desa: satu shift Guru di pojok baca.", "shift:guru", 1, 11e4, 10, { npc: "hadi", f: 20 }),
  M("tetangga", "t_maya", "Tangan tambahan", "Selesaikan satu shift Baker & Barista.", "shift:barista", 1, 8e4, 8, { npc: "maya" }),
  M("tetangga", "t_maya2", "Dinding kenangan", "Ambil dua foto untuk dipajang di kafe.", "foto", 2, 12e4, 12, { npc: "maya", f: 20 }),
  M("karier", "k_coba", "Serba bisa", "Coba tiga pekerjaan yang berbeda.", "kerja_baru", 3, 12e4, 8),
  M("karier", "k_semua", "Kenal semua meja", "Coba kesembilan pekerjaan di desa.", "kerja_baru", 9, 4e5, 20),
  M("karier", "k_promo", "Naik jabatan", "Dapatkan promosi pertamamu.", "promosi", 1, 9e4, 10),
  M("karier", "k_promo5", "Tangga karier", "Kumpulkan lima promosi dari pekerjaan apa pun.", "promosi", 5, 4e5, 20),
  M("karier", "k_rajin", "Sepuluh shift", "Selesaikan sepuluh shift.", "shift", 10, 22e4, 15),
  M("acara", "a_lentera", "Langit penuh harapan", "Terbangkan tiga lentera di Alun-alun.", "lentera", 3, 15e4, 25, { pin: "alun" }),
  M("acara", "a_jamuan", "Tuan rumah idaman", "Undang tetangga makan malam dua kali.", "jamuan", 2, 15e4, 20, { pin: "rumah" }),
  M("acara", "a_kejadian", "Hari yang tidak terduga", "Lewati empat kejadian kecil di Sunnyvale.", "kejadian", 4, 12e4, 15),
  M("keluarga", "kl_pet", "Teman berbulu pertama", "Adopsi satu hewan peliharaan di panel Keluarga.", "pet_adopsi", 1, 8e4, 15),
  M("keluarga", "kl_pet5", "Hewan kesayangan", "Rawat hewan peliharaan sebanyak lima kali.", "pet_rawat", 5, 11e4, 20),
  M("keluarga", "kl_anak", "Buah hati kecil", "Sambut kelahiran buah hati di panel Keluarga.", "anak_hadir", 1, 2e5, 40),
  M("keluarga", "kl_rawat", "Kompak mengasuh", "Rawat buah hati sebanyak sepuluh kali.", "anak_rawat", 10, 25e4, 35),
  M("keluarga", "kl_biz", "Usaha berdua", "Buka satu usaha keluarga di tab Usaha.", "biz_buka", 1, 18e4, 25),
  M("keluarga", "kl_biz5", "Lariskan desa", "Layani pelanggan usaha lima kali.", "biz_jual", 5, 25e4, 30),
  M("keluarga", "kl_rumah", "Makin lega", "Tingkatkan tahap rumah satu kali.", "rumah_upgrade", 1, 25e4, 35),
  // 20 Misi Personal Rekomendasi Perempuan (terbuka untuk siapa saja, tanpa batasan gender)
  M("perempuan", "pr_01", "Blooming Morning", "Siram empat petak kebun di pagi hari bersama embun.", "siram", 4, 45e3, 8, { pin: "rumah" }),
  M("perempuan", "pr_02", "A Cake for Someone", "Selesaikan satu shift Baker & Barista di Kafe Maya.", "shift:barista", 1, 8e4, 12, { pin: "kafe" }),
  M("perempuan", "pr_03", "My Little Corner", "Tata atau geser tiga furnitur di ruang kesayangan.", "tata", 3, 6e4, 10, { pin: "rumah" }),
  M("perempuan", "pr_04", "Sunday Market", "Belanja enam barang segar di Supermarket Bu Ratna.", "beli", 6, 55e3, 8, { pin: "super" }),
  M("perempuan", "pr_05", "Mango Recipe", "Beli dua mangga harum manis dari supermarket.", "beli:mangga", 2, 5e4, 10, { pin: "super" }),
  M("perempuan", "pr_06", "Secret Gift", "Siapkan satu kejutan manis lewat Mode Kejutan.", "kejutan", 1, 75e3, 18),
  M("perempuan", "pr_07", "Garden Diary", "Tanam tiga bibit baru di halaman rumah.", "tanam", 3, 55e3, 10, { pin: "rumah" }),
  M("perempuan", "pr_08", "Cafe Girl", "Pesan dua minuman atau kue hangat di Kafe Maya.", "kafe", 2, 6e4, 12, { pin: "kafe" }),
  M("perempuan", "pr_09", "Little Artist", "Selesaikan satu shift Pelukis Alun-alun.", "shift:foto", 1, 9e4, 14, { pin: "alun" }),
  M("perempuan", "pr_10", "Afternoon Tea", "Ngobrol hangat dengan tiga tetangga desa.", "ngobrol", 3, 55e3, 10, { pin: "alun" }),
  M("perempuan", "pr_11", "My First Bouquet", "Beli satu buket bunga cantik di Toko Bunga Nina.", "beli_buket", 1, 65e3, 12, { pin: "bunga" }),
  M("perempuan", "pr_12", "Baby Shopping", "Rawat buah hati dengan penuh kasih sebanyak tiga kali.", "anak_rawat", 3, 12e4, 20),
  M("perempuan", "pr_13", "Rainy Day Recipe", "Masak Sup Ayam Hangat untuk cuaca sejuk.", "masak:sup", 1, 8e4, 14, { pin: "rumah" }),
  M("perempuan", "pr_14", "Home Stylist", "Ganti wallpaper atau lantai rumah sekali.", "gaya", 1, 75e3, 12, { pin: "rumah" }),
  M("perempuan", "pr_15", "Flower Delivery", "Selesaikan satu shift Florist di Toko Bunga Nina.", "shift:florist", 1, 85e3, 12, { pin: "bunga" }),
  M("perempuan", "pr_16", "Memory Collector", "Abadikan dua foto kenangan untuk masuk Album.", "foto", 2, 7e4, 16),
  M("perempuan", "pr_17", "Handmade Love", "Masak dan sajikan dua hidangan penuh cinta.", "masak", 2, 85e3, 16, { pin: "rumah" }),
  M("perempuan", "pr_18", "Best Friend Nina", "Berikan atau titipkan bunga dua kali untuk tersenyum.", "beri_bunga", 2, 85e3, 18, { pin: "bunga" }),
  M("perempuan", "pr_19", "Family Picnic Prep", "Bungkus satu bekal piknik dari dapur rumah.", "bekal", 1, 65e3, 14, { pin: "rumah" }),
  M("perempuan", "pr_20", "My Little Business", "Layani pelanggan usaha keluarga dua kali.", "biz_jual", 2, 14e4, 22),
  // 20 Misi Personal Rekomendasi Laki-laki (terbuka untuk siapa saja, tanpa batasan gender)
  M("laki", "lk_01", "The Woodworker", "Ganti warna dua furnitur rumah di Mode Tata.", "warna", 2, 7e4, 10, { pin: "rumah" }),
  M("laki", "lk_02", "First Catch", "Tangkap ikan pertama di dermaga danau.", "ikan", 1, 5e4, 8, { pin: "danau" }),
  M("laki", "lk_03", "Delivery Rush", "Selesaikan satu shift Kurir dari Supermarket.", "shift:kurir", 1, 85e3, 12, { pin: "super" }),
  M("laki", "lk_04", "Morning Jog", "Sapa dua tetangga saat berkeliling desa.", "ngobrol", 2, 45e3, 8, { pin: "alun" }),
  M("laki", "lk_05", "Garden Builder", "Panen dua petak kebun hasil kerja kerasmu.", "panen", 2, 65e3, 10, { pin: "rumah" }),
  M("laki", "lk_06", "Secret Present", "Kirimkan satu surat cinta manis untuk pasangan.", "surat", 1, 45e3, 14),
  M("laki", "lk_07", "Office Promotion", "Selesaikan dua shift Staf Kantor di Sunnyvale.", "shift:kantor", 2, 14e4, 16, { pin: "kantor" }),
  M("laki", "lk_08", "Night Fishing", "Tangkap tiga ikan segar untuk makan malam.", "ikan", 3, 95e3, 14, { pin: "danau" }),
  M("laki", "lk_09", "Village Helper", "Lewati dua kejadian acak bersama warga desa.", "kejadian", 2, 85e3, 14),
  M("laki", "lk_10", "Broken Bench", "Duduk santai di bangku Taman Kota sejenak.", "bangku", 1, 4e4, 10, { pin: "taman" }),
  M("laki", "lk_11", "Mango Tree", "Siram tiga petak kebun di halaman rumah.", "siram", 3, 45e3, 8, { pin: "rumah" }),
  M("laki", "lk_12", "Farmers Day", "Selesaikan satu shift Petani di ladang Pak Budi.", "shift:petani", 1, 85e3, 12, { pin: "budi" }),
  M("laki", "lk_13", "Furniture Maker", "Selesaikan satu shift Desainer di Toko Furnitur.", "shift:desain", 1, 9e4, 12, { pin: "furnitur" }),
  M("laki", "lk_14", "Family Savings", "Tabung total Rp 250.000 ke tabungan keluarga.", "nabung", 25e4, 95e3, 18),
  M("laki", "lk_15", "Cafe Delivery", "Selesaikan satu shift Kasir di Supermarket Bu Ratna.", "shift:kasir", 1, 85e3, 12, { pin: "super" }),
  M("laki", "lk_16", "Treasure Hunter", "Terbangkan satu lentera harapan di Alun-alun.", "lentera", 1, 75e3, 16, { pin: "alun" }),
  M("laki", "lk_17", "Home Renovation", "Tata atau geser lima furnitur di dalam rumah.", "tata", 5, 95e3, 14, { pin: "rumah" }),
  M("laki", "lk_18", "Chess Night", "Tidur nyenyak sampai pagi agar badan segar.", "tidur", 1, 55e3, 10, { pin: "rumah" }),
  M("laki", "lk_19", "Family Provider", "Selesaikan empat shift pekerjaan apa pun.", "shift", 4, 18e4, 20, { pin: "kantor" }),
  M("laki", "lk_20", "A Surprise for You", "Tinggalkan pesan manis di samping hidangan makan.", "pesan_meja", 1, 75e3, 18, { pin: "rumah" })
];
var MISSION = Object.fromEntries(MISSIONS.map((m) => [m.id, m]));
var DAILY = MISSIONS.filter((m) => m.cat === "harian");
var dailyOf = (day) => [0, 3, 5].map((o) => DAILY[(day * 3 + o) % DAILY.length]);

// src/game/data/jobs.json
var jobs_default = {
  jobs: [
    {
      id: "florist",
      name: "Florist",
      icon: "flower",
      place: "bunga",
      boss: "nina",
      desc: "Rangkai buket sesuai kartu pesanan.",
      rounds: 3,
      pay: 12e4,
      bonus: 2e4,
      xp: 25,
      levels: [
        "Magang",
        "Perangkai",
        "Perangkai Andal",
        "Florist Senior",
        "Master Bunga"
      ],
      uniform: {
        outfit: "overall",
        outfitColor: "#7FA065",
        accentColor: "#F6D77A"
      }
    },
    {
      id: "kantor",
      name: "Staf Kantor",
      icon: "folder",
      place: "kantor",
      boss: "raka",
      desc: "Pilah dokumen masuk ke map yang tepat.",
      rounds: 8,
      pay: 15e4,
      bonus: 1e4,
      xp: 25,
      levels: [
        "Magang",
        "Staf",
        "Staf Senior",
        "Koordinator",
        "Manajer"
      ],
      uniform: {
        outfit: "kardigan",
        outfitColor: "#3D5068",
        accentColor: "#FFF3DF"
      }
    },
    {
      id: "foto",
      name: "Pelukis Alun-alun",
      icon: "palette",
      place: "alun",
      boss: "maya",
      desc: "Melukis bebas atau ikuti contoh tema di Alun-alun.",
      rounds: 3,
      pay: 13e4,
      bonus: 25e3,
      xp: 25,
      levels: [
        "Pemula",
        "Pelukis",
        "Pelukis Andal",
        "Seniman Desa",
        "Maestro Sunnyvale"
      ],
      uniform: {
        outfit: "kardigan",
        outfitColor: "#795640",
        accentColor: "#F39A56"
      }
    },
    {
      id: "kasir",
      name: "Kasir Supermarket",
      icon: "bag",
      place: "super",
      boss: "ratna",
      desc: "Masukkan belanjaan warga ke keranjang dengan cepat dan rapi.",
      rounds: 3,
      pay: 115e3,
      bonus: 2e4,
      xp: 25,
      levels: [
        "Magang",
        "Kasir",
        "Kasir Cekatan",
        "Kepala Kasir",
        "Andalan Bu Ratna"
      ],
      uniform: {
        outfit: "overall",
        outfitColor: "#5F8451",
        accentColor: "#FFF3DF"
      }
    },
    {
      id: "ojol",
      name: "Driver Ojol SunnyJek",
      icon: "walk",
      place: "alun",
      boss: "raka",
      desc: "Jemput dan antar warga Sunnyvale sampai tujuan dengan aman.",
      rounds: 3,
      pay: 135e3,
      bonus: 25e3,
      xp: 28,
      levels: [
        "Mitra Baru",
        "Driver Andalan",
        "Bintang Lima",
        "Jagoan Jalanan",
        "Kapten SunnyJek"
      ],
      uniform: {
        outfit: "sweater",
        outfitColor: "#2F9E5B",
        accentColor: "#19283F"
      }
    },
    {
      id: "chef",
      name: "Chef",
      icon: "cook",
      place: "kafe",
      boss: "maya",
      desc: "Susun hidangan sesuai urutan pesanan.",
      rounds: 3,
      pay: 14e4,
      bonus: 2e4,
      xp: 25,
      levels: [
        "Pembantu Dapur",
        "Juru Masak",
        "Juru Masak Andal",
        "Sous Chef",
        "Kepala Chef"
      ],
      uniform: {
        outfit: "kardigan",
        outfitColor: "#FFFBF2",
        accentColor: "#D9743F"
      }
    },
    {
      id: "petani",
      name: "Petani",
      icon: "leaf",
      place: "budi",
      boss: "budi",
      desc: "Tanam, siram, dan panen mengikuti irama.",
      rounds: 3,
      pay: 11e4,
      bonus: 2e4,
      xp: 25,
      levels: [
        "Pembantu Kebun",
        "Petani",
        "Petani Andal",
        "Juru Kebun",
        "Tangan Hijau"
      ],
      uniform: {
        outfit: "overall",
        outfitColor: "#86B3C9",
        accentColor: "#F39A56"
      }
    },
    {
      id: "desain",
      name: "Desainer",
      icon: "palette",
      place: "furnitur",
      boss: "darto",
      desc: "Cocokkan warna dan bentuk untuk klien.",
      rounds: 4,
      pay: 135e3,
      bonus: 18e3,
      xp: 25,
      levels: [
        "Magang",
        "Desainer",
        "Desainer Andal",
        "Desainer Senior",
        "Direktur Kreatif"
      ],
      uniform: {
        outfit: "sweater",
        outfitColor: "#B9A7CF",
        accentColor: "#FFF3DF"
      }
    },
    {
      id: "kurir",
      name: "Kurir",
      icon: "box",
      place: "super",
      boss: "ratna",
      desc: "Pilih rute kering dari toko ke rumah tujuan.",
      rounds: 3,
      pay: 12e4,
      bonus: 2e4,
      xp: 25,
      levels: [
        "Kurir Baru",
        "Kurir",
        "Kurir Andal",
        "Kurir Kilat",
        "Kapten Antar"
      ],
      uniform: {
        outfit: "sweater",
        outfitColor: "#F39A56",
        accentColor: "#19283F"
      }
    },
    {
      id: "guru",
      name: "Guru",
      icon: "book",
      place: "alun",
      boss: "hadi",
      desc: "Bantu anak desa menjawab kuis santai di pojok baca.",
      rounds: 5,
      pay: 125e3,
      bonus: 15e3,
      xp: 25,
      levels: [
        "Relawan",
        "Guru",
        "Guru Andal",
        "Guru Teladan",
        "Kepala Pojok Baca"
      ],
      uniform: {
        outfit: "tunik",
        outfitColor: "#86B3C9",
        accentColor: "#F6D77A"
      }
    },
    {
      id: "barista",
      name: "Baker & Barista",
      icon: "cup",
      place: "kafe",
      boss: "maya",
      desc: "Tumpuk lapisan minuman dan kue sesuai kartu.",
      rounds: 3,
      pay: 125e3,
      bonus: 2e4,
      xp: 25,
      levels: [
        "Pemula",
        "Barista",
        "Barista Andal",
        "Peracik Senior",
        "Master Kafe"
      ],
      uniform: {
        outfit: "overall",
        outfitColor: "#795640",
        accentColor: "#FFF3DF"
      }
    }
  ],
  content: {
    florist: [
      {
        who: "Pak Bima",
        line: "Istri saya ulang tahun. Dia suka warna hangat.",
        stems: [
          "mawar",
          "tulip",
          "matahari"
        ]
      },
      {
        who: "Nadia",
        line: "Untuk sidang skripsi sahabatku. Yang ceria, ya!",
        stems: [
          "matahari",
          "aster",
          "tulip"
        ]
      },
      {
        who: "Eyang Tuti",
        line: "Hiasan meja teh sore. Yang kalem saja.",
        stems: [
          "lavender",
          "aster",
          "lavender",
          "mawar"
        ]
      },
      {
        who: "Rafi",
        line: "Kencan pertama malam ini. Tolong selamatkan saya.",
        stems: [
          "mawar",
          "aster",
          "mawar",
          "mawar"
        ]
      },
      {
        who: "Bu Lestari",
        line: "Anak saya baru pulang dari rantau.",
        stems: [
          "hydrangea",
          "aster",
          "hydrangea"
        ]
      },
      {
        who: "Dimas",
        line: "Pacarku di luar kota. Bunganya mau kufoto untuk dia.",
        stems: [
          "hydrangea",
          "lavender",
          "mawar",
          "aster"
        ]
      }
    ],
    kantor: {
      folders: [
        {
          id: "uang",
          name: "Keuangan",
          color: "#F6D77A"
        },
        {
          id: "surat",
          name: "Surat",
          color: "#EAB7B2"
        },
        {
          id: "desain",
          name: "Desain",
          color: "#B9D9E8"
        },
        {
          id: "jadwal",
          name: "Jadwal",
          color: "#A9BE91"
        }
      ],
      docs: [
        [
          "Kuitansi makan siang tim",
          "uang"
        ],
        [
          "Anggaran festival lentera",
          "uang"
        ],
        [
          "Tagihan listrik kantor",
          "uang"
        ],
        [
          "Slip gaji bulan ini",
          "uang"
        ],
        [
          "Undangan peresmian taman",
          "surat"
        ],
        [
          "Surat terima kasih dari warga",
          "surat"
        ],
        [
          "Kartu pos dari kantor cabang",
          "surat"
        ],
        [
          "Permohonan izin parkir",
          "surat"
        ],
        [
          "Sketsa poster festival",
          "desain"
        ],
        [
          "Pilihan warna papan nama",
          "desain"
        ],
        [
          "Denah kios baru",
          "desain"
        ],
        [
          "Logo koperasi desa",
          "desain"
        ],
        [
          "Rapat pagi hari Senin",
          "jadwal"
        ],
        [
          "Giliran piket pantry",
          "jadwal"
        ],
        [
          "Kalender libur bersama",
          "jadwal"
        ],
        [
          "Jam kunjungan tamu",
          "jadwal"
        ]
      ]
    },
    foto: [
      {
        who: "Pasangan di jembatan",
        tip: "Letakkan mereka di tengah bingkai",
        x: 0.36,
        y: 0.58,
        z: 1.5,
        scene: "jembatan"
      },
      {
        who: "Kucing Oyen di jendela",
        tip: "Dekati wajahnya, jangan sampai terpotong",
        x: 0.68,
        y: 0.42,
        z: 1.9,
        scene: "kucing"
      },
      {
        who: "Senja di danau",
        tip: "Biarkan matahari duduk di tengah",
        x: 0.52,
        y: 0.36,
        z: 1.2,
        scene: "senja"
      },
      {
        who: "Kue ulang tahun Eyang",
        tip: "Kue dan lilinnya harus utuh",
        x: 0.3,
        y: 0.66,
        z: 1.8,
        scene: "kue"
      },
      {
        who: "Lentera pertama",
        tip: "Ikuti cahaya yang paling tinggi",
        x: 0.62,
        y: 0.28,
        z: 1.6,
        scene: "lentera"
      }
    ],
    chef: [
      {
        who: "Kak Maya",
        line: "Meja dua pesan sandwich telur.",
        dish: "sandwich",
        stems: [
          "roti",
          "telur",
          "tomat",
          "roti"
        ]
      },
      {
        who: "Dokter Hadi",
        line: "Yang hangat dan banyak sayurnya, tolong.",
        dish: "sup",
        stems: [
          "ayam",
          "wortel",
          "bawang"
        ]
      },
      {
        who: "Raka",
        line: "Lapar sekali. Nasi goreng, pedas!",
        dish: "nasgor",
        stems: [
          "nasi",
          "cabai",
          "bawang",
          "telur"
        ]
      },
      {
        who: "Bu Ratna",
        line: "Pasta tomat, kejunya jangan pelit.",
        dish: "pasta",
        stems: [
          "spageti",
          "tomat",
          "keju",
          "keju"
        ]
      },
      {
        who: "Pak Darto",
        line: "Kari kentang, seperti biasa.",
        dish: "kari",
        stems: [
          "kentang",
          "wortel",
          "ayam",
          "santan"
        ]
      }
    ],
    barista: [
      {
        who: "Nina",
        line: "Latte yang lembut, tanpa buru-buru.",
        kind: "cup",
        stems: [
          "espreso",
          "susu",
          "busa"
        ]
      },
      {
        who: "Raka",
        line: "Mocha, cokelatnya di dasar.",
        kind: "cup",
        stems: [
          "cokelat",
          "espreso",
          "susu",
          "busa"
        ]
      },
      {
        who: "Eyang Tuti",
        line: "Teh susu hangat dengan madu.",
        kind: "cup",
        stems: [
          "madu",
          "teh",
          "susu"
        ]
      },
      {
        who: "Dokter Hadi",
        line: "Kue lapis stroberi, satu saja.",
        kind: "cake",
        stems: [
          "bolu",
          "krim",
          "stroberi",
          "bolu",
          "krim"
        ]
      },
      {
        who: "Bu Sari",
        line: "Kue cokelat untuk arisan.",
        kind: "cake",
        stems: [
          "bolu",
          "cokelat",
          "bolu",
          "cokelat",
          "krim"
        ]
      }
    ],
    desain: [
      {
        who: "Bu Ratna",
        line: "Dapur yang segar seperti pagi.",
        opts: [
          [
            "#A9BE91",
            "#FFF3DF",
            "#F6D77A"
          ],
          [
            "#19283F",
            "#CF5F4C",
            "#795640"
          ],
          [
            "#B9A7CF",
            "#D9743F",
            "#5F8451"
          ]
        ],
        ok: 0,
        shape: "daun"
      },
      {
        who: "Raka",
        line: "Ruang kerja yang tenang dan dingin.",
        opts: [
          [
            "#F39A56",
            "#CF5F4C",
            "#F6D77A"
          ],
          [
            "#B9D9E8",
            "#86B3C9",
            "#FFF3DF"
          ],
          [
            "#7FA065",
            "#D98F8B",
            "#D9743F"
          ]
        ],
        ok: 1,
        shape: "kotak"
      },
      {
        who: "Kak Maya",
        line: "Sudut kafe sehangat senja.",
        opts: [
          [
            "#B9D9E8",
            "#A9BE91",
            "#B9A7CF"
          ],
          [
            "#19283F",
            "#86B3C9",
            "#5F8451"
          ],
          [
            "#F39A56",
            "#F6D77A",
            "#EAB7B2"
          ]
        ],
        ok: 2,
        shape: "bulat"
      },
      {
        who: "Nina",
        line: "Kamar yang manis, tidak berlebihan.",
        opts: [
          [
            "#EAB7B2",
            "#FFF3DF",
            "#D98F8B"
          ],
          [
            "#5F8451",
            "#19283F",
            "#D9743F"
          ],
          [
            "#F6D77A",
            "#CF5F4C",
            "#86B3C9"
          ]
        ],
        ok: 0,
        shape: "bunga"
      },
      {
        who: "Dokter Hadi",
        line: "Ruang tunggu yang membuat napas pelan.",
        opts: [
          [
            "#CF5F4C",
            "#F39A56",
            "#19283F"
          ],
          [
            "#A9BE91",
            "#B9D9E8",
            "#FFFBF2"
          ],
          [
            "#D98F8B",
            "#795640",
            "#F6D77A"
          ]
        ],
        ok: 1,
        shape: "bulat"
      }
    ],
    kurir: [
      {
        to: "Rumah Bu Sari",
        start: [
          0,
          4
        ],
        end: [
          4,
          0
        ],
        mud: [
          [
            1,
            3
          ],
          [
            2,
            2
          ],
          [
            3,
            4
          ],
          [
            1,
            1
          ],
          [
            3,
            1
          ]
        ]
      },
      {
        to: "Klinik Dokter Hadi",
        start: [
          0,
          0
        ],
        end: [
          4,
          3
        ],
        mud: [
          [
            1,
            0
          ],
          [
            2,
            2
          ],
          [
            3,
            2
          ],
          [
            1,
            3
          ],
          [
            4,
            1
          ]
        ]
      },
      {
        to: "Rumah Pak Budi",
        start: [
          2,
          4
        ],
        end: [
          1,
          0
        ],
        mud: [
          [
            2,
            3
          ],
          [
            1,
            2
          ],
          [
            3,
            1
          ],
          [
            0,
            1
          ],
          [
            2,
            0
          ]
        ]
      },
      {
        to: "Kantor Raka",
        start: [
          4,
          4
        ],
        end: [
          0,
          1
        ],
        mud: [
          [
            3,
            4
          ],
          [
            3,
            2
          ],
          [
            1,
            2
          ],
          [
            2,
            0
          ],
          [
            1,
            0
          ]
        ]
      },
      {
        to: "Toko Pak Darto",
        start: [
          0,
          2
        ],
        end: [
          4,
          4
        ],
        mud: [
          [
            1,
            2
          ],
          [
            2,
            4
          ],
          [
            3,
            3
          ],
          [
            2,
            1
          ],
          [
            3,
            1
          ]
        ]
      }
    ],
    guru: [
      [
        "Hewan apa yang membawa rumahnya ke mana-mana?",
        [
          "Siput",
          "Bebek",
          "Kucing"
        ],
        0
      ],
      [
        "Kalau di Jakarta pukul 12 siang, pukul berapa di Jayapura?",
        [
          "Pukul 10",
          "Pukul 12",
          "Pukul 14"
        ],
        2
      ],
      [
        "Bunga apa yang selalu menghadap matahari?",
        [
          "Lavender",
          "Bunga matahari",
          "Mawar"
        ],
        1
      ],
      [
        "Mana yang bukan alat musik?",
        [
          "Angklung",
          "Sasando",
          "Cobek"
        ],
        2
      ],
      [
        "Berapa kaki yang dimiliki dua ekor bebek?",
        [
          "Dua",
          "Empat",
          "Delapan"
        ],
        1
      ],
      [
        "Apa warna campuran biru dan kuning?",
        [
          "Hijau",
          "Ungu",
          "Jingga"
        ],
        0
      ],
      [
        "Makanan khas yang dibungkus daun pisang?",
        [
          "Lemper",
          "Pancake",
          "Spageti"
        ],
        0
      ],
      [
        "Planet mana yang kita tinggali?",
        [
          "Mars",
          "Bumi",
          "Venus"
        ],
        1
      ],
      [
        "Apa yang jatuh dari awan mendung?",
        [
          "Hujan",
          "Debu",
          "Daun"
        ],
        0
      ],
      [
        "Pohon apa yang menghasilkan santan?",
        [
          "Mangga",
          "Kelapa",
          "Jati"
        ],
        1
      ]
    ]
  }
};

// src/data/jobs.ts
var JOBS = Object.fromEntries(jobs_default.jobs.map((j) => [j.id, j]));
var JOB_LIST = Object.values(JOBS);
var CONTENT = jobs_default.content;
var NEED = [0, 60, 150, 300, 520];
var jobLevel = (xp) => {
  let l = 0;
  while (l < 4 && xp >= NEED[l + 1]) l++;
  return { lv: l, cur: xp - NEED[l], next: l < 4 ? NEED[l + 1] - NEED[l] : 0 };
};
var salary = (j, xp) => Math.round(j.pay * (1 + 0.15 * jobLevel(xp).lv) / 1e3) * 1e3;

// src/data/decor.ts
var ROOMS = { utama: "Ruang Utama", dapur: "Dapur & Makan", kamar: "Kamar Tidur" };
var WALLS = [
  { id: "krem", name: "Krem Hangat", price: 0, a: "#F7E6CB", b: "#F7E6CB", pola: "polos" },
  { id: "sage", name: "Sage Lembut", price: 0, a: "#CFDDBB", b: "#CFDDBB", pola: "polos" },
  { id: "garis", name: "Garis Langit", price: 85e3, a: "#D9EAF1", b: "#FFF8EA", pola: "garis" },
  { id: "bunga", name: "Kebun Merah Muda", price: 135e3, ch: 2, a: "#F7DDD6", b: "#D98F8B", pola: "bunga" },
  { id: "senja", name: "Senja Mentega", price: 135e3, ch: 2, a: "#FBE3A6", b: "#F39A56", pola: "garis" },
  { id: "kotak", name: "Kotak Piknik", price: 135e3, ch: 2, a: "#FFF3DF", b: "#E8B9A0", pola: "kotak" }
];
var FLOOR_STYLES = [
  { id: "asli", name: "Bawaan", price: 0, a: "#D9A56E", b: "#C98F57", pola: "papan" },
  { id: "terang", name: "Papan Terang", price: 0, a: "#EBCB9E", b: "#DDB785", pola: "papan" },
  { id: "kakao", name: "Papan Kakao", price: 11e4, a: "#A97B55", b: "#946845", pola: "papan" },
  { id: "ubin", name: "Ubin Langit", price: 135e3, ch: 2, a: "#CFE4EC", b: "#FBF6EA", pola: "ubin" },
  { id: "heks", name: "Terakota", price: 16e4, ch: 2, a: "#D9966E", b: "#E8B08A", pola: "heks" }
];

// src/game/data/npcs.json
var npcs_default = [
  {
    id: "sari",
    name: "Bu Sari",
    role: "Tetangga & ratu mangga",
    look: {
      skin: "#D9A27A",
      face: "kalem",
      hair: "cepol",
      hairColor: "#3b2a24",
      hijab: true,
      hijabStyle: "segiempat",
      hijabColor: "#F39A56",
      outfit: "tunik",
      outfitColor: "#A9BE91",
      accentColor: "#F6D77A",
      shoes: "flat",
      shoesColor: "#795640",
      accessory: "none"
    },
    likes: [
      "mangga",
      "teh",
      "lavender"
    ],
    schedule: [
      {
        h: 5,
        zone: "luar",
        x: -12,
        z: 11.6,
        ry: 0.35,
        act: "Menyiram kebun",
        anim: "water"
      },
      {
        h: 10,
        zone: "luar",
        x: -17.4,
        z: 12.6,
        ry: 0.2,
        act: "Menyapu teras",
        anim: "work"
      },
      {
        h: 13,
        zone: "super",
        x: -4.6,
        z: 1.4,
        ry: 0.6,
        act: "Memilih sayur"
      },
      {
        h: 15,
        zone: "luar",
        x: -12,
        z: 11.6,
        ry: 0.35,
        act: "Menyiram kebun",
        anim: "water"
      },
      {
        h: 18,
        zone: "luar",
        x: 5.6,
        z: 48.6,
        ry: 2.4,
        act: "Menikmati alun-alun"
      },
      {
        h: 21,
        zone: "luar",
        x: -17.4,
        z: 12.6,
        ry: 0.2,
        act: "Menunggu di teras"
      }
    ],
    nodes: {
      baru: {
        text: "Eh, tetangga baru! Ibu dengar suara koper dari tadi pagi. Selamat datang di Sunnyvale, ya. Ibu Sari, yang rumahnya penuh mangga.",
        effect: "greet",
        choices: [
          {
            label: "Senang kenalan, Bu! Boleh saya bantu?",
            to: "bantu"
          },
          {
            label: "Mangganya wangi sekali, Bu.",
            to: "wangi"
          },
          {
            label: "Kami masih beres-beres, Bu.",
            to: "beres"
          }
        ]
      },
      wangi: {
        text: "Hidungmu jeli! Ini harum manis, baru jatuh subuh tadi. Bawa dua, satu untukmu, satu untuk pasanganmu.",
        mood: "senang",
        effect: "mango",
        choices: [
          {
            label: "Terima kasih! Ada yang bisa dibantu?",
            to: "bantu"
          },
          {
            label: "Terima kasih banyak, Bu!",
            to: "pamit"
          }
        ]
      },
      beres: {
        text: "Pelan-pelan saja. Rumah itu bukan soal barangnya rapi atau tidak, tapi siapa yang ditunggu pulang. Kapan-kapan mampir lagi, ya.",
        choices: [
          {
            label: "Sebenarnya, ada yang bisa saya bantu?",
            to: "bantu"
          },
          {
            label: "Pasti mampir, Bu.",
            to: "pamit"
          }
        ]
      },
      bantu: {
        text: "Kebetulan sekali! Ibu janji kirim sekeranjang mangga ke toko bunga Nina, tapi lutut ini sedang rewel. Mau tolong antarkan?",
        choices: [
          {
            label: "Siap, saya antar sekarang.",
            to: "terima"
          },
          {
            label: "Nanti ya, Bu.",
            to: "pamit"
          }
        ]
      },
      terima: {
        text: "Aduh, baiknya. Ini keranjangnya, hati-hati berat. Pulangnya mampir ke sini lagi, Ibu punya sesuatu untukmu.",
        mood: "senang",
        effect: "carry"
      },
      pamit: {
        text: "Hati-hati di jalan. Kalau malam, lampu teras Ibu selalu menyala.",
        mood: "senang"
      },
      kenal: {
        text: "Nah, datang lagi! Mangga untuk Nina masih menunggu diantar, lho.",
        choices: [
          {
            label: "Sini Bu, saya antar.",
            to: "terima"
          },
          {
            label: "Bu, pasangan saya sedang jauh.",
            to: "jauh"
          },
          {
            label: "Hanya mau menyapa.",
            to: "pamit"
          }
        ]
      },
      jauh: {
        text: "Dulu Bapak juga merantau tiga tahun. Tahu apa yang bikin Ibu kuat? Dia selalu meninggalkan surat di meja makan sebelum berangkat. Coba lakukan itu.",
        choices: [
          {
            label: "Ide bagus, Bu. Terima kasih.",
            to: "pamit"
          }
        ]
      },
      antar: {
        text: "Toko bunganya lurus saja ke kanan, dekat ujung jalan. Yang paling wangi."
      },
      terkirim: {
        text: "Sudah sampai? Cepat sekali! Ini, resep Puding Mangga. Dulu Bapak melamar Ibu setelah makan ini. Jangan bilang siapa-siapa.",
        mood: "senang",
        effect: "finish",
        choices: [
          {
            label: "Rahasia aman, Bu!",
            to: "rahasia"
          },
          {
            label: "Nanti saya masak untuk pasangan.",
            to: "masakin"
          }
        ]
      },
      rahasia: {
        text: "Hihi. Ini juga dua mangga untuk percobaan pertama. Kalau gagal, tetap dimakan saja.",
        mood: "senang"
      },
      masakin: {
        text: "Itu baru semangat. Ini dua mangga. Masaknya sambil tersenyum, biar manisnya pas.",
        mood: "senang"
      }
    },
    first: "",
    greet: {
      pagi: "Pagi! Embunnya masih ada di daun. Sudah sarapan berdua?",
      siang: "Panas begini enaknya puding mangga dingin. Resepnya masih kamu simpan, kan?",
      malam: "Belum tidur? Coba duduk di bangku taman. Dari sana langit malam kelihatan luas sekali.",
      hujan: "Wah, hujan! Mangga Ibu dapat minum gratis. Kamu jangan lama-lama basah, nanti pasanganmu khawatir."
    },
    chat: [
      {
        f: 0,
        q: "Kamu tahu rahasia masakan yang selalu habis?",
        a: [
          {
            label: "Bumbunya, Bu?",
            reply: "Bukan. Rahasianya, masak sambil membayangkan siapa yang akan memakannya."
          },
          {
            label: "Porsinya sedikit?",
            reply: "Hihi, itu rahasia warung sebelah."
          }
        ]
      },
      {
        f: 15,
        q: "Dulu Bapak merantau tiga tahun. Surat-suratnya masih Ibu simpan di kaleng biskuit.",
        a: [
          {
            label: "Pasti rindu sekali.",
            reply: "Rindu itu tandanya rumahnya sudah ada. Tinggal menunggu orangnya."
          },
          {
            label: "Boleh kapan-kapan dibacakan?",
            reply: "Boleh. Bawa tisu, ya."
          }
        ]
      },
      {
        f: 45,
        q: "Ibu tidak punya anak yang tinggal dekat. Tapi sejak kalian pindah, piring Ibu tidak pernah kembali kosong.",
        a: [
          {
            label: "Kami juga merasa punya Ibu di sini.",
            reply: "Aduh, jadi berkaca-kaca. Bawang ini, bawang."
          },
          {
            label: "Besok kami mampir lagi, ya.",
            reply: "Pintunya tidak pernah Ibu kunci untuk kalian."
          }
        ]
      }
    ],
    gift: {
      suka: "Wah, kesukaan Ibu! Kamu ingat, ya.",
      biasa: "Terima kasih, Nak. Ibu simpan baik-baik."
    },
    quests: {
      t_sari: {
        offer: "Ibu agak meriang sejak kemarin. Ingin sup ayam hangat, tapi berdiri lama belum kuat.",
        wait: "Supnya tidak usah buru-buru. Yang penting hangat.",
        done: "Baunya sudah sampai sini! Satu suap saja Ibu langsung segar."
      },
      t_sari2: {
        offer: "Mangga Ibu habis dipanen, padahal pesanan manisan datang. Bisa carikan empat di supermarket?",
        wait: "Empat saja, pilih yang harum di pangkalnya.",
        done: "Nah, ini baru manisan! Nanti setoplesnya untuk kalian."
      }
    }
  },
  {
    id: "budi",
    name: "Pak Budi",
    role: "Tukang kebun",
    look: {
      skin: "#B87B54",
      face: "ceria",
      hair: "pendek",
      hairColor: "#9A8FA8",
      hijab: false,
      hijabStyle: "bergo",
      hijabColor: "#FFF3DF",
      outfit: "overall",
      outfitColor: "#5F8451",
      accentColor: "#F6D77A",
      shoes: "boots",
      shoesColor: "#5E4231",
      accessory: "none"
    },
    likes: [
      "kopi",
      "matahari",
      "lemper"
    ],
    schedule: [
      {
        h: 5,
        zone: "luar",
        x: 32.5,
        z: 18.6,
        ry: 0.2,
        act: "Memeriksa ladang",
        anim: "water"
      },
      {
        h: 9,
        zone: "luar",
        x: 32.5,
        z: 22.7,
        ry: 1.2,
        act: "Mencabut gulma",
        anim: "work"
      },
      {
        h: 12,
        zone: "luar",
        x: 33.6,
        z: 11.3,
        ry: 0.2,
        act: "Istirahat di teras"
      },
      {
        h: 14,
        zone: "luar",
        x: 5,
        z: 25,
        ry: 0.6,
        act: "Merawat bunga taman",
        anim: "water"
      },
      {
        h: 17,
        zone: "luar",
        x: 32.5,
        z: 18.6,
        ry: 0.2,
        act: "Menyiram ladang",
        anim: "water"
      },
      {
        h: 19,
        zone: "luar",
        x: 14.6,
        z: 55,
        ry: -1.4,
        act: "Mengobrol di alun-alun",
        anim: "talk"
      },
      {
        h: 22,
        zone: "luar",
        x: 33.6,
        z: 11.3,
        ry: 0.2,
        act: "Menatap bulan"
      }
    ],
    first: "Halo, halo! Saya Budi. Kalau halaman kalian butuh teman bicara, tanaman pendengar yang baik.",
    greet: {
      pagi: "Pagi paling enak untuk menyiram. Tanahnya masih mengantuk, jadi minumnya pelan.",
      siang: "Kalau daunnya layu siang-siang, jangan panik. Dia cuma malas, seperti saya.",
      malam: "Malam begini saya cuma mendengarkan. Percaya atau tidak, tomat itu berisik.",
      hujan: "Hujan! Libur menyiram satu hari. Terima kasih, langit."
    },
    chat: [
      {
        f: 0,
        q: "Kebun itu seperti hubungan. Tidak perlu ditarik supaya cepat tinggi.",
        a: [
          {
            label: "Cukup disiram?",
            reply: "Disiram, diajak bicara, dan sesekali dibiarkan saja."
          },
          {
            label: "Kalau layu, Pak?",
            reply: "Geser sedikit ke arah cahaya. Hampir selalu berhasil."
          }
        ]
      },
      {
        f: 15,
        q: "Saya menanam pohon di depan itu waktu pertama kali jatuh cinta. Sekarang teduhnya dipakai orang banyak.",
        a: [
          {
            label: "Orangnya sekarang di mana, Pak?",
            reply: "Di dalam, sedang menyuruh saya cuci sepatu bot."
          },
          {
            label: "Indah sekali.",
            reply: "Yang indah biasanya memang lama tumbuhnya."
          }
        ]
      },
      {
        f: 45,
        q: "Bibit ini bukan untuk dijual. Ini turunan dari kebun bapak saya. Kalian boleh ambil kalau rumah kalian sudah punya cerita.",
        a: [
          {
            label: "Kami akan menjaganya.",
            reply: "Saya tahu. Makanya saya bilang."
          },
          {
            label: "Ceritanya baru dimulai, Pak.",
            reply: "Bagus. Tanah juga suka yang baru mulai."
          }
        ]
      }
    ],
    gift: {
      suka: "Wah! Ini yang saya cari dari tadi pagi.",
      biasa: "Terima kasih. Nanti saya taruh di tempat yang kena matahari."
    },
    quests: {
      t_budi: {
        offer: "Halaman kalian tanahnya bagus, sayang kalau kosong. Coba tanam tiga bibit, nanti saya ajari sisanya.",
        wait: "Bibitnya ada di Nina dan Bu Ratna. Petaknya di halaman kalian.",
        done: "Tiga-tiganya tegak! Tangan kalian dingin rupanya."
      },
      t_budi2: {
        offer: "Sekarang bagian paling enak: panen. Coba tiga petak.",
        wait: "Kalau warnanya sudah penuh, itu tandanya siap.",
        done: "Hasil pertama jangan dijual. Dimakan sambil duduk di teras, itu aturannya."
      }
    }
  },
  {
    id: "raka",
    name: "Raka",
    role: "Rekan kerja di kantor",
    look: {
      skin: "#E8B48A",
      face: "jahil",
      hair: "keriting",
      hairColor: "#3b2a24",
      hijab: false,
      hijabStyle: "bergo",
      hijabColor: "#FFF3DF",
      outfit: "sweater",
      outfitColor: "#86B3C9",
      accentColor: "#F39A56",
      shoes: "sneakers",
      shoesColor: "#FFF3DF",
      accessory: "kacamata"
    },
    likes: [
      "kopi",
      "keripik",
      "jus"
    ],
    schedule: [
      {
        h: 6,
        zone: "luar",
        x: 17,
        z: 44,
        ry: 0.8,
        act: "Lari pagi kecil-kecilan",
        anim: "walk0"
      },
      {
        h: 8,
        zone: "kantor",
        x: -3.6,
        z: -2.7,
        ry: 0,
        act: "Bekerja",
        anim: "work"
      },
      {
        h: 12,
        zone: "kafe",
        x: 2.6,
        z: 0.9,
        ry: 1.57,
        act: "Makan siang",
        anim: "sit",
        y: 0.17
      },
      {
        h: 13,
        zone: "kantor",
        x: -3.6,
        z: -2.7,
        ry: 0,
        act: "Bekerja",
        anim: "work"
      },
      {
        h: 17,
        zone: "luar",
        x: 7.2,
        z: 51.4,
        ry: 2.2,
        act: "Bersantai",
        anim: "talk"
      },
      {
        h: 20,
        zone: "kafe",
        x: 4.75,
        z: -2.1,
        ry: -1.57,
        act: "Nongkrong malam",
        anim: "sit",
        y: 0.17
      },
      {
        h: 22,
        zone: "luar",
        x: 18,
        z: 43.6,
        ry: 0.4,
        act: "Jalan pulang"
      }
    ],
    first: "Eh, orang baru! Aku Raka. Kalau printer di kantor macet, itu bukan aku. Kemungkinan besar bukan.",
    greet: {
      pagi: "Pagi! Kopiku baru setengah, jadi pertanyaannya yang gampang dulu, ya.",
      siang: "Sudah makan siang? Aku sudah dua kali. Riset.",
      malam: "Lembur itu cuma keren di poster. Yuk, pulang.",
      hujan: "Hujan begini bawaannya ingin rapat dari bawah selimut."
    },
    chat: [
      {
        f: 0,
        q: "Menurutmu tanaman di mejaku butuh nama?",
        a: [
          {
            label: "Tentu. Panggil dia Budi Junior.",
            reply: "Jangan bilang Pak Budi. Nanti dia minta hak asuh."
          },
          {
            label: "Dia butuh air, Raka.",
            reply: "...sebentar. Aku segera kembali."
          }
        ]
      },
      {
        f: 15,
        q: "Aku pernah pacaran jauh. Beda dua jam, tapi rasanya beda musim.",
        a: [
          {
            label: "Apa yang membantu?",
            reply: "Hal kecil yang rutin. Kirim foto langit tiap sore, misalnya."
          },
          {
            label: "Sekarang bagaimana?",
            reply: "Sekarang dia yang sering beli bunga di tempat Nina. Panjang ceritanya."
          }
        ]
      },
      {
        f: 45,
        q: "Kalian sadar tidak, tiap kali salah satu dari kalian pergi, yang satu selalu menyisakan makanan?",
        a: [
          {
            label: "Kebiasaan saja.",
            reply: "Itu namanya bukan kebiasaan. Itu namanya sayang."
          },
          {
            label: "Kamu memperhatikan, ya?",
            reply: "Aku memperhatikan makanannya."
          }
        ]
      }
    ],
    gift: {
      suka: "Buatku? Kamu resmi jadi rekan favoritku.",
      biasa: "Wah, makasih! Kutaruh di sebelah Budi Junior."
    },
    quests: {
      t_raka: {
        offer: "Mejaku tenggelam. Bisa bantu pilah dokumen satu shift saja? Nanti kutraktir. Mungkin.",
        wait: "Dokumennya masih menatapku. Meja kerjamu yang di tengah, ya.",
        done: "Mejaku kelihatan lagi! Ternyata warnanya cokelat."
      },
      t_raka2: {
        offer: "Aku butuh curhat, dan curhat butuh kafein. Pesan dua menu di Kafe Maya, aku bagian bicara.",
        wait: "Dua menu, ya. Yang satu harus manis.",
        done: "Lega. Kesimpulannya: aku cuma lapar."
      }
    }
  },
  {
    id: "nina",
    name: "Nina",
    role: "Pemilik toko bunga",
    look: {
      skin: "#F6CDAA",
      face: "manis",
      hair: "kepang",
      hairColor: "#8A5A3A",
      hijab: false,
      hijabStyle: "bergo",
      hijabColor: "#FFF3DF",
      outfit: "gaun",
      outfitColor: "#EAB7B2",
      accentColor: "#FFF3DF",
      shoes: "boots",
      shoesColor: "#7FA065",
      accessory: "bunga"
    },
    likes: [
      "mawar",
      "teh",
      "cokelat",
      "buket"
    ],
    schedule: [
      {
        h: 6,
        zone: "luar",
        x: 16.2,
        z: 12.75,
        ry: 0,
        act: "Menata bunga",
        anim: "work"
      },
      {
        h: 12,
        zone: "luar",
        x: 21.4,
        z: 13,
        ry: -0.4,
        act: "Istirahat minum teh"
      },
      {
        h: 13.5,
        zone: "luar",
        x: 16.2,
        z: 12.75,
        ry: 0,
        act: "Menjaga toko",
        anim: "work"
      },
      {
        h: 18,
        zone: "luar",
        x: 11.6,
        z: 50.3,
        ry: 0.6,
        act: "Menyiapkan lentera",
        anim: "work"
      },
      {
        h: 22,
        zone: "luar",
        x: 21.4,
        z: 13,
        ry: -0.4,
        act: "Merangkai pesanan besok"
      }
    ],
    first: "Hai! Aku Nina. Sebentar, jangan bergerak... oke, kelopaknya aman. Selamat datang!",
    greet: {
      pagi: "Bunga paling segar datang pagi. Sama seperti gosip.",
      siang: "Kalau bingung mau bilang apa, bilang saja lewat bunga. Aku penerjemahnya.",
      malam: "Malam ini lenteranya sudah siap di Alun-alun. Kalian datang, kan?",
      hujan: "Hujan bikin semua warna jadi lebih jujur. Suka, deh."
    },
    chat: [
      {
        f: 0,
        q: "Bunga favoritmu apa? Jawabannya menentukan segalanya.",
        a: [
          {
            label: "Matahari.",
            reply: "Orang yang setia. Selalu menghadap ke yang sama."
          },
          {
            label: "Lavender.",
            reply: "Penenang. Pasanganmu beruntung."
          },
          {
            label: "Yang tahan lama.",
            reply: "Praktis! Aku sarankan kaktus, tapi jangan untuk ulang tahun."
          }
        ]
      },
      {
        f: 15,
        q: "Aku ingin festival lentera kita jadi yang paling hangat tahun ini.",
        a: [
          {
            label: "Aku bantu!",
            reply: "Serius? Aku pegang janjimu, ya. Dengan pita."
          },
          {
            label: "Kenapa lentera?",
            reply: "Karena semua orang di sini punya seseorang yang jauh."
          }
        ]
      },
      {
        f: 45,
        q: "Aku tidak pernah bilang ini: toko ini dulu hampir tutup. Lalu ada yang beli satu buket untuk pasangannya yang jauh, tiap minggu.",
        a: [
          {
            label: "Siapa?",
            reply: "Dokter Hadi. Jangan bilang aku cerita!"
          },
          {
            label: "Dan tokonya selamat.",
            reply: "Satu buket sekali waktu."
          }
        ]
      }
    ],
    gift: {
      suka: "Untukku? Penjual bunga jarang sekali dapat bunga!",
      biasa: "Manis sekali. Terima kasih, ya."
    },
    quests: {
      t_nina: {
        offer: "Ada tiga pesanan dan tanganku cuma dua. Mau merangkai satu shift?",
        wait: "Ikuti saja urutan di kartunya. Bunganya pintar, kok.",
        done: "Rapi! Pelanggannya sampai foto dulu sebelum pulang."
      },
      t_nina2: {
        offer: "Aku ingin melihat lentera kalian di langit. Satu saja, tulis harapan yang jujur.",
        wait: "Mejanya di Alun-alun, setelah pukul enam sore.",
        done: "Aku lihat dari sini. Punya kalian naik paling pelan, seperti tidak mau pergi."
      }
    }
  },
  {
    id: "darto",
    name: "Pak Darto",
    role: "Tukang kayu",
    look: {
      skin: "#B87B54",
      face: "kalem",
      hair: "pendek",
      hairColor: "#5E4231",
      hijab: false,
      hijabStyle: "bergo",
      hijabColor: "#FFF3DF",
      outfit: "kardigan",
      outfitColor: "#795640",
      accentColor: "#F39A56",
      shoes: "boots",
      shoesColor: "#5E4231",
      accessory: "none"
    },
    likes: [
      "kopi",
      "keripik",
      "lilin"
    ],
    schedule: [
      {
        h: 7,
        zone: "furnitur",
        x: 0.2,
        z: -0.6,
        ry: 0,
        act: "Mengamplas kayu",
        anim: "work"
      },
      {
        h: 12,
        zone: "kafe",
        x: -4.25,
        z: 0.9,
        ry: 1.57,
        act: "Makan siang",
        anim: "sit",
        y: 0.17
      },
      {
        h: 13,
        zone: "furnitur",
        x: 0.2,
        z: -0.6,
        ry: 0,
        act: "Menjaga toko",
        anim: "work"
      },
      {
        h: 18,
        zone: "luar",
        x: -22,
        z: 43.8,
        ry: 0.6,
        act: "Memandangi jalan"
      },
      {
        h: 20,
        zone: "luar",
        x: 13.4,
        z: 58,
        ry: -2.4,
        act: "Bermain catur",
        anim: "talk"
      },
      {
        h: 22,
        zone: "luar",
        x: -22,
        z: 43.8,
        ry: 0.6,
        act: "Menutup toko"
      }
    ],
    first: "Darto. Kalau kursi di rumahmu goyang, bawa ke sini. Kalau hatimu yang goyang, ke Bu Sari saja.",
    greet: {
      pagi: "Pagi. Pelan-pelan, serutannya licin.",
      siang: "Kayu yang bagus tidak pernah terburu-buru. Saya juga.",
      malam: "Toko tutup, tapi obrolan tidak.",
      hujan: "Kayu mengembang kalau hujan. Jadi hari ini saya tidak mengukur apa-apa."
    },
    chat: [
      {
        f: 0,
        q: "Tahu bedanya meja mahal dan meja bagus?",
        a: [
          {
            label: "Kayunya?",
            reply: "Yang bagus ada bekas gelasnya. Artinya dipakai."
          },
          {
            label: "Harganya?",
            reply: "Itu bedanya dompet, bukan meja."
          }
        ]
      },
      {
        f: 15,
        q: "Meja pertama yang saya buat miring. Istri saya bilang jangan diperbaiki.",
        a: [
          {
            label: "Kenapa?",
            reply: "Supaya kami selalu duduk lebih dekat. Biar piringnya tidak meluncur."
          },
          {
            label: "Masih ada?",
            reply: "Masih. Masih miring juga."
          }
        ]
      },
      {
        f: 45,
        q: "Suatu hari kalian akan minta rumah yang lebih besar. Saya sudah simpan kayunya.",
        a: [
          {
            label: "Pak Darto sudah menyiapkan?",
            reply: "Kayu perlu waktu untuk kering. Saya juga perlu waktu untuk mengaku."
          },
          {
            label: "Terima kasih, Pak.",
            reply: "Simpan terima kasihnya untuk saat atapnya terpasang."
          }
        ]
      }
    ],
    gift: {
      suka: "Hm. Pas. Tepat yang saya mau.",
      biasa: "Tidak perlu repot-repot. Tapi terima kasih."
    },
    quests: {
      t_darto: {
        offer: "Saya paham kayu, tidak paham warna. Bantu klien saya memilih, satu shift saja.",
        wait: "Dengarkan kliennya. Jawabannya biasanya sudah ada di kalimat pertama.",
        done: "Kliennya tersenyum. Itu lebih awet daripada pernis."
      },
      t_darto2: {
        offer: "Furnitur itu seperti orang, sesekali perlu ganti suasana. Coba warnai dua barang di rumahmu.",
        wait: "Di Mode Tata, pilih barangnya, lalu ketuk gambar kuas.",
        done: "Bagus. Barang lama, cerita baru."
      }
    }
  },
  {
    id: "ratna",
    name: "Bu Ratna",
    role: "Pemilik supermarket",
    look: {
      skin: "#E8B48A",
      face: "ceria",
      hair: "cepol",
      hairColor: "#3b2a24",
      hijab: true,
      hijabStyle: "pashmina",
      hijabColor: "#B9D9E8",
      outfit: "kardigan",
      outfitColor: "#D9743F",
      accentColor: "#FFF3DF",
      shoes: "sneakers",
      shoesColor: "#19283F",
      accessory: "none"
    },
    likes: [
      "kotak_cokelat",
      "jus",
      "tulip"
    ],
    schedule: [
      {
        h: 6,
        zone: "super",
        x: 3.9,
        z: 1.7,
        ry: 0,
        act: "Menjaga kasir",
        anim: "talk",
        y: 0.12
      },
      {
        h: 12.5,
        zone: "super",
        x: -1.4,
        z: 1.9,
        ry: 2.6,
        act: "Merapikan rak",
        anim: "work"
      },
      {
        h: 14,
        zone: "super",
        x: 3.9,
        z: 1.7,
        ry: 0,
        act: "Menjaga kasir",
        anim: "talk",
        y: 0.12
      },
      {
        h: 20.5,
        zone: "luar",
        x: 7,
        z: 58.6,
        ry: 0.9,
        act: "Mengobrol di alun-alun",
        anim: "talk"
      },
      {
        h: 22.5,
        zone: "super",
        x: 3.9,
        z: 1.7,
        ry: 0,
        act: "Menghitung kasir",
        anim: "work",
        y: 0.12
      }
    ],
    first: "Selamat datang, selamat datang! Saya Ratna. Wortelnya baru, telurnya baru, kalian juga baru. Lengkap!",
    greet: {
      pagi: "Pagi! Sayurnya baru turun dari mobil. Ambil sebelum Bu Sari.",
      siang: "Keranjangnya di depan, senyumnya gratis.",
      malam: "Belanja malam itu romantis, lho. Tidak ada antrean.",
      hujan: "Hujan begini semua orang tiba-tiba ingin mie."
    },
    chat: [
      {
        f: 0,
        q: "Coba tebak barang yang paling laku minggu ini.",
        a: [
          {
            label: "Telur?",
            reply: "Selalu telur. Telur tidak pernah patah hati. Eh, pernah."
          },
          {
            label: "Cokelat?",
            reply: "Hanya tanggal tua. Lucu, ya."
          }
        ]
      },
      {
        f: 15,
        q: "Saya bisa menebak cerita orang dari isi keranjangnya. Keranjang kalian selalu berisi dua.",
        a: [
          {
            label: "Dua apa, Bu?",
            reply: "Dua gelas, dua sikat gigi, dua rasa keripik. Itu manis sekali."
          },
          {
            label: "Bu Ratna seperti detektif.",
            reply: "Detektif dengan diskon anggota."
          }
        ]
      },
      {
        f: 45,
        q: "Waktu pertama buka, saya takut sekali tidak ada yang datang. Sekarang saya takut kehabisan kursi untuk yang ingin mengobrol.",
        a: [
          {
            label: "Tokonya jadi rumah kedua kami.",
            reply: "Kalau begitu, jangan lupa antar piring kotornya. Bercanda!"
          },
          {
            label: "Ibu hebat.",
            reply: "Kita semua sedang berusaha, sayang."
          }
        ]
      }
    ],
    gift: {
      suka: "Untuk saya? Hari ini semua diskon! Untuk saya sendiri, maksudnya.",
      biasa: "Terima kasih, ya. Saya pajang di kasir."
    },
    quests: {
      t_ratna: {
        offer: "Kurir saya sakit perut, kebanyakan rambutan. Bisa antar belanjaan warga satu shift?",
        wait: "Hindari jalan becek. Telurnya sensitif.",
        done: "Sampai semua, utuh semua! Kamu kurir terbaik minggu ini."
      },
      t_ratna2: {
        offer: "Akhir bulan nih. Isi dapur kalian dua belas barang, nanti ada bonus dari saya.",
        wait: "Dua belas barang, apa saja boleh.",
        done: "Nah, begitu baru dapur! Ini, resep dan bonusnya."
      }
    }
  },
  {
    id: "hadi",
    name: "Dokter Hadi",
    role: "Dokter desa",
    look: {
      skin: "#D9A27A",
      face: "kalem",
      hair: "pendek",
      hairColor: "#CFC8BC",
      hijab: false,
      hijabStyle: "bergo",
      hijabColor: "#FFF3DF",
      outfit: "kardigan",
      outfitColor: "#FFFBF2",
      accentColor: "#86B3C9",
      shoes: "flat",
      shoesColor: "#3D5068",
      accessory: "kacamata"
    },
    likes: [
      "teh",
      "lavender",
      "lemper",
      "buket"
    ],
    schedule: [
      {
        h: 6,
        zone: "luar",
        x: 31,
        z: 41.6,
        ry: 0,
        act: "Membuka klinik"
      },
      {
        h: 9,
        zone: "luar",
        x: 29,
        z: 42.4,
        ry: 0.5,
        act: "Memeriksa pasien",
        anim: "talk"
      },
      {
        h: 12,
        zone: "luar",
        x: 0.5,
        z: 20.4,
        ry: 2.8,
        act: "Jalan siang di taman"
      },
      {
        h: 14,
        zone: "luar",
        x: 31,
        z: 41.6,
        ry: 0,
        act: "Menjaga klinik",
        anim: "work"
      },
      {
        h: 17,
        zone: "luar",
        x: -13.6,
        z: 50,
        ry: 0.6,
        act: "Menghirup udara danau"
      },
      {
        h: 19,
        zone: "luar",
        x: 4.6,
        z: 53,
        ry: 1,
        act: "Membacakan cerita",
        anim: "talk"
      },
      {
        h: 21.5,
        zone: "luar",
        x: 31,
        z: 41.6,
        ry: 0,
        act: "Merapikan catatan"
      }
    ],
    first: "Selamat datang. Saya Hadi, dokter desa. Kalian kelihatan sehat, hanya sedikit rindu. Itu wajar.",
    greet: {
      pagi: "Pagi. Tarik napas dulu. Nah, begitu.",
      siang: "Sudah minum air hari ini? Kopi Raka tidak dihitung.",
      malam: "Tidur yang cukup itu obat yang paling sering ditolak.",
      hujan: "Jaga badan tetap hangat. Selimut dan pelukan sama manjurnya."
    },
    chat: [
      {
        f: 0,
        q: "Resep hari ini: jalan kaki sepuluh menit dan satu pesan untuk orang yang kamu sayang.",
        a: [
          {
            label: "Diminum berapa kali, Dok?",
            reply: "Tiga kali sehari. Sebelum dan sesudah kangen."
          },
          {
            label: "Kalau orangnya sibuk?",
            reply: "Pesannya tetap sampai. Dibacanya bisa kapan saja."
          }
        ]
      },
      {
        f: 15,
        q: "Istri saya dokter juga, di pulau seberang. Kami bertemu dua bulan sekali.",
        a: [
          {
            label: "Berat, Dok?",
            reply: "Kadang. Tapi setiap minggu saya kirim bunga. Nina yang tahu."
          },
          {
            label: "Bagaimana caranya bertahan?",
            reply: "Kami berhenti menghitung jarak. Kami menghitung cerita."
          }
        ]
      },
      {
        f: 45,
        q: "Kalau suatu hari kalian ingin menambah anggota keluarga, datanglah untuk mengobrol dulu. Tidak ada jadwal yang harus dikejar.",
        a: [
          {
            label: "Terima kasih, Dok. Kami pikirkan pelan-pelan.",
            reply: "Pelan itu bagus. Pelan itu sehat."
          },
          {
            label: "Untuk sekarang, kami menikmati berdua.",
            reply: "Itu juga keluarga. Lengkap."
          }
        ]
      }
    ],
    gift: {
      suka: "Wah. Ini lebih manjur daripada vitamin.",
      biasa: "Terima kasih. Perhatian itu menyehatkan."
    },
    quests: {
      t_hadi: {
        offer: "Kantung matamu bicara. Resep saya: tidur satu malam penuh, sampai pagi.",
        wait: "Kasur, lampu mati, tidur. Tidak ada efek samping.",
        done: "Nah, wajahmu cerah lagi. Pasien favorit saya."
      },
      t_hadi2: {
        offer: "Anak-anak di pojok baca butuh guru untuk satu sesi. Kuisnya ringan, tawanya banyak.",
        wait: "Pojok bacanya di Alun-alun, dekat rak buku kecil.",
        done: "Mereka bertanya kapan kamu datang lagi. Itu nilai tertinggi."
      }
    }
  },
  {
    id: "maya",
    name: "Kak Maya",
    role: "Pemilik kafe",
    look: {
      skin: "#8C5A3C",
      face: "manis",
      hair: "bob",
      hairColor: "#3b2a24",
      hijab: false,
      hijabStyle: "bergo",
      hijabColor: "#FFF3DF",
      outfit: "overall",
      outfitColor: "#D98F8B",
      accentColor: "#FFF3DF",
      shoes: "sneakers",
      shoesColor: "#F6D77A",
      accessory: "syal"
    },
    likes: [
      "cokelat",
      "tulip",
      "stroberi"
    ],
    schedule: [
      {
        h: 6,
        zone: "kafe",
        x: -2.1,
        z: -3.1,
        ry: 0,
        act: "Memanggang roti",
        anim: "cook",
        y: 0.16
      },
      {
        h: 11,
        zone: "kafe",
        x: 0.8,
        z: -3.1,
        ry: 0,
        act: "Menyeduh kopi",
        anim: "work",
        y: 0.16
      },
      {
        h: 15,
        zone: "luar",
        x: 3.4,
        z: 42.6,
        ry: 0.2,
        act: "Menyapa yang lewat",
        anim: "wave"
      },
      {
        h: 16,
        zone: "kafe",
        x: -2.1,
        z: -3.1,
        ry: 0,
        act: "Menghias kue",
        anim: "cook",
        y: 0.16
      },
      {
        h: 19.5,
        zone: "luar",
        x: 8,
        z: 50.6,
        ry: -0.5,
        act: "Membagikan cokelat panas",
        anim: "talk"
      },
      {
        h: 21.5,
        zone: "kafe",
        x: 0.8,
        z: -3.1,
        ry: 0,
        act: "Membersihkan mesin kopi",
        anim: "work",
        y: 0.16
      }
    ],
    first: "Masuk, masuk! Aku Maya. Kursi dekat jendela selalu kusimpan untuk yang sedang jatuh cinta. Sudah lama atau baru, sama saja.",
    greet: {
      pagi: "Pagi! Rotinya keluar lima menit lagi. Tepat waktu, seperti biasa kamu.",
      siang: "Mau yang manis atau yang jujur? Kopi hitam itu jujur.",
      malam: "Lampu kafe sengaja redup. Biar kalian tidak lihat piring kotorku.",
      hujan: "Hujan, musik pelan, cokelat panas. Aku tidak minta apa-apa lagi."
    },
    chat: [
      {
        f: 0,
        q: "Aku sedang mencari nama untuk menu baru. Kue, tapi rasanya seperti dipeluk.",
        a: [
          {
            label: "Kue Pulang.",
            reply: "Oh. Oh, itu bagus sekali. Aku pinjam, ya."
          },
          {
            label: "Kue Peluk?",
            reply: "Terlalu jujur. Aku suka."
          }
        ]
      },
      {
        f: 15,
        q: "Meja di pojok itu pernah jadi saksi tiga lamaran dan satu tumpahan sup.",
        a: [
          {
            label: "Sup saat lamaran?",
            reply: "Lamaran yang sama. Dijawab iya, sambil dilap."
          },
          {
            label: "Semoga kami yang keempat.",
            reply: 'Kutaruh papan "dipesan" mulai sekarang.'
          }
        ]
      },
      {
        f: 45,
        q: "Aku membuka kafe ini supaya orang yang menunggu punya tempat yang hangat untuk menunggu.",
        a: [
          {
            label: "Dan berhasil.",
            reply: "Kalian buktinya. Sini, kuenya kali ini dariku."
          },
          {
            label: "Kamu menunggu siapa, Kak?",
            reply: "Dulu, seseorang. Sekarang, oven."
          }
        ]
      }
    ],
    gift: {
      suka: "Kamu tahu saja kelemahanku. Terima kasih!",
      biasa: "Aduh, manis. Sini kubalas dengan senyum ekstra."
    },
    quests: {
      t_maya: {
        offer: "Hari ini ramai dan tanganku penuh tepung. Mau di balik meja satu shift?",
        wait: "Lapisannya dari bawah ke atas, ya. Kebalikannya juga kopi, sih.",
        done: "Pelanggan bilang fotonya terlalu bagus untuk diminum. Itu pujian."
      },
      t_maya2: {
        offer: "Dinding kafeku kosong sebelah. Ambilkan dua foto kalian, biar kupajang.",
        wait: "Fotonya bebas. Yang goyang malah lebih hidup.",
        done: "Sempurna. Sekarang semua orang bisa melihat bahwa kalian ada di sini."
      }
    }
  },
  {
    id: "mimin",
    name: "Bu Mimin",
    role: "Ratu gosip yang perhatian",
    look: {
      skin: "#D9A27A",
      face: "jahil",
      hair: "cepol",
      hairColor: "#2B211C",
      hijab: true,
      hijabStyle: "pashmina",
      hijabColor: "#F6D77A",
      outfit: "tunik",
      outfitColor: "#EAB7B2",
      accentColor: "#FFF3DF",
      shoes: "flat",
      shoesColor: "#795640",
      accessory: "kacamata"
    },
    likes: [
      "keripik",
      "teh",
      "kotak_cokelat",
      "lemper"
    ],
    schedule: [
      {
        h: 6,
        zone: "luar",
        x: -6,
        z: 15.6,
        ry: 0.4,
        act: "Melirik rumah warga"
      },
      {
        h: 9,
        zone: "luar",
        x: -11.5,
        z: 13.8,
        ry: -0.9,
        act: "Mengobrol di pagar Bu Sari",
        anim: "talk"
      },
      {
        h: 11,
        zone: "super",
        x: -1.5,
        z: 1.6,
        ry: 0.4,
        act: "Memantau harga sayur"
      },
      {
        h: 14,
        zone: "luar",
        x: 14.8,
        z: 21.8,
        ry: 1.5,
        act: "Menonton anak main bola"
      },
      {
        h: 17,
        zone: "luar",
        x: 6,
        z: 15.6,
        ry: -0.3,
        act: "Sore-sore cek gosip",
        anim: "talk"
      },
      {
        h: 20,
        zone: "luar",
        x: 11.2,
        z: 53.8,
        ry: 2.1,
        act: "Menggosip di alun-alun"
      }
    ],
    first: "Oh, ini ya pasangan baru itu? Rumahnya lumayan juga... meski halamannya belum penuh bunga kayak punya Ibu. Tapi nggak apa-apa, pelan-pelan!",
    greet: {
      pagi: "Pagi-pagi baru bangun ya? Ibu dari jam lima sudah nyapu dua kali. Bercanda kok, jangan baper.",
      siang: "Tadi Ibu lihat ada yang pulang belanja cuma bawa telur. Nggak masak besar hari ini?",
      malam: "Lampu rumah kalian terang banget malam ini. Lagi romantis-romantisan atau lupa matiin?",
      hujan: "Hujan turun nih! Jemuran sudah diangkat belum? Jangan sampai masuk grup warga!"
    },
    chat: [
      {
        f: 0,
        q: "Kata orang, pasangan baru itu kalau di rumah kelihatannya akur terus. Aslinya suka rebutan remot nggak?",
        a: [
          {
            label: "Kami lebih suka ngobrol, Bu.",
            reply: "Halah, manis banget! Nanti Ibu ikut doain biar langgeng terus ya."
          },
          {
            label: "Kadang rebutan selimut sih, Bu.",
            reply: "Nah itu baru jujur! Suami Ibu dulu juga gitu, sekarang malah kangen."
          }
        ]
      },
      {
        f: 15,
        q: "Jangan bilang siapa-siapa ya, Pak Budi itu kemarin ketiduran di bangku taman gara-gara kebanyakan ngurus tomat.",
        a: [
          {
            label: "Wah, kasihan Pak Budi.",
            reply: "Iya makanya Ibu bawain teh hangat tadi. Ibu tuh julid tapi punya hati, tahu!"
          },
          {
            label: "Ibu perhatian juga ya ternyata.",
            reply: "Ssst! Jangan keras-keras, nanti reputasi Ibu rusak."
          }
        ]
      },
      {
        f: 45,
        q: "Sejujurnya Ibu suka komentar karena Ibu senang ada anak muda tinggal di sini. Desa ini jadi nggak sepi lagi.",
        a: [
          {
            label: "Kami juga senang ada Ibu di sini.",
            reply: "Aduh... jangan bikin Ibu mellow dong. Nih, ambillah senyum Ibu yang paling mahal."
          },
          {
            label: "Kapan-kapan mampir makan bareng, Bu.",
            reply: "Serius? Awas ya kalau masakannya nggak enak, tetap Ibu habis-in kok!"
          }
        ]
      }
    ],
    gift: {
      suka: "Eh! Kok tahu Ibu suka banget ini? Wah, jadi nggak enak mau julid hari ini.",
      biasa: "Tumben banget kasih Ibu barang. Ya udah, Ibu terima dengan senang hati!"
    },
    quests: {}
  }
];

// src/data/npcs.ts
var NPC_LIST = npcs_default;
var NPCS = Object.fromEntries(NPC_LIST.map((n) => [n.id, n]));
var SARI = NPCS.sari.nodes;

// src/data/events.ts
var EVENTS = [
  { id: "jemuran", title: "Jemuran dan awan", icon: "rain", text: "Awan kelabu datang tanpa mengetuk, sementara jemuran kalian masih menari di luar.", choices: [{ label: "Angkat jemurannya!", result: "Kering semua, dan ada kaus pasanganmu di paling atas.", eff: { happy: 8, rel: 5, rain: true } }, { label: "Biarkan, nanti jemur lagi", result: "Hujan mencuci ulang gratis. Kebun kalian ikut minum.", eff: { water: true, happy: 5, rain: true } }] },
  { id: "undangan", title: "Undangan dari sebelah", icon: "letter", npc: "sari", text: 'Bu Sari melambai dari pagar. "Ibu masak kebanyakan lagi. Mau bantu menghabiskan?"', choices: [{ label: "Dengan senang hati, Bu!", result: "Kalian pulang membawa dua lemper hangat.", eff: { item: ["lemper", 2], npc: ["sari", 4] } }, { label: "Kami bawakan piring dari rumah", result: "Bu Sari tertawa dan menambahkan mangga di atasnya.", eff: { item: ["mangga", 3], npc: ["sari", 6] } }] },
  { id: "mekar", title: "Mekar lebih awal", icon: "flower", npc: "budi", text: "Pagi ini ada warna baru di halaman. Kata Pak Budi, kebun yang sering diajak bicara memang begitu.", choices: [{ label: "Petik satu untuk pasanganmu", result: "Setangkai mawar masuk ke tasmu.", eff: { item: ["mawar", 1], rel: 5 } }, { label: "Biarkan mekar di sana", result: "Setiap orang yang lewat hari ini tersenyum. Tanaman kalian tumbuh lebih cepat.", eff: { water: true, happy: 10 } }] },
  { id: "kado", title: "Kado di depan pintu", icon: "gift", text: 'Sebuah bungkusan kecil tanpa nama. Hanya ada tulisan: "Untuk dua orang yang baru pindah."', choices: [{ label: "Buka sekarang", result: "Sekotak cokelat! Masih utuh, delapan rasa.", eff: { item: ["kotak_cokelat", 1] } }, { label: "Simpan untuk dibuka berdua", result: "Pitanya kalian pasang di pintu. Hatimu hangat seharian.", eff: { rel: 12, happy: 8 } }] },
  { id: "pesanan", title: "Pesanan kue mendadak", icon: "cup", npc: "maya", text: 'Kak Maya menelepon: "Oven kafe penuh. Boleh titip hias dua lusin kue di dapurmu?"', choices: [{ label: "Kirim ke sini, Kak!", result: "Dapur penuh gula halus, dompet ikut manis.", eff: { coins: 9e4, npc: ["maya", 4] } }, { label: "Bantu dari sana saja", result: "Kak Maya menyelipkan kopi untuk dibawa pulang.", eff: { item: ["kopi", 2], npc: ["maya", 5] } }] },
  { id: "kucing", title: "Tamu berkaki empat", icon: "smile", text: "Seekor kucing oranye duduk di keset, menatap kalian seolah kalian yang bertamu.", choices: [{ label: "Beri minum susu", result: "Dia mendengkur, lalu tidur di atas sepatu kalian.", eff: { happy: 14 } }, { label: "Antar ke Dokter Hadi", result: "Namanya Oyen, langganan tetap klinik. Dokter Hadi berterima kasih.", eff: { npc: ["hadi", 5], coins: 35e3 } }] },
  { id: "koran", title: "Halaman tiga", icon: "book", npc: "raka", text: "Raka datang berlari membawa koran desa. Ada foto rumah kalian di halaman tiga.", choices: [{ label: "Gunting dan simpan", result: "Kliping pertama rumah kalian. Pak Darto menghadiahkan pigura.", eff: { rel: 10, npc: ["darto", 3] } }, { label: "Kirim salinannya ke pasangan", result: 'Satu pesan balasan: "Rumah kita terkenal!"', eff: { rel: 12, npc: ["raka", 4] } }] },
  { id: "bibit", title: "Bertukar bibit", icon: "leaf", npc: "nina", text: 'Nina membawa kaleng penuh amplop kecil. "Ambil satu, jangan intip!"', choices: [{ label: "Pilih amplop kuning", result: "Tiga bibit matahari menggelinding keluar.", eff: { item: ["bibit_matahari", 3], npc: ["nina", 4] } }, { label: "Pilih amplop ungu", result: "Harumnya sudah terasa: tiga bibit lavender.", eff: { item: ["bibit_lavender", 3], npc: ["nina", 4] } }] },
  { id: "gosip_mimin", title: "Gosip pagar Bu Mimin", icon: "chat", npc: "mimin", text: 'Bu Mimin mengintip dari balik pagar sambil membawa sapu. "Eh, semalam lampu teras kalian nyala sampai larut. Lagi ngobrol manis atau habis debat kecil?"', choices: [{ label: "Ajak ngopi & bercanda bareng", result: 'Bu Mimin tertawa lepas dan malah berbagi lemper hangat. "Ternyata kalian seru juga!"', eff: { item: ["lemper", 2], npc: ["mimin", 6], happy: 6 } }, { label: "Senyum kalem lalu pamit manis", result: 'Bu Mimin tersenyum maklum dan menyelipkan teh melati. "Langgeng terus ya, Nak."', eff: { item: ["teh", 1], npc: ["mimin", 4], rel: 6 } }] },
  { id: "drama_mangga", title: "Drama pohon mangga", icon: "leaf", npc: "sari", text: "Bu Sari dan Pak Budi berdebat seru di pagar: dahan pohon mangga Bu Sari menjulur ke petak tomat Pak Budi. Keduanya mulai merengut, tapi sebenarnya sama-sama saling peduli.", choices: [{ label: "Usulkan panen mangga bareng", result: "Pak Budi jadi tertawa dan Bu Sari langsung membagi tiga mangga harum manis untuk semua.", eff: { item: ["mangga", 3], npc: ["sari", 5], happy: 8 } }, { label: "Bantu rapikan ranting dengan sabar", result: "Taman kembali rapi. Pak Budi berterima kasih dengan upah kecil dan wajah ceria.", eff: { coins: 45e3, npc: ["budi", 5], rel: 4 } }] },
  { id: "ngambek_pesan", title: 'Salah paham balasan "Ok"', icon: "heart", text: 'Satu balasan pesan singkat bertuliskan "Ok." membuat suasana sedikit canggung. Padahal keduanya sama-sama sedang kangen dan cuma lelah.', choices: [{ label: "Minta maaf duluan & kirim pelukan", result: "Es langsung mencair! Balasan panjang penuh sayang masuk dan hati terasa hangat lagi.", eff: { rel: 14, happy: 10 } }, { label: "Kirim cokelat & ajak makan bareng", result: "Pasanganmu langsung luluh begitu melihat cokelat manis dan perhatian kecil darimu.", eff: { item: ["kotak_cokelat", 1], rel: 12, happy: 8 } }] },
  { id: "rebutan_bola", title: "Rebutan bola di lapangan", icon: "smile", text: "Dari arah lapangan terdengar suara ramai: Bimo dan Aldi berdebat apakah bola tadi sudah masuk gawang atau belum. Anak-anak lain menoleh meminta pendapat kalian.", choices: [{ label: "Jadi wasit adil & kasih tepuk tangan", result: "Keduanya akhirnya salaman dan kembali bermain ceria. Desa terasa makin hidup!", eff: { happy: 10, rel: 6, coins: 25e3 } }, { label: "Traktir camilan kecil di Kopdes", result: "Debat langsung bubar diganti tawa. Anak-anak memanggil kalian kakak favorit desa!", eff: { happy: 14, npc: ["mimin", 3] } }] },
  { id: "kopi_rival", title: "Kafe Maya vs Kopdes", icon: "cup", npc: "maya", text: "Bu Mimin iseng membandingkan kopi susu Kafe Maya dengan kopi tubruk Kopdes. Kak Maya pura-pura cemburu sambil mengaduk busa latte.", choices: [{ label: "Bilang keduanya punya ciri khas enak", result: "Kak Maya langsung tersenyum lega dan menghadiahi dua gelas kopi susu untuk dibawa pulang.", eff: { item: ["kopi", 2], npc: ["maya", 5], happy: 6 } }, { label: "Usulkan kolaborasi sore di alun-alun", result: "Ide disambut antusias! Kak Maya mengapresiasi dukungan kalian dengan bonus kecil.", eff: { coins: 6e4, npc: ["maya", 6], rel: 6 } }] },
  { id: "lupa_tanggal", title: "Lupa tanggal penting", icon: "gift", text: "Baru sadar ada tanggal kecil yang sempat terlewat karena kesibukan minggu ini. Belum terlambat untuk membuat momen yang bikin senyum lebar.", choices: [{ label: "Siapkan kejutan & surat kecil", result: 'Pasanganmu tertawa terharu: "Yang penting sekarang kamu ingat dan selalu ada."', eff: { rel: 16, happy: 12 } }, { label: "Berikan setangkai mawar & waktu berdua", result: "Suasana berubah jadi romantis lagi. Kenangan kecil ini tersimpan hangat di hati.", eff: { item: ["mawar", 1], rel: 14, happy: 10 } }] },
  // 15 Dynamic World Events (Phase 5)
  { id: "pasar_malam", title: "Pasar Malam Sunnyvale", icon: "lantern", npc: "maya", place: "Alun-alun", startHour: 18, duration: 4, worldFx: "festival", text: "Alun-alun berubah penuh lampu warna-warni! Stan jajanan hangat dan musik lembut membuat malam terasa meriah.", choices: [{ label: "Jalan berdua & jajan manis", result: "Kalian berbagi camilan hangat di bawah lampu pasar malam.", eff: { item: ["kotak_cokelat", 1], rel: 14, happy: 14, npc: ["maya", 5] } }, { label: "Bantu jaga stan warga sebentar", result: "Warga berterima kasih dan memberi upah ramah.", eff: { coins: 85e3, happy: 10, npc: ["ratna", 5] } }] },
  { id: "ultah_npc", title: "Ulang Tahun Bu Sari", icon: "gift", npc: "sari", place: "Rumah Bu Sari", startHour: 10, duration: 5, text: "Hari ini ulang tahun Bu Sari! Tetangga diam-diam berkumpul membawa bunga dan kue kecil ke teras beliau.", choices: [{ label: "Beri ucapan hangat & bantu potong kue", result: "Bu Sari tersenyum haru dan membungkus lemper istimewa untuk kalian.", eff: { item: ["lemper", 3], npc: ["sari", 10], rel: 10, happy: 12 } }, { label: "Patungan hadiah bunga bersama Nina", result: "Kejutan berhasil sempurna! Persahabatan desa makin erat.", eff: { npc: ["sari", 8], rel: 12, happy: 12 } }] },
  { id: "hujan_meteor", title: "Hujan Meteor Malam Ini", icon: "star", place: "Padang Bunga & Alun-alun", startHour: 20, duration: 3, worldFx: "meteor", text: "Langit malam Sunnyvale luar biasa jernih! Garis cahaya meteor melintas pelan di atas perbukitan.", choices: [{ label: "Ucapkan harapan bersama pasangan", result: "Satu harapan yang sama terucap di bawah langit bertabur bintang.", eff: { rel: 20, happy: 16 } }, { label: "Abadikan suasana bersama warga", result: "Semua warga ikut bersorak kagum melihat cahaya malam.", eff: { coins: 45e3, happy: 14, rel: 10 } }] },
  { id: "kerja_bakti", title: "Kerja Bakti RT 03", icon: "home", npc: "darto", place: "Depan Masjid Al-Ikhlas", startHour: 7, duration: 3, text: "Pak Darto dan warga berkumpul membawa sapu lidi untuk membersihkan jalan desa serta saluran air.", choices: [{ label: "Ikut bersih-bersih sampai tuntas", result: "Desa tampak berkilau bersih! Pak Darto memberi bonus terima kasih.", eff: { coins: 75e3, npc: ["darto", 8], happy: 10 } }, { label: "Sediakan teh melati hangat untuk warga", result: "Semua warga tersenyum lega menikmati teh hangat buatanmu.", eff: { item: ["teh", 2], npc: ["sari", 6], rel: 10, happy: 12 } }] },
  { id: "festival_bunga", title: "Festival Bunga Musim Ini", icon: "flower", npc: "nina", place: "Taman Kota & Kios Nina", startHour: 9, duration: 5, worldFx: "festival", text: "Nina menghias sepanjang jalan Taman Kota dengan karangan bunga warna-warni yang harum semerbak.", choices: [{ label: "Pilih buket spesial untuk pasangan", result: "Satu buket cantik masuk ke tasmu dengan pita lembut.", eff: { item: ["buket", 1], npc: ["nina", 7], rel: 14 } }, { label: "Ambil bibit bunga langka untuk kebun", result: "Tiga bibit bunga siap membuat halaman rumah makin berwarna.", eff: { item: ["bibit_tulip", 3], water: true, npc: ["nina", 6] } }] },
  { id: "nobar", title: "Nonton Bareng di Alun-alun", icon: "smile", npc: "raka", place: "Alun-alun", startHour: 19, duration: 3, worldFx: "festival", text: "Raka memasang layar putih besar di Alun-alun untuk nonton film keluarga bareng seluruh warga desa.", choices: [{ label: "Duduk berdampingan sambil ngemil keripik", result: "Malam sederhana yang penuh tawa bersama pasangan.", eff: { item: ["keripik", 2], rel: 14, happy: 14, npc: ["raka", 5] } }, { label: "Bantu atur kursi dan proyektor", result: "Acara berjalan mulus! Raka mentraktir kopi susu.", eff: { item: ["kopi", 2], coins: 5e4, npc: ["raka", 7] } }] },
  { id: "lomba_mancing", title: "Lomba Memancing Danau", icon: "fish", npc: "budi", place: "Dermaga Danau", startHour: 13, duration: 4, text: "Warga berkumpul di tepi danau mengikuti lomba memancing santai berhadiah ikan segar dan uang tunai.", choices: [{ label: "Ikut memancing dengan sabar", result: "Tangkapanmu masuk juara harapan! Hadiah langsung cair.", eff: { item: ["ikan", 2], coins: 95e3, npc: ["budi", 6] } }, { label: "Menonton & menyemangati peserta", result: "Suasana tepi danau terasa adem dan penuh canda.", eff: { rel: 10, happy: 14 } }] },
  { id: "lomba_masak", title: "Lomba Masak Kampung", icon: "cook", npc: "sari", place: "Alun-alun", startHour: 11, duration: 4, text: "Aroma rempah memenuhi desa! Bu Sari dan Kak Maya menjadi juri lomba masakan rumahan Sunnyvale.", choices: [{ label: "Tampilkan resep andalan berdua", result: "Juri terkesan dengan rasanya! Kalian membawa pulang hadiah juara.", eff: { coins: 12e4, rel: 14, npc: ["sari", 7], happy: 12 } }, { label: "Cicipi masakan tetangga & catat tips", result: "Perut kenyang, hati senang, dan dapat bahan masakan segar.", eff: { item: ["ayam", 2], happy: 14, npc: ["maya", 5] } }] },
  { id: "pedagang_misterius", title: "Pedagang Keliling Langka", icon: "bag", place: "Jalan Utama", startHour: 14, duration: 3, text: "Seorang pedagang keliling ramah mampir membawa bingkisan langka dari desa seberang dengan harga bersahabat.", choices: [{ label: "Tukar cerita dan terima kenang-kenangan", result: "Ia terkesan dengan keramahan desa ini dan menghadiahi lilin vanila.", eff: { item: ["lilin", 1], happy: 12, rel: 8 } }, { label: "Bantu tunjukkan jalan ke Alun-alun", result: "Pedagang itu berterima kasih dengan upah ramah.", eff: { coins: 65e3, happy: 10 } }] },
  { id: "paket_nyasar", title: "Paket Salah Alamat", icon: "box", npc: "ratna", place: "Depan Rumah Kita", startHour: 9, duration: 4, text: "Ada paket tertinggal di depan pagar bertuliskan alamat tetangga di Jalan Selatan.", choices: [{ label: "Antarkan langsung ke Bu Ratna", result: "Ternyata itu pesanan stok toko! Bu Ratna langsung memberi bonus.", eff: { coins: 6e4, npc: ["ratna", 8], happy: 10 } }, { label: "Kabari lewat grup WA RT 03", result: "Pemiliknya segera datang menjemput sambil membawakan jus segar.", eff: { item: ["jus", 2], rel: 8, happy: 10 } }] },
  { id: "bazar", title: "Bazar Akhir Pekan", icon: "coin", npc: "ratna", place: "Alun-alun", startHour: 9, duration: 6, worldFx: "festival", text: "Tenda-tenda kecil berjajar rapi di Alun-alun menjajakan hasil kebun, kue, dan kerajinan warga.", choices: [{ label: "Bantu jualan di stan warga", result: "Ramai pembeli! Hasil penjualan menambah saldo dompetmu.", eff: { coins: 11e4, npc: ["ratna", 6], happy: 10 } }, { label: "Belanja camilan & bunga untuk rumah", result: "Pulang dengan tangan penuh bunga dan camilan hangat.", eff: { item: ["mawar", 2], rel: 12, happy: 14 } }] },
  { id: "lomba_bola", title: "Pertandingan Sepak Bola Desa", icon: "smile", place: "Lapangan Bola", startHour: 15, duration: 3, text: "Bimo, Aldi, dan anak-anak desa menggelar pertandingan persahabatan seru melawan tim RT sebelah!", choices: [{ label: "Jadi suporter paling semangat", result: "Anak-anak mencetak gol indah dan berlari merayakan bersama kalian!", eff: { happy: 16, rel: 10 } }, { label: "Jadi wasit & bagikan minuman", result: "Pertandingan berjalan adil dan ceria. Warga memberi apresiasi.", eff: { coins: 55e3, happy: 14, npc: ["hadi", 5] } }] },
  { id: "pameran_lukis", title: "Pameran Lukisan Alun-alun", icon: "palette", npc: "maya", place: "Alun-alun", startHour: 14, duration: 4, text: "Kanvas-kanvas penuh warna karya warga dipajang berjejer di Alun-alun.", choices: [{ label: "Pajang karya & cerita di balik lukisan", result: "Pengunjung menyukai karyamu dan memberi apresiasi hangat.", eff: { coins: 9e4, npc: ["maya", 7], happy: 12 } }, { label: "Apresiasi lukisan tetangga berdua", result: "Sore yang tenang dan penuh inspirasi bersama pasangan.", eff: { rel: 14, happy: 14 } }] },
  { id: "listrik_padam", title: "Listrik Desa Padam Sebentar", icon: "moon", npc: "darto", place: "Seluruh Sunnyvale", startHour: 19, duration: 2, worldFx: "blackout", text: "Lampu jalan sempat padam karena perbaikan gardu. Desa menjadi syahdu diterangi cahaya lilin dan bintang.", choices: [{ label: "Nyalakan lilin & mengobrol hangat", result: "Malam tanpa gawai terasa jauh lebih dekat dan romantis.", eff: { item: ["lilin", 1], rel: 18, happy: 14 } }, { label: "Bantu Pak Darto mengecek panel", result: "Lampu segera menyala kembali! Warga berterima kasih.", eff: { coins: 75e3, npc: ["darto", 8], happy: 10 } }] },
  { id: "festival_lentera", title: "Malam Festival Lentera", icon: "lantern", npc: "nina", place: "Alun-alun", startHour: 18, duration: 4, worldFx: "festival", text: "Ratusan lentera kertas siap diterbangkan ke langit malam Sunnyvale bersama seluruh warga.", choices: [{ label: "Terbangkan lentera harapan berdua", result: "Lentera kalian naik paling tinggi membawa doa hangat untuk masa depan.", eff: { rel: 22, happy: 18, npc: ["nina", 8] } }, { label: "Bantu Nina membagikan lentera", result: "Warga tersenyum hangat dan memberi hadiah kenangan.", eff: { coins: 85e3, npc: ["nina", 8], happy: 14 } }] }
];
var hash = (s) => {
  let h = 7;
  for (const c of s) h = h * 31 + c.charCodeAt(0) >>> 0;
  return h;
};
var eventOf = (code, day) => {
  if (day < 2) return null;
  const h = hash(code + day);
  if (h % 4 === 0) return null;
  const e = EVENTS[(hash(code) + day * 3) % EVENTS.length];
  return { e, hour: e.startHour ?? 8 + h % 8 };
};

// src/data/family.ts
var PETS = [
  { id: "kucing", name: "Kucing Oranye", price: 15e4, color: "#F39A56", desc: "Suka mendengkur di dekat jendela dan tidur di sofa." },
  { id: "anjing", name: "Anjing Ceria", price: 2e5, color: "#B87B54", desc: "Setia menunggu di depan pintu dan semangat diajak jalan." },
  { id: "kelinci", name: "Kelinci Putih", price: 12e4, color: "#EAB7B2", desc: "Lembut, tenang, dan paling senang duduk di taman." }
];
var PET_MAP = Object.fromEntries(PETS.map((p) => [p.id, p]));
var PET_ACTIONS = [
  { id: "feed", label: "Beri makan", cost: 1e4, happy: 8, hunger: 32, hygiene: 0 },
  { id: "play", label: "Ajak main", cost: 0, happy: 22, hunger: -6, hygiene: -4 },
  { id: "bath", label: "Mandikan", cost: 5e3, happy: 6, hunger: 0, hygiene: 35 },
  { id: "walk", label: "Jalan sore", cost: 0, happy: 18, hunger: -5, hygiene: -3 }
];
var CHILD_ACTIONS = {
  milk: { label: "Beri susu", icon: "cup", dev: 14, hunger: 34, energy: 4, hygiene: 0, happy: 8, rel: 4 },
  diaper: { label: "Ganti popok", icon: "drop", dev: 10, hunger: 0, energy: 0, hygiene: 36, happy: 10, rel: 3 },
  bath: { label: "Mandikan", icon: "drop", dev: 12, hunger: 0, energy: -4, hygiene: 38, happy: 12, rel: 4 },
  sleep: { label: "Tidurkan", icon: "moon", dev: 12, hunger: -4, energy: 40, hygiene: 0, happy: 8, rel: 3 },
  story: { label: "Bacakan dongeng", icon: "book", dev: 16, hunger: 0, energy: 10, hygiene: 0, happy: 18, rel: 6 },
  play: { label: "Bermain bersama", icon: "smile", dev: 16, hunger: -6, energy: -6, hygiene: -4, happy: 24, rel: 6 },
  walk: { label: "Ajari berjalan", icon: "walk", dev: 20, hunger: -6, energy: -8, hygiene: -4, happy: 18, rel: 6 },
  study: { label: "Temani belajar", icon: "pen", dev: 22, hunger: -4, energy: -8, hygiene: 0, happy: 14, rel: 6 },
  school: { label: "Antar sekolah", icon: "book", dev: 24, hunger: -8, energy: -10, hygiene: 0, happy: 16, rel: 8 }
};
var CHILD_STAGES = [
  { no: 0, name: "Bayi Baru Lahir", desc: "Baru pulang ke rumah. Penuh tidur pulas dan senyum kecil.", needDev: 100, actions: ["milk", "diaper", "bath", "sleep"] },
  { no: 1, name: "Bayi", desc: "Sudah mulai tertawa saat mendengar suara kalian.", needDev: 120, actions: ["milk", "diaper", "bath", "sleep", "story"] },
  { no: 2, name: "Balita", desc: "Langkah pertamanya membuat satu rumah bersorak.", needDev: 140, actions: ["milk", "bath", "story", "play", "walk"] },
  { no: 3, name: "Anak-anak", desc: "Penasaran dengan segala hal di Sunnyvale.", needDev: 160, actions: ["bath", "story", "play", "study"] },
  { no: 4, name: "Usia Sekolah", desc: "Siap berangkat ke Sekolah Sunnyvale setiap pagi.", needDev: 200, actions: ["story", "play", "study", "school"] }
];
var BUSINESSES = [
  { id: "roti", name: "Toko Roti Hangat", capital: 45e4, earn: 14e4, desc: "Aroma roti panggang yang selalu ditunggu warga pagi hari." },
  { id: "kopi", name: "Kedai Kopi Kecil", capital: 5e5, earn: 16e4, desc: "Tempat santai dengan kopi susu dan cerita hangat." },
  { id: "bunga", name: "Studio Bunga", capital: 4e5, earn: 13e4, desc: "Merangkai buket untuk setiap perayaan di desa." },
  { id: "warung", name: "Warung Keluarga", capital: 35e4, earn: 12e4, desc: "Kebutuhan harian lengkap dengan senyum ramah." }
];
var BIZ_MAP = Object.fromEntries(BUSINESSES.map((b) => [b.id, b]));
var BIZ_UPGRADE_COST = (lv) => 3e5 * lv;
var BIZ_EARN = (id, lv) => Math.round((BIZ_MAP[id]?.earn ?? 12e4) * (1 + (lv - 1) * 0.35));
var HOUSE_TIERS = [
  { tier: 0, name: "Rumah Awal", cost: 0, desc: "Rumah pertama yang sederhana dan hangat di Sunnyvale." },
  { tier: 1, name: "Perluasan Halaman & Teras", cost: 75e4, desc: "Teras samping kayu & dek santai yang lebih luas untuk berdua." },
  { tier: 2, name: "Ruang Keluarga Lega", cost: 15e5, desc: "Sayap tambahan ruang santai & taman bunga di sisi rumah." },
  { tier: 3, name: "Upgrade Lantai 2 & Balkon", cost: 25e5, desc: "Rumah naik tingkat ke Lantai 2 lengkap dengan balkon & tangga!" },
  { tier: 4, name: "Rumah Impian 2 Lantai", cost: 4e6, desc: "Rumah 2 lantai megah nan hangat idaman dua hati di Sunnyvale." }
];

// src/sync/reducer.ts
var LOCK_MS = 2e4;
var FLOOR = 15;
var clamp = (n, a = 0, b = 100) => Math.min(b, Math.max(a, n));
var text = (s, max) => String(s ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);
var num = (n, a, b) => typeof n === "number" && Number.isFinite(n) ? clamp(n, a, b) : a;
var empty = () => ({ seed: null, grow: 0, at: 0, wet: 0 });
var garden = (min) => [{ seed: "bibit_wortel", grow: 480, at: min, wet: 0 }, { seed: "bibit_wortel", grow: 220, at: min, wet: 0 }, empty(), empty(), { seed: "bibit_tomat", grow: 260, at: min, wet: 0 }, empty(), empty(), empty()];
var EMPTY_HOUSE_FURNITURE = STARTER_FURNITURE.filter((f) => f.type === "kasur" || f.type === "bak_mandi" || f.type === "toilet");
var phaseOfHour = (min) => {
  const h = (min % 1440) / 60;
  if (h < 7) return "pagi";
  if (h < 8) return "berangkat";
  if (h < 16) return "kerja";
  if (h < 17) return "pulang";
  if (h < 21) return "sore";
  return "malam";
};
var makeV2State = () => ({
  schemaVersion: 2,
  season: 1,
  chapter: 1,
  day: 1,
  phase: "pagi",
  completedSceneIds: [],
  flags: {},
  loveCoins: 0,
  emotions: {
    suami: { lelah: 20, kesal: 0, rindu: 10, percaya: 60 },
    istri: { lelah: 20, kesal: 0, rindu: 10, percaya: 60 }
  },
  missions: [],
  piggyBank: { pangandaran: 0, ps5: 0 },
  npcRelations: {},
  furnitureProposals: [],
  waMessages: [],
  house: { bed: "none", stove: false, cookware: false, yard: "kosong", weddingPhoto: false, cobekWarisan: false, furnitureOwned: [] }
});
var START = 8 * 60 + 30;
var makeDoc = (code, now) => ({
  v: 2,
  code,
  seq: 0,
  members: {},
  family: { coins: 1e6, goals: [{ id: "g0", name: "Kencan pertama", goal: 5e5 }] },
  furniture: structuredClone(EMPTY_HOUSE_FURNITURE),
  storage: {},
  meals: [],
  notes: [],
  memories: [],
  rel: 0,
  clock: { min: START, at: now },
  rain: false,
  mission: { ch: 1, step: 0, flags: {}, done: false },
  sari: "baru",
  npc: {},
  log: {},
  daily: { day: 1, n: {} },
  garden: Array.from({ length: 8 }, empty),
  tx: [],
  style: { wall: {}, floor: {} },
  owned: [],
  surprises: [],
  photos: [],
  ready: null,
  evDay: 0,
  host: 0,
  v2: makeV2State()
});
var migrate = (d) => {
  if (!d) return d;
  if (d.v === 2) {
    if (!d.v2) return d;
    return d;
  }
  const o = d, base = makeDoc(d.code, 0);
  const members = Object.fromEntries(Object.entries(d.members).map(([k, m]) => [k, { ...m, jobs: m.jobs ?? (m.careerXp ? { florist: m.careerXp } : {}), recipes: [.../* @__PURE__ */ new Set([...STARTER_RECIPES, ...m.recipes])] }]));
  const f = { baru: 0, kenal: 5, antar: 8, terkirim: 12, selesai: 30 }[d.sari];
  const { v2: _drop, ...legacyBase } = base;
  return { ...legacyBase, ...d, v: 2, members, family: { coins: o.family.coins, goals: [{ id: "g0", name: o.family.goalName, goal: o.family.goal }] }, garden: d.garden ?? garden(o.clock.min), mission: o.mission.done ? { ch: 2, step: 0, flags: seedFlags(d), done: false } : { ...o.mission, ch: 1 }, npc: f ? { sari: { f, talk: 0, gift: 0, done: [] } } : {} };
};
var redact = (d, viewer) => ({ ...d, surprises: d.surprises.map((s) => s.from === viewer || s.opened ? s : { id: s.id, from: s.from, kind: "surat", day: s.day }) });
var seedFlags = (d) => {
  const has = (t) => !!d.storage[t] || d.furniture.some((x) => x.type === t);
  return { ...has("meja_jati") ? { beli_meja: 1 } : {}, ...has("kasur_awan") ? { beli_kasur: 1 } : {} };
};
var chapterDone = (m, ch) => m.ch > ch || m.ch === ch && m.done;
var curMin = (d, now) => d.clock.min + clamp((now - d.clock.at) / 1e3, 0, 240);
var dayOf = (min) => Math.floor(min / 1440) + 1;
var relLevel = (rel) => {
  const need = [0, 40, 100, 190, 320, 500, 750];
  let l = 0;
  while (l < need.length - 1 && rel >= need[l + 1]) l++;
  return { level: l + 1, cur: rel - need[l], next: (need[l + 1] ?? need[l] + 400) - need[l] };
};
var playerLevel = (xp) => Math.floor(Math.sqrt(xp / 30)) + 1;
var lockedBy = (f, me, now) => f.lock && f.lock.by !== me && now - f.lock.at < LOCK_MS ? f.lock.by : null;
var gain = (o, k, n = 1) => {
  o[k] = (o[k] ?? 0) + n;
  if (o[k] <= 0) delete o[k];
};
var mark = (d, m, ev, near, add = 1) => {
  const pay = (coins, rel, why) => {
    m.coins += coins;
    m.xp += 15;
    d.rel += rel + (near ? Math.ceil(rel / 2) : 0);
    if (coins) d.tx.push({ id: `m${d.seq}-${d.tx.length}-${why}`, by: m.id, n: coins, why, day: dayOf(d.clock.min) });
  };
  for (const q of MISSIONS) {
    if (q.ev !== ev) continue;
    if (q.cat === "harian") {
      if (!dailyOf(d.daily.day).includes(q)) continue;
      const c2 = d.daily.n[q.id] ?? 0;
      if (c2 >= q.n) continue;
      d.daily.n[q.id] = Math.min(q.n, c2 + add);
      if (c2 + add >= q.n) pay(q.coins, q.rel, q.title);
      continue;
    }
    if (q.npc && d.npc[q.npc]?.q !== q.id) continue;
    const c = d.log[q.id] ?? 0;
    if (c >= q.n) continue;
    d.log[q.id] = Math.min(q.n, c + add);
    if (!q.npc && c + add >= q.n) pay(q.coins, q.rel, q.title);
  }
  const M2 = d.mission;
  if (M2.done) return;
  M2.flags[ev] = (M2.flags[ev] ?? 0) + add;
  for (; ; ) {
    const ch = chapterOf(M2.ch), o = ch.objectives[M2.step];
    if (!o || !o.steps.every((s) => (M2.flags[s.flag] ?? 0) >= (s.count ?? 1))) break;
    pay(o.coins, o.rel, o.title);
    if (near) d.rel += 4;
    if (o.gift) gain(d.storage, o.gift);
    if (++M2.step < ch.objectives.length) continue;
    d.family.coins += ch.rewardCoins;
    d.tx.push({ id: `bab${ch.no}`, by: m.id, n: ch.rewardCoins, why: `Hadiah Bab ${ch.no}`, day: dayOf(d.clock.min), fam: true });
    gain(d.storage, ch.rewardFurn);
    d.memories.push({ id: `ch${ch.no}`, text: `Bab ${ch.no}: ${ch.title}`, day: dayOf(d.clock.min) });
    if (ch.no < CHAPTERS.length) {
      M2.ch++;
      M2.step = 0;
      M2.flags = seedFlags(d);
    } else M2.done = true;
    break;
  }
};
var npcOf = (d, id) => d.npc[id] ??= { f: 0, talk: 0, gift: 0, done: [] };
var befriend = (d, id, n) => {
  const s = npcOf(d, id);
  s.f += n;
  for (const r of Object.values(RECIPES)) if (r.from?.npc === id && s.f >= r.from.f) {
    for (const m of Object.values(d.members)) if (!m.recipes.includes(r.id)) m.recipes.push(r.id);
  }
};
var nextQuest = (d, id) => {
  const s = d.npc[id];
  if (s?.q || id === "sari" && d.sari !== "selesai") return null;
  return MISSIONS.find((m) => m.npc === id && !s?.done.includes(m.id) && (s?.f ?? 0) >= (m.f ?? 0)) ?? null;
};
var stage = (d, i) => CROPS[d.garden[i].seed].grow / 3;
var DOORS = [[0, 3.5, 1.6, 5], [-4.5, -1, -3.25, 0.5], [-1.25, -2.5, 0.25, -1]];
var blocksDoor = (f) => {
  if (FURNITURE[f.type].flat) return false;
  const [w, d] = footprint(f), x0 = f.x - w / 2 + 0.02, x1 = f.x + w / 2 - 0.02, z0 = f.z - d / 2 + 0.02, z1 = f.z + d / 2 - 0.02;
  return DOORS.some(([a, b, c, e]) => x0 < c && x1 > a && z0 < e && z1 > b);
};
var overlap = (d, f) => {
  if (FURNITURE[f.type].flat) return false;
  const [w, h] = footprint(f);
  return d.furniture.some((o) => {
    if (o.id === f.id || FURNITURE[o.type]?.flat) return false;
    const [ow, oh] = footprint(o);
    return Math.abs(o.x - f.x) < (w + ow) / 2 - 0.01 && Math.abs(o.z - f.z) < (h + oh) / 2 - 0.01;
  });
};
var reduce = (prev, op, now) => {
  const d = structuredClone(prev), me = d.members[op.by], no = (err) => ({ doc: prev, err });
  const cur = curMin(d, now), day = dayOf(cur), hour = cur % 1440 / 60;
  const remember = (id, t) => {
    if (!d.memories.some((m) => m.id === id)) d.memories.push({ id, text: t, day });
  };
  const others = Object.values(d.members).filter((m) => m.id !== op.by);
  const near = others.some((o) => o.bot || now - o.lastSeen < 6e4), human = others.some((o) => !o.bot && now - o.lastSeen < 6e4);
  const tx = (n, why, fam) => {
    d.tx.push({ id: `${op.oid}-${d.tx.length}`, by: op.by, n, why, day, ...fam ? { fam } : {} });
  };
  const pay = (n, why) => {
    if (me.coins < n) return false;
    me.coins -= n;
    if (n) tx(-n, why);
    return true;
  };
  const feel = (m, n) => {
    for (const k of ["energy", "hunger", "hygiene", "happiness"]) {
      const v = n[k];
      if (v) m.needs[k] = v < 0 ? Math.max(Math.min(m.needs[k], FLOOR), m.needs[k] + v) : clamp(m.needs[k] + v);
    }
  };
  const ev = (name, n = 1) => mark(d, me, name, near, n);
  const jump = () => {
    const r = d.ready;
    d.ready = null;
    d.clock = { min: Math.max(cur, r.to), at: now };
    if (r.label === "Tidur") {
      for (const m of Object.values(d.members)) if (m.bot || r.ids.includes(m.id)) feel(m, { energy: 100, happiness: 8, hunger: -12 });
    }
    d.daily = { day: dayOf(d.clock.min), n: dayOf(d.clock.min) === d.daily.day ? d.daily.n : {} };
    if (d.v2) {
      d.v2.day = dayOf(d.clock.min);
      d.v2.phase = phaseOfHour(d.clock.min);
    }
    if (r.label === "Tidur") ev("tidur");
  };
  if (d.daily.day !== day) d.daily = { day, n: {} };
  if (op.t !== "join" && !me) return no("Pemain tidak dikenal");
  switch (op.t) {
    case "join": {
      if (me) {
        me.name = text(op.name, 18) || me.name;
        me.nick = text(op.nick, 14) || me.nick;
        me.look = op.look;
        me.lastSeen = now;
        break;
      }
      const bot = others.find((o) => o.bot);
      if (bot && !op.bot) delete d.members[bot.id];
      const rest = Object.values(d.members);
      if (rest.length >= 2) return no("Dunia ini sudah berisi dua orang");
      const slot = rest[0]?.slot === 0 ? 1 : 0;
      const name = text(op.name, 18) || "Tanpa Nama";
      d.members[op.by] = { id: op.by, slot, bot: op.bot, name, nick: text(op.nick, 14) || name.split(" ")[0], look: op.look, coins: d.v2 ? 0 : 15e4, xp: 0, careerXp: 0, jobs: {}, needs: { energy: 82, hunger: 64, hygiene: 78, happiness: 74 }, inv: {}, recipes: [...rest[0]?.recipes ?? STARTER_RECIPES], lastSeen: now };
      if (rest.length === 1 && !op.bot) remember("duo", `${rest[0].nick} dan ${d.members[op.by].nick} tinggal serumah`);
      break;
    }
    case "removeBot":
      for (const o of others) if (o.bot) delete d.members[o.id];
      break;
    case "look":
      me.look = op.look;
      me.name = text(op.name, 18) || me.name;
      me.nick = text(op.nick, 14) || me.nick;
      break;
    case "needs":
      feel(me, Object.fromEntries(["energy", "hunger", "hygiene", "happiness"].filter((k) => op.d[k] !== void 0).map((k) => [k, num(op.d[k], -100, 100)])));
      break;
    case "tick": {
      if (Math.abs(op.min - cur) < 200) d.clock = { min: Math.max(d.clock.min, op.min), at: now };
      me.lastSeen = now;
      if (d.ready && (d.ready.to <= cur || !d.ready.ids.some((i) => d.members[i]))) d.ready = null;
      else if (d.ready?.ids.includes(op.by) && !human) jump();
      break;
    }
    case "cart": {
      const list4 = Object.entries(op.items ?? {}).map(([k, q]) => [k, Math.round(num(q, 0, 20))]).filter(([, q]) => q > 0);
      if (!list4.length) return no("Keranjangnya masih kosong");
      if (list4.some(([k]) => !AISLES.some((a) => a.items.includes(k)))) return no("Barang tidak dijual");
      const sum = list4.reduce((n, [k, q]) => n + ITEMS[k].price * q, 0);
      const via = op.via ? ` (${text(op.via, 14)})` : "";
      if (!op.paid && !pay(sum, `Belanja di Supermarket${via}`)) return no("Uangmu belum cukup");
      for (const [k, q] of list4) {
        gain(me.inv, k, q);
        ev("beli:" + k, q);
      }
      ev("beli", list4.reduce((n, [, q]) => n + q, 0));
      break;
    }
    case "buy": {
      const it = ITEMS[op.item], q = Math.round(num(op.qty, 1, 20)), food = AISLES.some((a) => a.items.includes(op.item));
      if (!it?.price || !food && !SHOP_FLOWER.includes(op.item)) return no("Barang tidak dijual");
      const via = op.via ? ` (${text(op.via, 14)})` : "";
      if (!op.paid && !pay(it.price * q, `Beli ${it.name}${via}`)) return no("Uangmu belum cukup");
      gain(me.inv, it.id, q);
      if (food) {
        ev("beli:" + it.id, q);
        ev("beli", q);
      }
      if (it.id.startsWith("buket")) ev("beli_buket");
      break;
    }
    case "buyDecor": {
      const f = FURNITURE[op.type];
      if (!f?.price) return no("Barang tidak dijual");
      if (f.ch && !chapterDone(d.mission, f.ch)) return no(`Terbuka setelah Bab ${f.ch}`);
      const via = op.via ? ` (${text(op.via, 14)})` : "";
      if (!op.paid && !pay(f.price, `Beli ${f.name}${via}`)) return no("Uangmu belum cukup");
      gain(d.storage, f.id);
      if (isTable(f.id)) ev("beli_meja");
      if (isBed(f.id)) ev("beli_kasur");
      break;
    }
    case "grantItem": {
      const it = ITEMS[op.item];
      if (!it) return no("Barang tidak dikenal");
      const q = Math.round(num(op.qty, 1, 20));
      const price = Math.round(num(op.price ?? 0, 0, 999999999));
      const why = text(op.why ?? `Beli ${it.name}`, 40) + (op.via ? ` (${text(op.via, 14)})` : "");
      if (price > 0 && !pay(price, why)) return no("Uangmu belum cukup");
      gain(me.inv, it.id, q);
      ev("beli:" + it.id, q);
      ev("beli", q);
      break;
    }
    case "shift": {
      const j = JOBS[op.job];
      if (!j) return no("Pekerjaan tidak dikenal");
      if (me.needs.energy < 16) return no("Kamu terlalu lelah untuk bekerja");
      const s = Math.round(num(op.score, 0, j.rounds)), old = me.jobs[j.id] ?? 0, fresh = !Object.values(d.members).some((m) => m.jobs[j.id]);
      const wage = salary(j, old) + s * j.bonus, xp = j.xp + Math.round(s / j.rounds * 15);
      me.coins += wage;
      tx(wage, `Gaji ${j.name}`);
      me.jobs[j.id] = old + xp;
      me.careerXp += xp;
      me.xp += 25;
      if (j.id === "florist") gain(me.inv, "buket");
      if (j.id === "petani") gain(me.inv, "wortel", 2);
      feel(me, { energy: -12, happiness: 4 });
      befriend(d, j.boss, 2);
      if (near) d.rel += 2;
      ev("shift:" + j.id);
      ev("shift");
      if (fresh) ev("kerja_baru");
      if (jobLevel(old + xp).lv > jobLevel(old).lv) ev("promosi");
      break;
    }
    case "serve": {
      const r = RECIPES[op.recipe];
      if (!r || !me.recipes.includes(r.id)) return no("Resep belum terbuka");
      if (r.need.some((i) => !me.inv[i])) return no("Bahannya belum lengkap");
      const spot = [0, 1, 2, 3].find((i) => !d.meals.some((m) => m.spot === i));
      if (!op.pack && spot === void 0) return no("Meja makan sudah penuh. Makan dulu, yuk!");
      r.need.forEach((i) => gain(me.inv, i, -1));
      const note = op.note ? text(op.note, 160) : void 0;
      if (op.pack) gain(me.inv, "bekal");
      else d.meals.push({ id: op.id, recipe: r.id, by: op.by, quality: Math.round(num(op.quality, 1, 3)), servings: 2, eaten: [], at: now, spot, note });
      me.xp += 20;
      feel(me, { energy: -5 });
      remember("masak1", `Masakan pertama: ${r.name}`);
      ev("masak:" + r.id);
      ev("masak");
      if (op.pack) ev("bekal");
      if (note && !op.pack) {
        d.rel += 4;
        ev("pesan_meja");
        ev("makan_bersama");
      }
      break;
    }
    case "mealNote": {
      const m = d.meals.find((x) => x.id === op.id);
      if (!m || m.by !== op.by) return no("Hidangan tidak ditemukan");
      const first = !m.note;
      m.note = text(op.text, 160);
      if (m.note) {
        d.rel += 4;
        ev("makan_bersama");
        if (first) ev("pesan_meja");
      }
      break;
    }
    case "eat": {
      const m = d.meals.find((x) => x.id === op.id);
      if (!m) return no("Hidangannya sudah habis");
      if (m.eaten.includes(op.by)) return no("Kamu sudah makan. Sisanya untuk pasanganmu.");
      const r = RECIPES[m.recipe];
      me.needs.hunger = clamp(me.needs.hunger + r.hunger);
      me.needs.happiness = clamp(me.needs.happiness + r.happiness + m.quality * 2);
      me.xp += 5;
      m.eaten.push(op.by);
      m.servings--;
      if (m.by !== op.by) {
        d.rel += 12 + (m.note ? 10 : 0);
        me.needs.happiness = clamp(me.needs.happiness + 10);
        const cook = d.members[m.by];
        if (cook) cook.needs.happiness = clamp(cook.needs.happiness + 8);
        if (m.note) remember("meal" + m.id, `${me.nick} menemukan pesan di meja makan`);
      }
      if (op.together || m.eaten.length > 1) {
        d.rel += 8;
        ev("makan_bersama");
      }
      if (m.servings <= 0) d.meals = d.meals.filter((x) => x !== m);
      break;
    }
    case "useItem": {
      const it = ITEMS[op.item];
      if (!it || !it.eat && !it.fx || !me.inv[it.id]) return no("Tidak bisa dipakai");
      gain(me.inv, it.id, -1);
      feel(me, { hunger: it.eat ?? 0, energy: it.fx?.energy, hygiene: it.fx?.hygiene, happiness: 3 + (it.fx?.happiness ?? 0) });
      break;
    }
    case "give": {
      const to = d.members[op.to], it = ITEMS[op.item];
      if (!to || to === me || !me.inv[op.item] || it.kind === "quest") return no("Tidak bisa diberikan");
      gain(me.inv, op.item, -1);
      gain(to.inv, op.item);
      const big = op.item.startsWith("buket") || it.kind === "hadiah";
      d.rel += big ? 15 : isFlower(op.item) ? 6 : 4;
      feel(to, { happiness: big ? 14 : 8 });
      if (isFlower(op.item)) ev("beri_bunga");
      if (op.item.startsWith("buket")) remember("buket", `Buket pertama dari ${me.nick}`);
      break;
    }
    case "note": {
      const t = text(op.text, 160);
      if (!t) return no("Pesannya masih kosong");
      d.notes.push({ id: op.id, from: op.by, text: t, at: now, day, read: false });
      if (d.notes.length > 40) d.notes.shift();
      d.rel += 3;
      ev("surat");
      break;
    }
    case "readNote": {
      const n = d.notes.find((x) => x.id === op.id);
      if (n && n.from !== op.by && !n.read) {
        n.read = true;
        d.rel += 5;
        me.needs.happiness = clamp(me.needs.happiness + 8);
      }
      break;
    }
    case "love": {
      const rel = { hug: 6, sit: 4, hand: 4, five: 3, stars: 8, picnic: 10, heart: 1 }[op.kind];
      if (!rel) return no("");
      if (op.kind === "stars" && !chapterDone(d.mission, 3)) return no("Terbuka setelah Bab 3");
      if (op.kind === "picnic") {
        if (!me.inv.bekal) return no("Siapkan bekal piknik dari dapur dulu");
        gain(me.inv, "bekal", -1);
      }
      if (op.kind === "heart") {
        const c = d.log.hati_hari ?? 0;
        if (Math.floor(c / 100) !== day) d.log.hati_hari = day * 100;
        if ((d.log.hati_hari = d.log.hati_hari + 1) % 100 <= 20) d.rel += 1;
        else d.log.hati_hari--;
        ev("hati");
      } else d.rel += rel;
      for (const m of Object.values(d.members)) if (m === me || near) feel(m, op.kind === "picnic" ? { hunger: 32, happiness: 14 } : { happiness: op.kind === "hug" || op.kind === "stars" ? 10 : 3 });
      if (op.kind === "hug") remember("peluk", "Pelukan pertama di Sunnyvale");
      if (op.kind === "hand") remember("gandeng", "Bergandengan tangan untuk pertama kali");
      if (op.kind === "stars") remember("bintang", "Menatap bintang berdua");
      if (op.kind === "picnic") {
        remember("piknik", "Piknik di tepi danau");
        ev("piknik");
      }
      break;
    }
    case "transfer": {
      const a = Math.round(num(op.amount, -999999999, 999999999));
      if (!a) return no("Isi jumlah uangnya dulu");
      if (a > 0 ? me.coins < a : d.family.coins < -a) return no("Uangnya belum cukup");
      me.coins -= a;
      d.family.coins += a;
      tx(a, a > 0 ? "Menabung" : "Mengambil tabungan", true);
      if (a > 0) ev("nabung", a);
      break;
    }
    case "goal": {
      const g = { id: text(op.id, 20), name: text(op.name, 28), goal: Math.round(num(op.goal, 1e4, 999999999)) };
      if (!g.name || !g.id) return no("Beri nama targetnya dulu");
      const i = d.family.goals.findIndex((x) => x.id === g.id);
      if (i >= 0) d.family.goals[i] = g;
      else {
        if (d.family.goals.length >= 4) return no("Maksimal empat target tabungan");
        d.family.goals.push(g);
      }
      break;
    }
    case "goalDel":
      d.family.goals = d.family.goals.filter((g) => g.id !== op.id);
      break;
    case "place": {
      if (!FURNITURE[op.type] || !d.storage[op.type]) return no("Tidak ada di gudang");
      const f = { id: op.id, type: op.type, x: num(op.x, -8, 8), z: num(op.z, -8, 8), rot: op.rot & 3 };
      if (blocksDoor(f)) return no("Jangan tutupi pintu");
      if (overlap(d, f)) return no("Tempatnya sudah terisi");
      if (--d.storage[op.type] <= 0) delete d.storage[op.type];
      d.furniture.push(f);
      if (op.type === "sofa_awan") ev("sofa");
      ev("tata");
      break;
    }
    case "move": {
      const f = d.furniture.find((x) => x.id === op.id);
      if (!f) return no("Furnitur tidak ditemukan");
      if (lockedBy(f, op.by, now)) return no("Sedang diatur pasangan");
      const next = { ...f, x: num(op.x, -8, 8), z: num(op.z, -8, 8), rot: op.rot & 3 };
      if (blocksDoor(next)) return no("Jangan tutupi pintu");
      if (overlap(d, next)) return no("Tempatnya sudah terisi");
      f.x = next.x;
      f.z = next.z;
      f.rot = next.rot;
      delete f.lock;
      ev("tata");
      break;
    }
    case "store": {
      const f = d.furniture.find((x) => x.id === op.id);
      if (!f) return no("Furnitur tidak ditemukan");
      if (lockedBy(f, op.by, now)) return no("Sedang diatur pasangan");
      if (lastOfKind(d.furniture, f)) return no("Rumah tetap perlu satu. Letakkan penggantinya dulu, ya");
      if (d.meals.length && isTable(f.type) && d.furniture.find((x) => isTable(x.type)) === f) return no("Masih ada makanan di meja");
      d.furniture = d.furniture.filter((x) => x !== f);
      d.storage[f.type] = (d.storage[f.type] ?? 0) + 1;
      break;
    }
    case "lock": {
      const f = d.furniture.find((x) => x.id === op.id);
      if (!f) return no("Furnitur tidak ditemukan");
      if (lockedBy(f, op.by, now)) return no("Sedang diatur pasangan");
      f.lock = { by: op.by, at: now };
      break;
    }
    case "unlock": {
      const f = d.furniture.find((x) => x.id === op.id);
      if (f?.lock?.by === op.by) delete f.lock;
      break;
    }
    case "tint": {
      const f = d.furniture.find((x) => x.id === op.id);
      if (!f) return no("Furnitur tidak ditemukan");
      if (lockedBy(f, op.by, now)) return no("Sedang diatur pasangan");
      if (!TINTS.some((t) => t[0] === op.color)) return no("Warna tidak ada");
      if ((f.tint ?? "") === op.color) return no("");
      if (op.color) f.tint = op.color;
      else delete f.tint;
      ev("warna");
      break;
    }
    case "style": {
      const s = (op.part === "wall" ? WALLS : FLOOR_STYLES).find((x) => x.id === op.id), key = `${op.part}:${op.id}`;
      if (!s || !(op.room in ROOMS)) return no("Pilihan tidak ada");
      if (d.style[op.part][op.room] === s.id) return no("");
      if (s.ch && !chapterDone(d.mission, s.ch)) return no(`Terbuka setelah Bab ${s.ch}`);
      const via = op.via ? ` (${text(op.via, 14)})` : "";
      if (s.price && !d.owned.includes(key)) {
        if (!op.paid && !pay(s.price, `${s.name}${via}`)) return no("Uangmu belum cukup");
        d.owned.push(key);
      }
      d.style[op.part][op.room] = s.id;
      ev("gaya");
      break;
    }
    case "plant": {
      const p = d.garden[op.plot];
      if (!p || p.seed) return no("Petaknya sedang dipakai");
      if (!CROPS[op.seed] || !me.inv[op.seed]) return no("Bibitnya belum ada di tas");
      gain(me.inv, op.seed, -1);
      d.garden[op.plot] = { seed: op.seed, grow: 0, at: cur, wet: 0 };
      feel(me, { energy: -2 });
      ev("tanam");
      break;
    }
    case "siram": {
      const p = d.garden[op.plot];
      if (!p?.seed) return no("Petaknya masih kosong");
      if (plotGrowth(p, cur) >= 1) return no("Sudah siap dipanen");
      if (p.wet > cur) return no("Tanahnya masih basah");
      p.grow += stage(d, op.plot);
      p.wet = cur + 180;
      feel(me, { energy: -1, happiness: 3 });
      ev("siram");
      break;
    }
    case "panen": {
      const p = d.garden[op.plot];
      if (!p?.seed) return no("Petaknya masih kosong");
      if (plotGrowth(p, cur) < 1) return no("Belum siap dipanen");
      const c = CROPS[p.seed];
      gain(me.inv, c.gives, c.n);
      d.garden[op.plot] = empty();
      me.xp += 10;
      feel(me, { happiness: 5 });
      remember("panen", `Panen pertama: ${ITEMS[c.gives].name}`);
      ev("panen");
      break;
    }
    case "fish":
      if (!FISH.includes(op.kind)) return no("");
      gain(me.inv, op.kind);
      me.xp += 8;
      feel(me, { energy: -2, happiness: 6 });
      ev("ikan");
      break;
    case "order": {
      const m = CAFE_MENU.find((x) => x.id === op.menu);
      if (!m) return no("Menu tidak ada");
      const via = op.via ? ` (${text(op.via, 14)})` : "";
      if (!op.paid && !pay(m.price, `${m.name}${via}`)) return no("Uangmu belum cukup");
      feel(me, { hunger: m.eat, happiness: m.happy, energy: m.energy });
      if (op.together && near) {
        d.rel += 8;
        for (const o of others) feel(o, { happiness: 10 });
        remember("kafe", "Kencan pertama di Kafe Maya");
      }
      ev("kafe");
      break;
    }
    case "npc": {
      if (!NPCS[op.npc]) return no("");
      const s = npcOf(d, op.npc);
      if (s.talk === day) break;
      befriend(d, op.npc, s.talk ? 3 : 5);
      s.talk = day;
      ev("ngobrol");
      break;
    }
    case "npcGift": {
      const n = NPCS[op.npc], it = ITEMS[op.item];
      if (!n || !it || it.kind === "quest" || !me.inv[op.item]) return no("Tidak bisa diberikan");
      const s = npcOf(d, op.npc);
      if (s.gift === day) return no(`${n.name} sudah menerima hadiah hari ini`);
      gain(me.inv, op.item, -1);
      s.gift = day;
      befriend(d, op.npc, n.likes.includes(op.item) ? 12 : 6);
      feel(me, { happiness: 4 });
      break;
    }
    case "quest": {
      if (!NPCS[op.npc]) return no("");
      const s = npcOf(d, op.npc);
      if (!s.q) {
        const q2 = nextQuest(d, op.npc);
        if (!q2) return no("Belum ada permintaan baru");
        s.q = q2.id;
        d.log[q2.id] = 0;
        break;
      }
      const q = MISSION[s.q];
      if ((d.log[q.id] ?? 0) < q.n) return no("Permintaannya belum selesai");
      s.done.push(q.id);
      delete s.q;
      me.coins += q.coins;
      tx(q.coins, `${NPCS[op.npc].name}: ${q.title}`);
      me.xp += 25;
      d.rel += q.rel + (near ? 5 : 0);
      befriend(d, op.npc, 14);
      break;
    }
    case "host": {
      if (hour < 16 || hour > 23) return no("Jamuan makan malam dimulai pukul 16.00");
      if (d.host > cur) return no("Tetangga sudah berkumpul");
      if (!d.meals.length) return no("Sajikan satu hidangan dulu");
      d.meals.shift();
      d.host = cur + 90;
      for (const id of Object.keys(d.npc)) befriend(d, id, 4);
      for (const m of Object.values(d.members)) if (m === me || near) feel(m, { hunger: 30, happiness: 20 });
      remember("jamuan", "Makan malam pertama bersama tetangga");
      ev("jamuan");
      break;
    }
    case "surprise": {
      if (!["surat", "buket", "kado"].includes(op.kind)) return no("");
      const t = text(op.text, 400);
      if (op.kind === "surat" && !t) return no("Tulis suratnya dulu");
      if (d.surprises.filter((x) => x.from === op.by && !x.opened).length >= 5) return no("Lima kejutan masih menunggu dibuka");
      const item = op.kind === "surat" ? void 0 : op.item;
      if (op.kind !== "surat" && (!item || !me.inv[item] || ITEMS[item].kind === "quest" || op.kind === "buket" && !isFlower(item))) return no(op.kind === "buket" ? "Belum ada bunga di tasmu" : "Pilih hadiah dari tasmu");
      if (item) gain(me.inv, item, -1);
      d.surprises.push({ id: op.id, from: op.by, kind: op.kind, ...item ? { item } : {}, ...t ? { text: t } : {}, day });
      d.rel += 5;
      ev("kejutan");
      if (op.kind === "buket") ev("beri_bunga");
      break;
    }
    case "reveal": {
      const s = d.surprises.find((x) => x.id === op.id);
      if (!s || s.opened || s.from === op.by) return no("");
      s.opened = day;
      if (s.item) gain(me.inv, s.item);
      d.rel += 15;
      feel(me, { happiness: 18 });
      remember("kejutan", `Kejutan pertama dari ${d.members[s.from]?.nick ?? "pasangan"}`);
      break;
    }
    case "photo":
      if (d.photos.length >= 40) return no("Album sudah penuh. Hapus satu foto lama dulu.");
      d.photos.push({ id: text(op.id, 24), by: op.by, place: text(op.place, 30), cap: text(op.cap, 80), day });
      d.rel += near && op.together ? 6 : 2;
      ev("foto");
      break;
    case "photoDel": {
      const p = d.photos.find((x) => x.id === op.id);
      if (!p) break;
      if (p.by !== op.by) return no("Hanya yang memotret yang bisa menghapus");
      d.photos = d.photos.filter((x) => x !== p);
      break;
    }
    case "event": {
      const e = eventOf(d.code, day);
      if (!e || op.day !== day || d.evDay >= day || hour < e.hour) return no("");
      const c = e.e.choices[op.pick];
      if (!c) return no("");
      d.evDay = day;
      const f = c.eff;
      if (f.coins) {
        me.coins += f.coins;
        tx(f.coins, e.e.title);
      }
      d.rel += f.rel ?? 0;
      if (f.happy) {
        for (const m of Object.values(d.members)) if (m === me || near) feel(m, { happiness: f.happy });
      }
      if (f.item) gain(me.inv, ...f.item);
      if (f.rain) d.rain = true;
      if (f.water) d.garden.forEach((p, i) => {
        if (p.seed) p.grow += stage(d, i);
      });
      if (f.npc) befriend(d, ...f.npc);
      ev("kejadian");
      break;
    }
    case "skip": {
      if (!(op.to > cur && op.to < cur + 2200)) return no("Waktunya sudah lewat");
      const label = text(op.label, 16);
      if (d.ready && !d.ready.ids.includes(op.by)) d.ready.ids.push(op.by);
      else d.ready = { to: op.to, label, ids: [op.by] };
      if (!human || Object.values(d.members).every((m) => m.bot || d.ready.ids.includes(m.id))) jump();
      break;
    }
    case "unready":
      d.ready = null;
      break;
    /* Dunia berhenti saat tidak ada orang; pemain pertama yang datang melanjutkan jamnya. */
    case "clock":
      if (now - d.clock.at > 4e4) d.clock = { min: d.clock.min, at: now };
      break;
    case "rain":
      d.rain = !!op.on;
      break;
    case "flag":
      if (["lihat_dapur", "lihat_kamar"].includes(op.flag)) {
        if (!d.mission.flags[op.flag]) ev(op.flag);
      } else if (op.flag === "bangku") {
        feel(me, { happiness: 8 });
        ev("bangku");
      } else if (op.flag === "lentera") {
        if (hour < 18 && hour > 4) return no("Lentera dilepas setelah pukul 18.00");
        d.rel += 5;
        feel(me, { happiness: 12 });
        remember("lentera", "Lentera pertama di Alun-alun");
        ev("lentera");
      } else return no("");
      break;
    case "sari": {
      if (op.stage === "kenal" && d.sari === "baru") {
        d.sari = "kenal";
        befriend(d, "sari", 5);
        npcOf(d, "sari").talk = day;
        ev("sapa_sari");
        ev("ngobrol");
      } else if (op.stage === "antar" && d.sari === "kenal") {
        d.sari = "antar";
        me.inv.keranjang = 1;
      } else if (op.stage === "terkirim" && d.sari === "antar") {
        d.sari = "terkirim";
        for (const m of Object.values(d.members)) delete m.inv.keranjang;
        me.coins += 5e4;
        tx(5e4, "Mengantar mangga");
        befriend(d, "nina", 5);
      } else if (op.stage === "selesai" && d.sari === "terkirim") {
        d.sari = "selesai";
        for (const m of Object.values(d.members)) if (!m.recipes.includes("puding")) m.recipes.push("puding");
        me.inv.mangga = (me.inv.mangga ?? 0) + 2;
        me.xp += 30;
        befriend(d, "sari", 20);
        remember("sari", "Resep rahasia dari Bu Sari");
      } else if (op.stage === "baru") {
        if (!d.mission.flags.mangga1) {
          d.mission.flags.mangga1 = 1;
          me.inv.mangga = (me.inv.mangga ?? 0) + 2;
        }
      } else return no("");
      break;
    }
    case "petAdopt": {
      if (d.pet) return no("Kalian sudah memiliki hewan peliharaan");
      const p = PET_MAP[op.kind];
      if (!p) return no("Jenis hewan tidak dikenal");
      const name = text(op.name, 16) || p.name.split(" ")[0];
      if (!pay(p.price, `Adopsi ${p.name}`)) return no("Uangmu belum cukup");
      d.pet = { kind: p.id, name, hunger: 82, hygiene: 85, happy: 88, at: cur };
      d.rel += 10;
      feel(me, { happiness: 14 });
      remember("pet", `Mengadopsi ${name}`);
      ev("pet_adopsi");
      break;
    }
    case "petCare": {
      const pet = d.pet;
      if (!pet) return no("Belum ada hewan peliharaan");
      const a = PET_ACTIONS.find((x) => x.id === op.action);
      if (!a) return no("Tindakan tidak dikenal");
      if (a.cost && !pay(a.cost, `${a.label} ${pet.name}`)) return no("Uangmu belum cukup");
      pet.hunger = clamp(pet.hunger + a.hunger, FLOOR, 100);
      pet.hygiene = clamp(pet.hygiene + a.hygiene, FLOOR, 100);
      pet.happy = clamp(pet.happy + a.happy, FLOOR, 100);
      pet.at = cur;
      me.xp += 6;
      feel(me, { happiness: 6 });
      ev("pet_rawat");
      break;
    }
    case "childWelcome": {
      if (d.child) return no("Buah hati sudah hadir di rumah");
      const name = text(op.name, 18) || "Bintang";
      const gender = op.gender === "P" ? "P" : "L";
      d.child = { name, gender, stage: 0, dev: 0, hunger: 80, energy: 85, hygiene: 85, happy: 88, daycare: false };
      d.rel += 25;
      me.xp += 40;
      feel(me, { happiness: 20 });
      remember("anak0", `Menyambut ${name} ke dunia`);
      ev("anak_hadir");
      break;
    }
    case "childCare": {
      const ch = d.child;
      if (!ch) return no("Buah hati belum hadir");
      if (ch.daycare) return no("Jemput buah hati dari Daycare dulu");
      const st = CHILD_STAGES[ch.stage];
      if (!st || !st.actions.includes(op.action)) return no("Belum tersedia di tahap ini");
      const act = CHILD_ACTIONS[op.action];
      if (ch.careBy && ch.careBy !== op.by && now - (ch.careAt ?? 0) < 4e3) return no("Sedang dirawat oleh pasangan");
      ch.careBy = op.by;
      ch.careAt = now;
      ch.hunger = clamp(ch.hunger + act.hunger, FLOOR, 100);
      ch.energy = clamp(ch.energy + act.energy, FLOOR, 100);
      ch.hygiene = clamp(ch.hygiene + act.hygiene, FLOOR, 100);
      ch.happy = clamp(ch.happy + act.happy, FLOOR, 100);
      ch.dev += act.dev;
      if (ch.stage < CHILD_STAGES.length - 1 && ch.dev >= st.needDev) {
        ch.dev -= st.needDev;
        ch.stage++;
        remember(`anak_st_${ch.stage}`, `${ch.name} tumbuh ke tahap ${CHILD_STAGES[ch.stage].name}`);
      }
      d.rel += act.rel + (near ? 2 : 0);
      me.xp += 10;
      feel(me, { happiness: 8 });
      ev("anak_rawat");
      if (op.action === "milk") ev("anak_susu");
      if (op.action === "story") ev("anak_dongeng");
      if (op.action === "walk") ev("anak_jalan");
      if (op.action === "school") ev("anak_sekolah");
      break;
    }
    case "childDaycare": {
      const ch = d.child;
      if (!ch) return no("Buah hati belum hadir");
      ch.daycare = !!op.on;
      if (ch.daycare) {
        ch.happy = clamp(ch.happy + 5, FLOOR, 100);
        ev("daycare");
      }
      break;
    }
    case "bizStart": {
      if (d.biz) return no("Kalian sudah memiliki usaha keluarga");
      const b = BIZ_MAP[op.kind];
      if (!b) return no("Jenis usaha tidak dikenal");
      const name = text(op.name, 24) || b.name;
      if (!pay(b.capital, `Modal ${name}`)) return no("Uangmu belum cukup");
      d.biz = { kind: b.id, name, level: 1, sales: 0, openAt: 0 };
      d.rel += 15;
      me.xp += 35;
      remember("biz0", `Membuka ${name}`);
      ev("biz_buka");
      break;
    }
    case "bizRun": {
      const biz = d.biz;
      if (!biz) return no("Belum ada usaha keluarga");
      if (me.needs.energy < 16) return no("Kamu terlalu lelah untuk membuka toko");
      const earn = BIZ_EARN(biz.kind, biz.level);
      biz.sales++;
      biz.openAt = cur;
      me.coins += earn;
      tx(earn, `Hasil ${biz.name}`);
      feel(me, { energy: -10, happiness: 8 });
      me.xp += 20;
      d.rel += near ? 6 : 3;
      ev("biz_jual");
      break;
    }
    case "bizUpgrade": {
      const biz = d.biz;
      if (!biz) return no("Belum ada usaha keluarga");
      if (biz.level >= 5) return no("Usaha sudah di level tertinggi");
      const cost = BIZ_UPGRADE_COST(biz.level);
      if (!pay(cost, `Upgrade ${biz.name}`)) return no("Uangmu belum cukup");
      biz.level++;
      d.rel += 12;
      me.xp += 30;
      remember(`biz_lv_${biz.level}`, `${biz.name} naik ke Level ${biz.level}`);
      ev("biz_upgrade");
      break;
    }
    case "houseUpgrade": {
      const curTier = d.houseTier ?? 0;
      const next = HOUSE_TIERS[curTier + 1];
      if (!next) return no("Rumah sudah di tahap tertinggi");
      if (!pay(next.cost, `Upgrade: ${next.name}`)) return no("Uangmu belum cukup");
      d.houseTier = next.tier;
      d.rel += 25;
      me.xp += 50;
      feel(me, { happiness: 18 });
      remember(`house_${next.tier}`, `Rumah meningkat: ${next.name}`);
      ev("rumah_upgrade");
      if (next.tier >= 4) ev("rumah_impian");
      break;
    }
    case "v2Patch": {
      if (op.clearToEmptyHouse || op.clearHistory || "setCoins" in op || "setFamilyCoins" in op) {
        return no("Operasi reset atau timpa saldo dinonaktifkan demi keamanan data dunia bersama.");
      }
      const reason = text(op.reason || "Aktivitas cerita", 60);
      if (typeof op.familyCoinsDelta === "number" && Number.isFinite(op.familyCoinsDelta) && op.familyCoinsDelta !== 0) {
        const delta = Math.round(op.familyCoinsDelta);
        if (d.family.coins + delta < 0) return no("Uang Bersama belum cukup");
        d.family.coins = Math.max(0, d.family.coins + delta);
        tx(delta, reason, true);
      }
      if (typeof op.coinsDelta === "number" && Number.isFinite(op.coinsDelta) && op.coinsDelta !== 0) {
        const delta = Math.round(op.coinsDelta);
        if (me.coins + delta < 0) return no("Uang pribadi belum cukup");
        me.coins = Math.max(0, me.coins + delta);
        tx(delta, reason);
      }
      if (Array.isArray(op.placeList)) {
        for (const f of op.placeList) {
          if (!f || !FURNITURE[f.type]) continue;
          if (d.furniture.some((x) => x.id === f.id)) continue;
          d.furniture.push({ id: text(f.id, 32), type: f.type, x: num(f.x, -8, 8), z: num(f.z, -8, 8), rot: (f.rot || 0) & 3 });
        }
      }
      if (op.setYard === "kebun" || op.setYard === "taman") {
        const presets = op.setYard === "kebun"
          ? [["bibit_wortel", 320], ["bibit_tomat", 240], ["bibit_wortel", 180]]
          : [["bibit_matahari", 320], ["bibit_lavender", 240], ["bibit_matahari", 200], ["bibit_lavender", 180]];
        let pi = 0;
        for (let i = 0; i < d.garden.length && pi < presets.length; i++) {
          if (!d.garden[i]?.seed) {
            d.garden[i] = { seed: presets[pi][0], grow: presets[pi][1], at: cur, wet: 1 };
            pi++;
          }
        }
      }
      if (op.needs) feel(me, op.needs);
      break;
    }
    case "v2State": {
      const prevV2 = d.v2 ?? makeV2State();
      const p = op.patch && typeof op.patch === "object" ? op.patch : {};
      const completed = Array.isArray(p.completedSceneIds)
        ? [...new Set([...(prevV2.completedSceneIds ?? []), ...p.completedSceneIds.filter((x) => typeof x === "string")])]
        : prevV2.completedSceneIds ?? [];
      const flags = p.flags && typeof p.flags === "object" ? { ...(prevV2.flags ?? {}), ...p.flags } : prevV2.flags ?? {};
      const emotions = p.emotions && typeof p.emotions === "object"
        ? {
            suami: { ...(prevV2.emotions?.suami ?? { lelah: 20, kesal: 0, rindu: 10, percaya: 60 }), ...(p.emotions.suami ?? {}) },
            istri: { ...(prevV2.emotions?.istri ?? { lelah: 20, kesal: 0, rindu: 10, percaya: 60 }), ...(p.emotions.istri ?? {}) }
          }
        : prevV2.emotions ?? makeV2State().emotions;
      const waMessages = Array.isArray(p.waMessages) ? p.waMessages.slice(-30) : prevV2.waMessages ?? [];
      const house = p.house && typeof p.house === "object"
        ? { ...(prevV2.house ?? makeV2State().house), ...p.house, furnitureOwned: [...new Set([...(prevV2.house?.furnitureOwned ?? []), ...(Array.isArray(p.house.furnitureOwned) ? p.house.furnitureOwned : [])])] }
        : prevV2.house ?? makeV2State().house;
      const nextChapter = typeof p.chapter === "number" && Number.isFinite(p.chapter) ? clamp(Math.round(p.chapter), 1, 12) : prevV2.chapter ?? 1;
      const nextSeason = typeof p.season === "number" && Number.isFinite(p.season) ? clamp(Math.round(p.season), 1, 2) : prevV2.season ?? (nextChapter >= 7 ? 2 : 1);
      d.v2 = {
        ...prevV2,
        ...(typeof p.loveCoins === "number" && Number.isFinite(p.loveCoins) ? { loveCoins: Math.max(0, Math.round(p.loveCoins)) } : {}),
        ...(typeof p.phase === "string" ? { phase: text(p.phase, 16) } : {}),
        ...(Array.isArray(p.missions) ? { missions: p.missions.slice(0, 24) } : {}),
        ...(p.piggyBank && typeof p.piggyBank === "object" ? { piggyBank: { ...(prevV2.piggyBank ?? { pangandaran: 0, ps5: 0 }), ...p.piggyBank } } : {}),
        ...(p.npcRelations && typeof p.npcRelations === "object" ? { npcRelations: { ...(prevV2.npcRelations ?? {}), ...p.npcRelations } } : {}),
        ...(Array.isArray(p.furnitureProposals) ? { furnitureProposals: p.furnitureProposals.slice(0, 12) } : {}),
        ...(typeof p.season1Completed === "boolean" ? { season1Completed: p.season1Completed } : {}),
        ...(typeof p.season2Completed === "boolean" ? { season2Completed: p.season2Completed } : {}),
        schemaVersion: 2,
        season: nextSeason,
        chapter: nextChapter,
        completedSceneIds: completed,
        flags,
        emotions,
        waMessages,
        house
      };
      if (typeof op.setClockMin === "number" && Number.isFinite(op.setClockMin)) {
        const target = Math.max(cur, Math.round(op.setClockMin));
        d.clock = { min: target, at: now };
        d.daily = { day: dayOf(target), n: dayOf(target) === d.daily.day ? d.daily.n : {} };
      } else if (typeof p.day === "number" && Number.isFinite(p.day) && p.day > dayOf(cur)) {
        const nextMin = (Math.round(p.day) - 1) * 1440 + 300;
        d.clock = { min: nextMin, at: now };
        d.daily = { day: dayOf(nextMin), n: {} };
      }
      d.v2.day = dayOf(d.clock.min);
      d.v2.phase = typeof p.phase === "string" ? text(p.phase, 16) : phaseOfHour(d.clock.min);
      d.mission = { ...(d.mission ?? { ch: 1, step: 0, flags: {}, done: false }), ch: nextChapter };
      break;
    }
  }
  if (d.tx.length > 60) d.tx = d.tx.slice(-60);
  d.seq = prev.seq + 1;
  return { doc: d };
};
export {
  FLOOR,
  LOCK_MS,
  chapterDone,
  curMin,
  dayOf,
  lockedBy,
  makeDoc,
  makeV2State,
  migrate,
  nextQuest,
  phaseOfHour,
  playerLevel,
  redact,
  reduce,
  relLevel
};
