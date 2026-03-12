const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { verifyToken } = require("../middleware/auth");

/**
 * Public Routes
 */
router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/verify", authController.verifyToken);

/**
 * Protected Routes (require valid token)
 */
router.get("/me", verifyToken, authController.getCurrentUser);
router.put("/profile", verifyToken, authController.updateProfile);
router.post("/change-password", verifyToken, authController.changePassword);
router.post("/logout", verifyToken, authController.logout);

module.exports = router;
