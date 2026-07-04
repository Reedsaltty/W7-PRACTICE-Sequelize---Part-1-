import express from "express";
import { 
  markAttendance, 
  getStudentAttendanceOnDate, 
  getClassAttendance, 
  getStudentSummary 
} from "../controllers/attendanceRecord.controller.js";

const route = express.Router();

// POST /attendance?studentId=?&date=?
route.post("/attendance", markAttendance);

// GET /attendance?studentId=?&date=?
route.get("/attendance", getStudentAttendanceOnDate);

// GET /classes/:id/attendance
route.get("/classes/:id/attendance", getClassAttendance);

// GET /students/:id/attendance
route.get("/students/:id/attendance", getStudentSummary);

export default route;
