const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["Frontend", "Backend", "Database", "Cloud", "Mobile", "Tools", "Professional"],
      required: true,
    },
    description: { type: String, default: "" },
    icon: { type: String, default: "" },
    proficiency: { type: Number, min: 0, max: 100, default: 80 },
    relatedProjects: [{ type: mongoose.Schema.Types.ObjectId, ref: "Project" }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Skill", skillSchema);
