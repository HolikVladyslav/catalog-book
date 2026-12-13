const { readBooks } = require("./books");

//пошук книг
function searchBooks(request, response) {
    const query = (request.query.query || "").toLowerCase().trim();
    const books = readBooks();

    const result = books.filter(function(book) {
        return book.title.toLowerCase().includes(query);
    });

    response.json(result);
}

module.exports = { searchBooks };