const express = require("express");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const app = express();
const port = 2005;
const session = require("express-session");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const https = require("https");
const { readUsers, saveUsers } = require("./users");
const { searchBooks } = require("./api/search");
const { getFavorites, addFavorite, deleteFavorite } = require("./api/favorites");
const options = {
    key: fs.readFileSync(path.join(__dirname, "key.pem")),
    cert: fs.readFileSync(path.join(__dirname, "cert.pem"))
};
const { getBooks } = require("./api/books");

//реєстрація користувачів
function registerUser(request, response) {
    const name = request.body.name;
    const email = request.body.email;
    const password = request.body.password;
    const confirmPassword = request.body.confirmPassword;
    const genre = request.body.genre;
    const about = request.body.about;
    if (typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        typeof confirmPassword !== "string") {
        return response.redirect("/register.html?error=required");
    }
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
        return response.redirect("/register.html?error=required");
    }
    if (!email.includes("@") || !email.includes(".")) {
        return response.redirect("/register.html?error=email");
    }
    if (password.length < 8) {
        return response.redirect("/register.html?error=password");
    }

    if (password !== confirmPassword) {
        return response.redirect("/register.html?error=confirm");
    }
    const users = readUsers();

    for (const user of users) {
        if (user.email.toLowerCase() === email.toLowerCase()) {
            return response.redirect("/register.html?error=exists");
        }
    }
    const salt = crypto.randomBytes(16).toString("hex");
    const passwordHash = crypto.scryptSync(password, salt, 64).toString("hex");
    users.push({
        name: name,
        email: email,
        passwordHash: passwordHash,
        salt: salt,
        genre: genre,
        about: about,
        favorites: []
    });
    saveUsers(users);
    response.redirect("/profile.html");
}

//відображення сторінки
function showRegister(request, response) {
    const registerFile = path.join(__dirname, "public", "register.html");
    const page = fs.readFileSync(registerFile, "utf8");
    const errors = {
        required: "Заповніть обов'язкові поля",
        email: "Введіть коректну пошту",
        password: "Пароль занадто короткий(не менше 8 символів)",
        confirm: "Різні паролі",
        exists: "Цей користувач вже існує"
    };
    let content = "";
    const error = request.query.error;

    if (Object.hasOwn(errors, error)) {
        const element = React.createElement(
            "p",
            { className: "error-message" },
            errors[error]
        );

        content = ReactDOMServer.renderToStaticMarkup(element);
    }
    response.send(page.replace("<!-- REGISTER_ERROR -->", content));
}

//вхід користувача
function loginUser(request, response, next) {
    const email = request.body.email;
    const password = request.body.password;

    if (typeof email !== "string" || typeof password !== "string") {
        return response.redirect("/profile.html?error=login");
    }
    const users = readUsers();
    for (const user of users) {
        if (user.email.toLowerCase() === email.toLowerCase()) {
            const passwordHash = crypto.scryptSync(
                password, user.salt, 64
            ).toString("hex");

            if (passwordHash === user.passwordHash) {
                request.session.regenerate(function(error) {
                    if (error) {
                        return next(error);
                    }
                    request.session.userEmail = user.email;
                    response.redirect("/profile.html");
                });
                return;
            }
        }
    }
    response.redirect("/profile.html?error=login");
}

//відображення сторінки профілю
function showProfile(request, response) {
    const profileFile = path.join(__dirname, "public", "profile.html");
    const loginFile = path.join(__dirname, "login.html");
    const page = fs.readFileSync(profileFile, "utf8");
    let title = "Вхід";
    let content = fs.readFileSync(loginFile, "utf8");
    let errorMessage = "";
if (request.query.error === "login") {
    const element = React.createElement(
        "p",
        { className: "error-message" },
        "Неправильна пошта або пароль"
    );
    errorMessage = ReactDOMServer.renderToStaticMarkup(element);
}

content = content.replace("<!-- LOGIN_ERROR -->", errorMessage);
    const users = readUsers();
    for (const user of users) {
        if (user.email === request.session.userEmail) {
            title = "Особистий кабінет";

            const element = React.createElement("div", null,
                React.createElement("p", null, "Ім'я: " + user.name),
                React.createElement("p", null, "Пошта: " + user.email),
                React.createElement("p", null, "Жанр: " + user.genre),
                React.createElement("p", null, "Про себе: " + user.about),
                React.createElement("form", { action: "/logout", method: "POST" },
                    React.createElement("button", { type: "submit" }, "Вийти")
                )
            );

            content = ReactDOMServer.renderToStaticMarkup(element);
            break;
        }
    }
    const heading = ReactDOMServer.renderToStaticMarkup(
        React.createElement("h2", null, title)
    );
    response.set("Cache-Control", "no-store");
    response.send(page
        .replace("<!-- PROFILE_TITLE -->", heading)
        .replace("<!-- PROFILE_CONTENT -->", () => content));
}

//вихід користувача
function logoutUser(request, response, next) {
    request.session.destroy(function(error) {
        if (error) {
            return next(error);
        }
        response.clearCookie("connect.sid");
        response.redirect("/profile.html");
    });
}

app.use(express.urlencoded({ extended: false }));
app.use(session({
    secret: crypto.randomBytes(32).toString("hex"),
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: true,
        httpOnly: true,
        sameSite: "lax"
    }
}));
app.post("/register", registerUser);
app.post("/login", loginUser);
app.get("/profile.html", showProfile);
app.post("/logout", logoutUser);
app.get("/register.html", showRegister);
app.get("/api/books", getBooks);
app.get("/api/search", searchBooks);
app.get("/api/favorites", getFavorites);
app.post("/api/favorites", addFavorite);
app.delete("/api/favorites/:id", deleteFavorite);
app.use(express.static(path.join(__dirname, "public")));


https.createServer(options, app).listen(port, "127.0.0.1", function() {
    console.log("Server: https://localhost:" + port);
});