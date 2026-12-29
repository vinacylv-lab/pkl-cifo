const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");

const rl = readline.createInterface({ input, output });

let daftarBarang = [
    { id: 1, name: "Laptop", category: "Elektronik", price: 7500000, stock: 5, condition: "Baik" },
    { id: 2, name: "Proyektor", category: "Elektronik", price: 4500000, stock: 3, condition: "Baik" },
    { id: 3, name: "Meja", category: "Furniture", price: 1500000, stock: 10, condition: "Rusak" },
    { id: 4, name: "Kursi", category: "Furniture", price: 500000, stock: 20, condition: "Baik" },
    { id: 5, name: "Printer", category: "Elektronik", price: 2500000, stock: 4, condition: "Baik" },
    { id: 6, name: "Keyboard", category: "Aksesoris", price: 300000, stock: 15, condition: "Baik" },
    { id: 7, name: "Mouse", category: "Aksesoris", price: 150000, stock: 12, condition: "Baik" },
    { id: 8, name: "Monitor", category: "Elektronik", price: 2000000, stock: 6, condition: "Rusak" },
    { id: 9, name: "Speaker", category: "Elektronik", price: 800000, stock: 8, condition: "Baik" },
    { id: 10, name: "Scanner", category: "Elektronik", price: 1800000, stock: 2, condition: "Baik" }
];

function tampilkanBarang(data = daftarBarang) {
    console.log("\n========== DAFTAR INVENTARIS ==========");

    if (data.length === 0) {
        console.log("Data barang tidak ditemukan.");
        return;
    }

    data.forEach(function(barang) {
        console.log(`\nID       : ${barang.id}`);
        console.log(`Nama     : ${barang.name}`);
        console.log(`Kategori : ${barang.category}`);
        console.log(`Harga    : Rp${barang.price.toLocaleString("id-ID")}`);
        console.log(`Stok     : ${barang.stock}`);
        console.log(`Kondisi  : ${barang.condition}`);
    });
}

function tambahBarang(name, category, price, stock, condition) {
    const idBaru = daftarBarang.length === 0
        ? 1
        : Math.max(...daftarBarang.map(barang => barang.id)) + 1;

    const barangBaru = {
        id: idBaru,
        name,
        category,
        price,
        stock,
        condition
    };

    daftarBarang.push(barangBaru);

    return barangBaru;
}

function cariBarang(id) {
    return daftarBarang.find(barang => barang.id === id);
}

function ubahBarang(id, dataBaru) {
    const barang = cariBarang(id);

    if (!barang) {
        return false;
    }

    Object.assign(barang, dataBaru);

    return true;
}

function hapusBarang(id) {
    const index = daftarBarang.findIndex(barang => barang.id === id);

    if (index === -1) {
        return false;
    }

    daftarBarang.splice(index, 1);

    return true;
}

function filterKategori(kategori) {
    return daftarBarang.filter(barang =>
        barang.category.toLowerCase() === kategori.toLowerCase()
    );
}

function filterKondisi(kondisi) {
    return daftarBarang.filter(barang =>
        barang.condition.toLowerCase() === kondisi.toLowerCase()
    );
}

function hitungTotalStok() {
    return daftarBarang.reduce((total, barang) =>
        total + barang.stock, 0
    );
}

function hitungTotalInventaris() {
    return daftarBarang.reduce((total, barang) =>
        total + (barang.price * barang.stock), 0
    );
}

function tampilkanStatistik() {
    const barangBaik = daftarBarang.filter(barang =>
        barang.condition === "Baik"
    ).length;

    const barangRusak = daftarBarang.filter(barang =>
        barang.condition === "Rusak"
    ).length;

    console.log("\n========== STATISTIK INVENTARIS ==========");
    console.log(`Jumlah jenis barang : ${daftarBarang.length}`);
    console.log(`Barang kondisi baik : ${barangBaik}`);
    console.log(`Barang kondisi rusak: ${barangRusak}`);
    console.log(`Total seluruh stok  : ${hitungTotalStok()}`);
    console.log(`Total nilai inventaris: Rp${hitungTotalInventaris().toLocaleString("id-ID")}`);
}

async function inputAngka(pesan) {
    const nilai = (await rl.question(pesan)).trim();

    if (nilai === "" || !Number.isFinite(Number(nilai))) {
        console.log("Input harus berupa angka yang valid.");
        return null;
    }

    return Number(nilai);
}

async function menuTambahBarang() {
    const name = (await rl.question("Nama barang: ")).trim();
    const category = (await rl.question("Kategori: ")).trim();
    const price = await inputAngka("Harga: ");
    const stock = await inputAngka("Stok: ");
    const condition = (await rl.question("Kondisi (Baik/Rusak): ")).trim();

    if (
        !name ||
        !category ||
        price === null ||
        stock === null ||
        price < 0 ||
        stock < 0 ||
        !["baik", "rusak"].includes(condition.toLowerCase())
    ) {
        console.log("Data tidak valid. Barang gagal ditambahkan.");
        return;
    }

    const barang = tambahBarang(
        name,
        category,
        price,
        stock,
        condition.charAt(0).toUpperCase() + condition.slice(1).toLowerCase()
    );

    console.log("Barang berhasil ditambahkan!");
    console.log(barang);
}

