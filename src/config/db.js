const { Sequelize } = require("sequelize");

//const sequelize = new Sequelize("db_name", "user", "password", {});

const sequelize = new Sequelize("rbac", "postgres", "12345678", {
  host: "localhost",
  dialect: "postgres",
  logging: false
});

module.exports = sequelize;
