
const express = require("express");
const router = express.Router();

// Middlewares
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const validationMiddleware = require("../middleware/validationMiddleware");

const {
    updateProfileValidation
} = require("../middleware/userValidation");

// Controllers
const {
    getMyProfile,
    updateMyProfile,
    deleteMyAccount,
    getAllUsers,
    getUserById,
    adminUpdateUser,
    adminDeleteUser,
    changePassword
} = require("../controllers/userController");

// Logged-in user: View own profile
router.get("/me", authMiddleware, getMyProfile);

// Logged-in user: Update own profile with validation
router.put(
    "/me",
    authMiddleware,
    updateProfileValidation,
    validationMiddleware,
    updateMyProfile
);

// Logged-in user: Delete own account
router.delete("/me", authMiddleware, deleteMyAccount);

// Admin: Get all users
router.get("/", authMiddleware, adminMiddleware, getAllUsers);

// Logged-in user: Change password
router.put("/change-password", authMiddleware, changePassword);

// Admin: Get user by ID
router.get("/:id", authMiddleware, adminMiddleware, getUserById);

// Admin: Update user by ID
router.put("/:id", authMiddleware, adminMiddleware, adminUpdateUser);

// Admin: Delete user by ID
router.delete("/:id", authMiddleware, adminMiddleware, adminDeleteUser);

module.exports = router;
