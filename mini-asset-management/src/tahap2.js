const namaBarang1 = "Laptop";
const hargaBarang1 = 7500000;
const kondisiBarang1 = "Baik";

const namaBarang2 = "Proyektor";
const hargaBarang2 = 4500000;
const kondisiBarang2 = "Baik";

const namaBarang3 = "Meja";
const hargaBarang3 = 1500000;
const kondisiBarang3 = "Rusak";

console.log("====================================");
console.log("       MINI ASSET MANAGEMENT");
console.log("====================================");

for (let i = 1; i <= 3; i++) {
    let namaBarang;
    let hargaBarang;
    let kondisiBarang;

    switch (i) {
        case 1:
            namaBarang = namaBarang1;
            hargaBarang = hargaBarang1;
            kondisiBarang = kondisiBarang1;
            break;

        case 2:
            namaBarang = namaBarang2;
            hargaBarang = hargaBarang2;
            kondisiBarang = kondisiBarang2;
            break;

        case 3:
            namaBarang = namaBarang3;
            hargaBarang = hargaBarang3;
            kondisiBarang = kondisiBarang3;
            break;
    }

    let statusBarang;

    if (kondisiBarang === "Baik") {
        statusBarang = "Layak Digunakan";
    } else {
        statusBarang = "Perlu Perbaikan";
    }

    let kategoriHarga;

    if (hargaBarang < 2000000) {
        kategoriHarga = "Murah";
    } else if (hargaBarang <= 5000000) {
        kategoriHarga = "Sedang";
    } else {
        kategoriHarga = "Mahal";
    }

    console.log(`\nDATA BARANG ${i}`);
    console.log(`Nama           : ${namaBarang}`);
    console.log(`Harga          : Rp${hargaBarang}`);
    console.log(`Kondisi        : ${kondisiBarang}`);
    console.log(`Status         : ${statusBarang}`);
    console.log(`Kategori Harga : ${kategoriHarga}`);
}

console.log("\n====================================");
console.log("             MENU UTAMA");
console.log("====================================");
console.log("1. Lihat Total Harga Barang");
console.log("2. Lihat Informasi Inventaris");
console.log("0. Keluar");

let pilihanMenu = 1;

while (pilihanMenu !== 0) {

    switch (pilihanMenu) {

        case 1:
            console.log("\nMENU 1: TOTAL HARGA BARANG");

            const totalHarga =
                hargaBarang1 + hargaBarang2 + hargaBarang3;

            console.log(`Total Harga: Rp${totalHarga}`);
            break;

        case 2:
            console.log("\nMENU 2: INFORMASI INVENTARIS");
            console.log("Jumlah Barang: 3");
            console.log("Laptop, Proyektor, dan Meja");
            break;

        default:
            console.log("\nPilihan menu tidak tersedia.");
            break;
    }

    pilihanMenu = 0;
}

console.log("\nProgram selesai.");
