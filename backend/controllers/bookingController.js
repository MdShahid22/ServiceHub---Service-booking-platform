
const Booking = require("../models/Booking");
const Service = require("../models/Service");

// 1. Create a new booking (Customer only)
const createBooking = async (req, res) => {
  try {
    const { serviceId, bookingDate, address, notes } = req.body;

    if (!serviceId || !bookingDate || !address) {
      return res.status(400).json({
        message: "Please provide service, booking date and address",
      });
    }

    const selectedService = await Service.findOne({
      _id: serviceId,
      isActive: true,
    });

    if (!selectedService) {
      return res.status(404).json({
        message: "Service not found or unavailable",
      });
    }

    // Prevent providers from booking their own services
    if (selectedService.provider.toString() === req.user._id.toString()) {
      return res.status(400).json({
        message: "You cannot book your own service",
      });
    }

    const parsedDate = new Date(bookingDate);

    if (Number.isNaN(parsedDate.getTime()) || parsedDate <= new Date()) {
      return res.status(400).json({
        message: "Please provide a valid future booking date",
      });
    }

    const booking = await Booking.create({
      service: selectedService._id,
      customer: req.user._id,
      provider: selectedService.provider,
      bookingDate: parsedDate,
      address,
      notes,
    });

    const populatedBooking = await Booking.findById(booking._id)
      .populate("service", "title category price")
      .populate("customer", "name email")
      .populate("provider", "name email");

    res.status(201).json({
      message: "Booking created successfully",
      booking: populatedBooking,
    });
  } catch (error) {
    console.error("Create booking error:", error.message);

    res.status(400).json({
      message: error.message,
    });
  }
};

// 2. Get bookings created by logged-in customer
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      customer: req.user._id,
    })
      .populate("service", "title category price")
      .populate("provider", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch your bookings",
    });
  }
};

// 3. Get bookings received by logged-in provider
const getProviderBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      provider: req.user._id,
    })
      .populate("service", "title category price")
      .populate("customer", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch provider bookings",
    });
  }
};

// 4. Update booking status (Provider only)
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["accepted", "rejected", "completed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid booking status",
      });
    }

    const booking = await Booking.findOne({
      _id: req.params.id,
      provider: req.user._id,
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    const validTransitions = {
      pending: ["accepted", "rejected"],
      accepted: ["completed"],
    };

    if (!validTransitions[booking.status]?.includes(status)) {
      return res.status(400).json({
        message: `Cannot change booking from ${booking.status} to ${status}`,
      });
    }

    booking.status = status;
    await booking.save();

    res.status(200).json({
      message: "Booking status updated successfully",
      booking,
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid booking ID",
    });
  }
};

// 5. Cancel booking (Customer only)
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      customer: req.user._id,
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    if (!["pending", "accepted"].includes(booking.status)) {
      return res.status(400).json({
        message: "This booking cannot be cancelled",
      });
    }

    booking.status = "cancelled";
    await booking.save();

    res.status(200).json({
      message: "Booking cancelled successfully",
      booking,
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid booking ID",
    });
  }
};

// 6. Get a particular booking
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("service", "title category price")
      .populate("customer", "name email")
      .populate("provider", "name email");

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    const isCustomer =
      booking.customer._id.toString() === req.user._id.toString();

    const isProvider =
      booking.provider._id.toString() === req.user._id.toString();

    if (!isCustomer && !isProvider) {
      return res.status(403).json({
        message: "You are not authorized to view this booking",
      });
    }

    res.status(200).json({ booking });
  } catch (error) {
    res.status(400).json({
      message: "Invalid booking ID",
    });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getProviderBookings,
  updateBookingStatus,
  cancelBooking,
  getBookingById,
};
