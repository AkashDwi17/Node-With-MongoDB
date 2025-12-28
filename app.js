const express = require("express");
const mongoose = require("mongoose");

//bodyParser:  It converts incoming request data into a JavaScript object.
const bodyParser = require("body-parser");
const Student = require("./model/Student");

const app = express();
const port = 3000;

// Middleware
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Home - Get All Students
app.get("/", async (req, res) => {
  const students = await Student.find();
  res.render("index", { students });
});

// Show Add Form
app.get("/add", (req, res) => {
  res.render("add");
});

// Add Student
app.post("/add", async (req, res) => {
  await Student.create(req.body);
  res.redirect("/");
});

// Get Student By ID
app.get("/student/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.send(student);
});

// Show Edit Form
app.get("/edit/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.render("edit", { student });
});

// Update Student
app.post("/update/:id", async (req, res) => {
  await Student.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/");
});

// Delete Student
app.get("/delete/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.redirect("/");
});

// Start Server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
