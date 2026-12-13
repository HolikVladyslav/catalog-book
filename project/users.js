const fs = require("fs");
const path = require("path");
const usersFile = path.join(__dirname, "data", "users.json");

//читання користувачів
function readUsers() {
    if (!fs.existsSync(usersFile)) {
        return [];
    }
    const data = fs.readFileSync(usersFile, "utf8");
    return JSON.parse(data);
}

//збереження користувачів
function saveUsers(users) {
    fs.mkdirSync(path.dirname(usersFile), { recursive: true });
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 4));
}

module.exports = { readUsers, saveUsers };