const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");

const Appointment = sequelize.define("Appointment", {
  service: { type: DataTypes.STRING, allowNull: false },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  time: { type: DataTypes.STRING, allowNull: false },
});

// Relationship
Appointment.belongsTo(User, { foreignKey: "userId" });
User.hasMany(Appointment, { foreignKey: "userId" });

module.exports = Appointment;