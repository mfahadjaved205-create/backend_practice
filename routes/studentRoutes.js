const express = require("express");
const router = express.Router();

const {
    addStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent,
    searchStudent,
    getStudentsPagination,
    sortStudents
} = require("../controllers/studentController");

router.post("/", addStudent);

router.get("/", getStudents);

router.get("/search", searchStudent);

router.get("/pagination", getStudentsPagination);

router.get("/sort", sortStudents);

router.get("/:id", getStudentById);

router.put("/:id", updateStudent);

router.delete("/:id", deleteStudent);


module.exports = router;