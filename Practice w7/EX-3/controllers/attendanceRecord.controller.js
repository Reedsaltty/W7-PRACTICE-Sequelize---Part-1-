import db from "../models/index.js";
const AttendanceRecord = db.attendanceRecord;
const Student = db.student;
const Class = db.class;

// 1. Mark attendance for a student in a class on a given date (POST /attendance?studentId=1&date=2025-06-17)
export const markAttendance = async (req, res) => {
  try {
    const studentId = req.query.studentId || req.body.studentId;
    const date = req.query.date || req.body.date;
    const classId = req.body.classId;
    const status = req.body.status;

    const record = await AttendanceRecord.create({
      studentId,
      classId,
      date,
      status,
    });
    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};

// 2. Get attendance for a student on a specific date (GET /attendance?studentId=1&date=2025-06-17)
export const getStudentAttendanceOnDate = async (req, res) => {
  try {
    const { studentId, date } = req.query; 

    if (!studentId || !date) {
      return res.status(400).json({ message: "studentId and date query parameters are required" });
    }

    const record = await AttendanceRecord.findOne({
      where: { studentId, date },
      include: [
        { model: Student, attributes: ["firstName", "lastName"] },
        { model: Class, attributes: ["className"] },
      ],
    });
    
    if (!record) return res.status(404).json({ message: "No record found" });
    res.json(record);
  } catch (err) {
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};

// 3. List attendance for all students in a class (GET /classes/:id/attendance)
export const getClassAttendance = async (req, res) => {
  try {
    const classId = req.params.id; // comes from the route param :id
    
    const records = await AttendanceRecord.findAll({
      where: { classId },
      include: [{ model: Student, attributes: ["firstName", "lastName"] }],
    });
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};

// 4. Get attendance summary for a student (GET /students/:id/attendance)
export const getStudentSummary = async (req, res) => {
  try {
    const studentId = req.params.id; // comes from the route param :id
    
    const summary = await AttendanceRecord.findAll({
      where: { studentId },
      attributes: [
        'status',
        [db.sequelize.fn('COUNT', db.sequelize.col('status')), 'count']
      ],
      group: ['status'],
    });
    
    res.json(summary);
  } catch (err) {
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};
