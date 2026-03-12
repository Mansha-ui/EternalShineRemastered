const express = require("express");
const router = express.Router();
const servicesController = require("../controllers/servicesController");
const { verifyToken } = require("../middleware/auth");

// 🔓 PUBLIC ROUTES (No Authentication Required)

// Get all services
router.get("/", servicesController.getAllServices);

// Get service by ID
router.get("/:id", servicesController.getServiceById);

// Get services by category
router.get("/category/:category", servicesController.getServicesByCategory);

// Get all categories
router.get("/list/categories", servicesController.getCategories);

// Search services
router.get("/search/query", servicesController.searchServices);

// Get services by price range
router.get("/price/range", servicesController.getServicesByPriceRange);

// Get service statistics (public for dashboard)
router.get("/stats/overview", servicesController.getServiceStats);

// 🔒 ADMIN ROUTES (Authentication Required + Admin Check)

// Create new service (Admin only)
router.post("/", verifyToken, (req, res, next) => {
  // Check if user is admin (you'll need to add isAdmin check to User model)
  // For now, we'll assume verifyToken adds userId to req
  next();
}, servicesController.createService);

// Update service (Admin only)
router.put("/:id", verifyToken, servicesController.updateService);

// Delete service (Admin only)
router.delete("/:id", verifyToken, servicesController.deleteService);

module.exports = router;
