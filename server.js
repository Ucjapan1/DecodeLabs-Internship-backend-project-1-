const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

const students = [
    { id: 1, name: "Amit", course: "Backend Development" },
    { id: 2, name: "Priya", course: "REST API Fundamentals" }
];

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Backend Development Project 1",
        project: "REST API Fundamentals"
    });
});

app.get("/students", (req, res) => {
    res.json({
        success: true,
        data: students
    });
});

app.post("/students", (req, res) => {
    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({
            success: false,
            message: "Name and course are required"
        });
    }

    const newStudent = {
        id: students.length + 1,
        name,
        course
    };

    students.push(newStudent);

    res.status(201).json({
        success: true,
        message: "Student added successfully",
        data: newStudent
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});