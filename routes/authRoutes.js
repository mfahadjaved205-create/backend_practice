const express = require("express");
const router = express.Router();

const { signup, login } = require("../controllers/authController");

const {
    signupValidation,
    loginValidation
} = require("../middleware/authValidation");

const validationMiddleware = require("../middleware/validationMiddleware");

// Signup Route
router.post(
    "/signup",
    signupValidation,
    validationMiddleware,
    signup
);

// Login Route
router.post(
    "/login",
    loginValidation,
    validationMiddleware,
    login
);

module.exports = router;