
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    // Service selected by the customer
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },

    // Customer who creates the booking
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Provider responsible for the service
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Requested appointment date and time
    bookingDate: {
      type: Date,
      required: [true, "Booking date is required"],
    },

    // Customer's service address
    address: {
      type: String,
      required: [true, "Service address is required"],
      trim: true,
    },

    // Additional instructions from the customer
    notes: {
      type: String,
      trim: true,
      default: "",
    },

    // Current booking status
    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "rejected",
        "completed",
        "cancelled",
      ],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

const Booking = mongoose.model("Booking", bookingSchema);

module.exports = Booking;
