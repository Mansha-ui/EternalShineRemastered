const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Appointment = require("../models/Appointment");

// Middleware to protect routes
const protect = async (req, res, next) => {
  let token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Not authorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id;
    next();
  } catch {
    res.status(401).json({ message: "Token invalid" });
  }
};

// Book appointment
router.post("/", protect, async (req, res) => {
  const { service, date, time } = req.body;
  try {
    const appointment = await Appointment.create({
      service,
      date,
      time,
      userId: req.user,
    });
    res.status(201).json(appointment);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// Get user appointments
router.get("/", protect, async (req, res) => {
  try {
    const appointments = await Appointment.findAll({ where: { userId: req.user } });
    res.json(appointments);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;