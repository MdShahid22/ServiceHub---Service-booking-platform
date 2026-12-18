
const Review = require("../models/Review");
const Booking = require("../models/Booking");

// 1. Create a review (Customer only)
const createReview = async (req, res) => {
  try {
    const { bookingId, rating, comment } = req.body;

    if (!bookingId || rating === undefined || !comment) {
      return res.status(400).json({
        message: "Please provide booking ID, rating and comment",
      });
    }

    if (!Number.isInteger(Number(rating)) || Number(rating) < 1 || Number(rating) > 5) {
      return res.status(400).json({
        message: "Rating must be a whole number between 1 and 5",
      });
    }

    const booking = await Booking.findOne({
      _id: bookingId,
      customer: req.user._id,
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    if (booking.status !== "completed") {
      return res.status(400).json({
        message: "You can only review completed bookings",
      });
    }

    const existingReview = await Review.findOne({
      booking: bookingId,
    });

    if (existingReview) {
      return res.status(409).json({
        message: "You have already reviewed this booking",
      });
    }

    const review = await Review.create({
      booking: booking._id,
      customer: req.user._id,
      provider: booking.provider,
      service: booking.service,
      rating: Number(rating),
      comment,
    });

    const populatedReview = await Review.findById(review._id)
      .populate("customer", "name")
      .populate("provider", "name")
      .populate("service", "title category");

    res.status(201).json({
      message: "Review submitted successfully",
      review: populatedReview,
    });
  } catch (error) {
    console.error("Create review error:", error.message);

    res.status(400).json({
      message: error.message,
    });
  }
};

// 2. Get reviews for a particular service
const getServiceReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      service: req.params.serviceId,
    })
      .populate("customer", "name")
      .sort({ createdAt: -1 });

    const averageRating =
      reviews.length > 0
        ? reviews.reduce((sum, review) => sum + review.rating, 0) /
          reviews.length
        : 0;

    res.status(200).json({
      count: reviews.length,
      averageRating: Number(averageRating.toFixed(1)),
      reviews,
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid service ID",
    });
  }
};

// 3. Get reviews received by a provider
const getProviderReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      provider: req.user._id,
    })
      .populate("customer", "name")
      .populate("service", "title category")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch provider reviews",
    });
  }
};

module.exports = {
  createReview,
  getServiceReviews,
  getProviderReviews,
};
