import db from "../models/index.js";
const Class = db.class;

// Create a new class in the database
export const createClass = async (req, res) => {
  try {
    const { className, roomNumber, schedule } = req.body;
    const newClass = await Class.create({
      className,
      roomNumber,
      schedule,
    });
    res.status(201).json(newClass);
  } catch (err) {
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};

// Retrieve all classes from the database
export const getAllClasses = async (req, res) => {
  try {
    const classes = await Class.findAll();
    res.json(classes);
  } catch (err) {
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};

// Retrieve a single class by its primary key (ID)
export const getClassById = async (req, res) => {
  try {
    const cls = await Class.findByPk(req.params.id);
    if (!cls) return res.status(404).json({ message: "Class not found" });
    res.json(cls);
  } catch (err) {
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};
