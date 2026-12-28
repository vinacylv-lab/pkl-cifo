const http = require("http");
const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "../data/assets.json");

async function bacaInventaris() {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
}

async function simpanInventaris(inventaris) {
    await fs.writeFile(
        filePath,
        JSON.stringify(inventaris, null, 4)
    );
}

function kirimResponse(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(data));
}

function bacaRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", (chunk) => {
            body += chunk;

            if (body.length > 1000000) {
                reject(new Error("Request body terlalu besar"));
                req.destroy();
            }
        });

        req.on("end", () => {
            try {
                const data = JSON.parse(body);
                resolve(data);
            } catch (error) {
                reject(new Error("Format JSON tidak valid"));
            }
        });

        req.on("error", (error) => {
            reject(error);
        });
    });
}

function validasiBarang(data) {
    const fieldWajib = [
        "name",
        "category",
        "price",
        "stock",
        "condition"
    ];

    for (const field of fieldWajib) {
        if (
            data[field] === undefined ||
            data[field] === null ||
            data[field] === ""
        ) {
            return `Field ${field} wajib diisi`;
        }
    }

    if (
        typeof data.name !== "string" ||
        typeof data.category !== "string" ||
        typeof data.condition !== "string" ||
        data.name.trim() === "" ||
        data.category.trim() === "" ||
        data.condition.trim() === ""
    ) {
        return "Nama, kategori, dan kondisi harus berupa teks";
    }

    if (
        typeof data.price !== "number" ||
        !Number.isFinite(data.price) ||
        data.price < 0
    ) {
        return "Harga harus berupa angka dan tidak boleh negatif";
    }

    if (
        typeof data.stock !== "number" ||
        !Number.isInteger(data.stock) ||
        data.stock < 0
    ) {
        return "Stok harus berupa bilangan bulat dan tidak boleh negatif";
    }

    return null;
}

const server = http.createServer(async (req, res) => {
    try {
        const url = new URL(req.url, `http://${req.headers.host}`);
        const method = req.method;
        const pathname = url.pathname;

        let inventaris = await bacaInventaris();

        if (method === "GET" && pathname === "/") {
            return kirimResponse(res, 200, {
                message: "API Inventaris berhasil dijalankan"
            });
        }

        if (method === "GET" && pathname === "/assets") {
            const category = url.searchParams.get("category");

            if (category) {
                const hasilFilter = inventaris.filter((barang) =>
                    barang.category.toLowerCase() === category.toLowerCase()
                );

                return kirimResponse(res, 200, hasilFilter);
            }

            return kirimResponse(res, 200, inventaris);
        }

        if (method === "POST" && pathname === "/assets") {
            const dataBaru = await bacaRequestBody(req);

            const errorValidasi = validasiBarang(dataBaru);

            if (errorValidasi) {
                return kirimResponse(res, 400, {
                    message: errorValidasi
                });
            }

            const idBaru = inventaris.length > 0
                ? Math.max(...inventaris.map((barang) => barang.id)) + 1
                : 1;

            const barangBaru = {
                id: idBaru,
                name: dataBaru.name.trim(),
                category: dataBaru.category.trim(),
                price: dataBaru.price,
                stock: dataBaru.stock,
                condition: dataBaru.condition.trim()
            };

            inventaris.push(barangBaru);

            await simpanInventaris(inventaris);

            return kirimResponse(res, 201, {
                message: "Barang berhasil ditambahkan",
                data: barangBaru
            });
        }

        const bagianURL = pathname.split("/");

        if (
            bagianURL.length === 3 &&
            bagianURL[1] === "assets" &&
            bagianURL[2] !== ""
        ) {
            const id = Number(bagianURL[2]);

            if (!Number.isInteger(id) || id <= 0) {
                return kirimResponse(res, 400, {
                    message: "ID harus berupa angka positif"
                });
            }

            const index = inventaris.findIndex(
                (barang) => barang.id === id
            );

            if (method === "GET") {
                if (index === -1) {
                    return kirimResponse(res, 404, {
                        message: "Barang tidak ditemukan"
                    });
                }

                return kirimResponse(res, 200, inventaris[index]);
            }

            if (method === "PATCH") {
                if (index === -1) {
                    return kirimResponse(res, 404, {
                        message: "Barang tidak ditemukan"
                    });
                }

                const dataUpdate = await bacaRequestBody(req);

                const fieldBolehDiubah = [
                    "name",
                    "category",
                    "price",
                    "stock",
                    "condition"
                ];

                const fieldDikirim = Object.keys(dataUpdate);

                if (
                    fieldDikirim.length === 0 ||
                    fieldDikirim.some(
                        (field) => !fieldBolehDiubah.includes(field)
                    )
                ) {
                    return kirimResponse(res, 400, {
                        message: "Data perubahan tidak valid"
                    });
                }

                const barangUpdate = {
                    ...inventaris[index],
                    ...dataUpdate
                };

                const errorValidasi = validasiBarang(barangUpdate);

                if (errorValidasi) {
                    return kirimResponse(res, 400, {
                        message: errorValidasi
                    });
                }

                barangUpdate.name = barangUpdate.name.trim();
                barangUpdate.category = barangUpdate.category.trim();
                barangUpdate.condition = barangUpdate.condition.trim();

                inventaris[index] = barangUpdate;

                await simpanInventaris(inventaris);

                return kirimResponse(res, 200, {
                    message: "Barang berhasil diperbarui",
                    data: barangUpdate
                });
            }

            if (method === "DELETE") {
                if (index === -1) {
                    return kirimResponse(res, 404, {
                        message: "Barang tidak ditemukan"
                    });
                }

                const barangDihapus = inventaris[index];

                inventaris.splice(index, 1);

                await simpanInventaris(inventaris);

                return kirimResponse(res, 200, {
                    message: "Barang berhasil dihapus",
                    data: barangDihapus
                });
            }
        }

        return kirimResponse(res, 404, {
            message: "Endpoint tidak ditemukan"
        });

    } catch (error) {
        if (error.message === "Format JSON tidak valid") {
            return kirimResponse(res, 400, {
                message: error.message
            });
        }

        return kirimResponse(res, 500, {
            message: "Terjadi kesalahan pada server",
            error: error.message
        });
    }
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server API berjalan di http://localhost:${PORT}`);
});
