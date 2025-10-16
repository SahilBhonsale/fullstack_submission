const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");

// Dashboard
router.get("/", studentController.getAllStudents);

// Add student
router.get("/add", studentController.addStudentForm);
router.post("/add", studentController.addStudent);

// Edit student
router.get("/edit/:id", studentController.editStudentForm);
router.post("/edit/:id", studentController.updateStudent);

// Delete student
router.get("/delete/:id", studentController.deleteStudent);

module.exports = router;
