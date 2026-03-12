const express = require("express");
const router = express.Router();
const profileController = require("../controllers/profileController");
const { verifyToken } = require("../middleware/auth");

/**
 * All routes are protected (require authentication)
 */

// Get user profile
router.get("/", verifyToken, profileController.getProfile);

// Update user profile
router.put("/", verifyToken, profileController.updateProfile);

// Change password
router.post("/change-password", verifyToken, profileController.changePassword);

// Get user's appointments
router.get("/appointments", verifyToken, profileController.getUserAppointments);

// Get appointment history with status grouping
router.get("/appointments/history", verifyToken, profileController.getAppointmentHistory);

// Update specific appointment
router.put("/appointments/:id", verifyToken, profileController.updateAppointment);

// Cancel specific appointment
router.delete("/appointments/:id", verifyToken, profileController.cancelAppointment);

// Get user statistics
router.get("/stats", verifyToken, profileController.getUserStats);

// Get favorite services
router.get("/favorites", verifyToken, profileController.getFavoriteServices);

// Delete user account
router.delete("/", verifyToken, profileController.deleteAccount);

module.exports = router;
