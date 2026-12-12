const input = document.querySelector(".search input");
const books = document.querySelectorAll("#catalog article");
const categories = document.querySelectorAll("aside li");
const catalog = document.querySelector("#catalog");
const sortType = document.querySelector("#sortType");
const sortButton = document.querySelector("#sortButton");

let currentCategory = "усі книги";
// Функція відображення книг
function showBooks() {
    const query = input.value.toLowerCase().trim();

    for (const book of books) {
        const title = book.querySelector("h2").textContent.toLowerCase();
        const category = book.dataset.g.toLowerCase().split(" ");

        const titleMatch = title.includes(query);
        const categoryMatch = currentCategory === "усі книги" || category.includes(currentCategory);
        if (titleMatch && categoryMatch) {
            book.style.display = "";
        } else {
            book.style.display = "none";
        }
    }
}

//Функція фільтрації книг 
function filterBooks(event) {
    currentCategory = event.currentTarget.textContent.toLowerCase().trim();
    showBooks();
}

//Функція сортування
function sortBooks() {
    const sortedBooks = Array.from(books);
    let selector = "h2";
    if (sortType.value === "author") {
        selector = "p";
    }
    sortedBooks.sort(function(a, b) {
        const first = a.querySelector(selector).textContent;
        const second = b.querySelector(selector).textContent;
        return first.localeCompare(second, "uk");
    });
    for (const book of sortedBooks) {
        catalog.appendChild(book);
    }
}


input.addEventListener("input", showBooks);
for (const category of categories) {
    category.addEventListener("click", filterBooks);
}

sortButton.addEventListener("click", sortBooks);

