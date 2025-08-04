const express = require("express");
const {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

//router object
const router = express.Router();

//routes

//GET ALL STUDENTS LIST || GET
router.get("/getall", getStudents);

//GET STUDENT BY ID
router.get("/get/:id", getStudentById);

//CREATE STUDENT
router.post("/create", createStudent);

//UPDATE STUDENT
router.put("/update/:id", updateStudent);

//DELETE STUDENT
router.delete("/delete/:id", deleteStudent);
module.exports = router;
