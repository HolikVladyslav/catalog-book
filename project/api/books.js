const fs = require("fs");
const path = require("path");
const booksFile = path.join(__dirname, "..", "data", "books.json");

//читання книг
function readBooks() {
    const data = fs.readFileSync(booksFile, "utf8");
    return JSON.parse(data);
}

//отримання каталогу через апі
function getBooks(request, response) {
    const books = readBooks();
    response.json(books);
}

module.exports = { readBooks, getBooks };