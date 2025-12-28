const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  class: String,
  marks: Number
});

module.exports = mongoose.model("Student", studentSchema);
