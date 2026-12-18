
const express = require("express");
const router = express.Router();

const {
  createReview,
  getServiceReviews,
  getProviderReviews,
} = require("../controllers/reviewController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

// Customer submits a review
router.post(
  "/",
  protect,
  authorizeRoles("customer"),
  createReview
);

// Provider views received reviews
router.get(
  "/provider",
  protect,
  authorizeRoles("provider"),
  getProviderReviews
);

// Anyone can view reviews for a service
router.get(
  "/service/:serviceId",
  getServiceReviews
);

module.exports = router;
