const express = require("express");
require("dotenv").config();
const sequelize = require("./config/db");
const User = require("./models/user");
const Article = require("./models/article");

const authRoutes = require("./routes/authRoutes");
const articleRoutes = require("./routes/articleRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/articles", articleRoutes);
app.use("/users", userRoutes);

// Sync Database
sequelize.sync({ alter: true }).then(() => {
  console.log("Database connected & synced");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




















// const express = require("express");
// const app = express();
// const taskRoutes = require("./routes/taskRoutes");
// const { initDB } = require("./Models/index");

// (async () => {
//   await initDB(); // connect + create tables

//   app.use(express.json());
//   app.use(taskRoutes);

//   app.listen(3000, () => {
//     console.log("🚀 Server running on http://localhost:3000");
//   });
// })();
