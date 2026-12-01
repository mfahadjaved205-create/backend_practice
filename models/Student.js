
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Student name is required"],
        trim: true,
        minlength: [3, "Name must be at least 3 characters"]
    },

    age: {
        type: Number,
        required: [true, "Student age is required"],
        min: [1, "Age must be at least 1"],
        max: [100, "Age cannot be greater than 100"]
    },

    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Please enter a valid email"
        ]
    },

    city: {
        type: String,
        required: [true, "City is required"],
        trim: true
    },

    course: {
        type: String,
        required: [true, "Course is required"],
        trim: true
    }

}, {
    timestamps: true
});

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
