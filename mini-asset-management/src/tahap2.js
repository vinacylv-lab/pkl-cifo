// TAHAP 2: CONDITIONAL DAN LOOPING

const daftarBarang = [
    { nama: "Laptop", harga: 7500000, kondisi: "Baik" },
    { nama: "Proyektor", harga: 4500000, kondisi: "Baik" },
    { nama: "Meja", harga: 1500000, kondisi: "Rusak" }
];

console.log("===== TAHAP 2: CONDITIONAL DAN LOOPING =====");

for (let i = 0; i < daftarBarang.length; i++) {

    const barang = daftarBarang[i];
    let statusBarang;

    if (barang.kondisi === "Baik") {
        statusBarang = "Layak digunakan";
    } else {
        statusBarang = "Perlu perbaikan";
    }

    let kategoriHarga;

    if (barang.harga < 2000000) {
        kategoriHarga = "Murah";
    } else if (barang.harga <= 5000000) {
        kategoriHarga = "Sedang";
    } else {
        kategoriHarga = "Mahal";
    }

    console.log(`\n${i + 1}. ${barang.nama}`);
    console.log(`Harga          : Rp${barang.harga.toLocaleString("id-ID")}`);
    console.log(`Kondisi        : ${barang.kondisi}`);
    console.log(`Status         : ${statusBarang}`);
    console.log(`Kategori harga : ${kategoriHarga}`);
}

console.log("\n===== MENU SEDERHANA =====");

const pilihanMenu = 1;
let ulang = true;

while (ulang) {

    switch (pilihanMenu) {

        case 1:
            console.log("Menu 1: Menampilkan daftar barang");

            daftarBarang.forEach((barang) => {
                console.log("- " + barang.nama);
            });
            break;

        case 2:
            console.log("Menu 2: Menghitung jumlah barang");
            console.log(`Jumlah barang: ${daftarBarang.length}`);
            break;

        case 0:
            console.log("Keluar dari menu.");
            break;

        default:
            console.log("Pilihan menu tidak tersedia.");
    }

    ulang = false;
}