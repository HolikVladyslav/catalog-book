const favoritesList = document.querySelector("#favoritesList");
const favoritesMessage = document.querySelector("#favoritesMessage");
const favoritesTable = document.querySelector("#favoritesTable");
const favoritesLink = document.querySelector("#favoritesLink");

//завантаження книг
async function loadFavorites() {
    favoritesList.textContent = "";
    favoritesMessage.textContent = "";
    favoritesTable.hidden = true;
    favoritesLink.hidden = true;
    try {
        const response = await fetch("/api/favorites");
        const books = await response.json();
        if (response.status === 401) {
            favoritesMessage.textContent = "Увійдіть в акаунт, щоб зберігати обрані книги";
            favoritesLink.textContent = "Увійти в акаунт";
            favoritesLink.href = "profile.html";
            favoritesLink.hidden = false;
            return;
        }
        if (!response.ok) {
            favoritesMessage.textContent = books.error;
            return;
        }
        if (books.length === 0) {
            favoritesMessage.textContent = "Ваш список обраного поки порожній";
            favoritesLink.textContent = "Обрати книгу";
            favoritesLink.href = "index.html";
            favoritesLink.hidden = false;
            return;
        }

        favoritesTable.hidden = false;

        for (const book of books) {
            const row = document.createElement("tr");
            const title = document.createElement("td");
            title.textContent = book.title;
            const author = document.createElement("td");
            author.textContent = book.author;
            const genres = document.createElement("td");
            genres.textContent = book.genres.join(", ");
            const actions = document.createElement("td");
            const button = document.createElement("button");
            button.textContent = "Видалити";
            button.className = "delete-button";
            button.addEventListener("click", function() {
                removeFavorite(book.id);
            });

            actions.append(button);
            row.append(title, author, genres, actions);
            favoritesList.append(row);
        }
    } catch (error) {
        favoritesMessage.textContent = "Не вдалося завантажити книги";
    }
}

//видалення книги
async function removeFavorite(id) {
    try {
        const response = await fetch("/api/favorites/" + id, {
            method: "DELETE"
        });
        const result = await response.json();

        if (!response.ok) {
            favoritesMessage.textContent = result.error;
            return;
        }
        loadFavorites();
    } catch (error) {
        favoritesMessage.textContent = "Не вдалося видалити книгу";
    }
}

loadFavorites();