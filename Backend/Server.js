const express = require("express");
const cors = require("cors");
require("dotenv").config();
const sequelize = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));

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