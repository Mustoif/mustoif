const express = require("express");
const app = express();
const PORT = 4000;

//Middleware
app.use(express.json());

//in-memory database
let students = [
  {
    id: 1,
    name: "mustoif",
    age: 20,
    course: "Computer Science"},
  {
    id: 2,
    name: "opeyemi",
    age: 22,
    course: "business admin"},
{
    id: 3,
    name: "janet",
    age: 24,
    course:"law"
  },
];

// GET all students
app.get("/students", (req, res) => {
  res.json(students);
});

// GET student by ID
app.get("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  res.json(student);
});

// ADD new student
app.post("/students", (req, res) => {

  const { name, age, course } = req.body;

  const newStudent = {
    id: students.length + 1,
    name,
    age,
    course
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student added successfully",
    student: newStudent
  });

});

// UPDATE student
app.put("/students/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  student.name = req.body.name || student.name;
  student.age = req.body.age || student.age;
  student.course = req.body.course || student.course;

  res.json({
    message: "Student updated successfully",
    student
  });

});

// DELETE student
app.delete("/students/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  students.splice(index, 1);

  res.json({
    message: "Student deleted successfully"
  });

});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});