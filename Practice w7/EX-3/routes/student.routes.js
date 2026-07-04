import express from "express";
import { createStudent, getAllStudents, getStudentById } from "../controllers/student.controller.js";

const route = express.Router();

// Create a new student (POST /students)
route.post("/students", createStudent);

// Get a list of all students (GET /students)
route.get("/students", getAllStudents);

// Get a single student by their ID (GET /students/:id)
route.get("/students/:id", getStudentById);

export default route;
