const db = require("../config/db");

// GET ALL STUDENTS LIST
const getStudents = async (req, res) => {
  try {
    const data = await db.query("SELECT * FROM students");
    if (!data) {
      return res.status(404).send({
        success: false,
        message: "No Records found",
      });
    }
    res.status(200).send({
      success: true,
      message: "All Students Records",
      totalStudents: data[0].length,
      data: data[0],
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in Get All Student API",
      error,
    });
  }
};

// GET STUDENT BY ID
const getStudentById = async (req, res) => {
  try {
    const studentId = req.params.id;
    if (!studentId) {
      return res.status(404).send({
        status: false,
        message: "Invalid Or Provide Student id",
      });
    }
    //CHANCES OF SQL INJECTION
    // const data = await db.query(
    //   `SELECT * FROM Students WHERE id=` + studentId
    // );
    //SOLUTION
    const data = await db.query(`SELECT * FROM Students WHERE id=?`, [
      studentId,
    ]);
    if (!data) {
      return res.status(404).send({
        success: false,
        message: "No Record found",
      });
    }
    res.status(200).send({
      success: true,
      studentDetails: data[0],
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in Get student by id API",
      error,
    });
  }
};

// CREATE STUDENT
const createStudent = async (req, res) => {
  try {
    const { name, roll_no, class: className, fees, medium } = req.body;
    if (!name || !className || !fees || !medium || !roll_no) {
      return res.status(500).send({
        success: false,
        message: "Please provide all fields!",
      });
    }
    const data = await db.query(
      `INSERT INTO students (name, roll_no, class, fees, medium) VALUES (?, ? , ? , ? , ?)`,
      [name, roll_no, className, fees, medium]
    );
    if (!data) {
      return res.status(404).send({
        success: false,
        message: "Error in INSERT QUERY",
      });
    }
    res.status(200).send({
      success: true,
      message: "New Student Data Created",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error In Create Student API",
      error,
    });
  }
};

//UPDATE STUDENT
const updateStudent = async (req, res) => {
  try {
    const studentId = req.params.id;
    if (!studentId) {
      return res.status(404).send({
        success: false,
        message: "Invalid ID of provide id",
      });
    }
    const { name, roll_no, class: className, fees, medium } = req.body;
    const data = await db.query(
      `UPDATE students SET name = ? , roll_no = ? , class = ? , fees = ? , medium = ? WHERE id = ?`,
      [name, roll_no, className, fees, medium, studentId]
    );
    if (!data) {
      return res.status(404).send({
        success: false,
        message: "Error IN Update Data API",
      });
    }
    res.status(200).send({
      success: true,
      message: "Student Details Updated",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error In Update Student API",
      error,
    });
  }
};

//DELETE STUDENT
const deleteStudent = async (req, res) => {
  try {
    const studentId = req.params.id;
    if (!studentId) {
      return res.status(404).send({
        success: false,
        message: "Please Provide Valid Student Id",
      });
    }
    await db.query(`DELETE FROM students WHERE id = ?`, [studentId]);
    res.status(200).send({
      success: true,
      message: "Student Deleted Successfully",
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in Delete Student API",
      error,
    });
  }
};

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};
