const companyRepository = require("../Model/repository/companyRepository");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");

// Get company by ID
exports.getCompany = catchAsync(async (req, res) => {
  const { id } = req.params;
  
  console.log('Getting company with ID:', id);
  
  const company = await companyRepository.findById(id);

  if (!company) {
    throw new AppError("Company not found", 404);
  }

  console.log('Company found:', company.toJSON());

  res.status(200).json({
    status: "success",
    data: {
      company,
    },
  });
});

// Get current company (from authenticated user)
exports.getCurrentCompany = catchAsync(async (req, res) => {
  // Get company ID from user or default to 1
  let companyId = 1; // Default company ID
  
  if (req.user) {
    // Try to get company ID from user's branch
    if (req.user.branchId) {
      // Get company ID from branch
      const { Branch } = require("../Model");
      const branch = await Branch.findByPk(req.user.branchId);
      if (branch && branch.companyId) {
        companyId = branch.companyId;
      }
    }
    // If user has direct companyId
    else if (req.user.companyId) {
      companyId = req.user.companyId;
    }
  }
  
  console.log('Getting current company with ID:', companyId);
  
  let company = await companyRepository.findById(companyId);

  // If no company exists, create a default one
  if (!company) {
    console.log('No company found, creating default company');
    company = await companyRepository.create({
      arabicName: "شركة افتراضية",
      englishName: "Default Company",
      email: "info@company.com",
      phone: "+966500000000",
      address: "الرياض، المملكة العربية السعودية",
      commercialRegistrationNumber: "1010000000",
      taxRegistrationNumber: "300000000000003",
      status: "active"
    });
  }

  console.log('Current company found:', company.toJSON());

  res.status(200).json({
    status: "success",
    data: {
      company,
    },
  });
});

// Create new company
exports.createCompany = catchAsync(async (req, res) => {
  const companyData = req.body;
  
  console.log('Creating company with data:', companyData);
  
  // Check if company with same email exists
  if (companyData.email) {
    const existingCompany = await companyRepository.findByEmail(companyData.email);
    if (existingCompany) {
      throw new AppError("Company with this email already exists", 400);
    }
  }

  // Check if company with same commercial register exists
  if (companyData.commercialRegistrationNumber) {
    const existingCompany = await companyRepository.findByCommercialRegister(
      companyData.commercialRegistrationNumber
    );
    if (existingCompany) {
      throw new AppError("Company with this commercial register already exists", 400);
    }
  }

  // Check if company with same tax number exists
  if (companyData.taxRegistrationNumber) {
    const existingCompany = await companyRepository.findByTaxNumber(
      companyData.taxRegistrationNumber
    );
    if (existingCompany) {
      throw new AppError("Company with this tax number already exists", 400);
    }
  }

  const company = await companyRepository.create(companyData);
  
  console.log('Company created:', company.toJSON());

  res.status(201).json({
    status: "success",
    data: {
      company,
    },
  });
});

// Update company
exports.updateCompany = catchAsync(async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;
  
  console.log('Updating company with ID:', id);
  console.log('Update data:', updateData);
  
  // Check if company exists
  const existingCompany = await companyRepository.findById(id);
  if (!existingCompany) {
    throw new AppError("Company not found", 404);
  }

  // Check for duplicate email if updating
  if (updateData.email && updateData.email !== existingCompany.email) {
    const companyWithEmail = await companyRepository.findByEmail(updateData.email);
    if (companyWithEmail && companyWithEmail.id !== parseInt(id)) {
      throw new AppError("Company with this email already exists", 400);
    }
  }

  // Check for duplicate commercial register if updating
  if (updateData.commercialRegistrationNumber && 
      updateData.commercialRegistrationNumber !== existingCompany.commercialRegistrationNumber) {
    const companyWithCR = await companyRepository.findByCommercialRegister(
      updateData.commercialRegistrationNumber
    );
    if (companyWithCR && companyWithCR.id !== parseInt(id)) {
      throw new AppError("Company with this commercial register already exists", 400);
    }
  }

  // Check for duplicate tax number if updating
  if (updateData.taxRegistrationNumber && 
      updateData.taxRegistrationNumber !== existingCompany.taxRegistrationNumber) {
    const companyWithTax = await companyRepository.findByTaxNumber(
      updateData.taxRegistrationNumber
    );
    if (companyWithTax && companyWithTax.id !== parseInt(id)) {
      throw new AppError("Company with this tax number already exists", 400);
    }
  }

  const updatedCompany = await companyRepository.update(id, updateData);
  
  console.log('Company updated:', updatedCompany.toJSON());

  res.status(200).json({
    status: "success",
    data: {
      company: updatedCompany,
    },
  });
});

// Delete company
exports.deleteCompany = catchAsync(async (req, res) => {
  const { id } = req.params;
  
  console.log('Deleting company with ID:', id);
  
  await companyRepository.delete(id);
  
  console.log('Company deleted successfully');

  res.status(204).json({
    status: "success",
    data: null,
  });
});


// Get all companies (admin only)
exports.getAllCompanies = catchAsync(async (req, res) => {
  const { page = 1, limit = 100000000, search, status } = req.query;
  
  console.log('Getting all companies with filters:', { page, limit, search, status });
  
  const result = await companyRepository.findAll({
    page: parseInt(page),
    limit: parseInt(limit),
    search,
    status,
  });
  
  console.log('Companies found:', result.companies.length, 'Total:', result.total);

  res.status(200).json({
    status: "success",
    data: result,
  });
});
