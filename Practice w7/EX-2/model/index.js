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
import authorModel from './author.js'
import bookModel from './book.js'

db.author = authorModel(sequelize, DataTypes)
db.book = bookModel(sequelize, DataTypes)

// Run associations
Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

// Export
db.sequelize = sequelize;

export default db;