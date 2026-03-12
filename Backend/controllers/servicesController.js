const Service = require("../models/Service");

// 1️ Get All Services
exports.getAllServices = async (req, res) => {
  try {
    const services = await Service.findAll({
      order: [["createdAt", "DESC"]],
    });

    res.json({
      success: true,
      count: services.length,
      services,
    });
  } catch (error) {
    console.error("Error fetching services:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching services",
      error: error.message,
    });
  }
};

// 2️ Get Service By ID
exports.getServiceById = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await Service.findByPk(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.json({
      success: true,
      service,
    });
  } catch (error) {
    console.error("Error fetching service:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching service",
      error: error.message,
    });
  }
};

// 3️ Create New Service (Admin Only)
exports.createService = async (req, res) => {
  try {
    const { name, description, price, duration, category } = req.body;

    // Validate input
    if (!name || !price || !duration) {
      return res.status(400).json({
        success: false,
        message: "Name, price, and duration are required",
      });
    }

    // Check if service already exists
    const existingService = await Service.findOne({
      where: { name: name.toLowerCase() },
    });

    if (existingService) {
      return res.status(409).json({
        success: false,
        message: "Service already exists with this name",
      });
    }

    const newService = await Service.create({
      name,
      description,
      price: parseFloat(price),
      duration: parseInt(duration),
      category: category || "General",
    });

    res.status(201).json({
      success: true,
      message: "Service created successfully",
      service: newService,
    });
  } catch (error) {
    console.error("Error creating service:", error);
    res.status(500).json({
      success: false,
      message: "Error creating service",
      error: error.message,
    });
  }
};

// 4️ Update Service (Admin Only)
exports.updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, duration, category } = req.body;

    const service = await Service.findByPk(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    // Check if name is being changed and if new name already exists
    if (name && name !== service.name) {
      const existingService = await Service.findOne({
        where: { name: name.toLowerCase() },
      });

      if (existingService) {
        return res.status(409).json({
          success: false,
          message: "Service with this name already exists",
        });
      }
    }

    // Update only provided fields
    const updatedService = await service.update({
      name: name || service.name,
      description: description !== undefined ? description : service.description,
      price: price !== undefined ? parseFloat(price) : service.price,
      duration: duration !== undefined ? parseInt(duration) : service.duration,
      category: category || service.category,
    });

    res.json({
      success: true,
      message: "Service updated successfully",
      service: updatedService,
    });
  } catch (error) {
    console.error("Error updating service:", error);
    res.status(500).json({
      success: false,
      message: "Error updating service",
      error: error.message,
    });
  }
};

// 5️ Delete Service (Admin Only)
exports.deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await Service.findByPk(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    await service.destroy();

    res.json({
      success: true,
      message: "Service deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting service:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting service",
      error: error.message,
    });
  }
};

// 6️ Get Services By Category
exports.getServicesByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    const services = await Service.findAll({
      where: { category },
      order: [["name", "ASC"]],
    });

    if (services.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No services found in category: ${category}`,
      });
    }

    res.json({
      success: true,
      count: services.length,
      category,
      services,
    });
  } catch (error) {
    console.error("Error fetching services by category:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching services",
      error: error.message,
    });
  }
};

// 7️ Get Service Categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Service.findAll({
      attributes: [["category", "name"]],
      group: ["category"],
      raw: true,
    });

    // Get count of services per category
    const categoriesWithCount = await Promise.all(
      categories.map(async (cat) => {
        const count = await Service.count({
          where: { category: cat.name },
        });
        return { name: cat.name, count };
      })
    );

    res.json({
      success: true,
      count: categoriesWithCount.length,
      categories: categoriesWithCount,
    });
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching categories",
      error: error.message,
    });
  }
};

// 8️ Search Services
exports.searchServices = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
      });
    }

    const { Op } = require("sequelize");

    const services = await Service.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${q}%` } },
          { description: { [Op.iLike]: `%${q}%` } },
          { category: { [Op.iLike]: `%${q}%` } },
        ],
      },
      order: [["name", "ASC"]],
    });

    res.json({
      success: true,
      count: services.length,
      query: q,
      services,
    });
  } catch (error) {
    console.error("Error searching services:", error);
    res.status(500).json({
      success: false,
      message: "Error searching services",
      error: error.message,
    });
  }
};

// 9️ Get Services Within Price Range
exports.getServicesByPriceRange = async (req, res) => {
  try {
    const { minPrice, maxPrice } = req.query;

    if (!minPrice || !maxPrice) {
      return res.status(400).json({
        success: false,
        message: "minPrice and maxPrice are required",
      });
    }

    const { Op } = require("sequelize");

    const services = await Service.findAll({
      where: {
        price: {
          [Op.between]: [parseFloat(minPrice), parseFloat(maxPrice)],
        },
      },
      order: [["price", "ASC"]],
    });

    res.json({
      success: true,
      count: services.length,
      priceRange: { min: minPrice, max: maxPrice },
      services,
    });
  } catch (error) {
    console.error("Error fetching services by price:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching services",
      error: error.message,
    });
  }
};

//  Get Service Statistics
exports.getServiceStats = async (req, res) => {
  try {
    const totalServices = await Service.count();

    const averagePrice = await Service.findOne({
      attributes: [
        ["avg", "price", "avgPrice"],
        ["min", "price", "minPrice"],
        ["max", "price", "maxPrice"],
      ],
      raw: true,
    });

    const averageDuration = await Service.findOne({
      attributes: ["sequelize.fn('AVG', sequelize.col('duration'))", "avgDuration"],
      raw: true,
    });

    const categoryCounts = await Service.findAll({
      attributes: ["category", ["count", "count"]],
      group: ["category"],
      raw: true,
    });

    res.json({
      success: true,
      stats: {
        totalServices,
        averagePrice: Math.round(averagePrice.get("avgPrice") * 100) / 100,
        minPrice: averagePrice.get("minPrice"),
        maxPrice: averagePrice.get("maxPrice"),
        categories: categoryCounts,
      },
    });
  } catch (error) {
    console.error("Error fetching service stats:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching statistics",
      error: error.message,
    });
  }
};
