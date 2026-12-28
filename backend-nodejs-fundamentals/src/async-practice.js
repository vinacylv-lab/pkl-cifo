function prosesPertama() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Proses pertama selesai");
        }, 1000);
    });
}

function prosesKedua() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Proses kedua selesai");
        }, 1500);
    });
}

function prosesKetiga() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Proses ketiga gagal");
        }, 1000);
    });
}

console.log("===== MENGGUNAKAN THEN DAN CATCH =====");

prosesPertama()
    .then((hasil) => {
        console.log(hasil);
        return prosesKedua();
    })
    .then((hasil) => {
        console.log(hasil);
        return prosesKetiga();
    })
    .then((hasil) => {
        console.log(hasil);
    })
    .catch((error) => {
        console.log("Terjadi kesalahan:", error);
    });

async function jalankanAsync() {
    console.log("\n===== MENGGUNAKAN ASYNC DAN AWAIT =====");

    try {
        const hasil1 = await prosesPertama();
        console.log(hasil1);

        const hasil2 = await prosesKedua();
        console.log(hasil2);

        const hasil3 = await prosesKetiga();
        console.log(hasil3);

    } catch (error) {
        console.log("Terjadi kesalahan:", error);
    }
}

function tanpaMenunggu() {
    console.log("\n===== TANPA MENUNGGU =====");

    console.log("Proses dimulai");

    prosesPertama().then((hasil) => {
        console.log(hasil);
    });

    console.log("Proses berikutnya langsung dijalankan");
}

async function denganMenunggu() {
    console.log("\n===== MENGGUNAKAN AWAIT =====");

    console.log("Proses dimulai");

    const hasil = await prosesPertama();
    console.log(hasil);

    console.log("Proses berikutnya dijalankan");
}

function ambilDataInventaris() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const barang = [
                {
                    id: 1,
                    nama: "Laptop",
                    harga: 7500000
                },
                {
                    id: 2,
                    nama: "Proyektor",
                    harga: 4500000
                },
                {
                    id: 3,
                    nama: "Meja",
                    harga: 800000
                }
            ];

            resolve(barang);
        }, 2000);
    });
}

async function tampilkanInventaris() {
    console.log("\n===== DATA INVENTARIS =====");
    console.log("Sedang mengambil data inventaris...");

    try {
        const data = await ambilDataInventaris();

        console.log("Data inventaris berhasil diambil:");
        console.log(data);

    } catch (error) {
        console.log("Gagal mengambil data:", error);
    }
}

async function main() {
    await jalankanAsync();
    tanpaMenunggu();
    await denganMenunggu();
    await tampilkanInventaris();
}

main();
