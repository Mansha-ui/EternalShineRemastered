const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./practice_web.db",
  logging: false,
});

module.exports = sequelize;
