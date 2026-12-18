
const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Service title is required"],
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Service description is required"],
      trim: true,
    },

    category: {
      type: String,
      required: [true, "Service category is required"],
      enum: [
        "Electrician",
        "Plumber",
        "Carpenter",
        "AC Repair",
        "Cleaning",
        "Painting",
        "Other",
      ],
    },

    price: {
      type: Number,
      required: [true, "Service price is required"],
      min: 0,
    },

    location: {
      type: String,
      required: [true, "Service location is required"],
      trim: true,
    },

    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Service = mongoose.model("Service", serviceSchema);

module.exports = Service;
