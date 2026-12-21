let inventaris = [
    {
        id: 1,
        name: "Laptop",
        category: "Elektronik",
        price: 5000000,
        stock: 5,
        condition: "Baik"
    },
    {
        id: 2,
        name: "Printer",
        category: "Elektronik",
        price: 2000000,
        stock: 2,
        condition: "Rusak"
    },
    {
        id: 3,
        name: "Meja",
        category: "Furniture",
        price: 1000000,
        stock: 10,
        condition: "Baik"
    }
];

function tampilkanBarang() {

    console.log("===== DAFTAR INVENTARIS =====");

    inventaris.forEach((barang) => {
        console.log(barang);
    });

}

function tambahBarang(id, name, category, price, stock, condition) {

    if (inventaris.some((barang) => barang.id === id)) {
        console.log("Gagal: ID sudah digunakan.");
        return null;
    }

    if (
        !Number.isInteger(id) ||
        id <= 0 ||
        typeof name !== "string" ||
        !name.trim() ||
        typeof category !== "string" ||
        !category.trim() ||
        !Number.isFinite(price) ||
        price <= 0 ||
        !Number.isInteger(stock) ||
        stock < 0 ||
        !["Baik", "Rusak"].includes(condition)
    ) {
        console.log("Gagal: data barang tidak valid.");
        return null;
    }

    const barangBaru = {
        id,
        name,
        category,
        price,
        stock,
        condition
    };

    inventaris.push(barangBaru);

    return barangBaru;

}

function cariBarang(id) {

    return inventaris.find(
        (barang) => barang.id === id
    ) || null;

}

function ubahBarang(id, dataBaru) {

    const barang = cariBarang(id);

    if (!barang) {
        return false;
    }

    const { name, category, price, stock, condition } = dataBaru;

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof category !== "string" ||
        !category.trim() ||
        !Number.isFinite(price) ||
        price <= 0 ||
        !Number.isInteger(stock) ||
        stock < 0 ||
        !["Baik", "Rusak"].includes(condition)
    ) {
        return false;
    }

    Object.assign(barang, {
        name,
        category,
        price,
        stock,
        condition
    });

    return true;

}

function hapusBarang(id) {

    const index = inventaris.findIndex(
        (barang) => barang.id === id
    );

    if (index === -1) {
        return false;
    }

    inventaris.splice(index, 1);

    return true;

}

tampilkanBarang();

console.log("\n===== TAMBAH BARANG =====");

console.log(
    tambahBarang(
        4,
        "Keyboard",
        "Aksesoris",
        200000,
        6,
        "Baik"
    )
);

console.log("\n===== CARI BARANG ID 2 =====");

console.log(cariBarang(2));

console.log("\n===== UBAH BARANG ID 1 =====");

console.log(
    ubahBarang(1, {
        name: "Laptop ASUS",
        category: "Elektronik",
        price: 6000000,
        stock: 8,
        condition: "Baik"
    })
);

console.log("\n===== HAPUS BARANG ID 3 =====");

console.log(hapusBarang(3));

console.log("\n===== DATA TERBARU =====");

tampilkanBarang();