import db from "../models/index.js";
const Student = db.student;

// Create a new student in the database
export const createStudent = async (req, res) => {
  try {
    const { firstName, lastName, email, dateOfBirth } = req.body;
    const newStudent = await Student.create({
      firstName,
      lastName,
      email,
      dateOfBirth,
    });
    res.status(201).json(newStudent);
  } catch (err) {
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};

// Retrieve all students from the database
export const getAllStudents = async (req, res) => {
  try {
    const students = await Student.findAll();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};

// Retrieve a single student by their primary key (ID)
export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};
