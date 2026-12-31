
const express = require('express');

const app = express();

app.use(express.json());

let students = [
    { id: 1, name: 'Harshita', course: 'CSE' },
    { id: 2, name: 'Aditi', course: 'CSE' }
];

// GET - Display all students
app.get('/students', (req, res) => {
    res.json(students);
});

// POST - Add a new student
app.post('/students', (req, res) => {
    const student = req.body;
    students.push(student);
    res.json({ message: 'Student added successfully', student });
});

// PUT - Update a student
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (student) {
        student.name = req.body.name;
        student.course = req.body.course;
        res.json({ message: 'Student updated', student });
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

// DELETE - Delete a student
app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    students = students.filter(s => s.id !== id);
    res.json({ message: 'Student deleted successfully' });
});

app.listen(5000, () => {
    console.log('Server running at http://localhost:5000');
});
