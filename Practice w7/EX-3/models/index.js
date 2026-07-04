import 'dotenv/config'
import { Sequelize, DataTypes } from 'sequelize'

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    dialect: process.env.DB_DIALECT || "mysql",
    logging: false,
  }
);

const db = {};

// Load models
import classModel from './class.js'
import studentModel from './student.js'
import attendanceRecordModel from './attendanceRecord.js'

db.class = classModel(sequelize, DataTypes);
db.student = studentModel(sequelize, DataTypes);
db.attendanceRecord = attendanceRecordModel(sequelize, DataTypes)
// Run associations
Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

// Export
db.sequelize = sequelize;

export default db;