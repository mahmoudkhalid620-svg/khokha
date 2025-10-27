const Employees = require("../Model/Employees");

exports.createEmployees= async (req, res) => {
    const { name, Position, LicenseNumber, phone, Specialization, Salary, Maritalstatus } = req.body;
    const employees= await Employees.create({ name, Position, LicenseNumber, phone, Specialization, Salary, Maritalstatus });
    res.status(201).json(employees);
};
exports.getEmployeesById = async (req, res) => {
    const { id } = req.params;
    const Employees= await Employees.findByPk(id);
    res.status(200).json(Employees);
};

exports.getAllEmployees = async (req, res) => {
    const employees = await Employees.findAll();
    res.status(200).json(employees);
};

exports.updateEmployees= async (req, res) => {
    const { id } = req.params;
    const { name, Position, LicenseNumber, phone, Specialization, Salary, Maritalstatus } = req.body;
    const Employees= await Employees.update({ name, Position, LicenseNumber, phone, Specialization, Salary, Maritalstatus }, { where: { id } });
    res.status(200).json(employees);
};
exports.deleteEmployeesById = async (req, res) => {
    const { id } = req.params;
    const Employees= await Employees.destroy({ where: { id } });
    res.status(200).json(employees);
};
