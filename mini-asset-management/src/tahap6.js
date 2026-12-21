const inventaris = [

    {
        id: 1,
        name: "Laptop",
        price: 5000000,
        stock: 5,
        condition: "Baik"
    },

    {
        id: 2,
        name: "Printer",
        price: 2000000,
        stock: 2,
        condition: "Rusak"
    },

    {
        id: 3,
        name: "Meja",
        price: 1000000,
        stock: 10,
        condition: "Baik"
    },

    {
        id: 4,
        name: "Kursi",
        price: 500000,
        stock: 0,
        condition: "Rusak"
    },

    {
        id: 5,
        name: "Proyektor",
        price: 3500000,
        stock: 3,
        condition: "Baik"
    }

];

console.log("===== FOREACH =====");

inventaris.forEach(function (barang) {

    console.log(`${barang.id}. ${barang.name}`);

});

console.log("\n===== MAP =====");

const namaBarang = inventaris.map((barang) => barang.name);

console.log(namaBarang);

console.log("\n===== FILTER BARANG RUSAK =====");

const barangRusak = inventaris.filter(
    (barang) => barang.condition === "Rusak"
);

console.log(barangRusak);

console.log("\n===== FIND BARANG ID 2 =====");

const hasilCari = inventaris.find(
    (barang) => barang.id === 2
);

console.log(hasilCari);

console.log("\n===== SOME STOK KOSONG =====");

const adaStokKosong = inventaris.some(
    (barang) => barang.stock === 0
);

console.log(`Apakah ada barang dengan stok 0? ${adaStokKosong}`);

console.log("\n===== REDUCE TOTAL NILAI INVENTARIS =====");

const totalNilai = inventaris.reduce(
    (total, barang) => {
        return total + (barang.price * barang.stock);
    },
    0
);

console.log(
    `Total nilai inventaris: Rp${totalNilai.toLocaleString("id-ID")}`
);

console.log("\n===== CALLBACK ARROW FUNCTION =====");

inventaris.forEach((barang) => {
    console.log(`Nama barang: ${barang.name}`);
});