async function menuCariBarang() {
    const id = await inputAngka("Masukkan ID barang: ");

    if (id === null) return;

    const barang = cariBarang(id);

    if (barang) {
        tampilkanBarang([barang]);
    } else {
        console.log("Barang dengan ID tersebut tidak ditemukan.");
    }
}

async function menuUbahBarang() {
    const id = await inputAngka("Masukkan ID barang yang ingin diubah: ");

    if (id === null) return;

    const barang = cariBarang(id);

    if (!barang) {
        console.log("Barang tidak ditemukan.");
        return;
    }

    console.log("Kosongkan input jika tidak ingin mengubah data.");

    const name = (await rl.question(`Nama baru (${barang.name}): `)).trim();
    const category = (await rl.question(`Kategori baru (${barang.category}): `)).trim();
    const priceInput = (await rl.question(`Harga baru (${barang.price}): `)).trim();
    const stockInput = (await rl.question(`Stok baru (${barang.stock}): `)).trim();
    const condition = (await rl.question(`Kondisi baru (${barang.condition}): `)).trim();

    const dataBaru = {};

    if (name) dataBaru.name = name;
    if (category) dataBaru.category = category;

    if (priceInput) {
        const price = Number(priceInput);

        if (!Number.isFinite(price) || price < 0) {
            console.log("Harga tidak valid.");
            return;
        }

        dataBaru.price = price;
    }

    if (stockInput) {
        const stock = Number(stockInput);

        if (!Number.isInteger(stock) || stock < 0) {
            console.log("Stok tidak valid.");
            return;
        }

        dataBaru.stock = stock;
    }

    if (condition) {
        if (!["baik", "rusak"].includes(condition.toLowerCase())) {
            console.log("Kondisi harus Baik atau Rusak.");
            return;
        }

        dataBaru.condition = condition.charAt(0).toUpperCase() + condition.slice(1).toLowerCase();
    }

    ubahBarang(id, dataBaru);

    console.log("Data barang berhasil diubah!");
    tampilkanBarang([cariBarang(id)]);
}

async function menuHapusBarang() {
    const id = await inputAngka("Masukkan ID barang yang ingin dihapus: ");

    if (id === null) return;

    const barang = cariBarang(id);

    if (!barang) {
        console.log("Barang tidak ditemukan.");
        return;
    }

    const konfirmasi = (await rl.question(
        `Yakin ingin menghapus ${barang.name}? (y/n): `
    )).trim().toLowerCase();

    if (konfirmasi === "y") {
        hapusBarang(id);
        console.log("Barang berhasil dihapus.");
    } else {
        console.log("Penghapusan dibatalkan.");
    }
}

async function menuFilterKategori() {
    const kategori = (await rl.question("Masukkan kategori: ")).trim();

    if (!kategori) {
        console.log("Kategori tidak boleh kosong.");
        return;
    }

    tampilkanBarang(filterKategori(kategori));
}

async function menuFilterKondisi() {
    const kondisi = (await rl.question("Masukkan kondisi (Baik/Rusak): ")).trim();

    if (!["baik", "rusak"].includes(kondisi.toLowerCase())) {
        console.log("Kondisi tidak valid.");
        return;
    }

    const hasil = filterKondisi(
        kondisi.charAt(0).toUpperCase() + kondisi.slice(1).toLowerCase()
    );

    tampilkanBarang(hasil);
}

async function main() {
    let pilihan;

    console.log("======================================");
    console.log("       MINI ASSET MANAGEMENT");
    console.log("======================================");

    while (pilihan !== "0") {
        console.log("\n========== MENU UTAMA ==========");
        console.log("1. Tampilkan seluruh barang");
        console.log("2. Tambahkan barang");
        console.log("3. Cari barang berdasarkan ID");
        console.log("4. Ubah informasi barang");
        console.log("5. Hapus barang");
        console.log("6. Filter berdasarkan kategori");
        console.log("7. Filter berdasarkan kondisi");
        console.log("8. Hitung total seluruh stok");
        console.log("9. Hitung total nilai inventaris");
        console.log("10. Tampilkan statistik barang");
        console.log("0. Keluar");

        pilihan = (await rl.question("\nPilih menu: ")).trim();

        switch (pilihan) {
            case "1":
                tampilkanBarang();
                break;

            case "2":
                await menuTambahBarang();
                break;

            case "3":
                await menuCariBarang();
                break;

            case "4":
                await menuUbahBarang();
                break;

            case "5":
                await menuHapusBarang();
                break;

            case "6":
                await menuFilterKategori();
                break;

            case "7":
                await menuFilterKondisi();
                break;

            case "8":
                console.log(`Total seluruh stok: ${hitungTotalStok()}`);
                break;

            case "9":
                console.log(`Total nilai inventaris: Rp${hitungTotalInventaris().toLocaleString("id-ID")}`);
                break;

            case "10":
                tampilkanStatistik();
                break;

            case "0":
                console.log("Terima kasih. Program selesai.");
                break;

            default:
                console.log("Pilihan tidak tersedia. Silakan coba lagi.");
        }
    }

    rl.close();
}

main().catch(error => {
    console.error("Terjadi kesalahan:", error);
    rl.close();
});
