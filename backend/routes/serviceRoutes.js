
const express = require("express");
const router = express.Router();

const {
  createService,
  getAllServices,
  getServiceById,
  getMyServices,
  updateService,
  deleteService,
} = require("../controllers/serviceController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

// Public routes
router.get("/", getAllServices);

// Provider-only routes
router.post(
  "/",
  protect,
  authorizeRoles("provider"),
  createService
);

router.get(
  "/my-services",
  protect,
  authorizeRoles("provider"),
  getMyServices
);

router.get("/:id", getServiceById);

router.put(
  "/:id",
  protect,
  authorizeRoles("provider"),
  updateService
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("provider"),
  deleteService
);

module.exports = router;
