const express = require("express");
const cors = require("cors");

const contactsRouter = require("./app/routes/contact.route");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to contactbook backend.",
    });
});

app.use("/api/contacts", contactsRouter);

app.use((req, res, next) => {
    return res.status(404).json({
        message: "Resource not found",
    });
});

module.exports = app;