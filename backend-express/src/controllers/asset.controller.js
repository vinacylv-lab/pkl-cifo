const assets = require("../data/assets");

// GET - Menampilkan semua barang dan filter
const getAllAssets = (req, res) => {
    let result = assets;

    if (req.query.category) {
        result = result.filter(asset =>
            asset.category === req.query.category
        );
    }

    if (req.query.condition) {
        result = result.filter(asset =>
            asset.condition === req.query.condition
        );
    }

    res.status(200).json({
        status: "success",
        data: result
    });
};

// GET - Mencari barang berdasarkan ID
const getAssetById = (req, res) => {
    const id = Number(req.params.id);
    const asset = assets.find(item => item.id === id);

    if (!asset) {
        return res.status(404).json({
            status: "error",
            message: "Barang tidak ditemukan"
        });
    }

    res.status(200).json({
        status: "success",
        data: asset
    });
};

// POST - Menambahkan barang
const createAsset = (req, res) => {
    const newAsset = req.body;

    if (!newAsset || typeof newAsset !== "object" || Array.isArray(newAsset)) {
        return res.status(400).json({
            status: "error",
            message: "Data barang harus berupa object"
        });
    }

    const requiredFields = ["id", "name", "category", "price", "stock", "condition"];

    for (const field of requiredFields) {
        if (
            !Object.prototype.hasOwnProperty.call(newAsset, field) ||
            newAsset[field] === "" ||
            newAsset[field] === null ||
            newAsset[field] === undefined
        ) {
            return res.status(400).json({
                status: "error",
                message: `${field} wajib diisi`
            });
        }
    }

    if (!Number.isInteger(newAsset.id) || newAsset.id <= 0) {
        return res.status(400).json({
            status: "error",
            message: "ID harus berupa angka bulat positif"
        });
    }

    if (assets.some(asset => asset.id === newAsset.id)) {
        return res.status(400).json({
            status: "error",
            message: "ID barang sudah digunakan"
        });
    }

    if (typeof newAsset.name !== "string") {
        return res.status(400).json({
            status: "error",
            message: "Nama barang harus berupa string"
        });
    }

    if (typeof newAsset.category !== "string") {
        return res.status(400).json({
            status: "error",
            message: "Kategori harus berupa string"
        });
    }

    if (typeof newAsset.price !== "number" || !Number.isFinite(newAsset.price) || newAsset.price < 0) {
        return res.status(400).json({
            status: "error",
            message: "Harga harus berupa angka lebih dari atau sama dengan 0"
        });
    }

    if (!Number.isInteger(newAsset.stock) || newAsset.stock < 0) {
        return res.status(400).json({
            status: "error",
            message: "Stok harus berupa angka bulat lebih dari atau sama dengan 0"
        });
    }

    if (typeof newAsset.condition !== "string" || newAsset.condition.trim() === "") {
        return res.status(400).json({
            status: "error",
            message: "Kondisi barang wajib diisi"
        });
    }

    const asset = {
        id: newAsset.id,
        name: newAsset.name,
        category: newAsset.category,
        price: newAsset.price,
        stock: newAsset.stock,
        condition: newAsset.condition
    };

    assets.push(asset);

    res.status(201).json({
        status: "success",
        message: "Barang berhasil ditambahkan",
        data: asset
    });
};

// PATCH - Mengubah sebagian data barang
const updateAsset = (req, res) => {
    const id = Number(req.params.id);
    const asset = assets.find(item => item.id === id);

    if (!asset) {
        return res.status(404).json({
            status: "error",
            message: "Barang tidak ditemukan"
        });
    }

    const updatedData = req.body;

    if (!updatedData || typeof updatedData !== "object" || Array.isArray(updatedData) || Object.keys(updatedData).length === 0) {
        return res.status(400).json({
            status: "error",
            message: "Data perubahan tidak boleh kosong"
        });
    }

    if (Object.prototype.hasOwnProperty.call(updatedData, "id")) {
        return res.status(400).json({
            status: "error",
            message: "ID barang tidak boleh diubah"
        });
    }

    const allowedFields = ["name", "category", "price", "stock", "condition"];

    for (const field of Object.keys(updatedData)) {
        if (!allowedFields.includes(field)) {
            return res.status(400).json({
                status: "error",
                message: `Field ${field} tidak diizinkan`
            });
        }
    }

    if (Object.prototype.hasOwnProperty.call(updatedData, "name") &&
        (typeof updatedData.name !== "string" || updatedData.name.trim() === "")) {
        return res.status(400).json({
            status: "error",
            message: "Nama barang harus berupa string dan tidak boleh kosong"
        });
    }

    if (Object.prototype.hasOwnProperty.call(updatedData, "category") &&
        (typeof updatedData.category !== "string" || updatedData.category.trim() === "")) {
        return res.status(400).json({
            status: "error",
            message: "Kategori harus berupa string dan tidak boleh kosong"
        });
    }

    if (Object.prototype.hasOwnProperty.call(updatedData, "price") &&
        (typeof updatedData.price !== "number" || !Number.isFinite(updatedData.price) || updatedData.price < 0)) {
        return res.status(400).json({
            status: "error",
            message: "Harga harus berupa angka lebih dari atau sama dengan 0"
        });
    }

    if (Object.prototype.hasOwnProperty.call(updatedData, "stock") &&
        (!Number.isInteger(updatedData.stock) || updatedData.stock < 0)) {
        return res.status(400).json({
            status: "error",
            message: "Stok harus berupa angka bulat lebih dari atau sama dengan 0"
        });
    }

    if (Object.prototype.hasOwnProperty.call(updatedData, "condition") &&
        (typeof updatedData.condition !== "string" || updatedData.condition.trim() === "")) {
        return res.status(400).json({
            status: "error",
            message: "Kondisi barang wajib diisi"
        });
    }

    Object.assign(asset, updatedData);

    res.status(200).json({
        status: "success",
        message: "Data barang berhasil diperbarui",
        data: asset
    });
};

// DELETE - Menghapus barang
const deleteAsset = (req, res) => {
    const id = Number(req.params.id);
    const index = assets.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            status: "error",
            message: "Barang tidak ditemukan"
        });
    }

    const deletedAsset = assets.splice(index, 1);

    res.status(200).json({
        status: "success",
        message: "Barang berhasil dihapus",
        data: deletedAsset[0]
    });
};

module.exports = {
    getAllAssets,
    getAssetById,
    createAsset,
    updateAsset,
    deleteAsset
};
