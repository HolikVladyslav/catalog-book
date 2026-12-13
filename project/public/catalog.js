//завантаження каталогу
async function loadBooks(query = "") {
    const catalog = document.querySelector("#catalog");
    try {
        let url = "/api/books";
        if (query !== "") {
            url = "/api/search?query=" + encodeURIComponent(query);
        }
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Помилка завантаження");
        }
        const books = await response.json();
        catalog.textContent = "";
        for (const book of books) {
            const article = document.createElement("article");
            article.dataset.g = book.genres.join(" ");
            const image = document.createElement("img");
            image.src = book.image;
            const title = document.createElement("h2");
            title.textContent = book.title;
            const author = document.createElement("p");
            author.textContent = book.author;
            const button = document.createElement("button");
            button.textContent = "До обраного";
            button.addEventListener("click", function() {
                addToFavorites(book.id);
            });
            article.append(image, title, author, button);
            catalog.append(article);
        } showBooks();
    } catch (error) {
        catalog.textContent = "Не вдалося завантажити книги";
    }
}

// Додавання книги до обраного
async function addToFavorites(id) {
    try {
        const response = await fetch("/api/favorites", {
            method: "POST",
            body: new URLSearchParams({ id: id })
        });
        const result = await response.json();
        if (!response.ok) {
            alert(result.error);
        } else {
            alert(result.message);
        }
    } catch (error) {
        alert("Не вдалося додати книгу");
    }
}

loadBooks();