const express = require("express");
const path = require("path");
const app = express();
const port = 2000;

app.use(express.static(path.join(__dirname, "public")));
app.listen(port, "127.0.0.1", function() {
    console.log("Server: http://localhost:" + port);
});