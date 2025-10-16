const Student = require("../models/Student");

// View all students
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.render("index", { students });
  } catch (err) {
    res.status(500).send("Error loading students");
  }
};

// Add student form
exports.addStudentForm = (req, res) => {
  res.render("form", {
    student: {},
    action: "/add",
    buttonText: "Add Student",
  });
};

// Handle add student
exports.addStudent = async (req, res) => {
  try {
    const { name, age, course, email, contact } = req.body;
    await Student.create({ name, age, course, email, contact });
    res.redirect("/");
  } catch (err) {
    res.status(500).send("Error adding student");
  }
};

// Edit student form
exports.editStudentForm = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    res.render("form", {
      student,
      action: `/edit/${student._id}`,
      buttonText: "Update Student",
    });
  } catch (err) {
    res.status(500).send("Error loading student for edit");
  }
};

// Handle edit student
exports.updateStudent = async (req, res) => {
  try {
    const { name, age, course, email, contact } = req.body;
    await Student.findByIdAndUpdate(req.params.id, {
      name,
      age,
      course,
      email,
      contact,
    });
    res.redirect("/");
  } catch (err) {
    res.status(500).send("Error updating student");
  }
};

// Delete student
exports.deleteStudent = async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect("/");
  } catch (err) {
    res.status(500).send("Error deleting student");
  }
};
