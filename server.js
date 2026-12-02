
require("dotenv").config();

const express = require("express");
const app = express();

app.use(express.json());

// Assignment 2 POST endpoint
app.post("/api/assignment", (req, res) => {

    const { instructor, password } = req.body;

    // Check instructor and password
    if (
        instructor !== "Will" ||
        !process.env.ASSIGNMENT_PASSWORD ||
        password !== process.env.ASSIGNMENT_PASSWORD
    ) {
        return res.status(401).send("Unauthorized");
    }

    // Return your name only when both credentials are correct
    return res
        .status(200)
        .type("text/plain")
        .send("Dima Hadla");
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
