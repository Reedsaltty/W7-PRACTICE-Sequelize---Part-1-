import express from "express";
import db from "./models/index.js";

// Import routers
import studentRoutes from "./routes/student.routes.js";
import classRoutes from "./routes/class.routes.js";
import attendanceRoutes from "./routes/attendanceRecord.routes.js";

const { sequelize } = db;
const app = express();
const port = process.env.PORT || 3000;

// Middleware to parse incoming JSON bodies
app.use(express.json());

// Register API routes
app.use(studentRoutes);
app.use(classRoutes);
app.use(attendanceRoutes);

// Connect to the database and start the server
sequelize
  .authenticate()
  .then(() => {
    console.log("Database connected successfully");
    // Ensure all tables and relationships are created/updated in the database
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("Unable to connect to database:", err);
  });
