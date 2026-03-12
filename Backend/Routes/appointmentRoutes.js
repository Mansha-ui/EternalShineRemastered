const express = require("express");
const router = express.Router();
const appointmentController = require("../controllers/appointmentController");
const { verifyToken } = require("../middleware/auth");

/**
 * Public Routes (No Authentication Required)
 */

// Book appointment without login
router.post("/book", appointmentController.bookAppointmentPublic);

/**
 * Protected Routes (Authentication Required)
 */

// Book appointment for logged-in user
router.post("/", verifyToken, appointmentController.bookAppointmentUser);

// Get current user's appointments
router.get("/user", verifyToken, appointmentController.getUserAppointments);

// Update own appointment
router.put("/:id", verifyToken, appointmentController.updateAppointment);

// Cancel own appointment
router.delete("/:id", verifyToken, appointmentController.cancelAppointment);

/**
 * Admin Routes
 */

// Get all appointments (for admin dashboard)
router.get("/", appointmentController.getAllAppointments);

// Get appointment by ID
router.get("/:id", appointmentController.getAppointmentById);

// Update appointment status (admin)
router.patch("/:id/status", verifyToken, appointmentController.updateAppointmentStatus);

// Get appointments by date range
router.get("/range/list", appointmentController.getAppointmentsByDateRange);

// Get appointment statistics
router.get("/stats/overview", appointmentController.getAppointmentStats);

module.exports = router;
