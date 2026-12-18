const books = [
    {
        title: "Pemrograman JavaScript",
        author: "Andi",
        year: 2022,
        available: true
    },
    {
        title: "Belajar PHP",
        author: "Budi",
        year: 2019,
        available: false
    },
    {
        title: "Dasar HTML dan CSS",
        author: "Caca",
        year: 2023,
        available: true
    },
    {
        title: "Belajar MySQL",
        author: "Dina",
        year: 2021,
        available: false
    }
];

// 1. Menampilkan seluruh buku
console.log("DAFTAR SELURUH BUKU");

for (let i = 0; i < books.length; i++) {
    console.log(books[i].title);
    console.log("Penulis : " + books[i].author);
    console.log("Tahun : " + books[i].year);
    console.log("Status : " + (books[i].available ? "Tersedia" : "Dipinjam"));
    console.log("");
}

// 2. Menampilkan buku yang tersedia
console.log("BUKU YANG TERSEDIA");

for (let i = 0; i < books.length; i++) {
    if (books[i].available == true) {
        console.log(books[i].title);
    }
}

// 3. Menghitung jumlah seluruh buku
console.log("Jumlah Buku : " + books.length);

// 4. Menghitung buku yang sedang dipinjam
let jumlahDipinjam = 0;

for (let i = 0; i < books.length; i++) {
    if (books[i].available == false) {
        jumlahDipinjam++;
    }
}

console.log("Jumlah Buku Dipinjam : " + jumlahDipinjam);

// 5. Menampilkan buku terbit setelah tahun 2020
console.log("BUKU TERBIT SETELAH 2020");

for (let i = 0; i < books.length; i++) {
    if (books[i].year > 2020) {
        console.log(books[i].title + " - " + books[i].year);
    }
}