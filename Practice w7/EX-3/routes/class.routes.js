import express from "express";
import { createClass, getAllClasses, getClassById } from "../controllers/class.controller.js";

const route = express.Router();

// Create a new class (POST /classes)
route.post("/classes", createClass);

// Get a list of all classes (GET /classes)
route.get("/classes", getAllClasses);

// Get a single class by its ID (GET /classes/:id)
route.get("/classes/:id", getClassById);

export default route;
