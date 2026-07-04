import express from 'express'
import db from './model/index.js'
import bookRoute from './routes/book.route.js'
import authorRoute from './routes/author.route.js'
import 'dotenv/config'
const { sequelize } = db
const app = express()
const port = process.env.PORT

app.use(express.json())  // ← parse JSON request bodies
app.use(bookRoute)           // ← register book routes
app.use(authorRoute)         // ← register author routes

sequelize
  .authenticate()
  .then(() => {
    console.log("Database connected successfully");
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
