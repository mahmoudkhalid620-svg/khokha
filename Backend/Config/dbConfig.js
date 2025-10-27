const sequelize = require("./sequelize");
const dotenv = require("dotenv");

// Import all models
const {
  User,
  Storage,
  Branch,
  Company,
  Employees,
  Section,
  UserRole,
  Role
} = require("../Model/index");

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connected to SQL Server via Sequelize");

    // Sync tables in the correct order to respect foreign key dependencies
    // Base tables first
    try {
      await Company.sync({ force: false }); // Create Company table first
      console.log("Company table synchronized");
    } catch (err) {
      console.log("Company table already exists or error:", err.message);
    }
    
    try {
      await Branch.sync({ force: false }); // Create Branch table first
      console.log("Branch table synchronized");
    } catch (err) {
      console.log("Branch table already exists or error:", err.message);
    }
    
    try {
      await Section.sync({ force: false }); // Create Section table next
      console.log("Section table synchronized");
    } catch (err) {
      console.log("Section table already exists or error:", err.message);
    }
    
    try {
      await Role.sync({ force: false }); // Create Role table next
      console.log("Role table synchronized");
    } catch (err) {
      console.log("Role table already exists or error:", err.message);
    }
    
    try {
      await User.sync({ force: false }); // Create User table last
      console.log("User table synchronized");
    } catch (err) {
      console.log("User table already exists or error:", err.message);
    }
    
    try {
      await Storage.sync({ force: false }); // Create Storage table last
      console.log("Storage table synchronized");
    } catch (err) {
      console.log("Storage table already exists or error:", err.message);
    }

    try {
      await UserRole.sync({ force: false });
      console.log("UserRole table synchronized");
    } catch (err) {
      console.log("UserRole table already exists or error:", err.message);
    }
    try {
      await Employees.sync({ force: false });
      console.log("Employees table synchronized");
    } catch (err) {
      console.log("Employees table already exists or error:", err.message);
    }
    console.log("All models synchronized successfully");
  } catch (err) {
    console.error("Database connection failed:", err);
    process.exit(1);
  }
};

module.exports = { 
  connectDB,
  // Export all models
  User,
  Storage,
  Branch,
  Company,
  Employees,
  Section,
  UserRole,
  Role
};