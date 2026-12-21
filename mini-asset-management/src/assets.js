const inventaris = require("./data");

function tampilkanBarang() {

    console.log("\n===== DATA INVENTARIS =====");

    if (inventaris.length === 0) {
        console.log("Belum ada data barang.");
        return;
    }

    inventaris.forEach((barang) => {

        console.log("--------------------------------");

        console.log(`ID       : ${barang.id}`);
        console.log(`Nama     : ${barang.name}`);
        console.log(`Kategori : ${barang.category}`);
        console.log(`Harga    : Rp${barang.price.toLocaleString("id-ID")}`);
        console.log(`Stok     : ${barang.stock}`);
        console.log(`Kondisi  : ${barang.condition}`);

    });

}

function tambahBarang(name, category, price, stock, condition) {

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

        console.log("Input tidak valid.");
        return null;

    }

    const idBaru = inventaris.length > 0
        ? Math.max(...inventaris.map((barang) => barang.id)) + 1
        : 1;

    const barangBaru = {

        id: idBaru,
        name: name.trim(),
        category: category.trim(),
        price,
        stock,
        condition

    };

    inventaris.push(barangBaru);

    console.log("Barang berhasil ditambahkan.");

    return barangBaru;

}

function cariBarang(id) {

    const barang = inventaris.find(
        (item) => item.id === Number(id)
    );

    if (!barang) {

        console.log(`Barang dengan ID ${id} tidak ditemukan.`);
        return null;

    }

    return barang;

}

function ubahBarang(id, dataBaru) {

    const barang = cariBarang(id);

    if (!barang) {
        return false;
    }

    const {
        name,
        category,
        price,
        stock,
        condition
    } = dataBaru;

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

        console.log("Data perubahan tidak valid.");
        return false;

    }

    Object.assign(barang, {

        name: name.trim(),
        category: category.trim(),
        price,
        stock,
        condition

    });

    console.log("Data barang berhasil diubah.");

    return true;

}

function hapusBarang(id) {

    const index = inventaris.findIndex(
        (item) => item.id === Number(id)
    );

    if (index === -1) {

        console.log(`Barang dengan ID ${id} tidak ditemukan.`);
        return false;

    }

    const barangDihapus = inventaris.splice(index, 1)[0];

    console.log(`Barang "${barangDihapus.name}" berhasil dihapus.`);

    return true;

}

function filterKategori(kategori) {

    return inventaris.filter(
        (barang) =>
            barang.category.toLowerCase() === String(kategori).toLowerCase()
    );

}

function filterKondisi(kondisi) {

    return inventaris.filter(
        (barang) =>
            barang.condition.toLowerCase() === String(kondisi).toLowerCase()
    );

}

function totalStok() {

    return inventaris.reduce(
        (total, barang) => total + barang.stock,
        0
    );

}

function totalNilai() {

    return inventaris.reduce(
        (total, barang) => total + (barang.price * barang.stock),
        0
    );

}

function statistikKondisi() {

    return {

        baik: inventaris.filter(
            (barang) => barang.condition === "Baik"
        ).length,

        rusak: inventaris.filter(
            (barang) => barang.condition === "Rusak"
        ).length

    };

}

module.exports = {

    inventaris,
    tampilkanBarang,
    tambahBarang,
    cariBarang,
    ubahBarang,
    hapusBarang,
    filterKategori,
    filterKondisi,
    totalStok,
    totalNilai,
    statistikKondisi

};