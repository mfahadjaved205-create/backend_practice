const { body } = require("express-validator");

const updateProfileValidation = [
    body("name")
        .optional()
        .trim()
        .isLength({ min: 3 })
        .withMessage("Name must be at least 3 characters"),

    body("email")
        .optional()
        .trim()
        .isEmail()
        .withMessage("Please enter a valid email")
];

module.exports = {
    updateProfileValidation
};