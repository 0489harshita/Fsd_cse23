const express = require("express");
const path = require("path");

const app = express();

// Custom Header
app.use((req, res, next) => {
    res.setHeader("X-Custom-Header", "FSD-Assignment-03");
    next();
});

// Static File Server
app.use(express.static(path.join(__dirname, "public")));

app.get("/info", (req, res) => {
    res.json({
        message: "Static File and Custom Header Server",
        status: "Working Successfully"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});