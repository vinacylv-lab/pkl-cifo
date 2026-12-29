const express = require("express");
const app = express();
const PORT = 3000;

const assetRoutes = require("./routes/asset.routes");

app.use(express.json());

app.use((req, res, next) => {
    console.log("Waktu:", new Date().toLocaleString());
    console.log("Method:", req.method);
    console.log("URL:", req.originalUrl);
    console.log("----------------------------");

    next();
});

app.get("/", (req, res) => {
    res.send("Server Express berhasil dijalankan!");
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Server berjalan dengan baik"
    });
});

app.use("/assets", assetRoutes);

app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: "Endpoint tidak ditemukan"
    });
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
