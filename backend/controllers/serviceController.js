
const Service = require("../models/Service");

// 1. Create a new service
const createService = async (req, res) => {
  try {
    const { title, description, category, price, location } = req.body;

    if (!title || !description || !category || price === undefined || !location) {
      return res.status(400).json({
        message: "Please provide all required service details",
      });
    }

    const service = await Service.create({
      title,
      description,
      category,
      price,
      location,
      provider: req.user._id,
    });

    res.status(201).json({
      message: "Service created successfully",
      service,
    });
  } catch (error) {
    console.error("Create service error:", error.message);

    res.status(400).json({
      message: error.message,
    });
  }
};

// 2. Get all active services
const getAllServices = async (req, res) => {
  try {
    const services = await Service.find({ isActive: true })
      .populate("provider", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: services.length,
      services,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch services",
    });
  }
};

// 3. Get a single service by ID
const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id)
      .populate("provider", "name email");

    if (!service || !service.isActive) {
      return res.status(404).json({
        message: "Service not found",
      });
    }

    res.status(200).json({ service });
  } catch (error) {
    res.status(400).json({
      message: "Invalid service ID",
    });
  }
};

// 4. Get services created by logged-in provider
const getMyServices = async (req, res) => {
  try {
    const services = await Service.find({
      provider: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: services.length,
      services,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch your services",
    });
  }
};

// 5. Update a service
const updateService = async (req, res) => {
  try {
    const allowedFields = [
      "title",
      "description",
      "category",
      "price",
      "location",
      "isActive",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const service = await Service.findOneAndUpdate(
      {
        _id: req.params.id,
        provider: req.user._id,
      },
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!service) {
      return res.status(404).json({
        message: "Service not found or you are not authorized to update it",
      });
    }

    res.status(200).json({
      message: "Service updated successfully",
      service,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// 6. Delete a service
const deleteService = async (req, res) => {
  try {
    const service = await Service.findOneAndDelete({
      _id: req.params.id,
      provider: req.user._id,
    });

    if (!service) {
      return res.status(404).json({
        message: "Service not found or you are not authorized to delete it",
      });
    }

    res.status(200).json({
      message: "Service deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid service ID",
    });
  }
};

module.exports = {
  createService,
  getAllServices,
  getServiceById,
  getMyServices,
  updateService,
  deleteService,
};
