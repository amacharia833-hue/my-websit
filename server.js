const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// Store messages (temporary)
let messages = [];

// Contact form API
app.post("/contact", (req, res) => {
    const { name, email, message } = req.body;

    messages.push({ name, email, message });

    console.log("New Message:", req.body);

    res.json({ success: true, message: "Message received!" });
});

// View messages (admin)
app.get("/messages", (req, res) => {
    res.json(messages);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});