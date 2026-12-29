# REST API Inventaris Sekolah

# Deskripsi
Project ini merupakan REST API sederhana untuk mengelola data inventaris barang sekolah menggunakan Node.js dan Express.js.

Data barang disimpan sementara menggunakan Array of Objects (tanpa database).

# Teknologi
- Node.js
- Express.js
- Nodemon

# Instalasi

Jalankan perintah berikut:

```bash
npm install
```

# Menjalankan Server

Mode pengembangan:

```bash
npm run dev
```

Mode biasa:

```bash
npm start
```

Server berjalan di:

```text
http://localhost:3000
```

# Daftar Endpoint

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/` | Halaman utama |
| GET | `/health` | Memeriksa kondisi server |
| GET | `/assets` | Menampilkan semua barang |
| GET | `/assets/:id` | Menampilkan barang berdasarkan ID |
| POST | `/assets` | Menambahkan barang |
| PATCH | `/assets/:id` | Mengubah data barang |
| DELETE | `/assets/:id` | Menghapus barang |

# Filter Data

Menampilkan barang berdasarkan kategori:

```text
GET /assets?category=Elektronik
```

Menampilkan barang berdasarkan kondisi:

```text
GET /assets?condition=Baik
```

# Struktur Data Barang

Setiap barang memiliki properti:

- `id`: ID barang
- `name`: Nama barang
- `category`: Kategori barang
- `price`: Harga barang
- `stock`: Jumlah stok
- `condition`: Kondisi barang

# Fitur
- Menampilkan seluruh barang.
- Menampilkan barang berdasarkan ID.
- Filter berdasarkan kategori dan kondisi.
- Menambahkan barang.
- Mengubah data barang.
- Menghapus barang.
- Validasi input.
- Middleware logging.
- Penanganan endpoint tidak ditemukan.

# Catatan
Data disimpan di dalam Array sehingga akan kembali ke data awal ketika server dimulai ulang. Project ini belum menggunakan database.