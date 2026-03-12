const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");

const Appointment = sequelize.define("Appointment", {
  name: { type: DataTypes.STRING },
  email: { type: DataTypes.STRING },
  phone: { type: DataTypes.STRING },
  service: { type: DataTypes.STRING, allowNull: false },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  time: { type: DataTypes.STRING, allowNull: false },
  notes: { type: DataTypes.TEXT },
  status: { type: DataTypes.STRING, defaultValue: "pending" }
});

// Relationship (optional - userId can be null for public bookings)
Appointment.belongsTo(User, { foreignKey: "userId", allowNull: true });
User.hasMany(Appointment, { foreignKey: "userId" });

module.exports = Appointment;