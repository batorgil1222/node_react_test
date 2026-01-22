const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "test_db",
  "postgres",
  "1234",
  {
    host: "localhost",
    dialect: "postgres",
  }
);

module.exports = sequelize;
