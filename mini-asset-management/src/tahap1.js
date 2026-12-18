const namaBarang1 = "Laptop";
const kodeBarang1 = "BRG001";
const kategoriBarang1 = "Elektronik";
const hargaBarang1 = 7500000;
const kondisiBarang1 = "Baik";
const tersedia1 = true;

const namaBarang2 = "Proyektor";
const kodeBarang2 = "BRG002";
const kategoriBarang2 = "Elektronik";
const hargaBarang2 = 4500000;
const kondisiBarang2 = "Baik";
const tersedia2 = true;

const namaBarang3 = "Meja";
const kodeBarang3 = "BRG003";
const kategoriBarang3 = "Furniture";
const hargaBarang3 = 1500000;
const kondisiBarang3 = "Rusak";
const tersedia3 = false;

console.log("==================================");
console.log("       MINI ASSET MANAGEMENT      ");
console.log("==================================");

console.log("\nDATA BARANG 1");
console.log(`Nama     : ${namaBarang1}`);
console.log(`Kode     : ${kodeBarang1}`);
console.log(`Kategori : ${kategoriBarang1}`);
console.log(`Harga    : Rp${hargaBarang1}`);
console.log(`Kondisi  : ${kondisiBarang1}`);
console.log(`Tersedia : ${tersedia1}`);

console.log("\nDATA BARANG 2");
console.log(`Nama     : ${namaBarang2}`);
console.log(`Kode     : ${kodeBarang2}`);
console.log(`Kategori : ${kategoriBarang2}`);
console.log(`Harga    : Rp${hargaBarang2}`);
console.log(`Kondisi  : ${kondisiBarang2}`);
console.log(`Tersedia : ${tersedia2}`);

console.log("\nDATA BARANG 3");
console.log(`Nama     : ${namaBarang3}`);
console.log(`Kode     : ${kodeBarang3}`);
console.log(`Kategori : ${kategoriBarang3}`);
console.log(`Harga    : Rp${hargaBarang3}`);
console.log(`Kondisi  : ${kondisiBarang3}`);
console.log(`Tersedia : ${tersedia3}`);

const totalHarga = hargaBarang1 + hargaBarang2 + hargaBarang3;

console.log("\n==================================");
console.log(`Total Harga Inventaris: Rp${totalHarga}`);
console.log("==================================");