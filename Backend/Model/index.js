const User = require("./userModel");
const Role = require("./roleModel");
const UserRole = require("./user_roleModel");
const Branch = require("./branchesModel");
const Storage = require("./storageModel");
const Company = require("./companyModel");
const Section = require("./sectionModel");
const Employees = require("./Employees");
// Company relationships
Company.hasMany(Branch, { foreignKey: "companyId", as: "branches" });
Branch.belongsTo(Company, { foreignKey: "companyId", as: "company" });

// Branch relationships
Branch.hasMany(User, { foreignKey: "branchId", as: "users" });
User.belongsTo(Branch, { foreignKey: "branchId", as: "branch" });

Branch.hasMany(Storage, { foreignKey: "branchId", as: "storages" });
Storage.belongsTo(Branch, { foreignKey: "branchId", as: "branch" });

// Section relationships
Section.hasMany(User, { foreignKey: "sectionId", as: "users" });
User.belongsTo(Section, { foreignKey: "sectionId", as: "section" });

// User relationships
User.hasMany(UserRole, { foreignKey: "userId", as: "userRoles" });
UserRole.belongsTo(User, { foreignKey: "userId", as: "user" });

// Role relationships
Role.hasMany(UserRole, { foreignKey: "roleId", as: "userRoles" });
UserRole.belongsTo(Role, { foreignKey: "roleId", as: "role" });

// Employees relationships
Employees.belongsTo(Branch, { foreignKey: "branchId", as: "branch" });
Branch.hasMany(Employees, { foreignKey: "branchId", as: "employees" });

// Export models with associations
module.exports = {
  User,
  Storage,
  Branch,
  Company,
  Section,
  UserRole,
  Role,
  Employees
};