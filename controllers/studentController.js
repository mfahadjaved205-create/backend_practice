const Student = require("../models/Student");


// POST: Add Student
const addStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            success: true,
            message: "Student added successfully",
            data: student
        });

    } catch (error) {

        if (error.name === "ValidationError") {
            const errors = Object.values(error.errors).map(
                err => err.message
            );

            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: errors
            });
        }

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};



// GET: Get All Students
const getStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            total: students.length,
            data: students
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
// GET Student By ID
const getStudentById = async (req, res, next) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            const error = new Error("Student not found");
            error.statusCode = 404;
            return next(error);
        }

        res.status(200).json({
            message: "Student found successfully",
            data: student
        });

    } catch (error) {
        next(error);
    }
};
// PUT: Update Student
const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            data: student
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};
// Delete id

// DELETE: Delete Student
const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully",
            data: student
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// GET: Search Student by Name, City and Course
const searchStudent = async (req, res) => {
    try {
        const { name, city, course } = req.query;

        let filter = {};

        if (name) {
            filter.name = { $regex: name, $options: "i" };
        }

        if (city) {
            filter.city = { $regex: city, $options: "i" };
        }

        if (course) {
            filter.course = { $regex: course, $options: "i" };
        }

        const students = await Student.find(filter);

        res.status(200).json({
            total: students.length,
            data: students
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
// GET: Pagination
const getStudentsPagination = async (req, res) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 5;

        const skip = (page - 1) * limit;

        const students = await Student.find()
            .skip(skip)
            .limit(limit);

        const totalStudents = await Student.countDocuments();

        res.status(200).json({
            currentPage: page,
            totalPages: Math.ceil(totalStudents / limit),
            totalStudents: totalStudents,
            data: students
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET: Sort Students
const sortStudents = async (req, res) => {
    try {
        const sortBy = req.query.sortBy || "name";
        const order = req.query.order === "desc" ? -1 : 1;

        const students = await Student.find().sort({
            [sortBy]: order
        });

        res.status(200).json({
            total: students.length,
            data: students
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    addStudent,
    getStudents,
    getStudentById,
    deleteStudent,
    updateStudent,
    searchStudent,
    getStudentsPagination,
    sortStudents
};