const User = require("../models/User");
const Appointment = require("../models/Appointment");

/**
 * Get User Profile
 * GET /api/profile
 * Protected route
 */
exports.getProfile = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findByPk(userId, {
      attributes: { exclude: ["password"] },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        isAdmin: user.isAdmin,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Update User Profile
 * PUT /api/profile
 * Protected route
 */
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const { name, phone } = req.body;

    // Validation
    if (!name || !phone) {
      return res.status(400).json({ message: "Name and phone are required" });
    }

    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update profile
    user.name = name;
    user.phone = phone;
    await user.save();

    res.json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        isAdmin: user.isAdmin,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Change Password
 * POST /api/profile/change-password
 * Protected route
 */
exports.changePassword = async (req, res) => {
  try {
    const userId = req.userId;
    const { oldPassword, newPassword, confirmPassword } = req.body;

    // Validation
    if (!oldPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ message: "New passwords do not match" });
    }

    if (newPassword.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    if (oldPassword === newPassword) {
      return res.status(400).json({
        message: "New password must be different from old password",
      });
    }

    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Verify old password
    const isPasswordMatch = await user.matchPassword(oldPassword);
    if (!isPasswordMatch) {
      return res.status(401).json({ message: "Current password is incorrect" });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    console.error("Change password error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get User's Appointments
 * GET /api/profile/appointments
 * Protected route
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
    console.error("Get appointments error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get Appointment History (with status)
 * GET /api/profile/appointments/history
 * Protected route
 */
exports.getAppointmentHistory = async (req, res) => {
  try {
    const userId = req.userId;
    const { status } = req.query;

    let query = { userId };
    if (status) {
      query.status = status;
    }

    const appointments = await Appointment.findAll({
      where: query,
      order: [["date", "DESC"]],
    });

    const groupedByStatus = {
      upcoming: appointments.filter((apt) => new Date(apt.date) > new Date()),
      completed: appointments.filter((apt) => apt.status === "completed"),
      cancelled: appointments.filter((apt) => apt.status === "cancelled"),
    };

    res.json({
      success: true,
      total: appointments.length,
      ...groupedByStatus,
    });
  } catch (error) {
    console.error("Get history error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Cancel Appointment
 * DELETE /api/profile/appointments/:id
 * Protected route
 */
exports.cancelAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params;

    const appointment = await Appointment.findByPk(id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Check ownership
    if (appointment.userId !== userId) {
      return res
        .status(403)
        .json({ message: "Not authorized to cancel this appointment" });
    }

    // Check if appointment is in the past
    if (new Date(appointment.date) < new Date()) {
      return res
        .status(400)
        .json({ message: "Cannot cancel past appointments" });
    }

    await appointment.destroy();

    // TODO: Send cancellation email
    // sendCancellationEmail(appointment.email, appointment);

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
 * Update Appointment
 * PUT /api/profile/appointments/:id
 * Protected route
 */
exports.updateAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params;
    const { service, date, time, notes } = req.body;

    const appointment = await Appointment.findByPk(id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Check ownership
    if (appointment.userId !== userId) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this appointment" });
    }

    // Check if appointment is in the past
    if (new Date(appointment.date) < new Date()) {
      return res
        .status(400)
        .json({ message: "Cannot modify past appointments" });
    }

    // Update fields
    if (service) appointment.service = service;
    if (date) appointment.date = date;
    if (time) appointment.time = time;
    if (notes !== undefined) appointment.notes = notes;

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
 * Get Profile Statistics
 * GET /api/profile/stats
 * Protected route
 */
exports.getUserStats = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const allAppointments = await Appointment.findAll({ where: { userId } });

    const stats = {
      totalAppointments: allAppointments.length,
      upcomingAppointments: allAppointments.filter(
        (apt) => new Date(apt.date) > new Date()
      ).length,
      completedAppointments: allAppointments.filter(
        (apt) => apt.status === "completed"
      ).length,
      cancelledAppointments: allAppointments.filter(
        (apt) => apt.status === "cancelled"
      ).length,
      memberSince: user.createdAt,
      lastAppointment: allAppointments.length > 0
        ? allAppointments.sort((a, b) => new Date(b.date) - new Date(a.date))[0]
        : null,
    };

    res.json({
      success: true,
      stats,
    });
  } catch (error) {
    console.error("Get stats error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Delete User Account
 * DELETE /api/profile
 * Protected route
 */
exports.deleteAccount = async (req, res) => {
  try {
    const userId = req.userId;
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Verify password
    const isPasswordMatch = await user.matchPassword(password);
    if (!isPasswordMatch) {
      return res.status(401).json({ message: "Password is incorrect" });
    }

    // Delete user (optional: cascade delete appointments)
    await user.destroy();

    res.json({
      success: true,
      message: "Account deleted successfully",
    });
  } catch (error) {
    console.error("Delete account error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get Favorite Services (most booked)
 * GET /api/profile/favorites
 * Protected route
 */
exports.getFavoriteServices = async (req, res) => {
  try {
    const userId = req.userId;

    const appointments = await Appointment.findAll({
      where: { userId },
      attributes: ["service"],
      raw: true,
    });

    // Count services
    const serviceCount = {};
    appointments.forEach((apt) => {
      serviceCount[apt.service] = (serviceCount[apt.service] || 0) + 1;
    });

    // Sort by count
    const favorites = Object.entries(serviceCount)
      .map(([service, count]) => ({ service, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5); // Top 5

    res.json({
      success: true,
      favorites,
    });
  } catch (error) {
    console.error("Get favorites error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
