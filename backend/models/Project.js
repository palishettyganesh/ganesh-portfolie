const mongoose = require("mongoose");

const mediaSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String },
    type: { type: String, enum: ["image", "video"], default: "image" },
    caption: { type: String, default: "" },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    subtitle: { type: String, default: "" },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["Full Stack", "Frontend", "Backend", "Android", "Cloud"],
      required: true,
    },
    technologies: [{ type: String }],
    thumbnail: mediaSchema,
    gallery: [mediaSchema],
    videoDemo: mediaSchema,
    githubUrl: { type: String, default: "" },
    liveUrl: { type: String, default: "" },
    role: { type: String, default: "" },
    challenge: { type: String, default: "" },
    solution: { type: String, default: "" },
    results: { type: String, default: "" },
    architecture: [{ label: String, description: String }],
    developmentProcess: { type: String, default: "" },
    challenges: { type: String, default: "" },
    lessonsLearned: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    status: { type: String, enum: ["draft", "published"], default: "published" },
  },
  { timestamps: true }
);

projectSchema.index({ title: "text", description: "text", technologies: "text" });

module.exports = mongoose.model("Project", projectSchema);
