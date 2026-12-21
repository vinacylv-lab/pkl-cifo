const assets = require("./assets");

console.log("========================================");
console.log("       MINI ASSET MANAGEMENT");
console.log("========================================");

assets.tampilkanBarang();

console.log("\n===== 1. TAMBAH BARANG =====");

const barangBaru = assets.tambahBarang(
    "Tablet",
    "Elektronik",
    3000000,
    4,
    "Baik"
);

console.log(barangBaru);

console.log("\n===== 2. CARI BARANG ID 1 =====");

console.log(assets.cariBarang(1));

console.log("\n===== 3. UBAH BARANG ID 1 =====");

assets.ubahBarang(1, {

    name: "Laptop ASUS",
    category: "Elektronik",
    price: 6000000,
    stock: 7,
    condition: "Baik"

});

console.log("\n===== 4. HAPUS BARANG ID 10 =====");

assets.hapusBarang(10);

console.log("\n===== 5. FILTER KATEGORI ELEKTRONIK =====");

console.log(assets.filterKategori("Elektronik"));

console.log("\n===== 6. FILTER KONDISI RUSAK =====");

console.log(assets.filterKondisi("Rusak"));

console.log("\n===== 7. TOTAL SELURUH STOK =====");

console.log(`Total stok: ${assets.totalStok()}`);

console.log("\n===== 8. TOTAL NILAI INVENTARIS =====");

console.log(
    `Total nilai: Rp${assets.totalNilai().toLocaleString("id-ID")}`
);

console.log("\n===== 9. STATISTIK KONDISI =====");

const statistik = assets.statistikKondisi();

console.log(`Barang baik : ${statistik.baik}`);
console.log(`Barang rusak: ${statistik.rusak}`);

console.log("\n===== DATA AKHIR INVENTARIS =====");

assets.tampilkanBarang();