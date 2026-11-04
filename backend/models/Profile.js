const mongoose = require("mongoose");

// Singleton-style document: the portfolio has exactly one profile record.
const profileSchema = new mongoose.Schema(
  {
    name: { type: String, default: "Ganesh Palisetty" },
    headline: {
      type: String,
      default: "Full-Stack Web Developer · Android Developer · Cloud Enthusiast",
    },
    heroTitle: {
      type: String,
      default: "Building digital experiences that matter.",
    },
    heroSubtitle: {
      type: String,
      default:
        "I build scalable web applications, native Android apps, and cloud-powered systems — from database schema to deployed product.",
    },
    bio: {
      type: String,
      default:
        "Ganesh Palisetty is a full-stack web and Android developer studying at NRI Institute of Technology, NRI University. He builds products end to end — architecture, backend, interface, and deployment — with a focus on scalable, database-driven systems.",
    },
    university: { type: String, default: "NRI Institute of Technology / NRI University" },
    phone: { type: String, default: "+91 8500808895" },
    email: { type: String, default: "" },
    location: { type: String, default: "" },
    availability: { type: String, default: "Open to opportunities" },
    isAvailable: { type: Boolean, default: true },
    social: {
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      twitter: { type: String, default: "" },
      whatsapp: { type: String, default: "" },
    },
    profileImage: { type: String, default: "" },
    resumeUrl: { type: String, default: "" },
    resumeUpdatedAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", profileSchema);
