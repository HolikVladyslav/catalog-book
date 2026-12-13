const input = document.querySelector(".search input");
const catalog = document.querySelector("#catalog");
const sortType = document.querySelector("#sortType");
const sortButton = document.querySelector("#sortButton");

let currentCategory = "усі книги";
// Функція відображення книг
function showBooks() {
    const books = document.querySelectorAll("#catalog article");

    for (const book of books) {
        const category = book.dataset.g.toLowerCase().split(" ");

        const categoryMatch = currentCategory === "усі книги" ||
            category.includes(currentCategory);
        if (categoryMatch) {
            book.style.display = "";
        } else {
            book.style.display = "none";
        }
    }
}



function setCategory(category) {
    currentCategory = category.toLowerCase();
    showBooks();
}

//Функція сортування
function sortBooks() {
    const books = document.querySelectorAll("#catalog article");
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


input.addEventListener("input", function() {
    loadBooks(input.value.trim());
});

sortButton.addEventListener("click", sortBooks);

