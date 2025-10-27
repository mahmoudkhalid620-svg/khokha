const { Company } = require("../index");
const { Op } = require("sequelize");

class CompanyRepository {
  // Get company by ID
  async findById(id, options = {}) {
    try {
      const company = await Company.findByPk(id, options);
      return company;
    } catch (error) {
      throw error;
    }
  }

  // Get company by email
  async findByEmail(email) {
    try {
      const company = await Company.findOne({
        where: { email },
      });
      return company;
    } catch (error) {
      throw error;
    }
  }

  // Create new company
  async create(companyData) {
    try {
      const company = await Company.create(companyData);
      return company;
    } catch (error) {
      throw error;
    }
  }

  // Update company
  async update(id, updateData) {
    try {
      const [updatedCount] = await Company.update(updateData, {
        where: { id },
      });
      
      if (updatedCount === 0) {
        throw new Error("Company not found");
      }
      
      const updatedCompany = await this.findById(id);
      return updatedCompany;
    } catch (error) {
      throw error;
    }
  }

  // Delete company
  async delete(id) {
    try {
      const deletedCount = await Company.destroy({
        where: { id },
      });
      
      if (deletedCount === 0) {
        throw new Error("Company not found");
      }
      
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Get all companies with pagination
  async findAll(options = {}) {
    try {
      const {
        page = 1,
        limit = 10,
        search,
        status,
      } = options;

      const where = {};
      if (search) {
        where[Op.or] = [
          { arabicName: { [Op.like]: `%${search}%` } },
          { englishName: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } },
        ];
      }
      
      if (status) {
        where.status = status;
      }

      const { rows, count } = await Company.findAndCountAll({
        where,
        order: [["createdAt", "DESC"]],
        limit: Number(limit),
        offset: (Number(page) - 1) * Number(limit),
      });

      return {
        companies: rows,
        total: count,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(count / Number(limit)),
      };
    } catch (error) {
      throw error;
    }
  }

  // Get company by commercial register
  async findByCommercialRegister(commercialRegister) {
    try {
      const company = await Company.findOne({
        where: { commercialRegistrationNumber: commercialRegister },
      });
      return company;
    } catch (error) {
      throw error;
    }
  }

  // Get company by tax number
  async findByTaxNumber(taxNumber) {
    try {
      const company = await Company.findOne({
        where: { taxRegistrationNumber: taxNumber },
      });
      return company;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new CompanyRepository();
