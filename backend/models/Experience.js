const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["Education", "Milestone", "Project", "Leadership", "Certification", "Achievement"],
      required: true,
    },
    title: { type: String, required: true },
    organization: { type: String, default: "" },
    description: { type: String, default: "" },
    startDate: { type: Date },
    endDate: { type: Date },
    isOngoing: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Experience", experienceSchema);
