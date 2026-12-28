const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "../data/assets.json");

async function bacaDataInventaris() {
    try {
        const data = await fs.readFile(filePath, "utf-8");

        const inventaris = JSON.parse(data);

        console.log("===== SELURUH DATA INVENTARIS =====");
        console.log(inventaris);

        console.log("\n===== NAMA BARANG =====");

        inventaris.forEach((barang) => {
            console.log(barang.name);
        });

        return inventaris;

    } catch (error) {
        console.log("Terjadi kesalahan:", error.message);
        throw error;
    }
}

async function tambahDataInventaris() {
    try {
        const inventaris = await bacaDataInventaris();

        const barangBaru = {
            id: 4,
            name: "Komputer",
            category: "Elektronik",
            price: 6000000,
            stock: 3,
            condition: "Baik"
        };

        const sudahAda = inventaris.some(
            (barang) => barang.id === barangBaru.id
        );

        if (!sudahAda) {
            inventaris.push(barangBaru);

            await fs.writeFile(
                filePath,
                JSON.stringify(inventaris, null, 4)
            );

            console.log("\nBarang baru berhasil ditambahkan.");
        } else {
            console.log("\nBarang dengan ID tersebut sudah tersedia.");
        }

    } catch (error) {
        console.log("Gagal menambahkan data:", error.message);
    }
}

async function bacaUlangData() {
    try {
        const data = await fs.readFile(filePath, "utf-8");

        const inventaris = JSON.parse(data);

        console.log("\n===== DATA SETELAH DIPERBARUI =====");
        console.log(inventaris);

    } catch (error) {
        console.log("Gagal membaca ulang data:", error.message);
    }
}

async function main() {
    await tambahDataInventaris();
    await bacaUlangData();
}

main();
