const Appointment = require("../models/Appointment");
const User = require("../models/User");

/**
 * Book Appointment (Public - No Authentication Required)
 * POST /api/appointments/book
 */
exports.bookAppointmentPublic = async (req, res) => {
  try {
    const { name, email, phone, service, date, time, notes } = req.body;

    // Validation
    if (!name || !email || !phone || !service || !date || !time) {
      return res
        .status(400)
        .json({ message: "All required fields must be filled" });
    }

    // Validate date and time format
    const appointmentDate = new Date(date);
    if (isNaN(appointmentDate.getTime())) {
      return res.status(400).json({ message: "Invalid date format" });
    }

    // Check if appointment date is in the past
    if (appointmentDate < new Date()) {
      return res
        .status(400)
        .json({ message: "Cannot book appointments in the past" });
    }

    // Create appointment
    const appointment = await Appointment.create({
      name,
      email,
      phone,
      service,
      date: appointmentDate,
      time,
      notes: notes || null,
      status: "pending",
    });

    // Log booking
    console.log(
      `New Appointment Booking: ${name} (${email}) - ${service} on ${date} at ${time}`
    );

    // TODO: Send confirmation email to the user
    // sendConfirmationEmail(email, appointment);

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully! We'll contact you soon.",
      appointment: {
        id: appointment.id,
        service: appointment.service,
        date: appointment.date,
        time: appointment.time,
        status: appointment.status,
      },
    });
  } catch (error) {
    console.error("Book appointment error:", error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

/**
 * Book Appointment (Protected - For Logged-in Users)
 * POST /api/appointments
 */
exports.bookAppointmentUser = async (req, res) => {
  try {
    const { service, date, time, notes } = req.body;
    const userId = req.userId;

    // Validation
    if (!service || !date || !time) {
      return res
        .status(400)
        .json({ message: "Service, date, and time are required" });
    }

    // Validate date
    const appointmentDate = new Date(date);
    if (isNaN(appointmentDate.getTime())) {
      return res.status(400).json({ message: "Invalid date format" });
    }

    if (appointmentDate < new Date()) {
      return res
        .status(400)
        .json({ message: "Cannot book appointments in the past" });
    }

    // Get user details
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Create appointment
    const appointment = await Appointment.create({
      userId,
      name: user.name,
      email: user.email,
      phone: user.phone || null,
      service,
      date: appointmentDate,
      time,
      notes: notes || null,
      status: "pending",
    });

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully!",
      appointment,
    });
  } catch (error) {
    console.error("Book appointment error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get All Appointments (Public - For Admin Dashboard)
 * GET /api/appointments
 */
exports.getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.findAll({
      order: [["date", "DESC"]],
    });

    res.json({
      success: true,
      count: appointments.length,
      appointments,
    });
  } catch (error) {
    console.error("Get appointments error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get User's Appointments (Protected)
 * GET /api/appointments/user/:id
 */
exports.getUserAppointments = async (req, res) => {
  try {
    const userId = req.userId;

    const appointments = await Appointment.findAll({
      where: { userId },
      order: [["date", "DESC"]],
    });

    res.json({
      success: true,
      count: appointments.length,
      appointments,
    });
  } catch (error) {
    console.error("Get user appointments error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get Appointment by ID
 * GET /api/appointments/:id
 */
exports.getAppointmentById = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findByPk(id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json({
      success: true,
      appointment,
    });
  } catch (error) {
    console.error("Get appointment error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Update Appointment (Protected - Admin/Own Appointment)
 * PUT /api/appointments/:id
 */
exports.updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const { service, date, time, notes, status } = req.body;

    const appointment = await Appointment.findByPk(id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Check authorization (only admin or appointment owner can update)
    // TODO: Implement admin check
    // if (!req.isAdmin && appointment.userId !== req.userId) {
    //   return res.status(403).json({ message: "Not authorized" });
    // }

    // Update fields
    if (service) appointment.service = service;
    if (date) appointment.date = new Date(date);
    if (time) appointment.time = time;
    if (notes !== undefined) appointment.notes = notes;
    if (status) appointment.status = status;

    await appointment.save();

    res.json({
      success: true,
      message: "Appointment updated successfully",
      appointment,
    });
  } catch (error) {
    console.error("Update appointment error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Cancel Appointment (Protected)
 * DELETE /api/appointments/:id
 */
exports.cancelAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findByPk(id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Check authorization (only admin or appointment owner can cancel)
    // TODO: Implement authorization check
    // if (!req.isAdmin && appointment.userId !== req.userId) {
    //   return res.status(403).json({ message: "Not authorized" });
    // }

    // Check if appointment is in the past
    if (new Date(appointment.date) < new Date()) {
      return res
        .status(400)
        .json({ message: "Cannot cancel past appointments" });
    }

    await appointment.destroy();

    // TODO: Send cancellation email

    res.json({
      success: true,
      message: "Appointment cancelled successfully",
    });
  } catch (error) {
    console.error("Cancel appointment error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get Appointments by Date Range
 * GET /api/appointments/range?startDate=2024-03-01&endDate=2024-03-31
 */
exports.getAppointmentsByDateRange = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res
        .status(400)
        .json({ message: "startDate and endDate are required" });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return res.status(400).json({ message: "Invalid date format" });
    }

    const appointments = await Appointment.findAll({
      where: {
        date: {
          [require("sequelize").Op.between]: [start, end],
        },
      },
      order: [["date", "ASC"]],
    });

    res.json({
      success: true,
      count: appointments.length,
      startDate,
      endDate,
      appointments,
    });
  } catch (error) {
    console.error("Get appointments by date range error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Change Appointment Status
 * PATCH /api/appointments/:id/status
 */
exports.updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ["pending", "confirmed", "completed", "cancelled"];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        message: `Status must be one of: ${validStatuses.join(", ")}`,
      });
    }

    const appointment = await Appointment.findByPk(id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    appointment.status = status;
    await appointment.save();

    res.json({
      success: true,
      message: "Appointment status updated successfully",
      appointment,
    });
  } catch (error) {
    console.error("Update status error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get Appointment Statistics
 * GET /api/appointments/stats/overview
 */
exports.getAppointmentStats = async (req, res) => {
  try {
    const total = await Appointment.count();
    const pending = await Appointment.count({ where: { status: "pending" } });
    const confirmed = await Appointment.count({
      where: { status: "confirmed" },
    });
    const completed = await Appointment.count({
      where: { status: "completed" },
    });
    const cancelled = await Appointment.count({
      where: { status: "cancelled" },
    });

    res.json({
      success: true,
      stats: {
        total,
        pending,
        confirmed,
        completed,
        cancelled,
      },
    });
  } catch (error) {
    console.error("Get stats error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
