const express = require("express");
const router = express.Router();
const employeesController = require("../controllers/controllersEmployees");

router.post("/", employeesController.createEmployees);
router.get("/", employeesController.getAllEmployees);
router.get("/:id", employeesController.getEmployeesById);
router.put("/:id", employeesController.updateEmployees);
router.delete("/:id", employeesController.deleteEmployeesById);

module.exports = router;
