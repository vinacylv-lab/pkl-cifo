let daftarBarang = [
    "Laptop",
    "Komputer",
    "Printer",
    "Proyektor",
    "Meja",
    "Kursi",
    "Papan Tulis",
    "Speaker",
    "Keyboard",
    "Mouse"
];

function tampilkanDaftar() {

    daftarBarang.forEach((nama, index) => {
        console.log(`${index + 1}. ${nama}`);
    });

}

console.log("===== TAHAP 3: ARRAY =====");

console.log("\nDaftar awal barang:");
tampilkanDaftar();

daftarBarang.push("Scanner");

console.log("\nSetelah menambahkan Scanner:");
tampilkanDaftar();

const indexHapus = 2;

daftarBarang.splice(indexHapus, 1);

console.log("\nSetelah menghapus barang index 2:");
tampilkanDaftar();

const namaDicari = "Proyektor";

const indexDitemukan = daftarBarang.findIndex(
    (nama) => nama.toLowerCase() === namaDicari.toLowerCase()
);

if (indexDitemukan !== -1) {

    console.log(`\n${namaDicari} ditemukan pada index ${indexDitemukan}.`);

} else {

    console.log(`\n${namaDicari} tidak ditemukan.`);

}

console.log(`Jumlah barang saat ini: ${daftarBarang.length}`);

const barangTerakhir = daftarBarang.pop();

console.log(`\nBarang yang dihapus: ${barangTerakhir}`);
console.log(`Jumlah barang setelah pop(): ${daftarBarang.length}`);