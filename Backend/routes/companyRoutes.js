const express = require("express");
const router = express.Router();

const companyController = require("../controllers/companyController");

// Company routes
router
  .route("/")
  .get(companyController.getAllCompanies)
  .post(companyController.createCompany);

router
  .route("/current")
  .get(companyController.getCurrentCompany);

router
  .route("/:id")
  .get(companyController.getCompany)
  .put(companyController.updateCompany)
  .delete(companyController.deleteCompany);


module.exports = router;
