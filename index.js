const express = require("express");
const Sequelize = require("sequelize");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create the MySQL database manually before running migrations:
// CREATE DATABASE joga_sequelize;
const sequelize = new Sequelize(
  "mysql://root:YOUR_PASSWORD@localhost:3306/joga_sequelize"
);

sequelize
  .authenticate()
  .then(() => {
    console.log("Connected to the database.");
  })
  .catch((err) => {
    console.error("Unable to connect to the database:", err);
  });

const articleRouter = require("./routes/article");

app.get("/", (req, res) => {
  res.json({ message: "Welcome to sequelize application." });
});

app.use("/", articleRouter);
app.use("/article", articleRouter);
app.use("/admin/article", articleRouter);

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
