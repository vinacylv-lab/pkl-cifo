const barang1 = {
    nama: "Laptop",
    kode: "BR001",
    kategori: "Elektronik",
    harga: 7500000,
    kondisi: "Baik"
};

const barang2 = {
    nama: "Proyektor",
    kode: "BR002",
    kategori: "Elektronik",
    harga: 4500000,
    kondisi: "Baik"
};

const barang3 = {
    nama: "Meja",
    kode: "BR003",
    kategori: "Furniture",
    harga: 1500000,
    kondisi: "Rusak"
};

let namaSekolah = "SMK Negeri Compreng";
let jumlahBarang = 3;
let inventarisAktif = true;

const daftarBarang = [barang1, barang2, barang3];

console.log("===== TAHAP 1: VARIABEL DAN TIPE DATA =====");

daftarBarang.forEach((barang, index) => {
    console.log(`\nBarang ke-${index + 1}`);
    console.log(`Nama     : ${barang.nama}`);
    console.log(`Kode     : ${barang.kode}`);
    console.log(`Kategori : ${barang.kategori}`);
    console.log(`Harga    : Rp${barang.harga.toLocaleString("id-ID")}`);
    console.log(`Kondisi  : ${barang.kondisi}`);
});

const totalHarga = daftarBarang.reduce(
    (total, barang) => total + barang.harga,
    0
);

console.log("\n===== RINGKASAN =====");
console.log(`Nama sekolah   : ${namaSekolah}`);
console.log(`Jumlah barang  : ${jumlahBarang}`);
console.log(`Inventaris aktif: ${inventarisAktif}`);
console.log(`Total harga    : Rp${totalHarga.toLocaleString("id-ID")}`);