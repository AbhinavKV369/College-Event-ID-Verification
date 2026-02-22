const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Event title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Event description is required"],
      trim: true,
    },
    eligibleDepartments: {
      type: [String],
      required: [true, "At least one eligible department is required"],
    },
    date: {
      type: Date,
      required: [true, "Event date is required"],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Event", eventSchema);
