const { readUsers, saveUsers } = require("../users");
const { readBooks } = require("./books");

// Отримання обраних книг
function getFavorites(request, response) {
    const users = readUsers();
    for (const user of users) {
        if (user.email === request.session.userEmail) {
            const favorites = user.favorites || [];
            const books = readBooks();
            const result = books.filter(function(book) {
                return favorites.includes(book.id);
            });
            return response.json(result);
        }
    }

    response.status(401).json({
        error: "Войдіть в аккаунт щоб додати книги до обраних"
    });
}

// Додавання книг до обраного
function addFavorite(request, response) {
    const id = Number(request.body.id);
    const users = readUsers();
    const books = readBooks();
    for (const user of users) {
        if (user.email === request.session.userEmail) {

            if (!books.some(book => book.id === id)) {
                return response.status(404).json({
                    error: "Книгу не знайдено"
                });
            }

            if (!user.favorites) {
                user.favorites = [];
            }

            if (!user.favorites.includes(id)) {
                user.favorites.push(id);
                saveUsers(users);
            }

            return response.json({
                message: "Книга в обраному"
            });
        }
    }
    response.status(401).json({
        error: "Войдіть в аккаунт щоб додати книги до обраних"
    });
}

// видалення книги з обраного
function deleteFavorite(request, response) {
    const id = Number(request.params.id);
    const users = readUsers();

    for (const user of users) {
        if (user.email === request.session.userEmail) {
            user.favorites = (user.favorites || []).filter(function(bookId) {
                return bookId !== id;
            });
            saveUsers(users);

            return response.json({
                message: "Книгу видалено"
            });
        }
    }
    response.status(401).json({
        error: "Увійдіть в акаунт"
    });
}


module.exports = { getFavorites, addFavorite, deleteFavorite };

