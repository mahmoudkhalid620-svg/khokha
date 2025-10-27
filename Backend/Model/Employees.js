const { DataTypes } = require("sequelize");
const  Sequelize  = require("../Config/sequelize");

const Employees = Sequelize.define("Employees", {
    
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Position: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: false
    },
    LicenseNumber: {
        type: DataTypes.STRING,
        allowNull: false
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Specialization: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Salary: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Maritalstatus: {
        type: DataTypes.STRING,
        allowNull: false
    },
    
}

);

module.exports = Employees;