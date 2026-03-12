const express = require("express");
const cors = require("cors");
require("dotenv").config();
const sequelize = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./Routes/authRoutes"));
app.use("/api/profile", require("./Routes/profileRoutes"));
app.use("/api/users", require("./Routes/userRoutes"));
app.use("/api/appointments", require("./Routes/appointmentRoutes"));
app.use("/api/services", require("./Routes/servicesRoutes"));

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "Server is running", timestamp: new Date() });
});

// Test database connection and sync
sequelize
  .authenticate()
  .then(() => console.log("Database connected"))
  .catch((err) => console.log("DB Error:", err));

sequelize.sync({ force: false }).then(() => {
  console.log("Database & tables created!");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));