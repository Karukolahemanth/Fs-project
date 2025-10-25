const express = require('express');
const cors = require('cors');
const { readDB, writeDB } = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Get all students
app.get('/api/students', (req, res) => {
  const students = readDB();
  // return newest first
  res.json(students.slice().reverse());
});

// Create new student
app.post('/api/students', (req, res) => {
  const { firstName, lastName, email, phone, course } = req.body || {};
  if (!firstName || !lastName || !email) {
    return res.status(400).json({ message: 'firstName, lastName and email are required' });
  }

  const students = readDB();
  const newStudent = {
    id: Date.now().toString(),
    firstName: String(firstName),
    lastName: String(lastName),
    email: String(email),
    phone: phone ? String(phone) : '',
    course: course ? String(course) : '',
    createdAt: new Date().toISOString(),
  };
  students.push(newStudent);
  writeDB(students);
  res.status(201).json(newStudent);
});

app.listen(PORT, () => {
  console.log(`Registration server listening on http://localhost:${PORT}`);
});
