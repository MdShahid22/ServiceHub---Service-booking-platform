
const express = require("express");
const router = express.Router();

const {
  createBooking,
  getMyBookings,
  getProviderBookings,
  updateBookingStatus,
  cancelBooking,
  getBookingById,
} = require("../controllers/bookingController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

// Customer routes
router.post(
  "/",
  protect,
  authorizeRoles("customer"),
  createBooking
);

router.get(
  "/my-bookings",
  protect,
  authorizeRoles("customer"),
  getMyBookings
);

router.put(
  "/:id/cancel",
  protect,
  authorizeRoles("customer"),
  cancelBooking
);

// Provider routes
router.get(
  "/provider",
  protect,
  authorizeRoles("provider"),
  getProviderBookings
);

router.put(
  "/:id/status",
  protect,
  authorizeRoles("provider"),
  updateBookingStatus
);

// Customer or provider can view a particular booking
router.get(
  "/:id",
  protect,
  getBookingById
);

module.exports = router;
