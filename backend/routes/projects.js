const express = require("express");
const { body } = require("express-validator");
const Project = require("../models/Project");
const { protect } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// GET /api/projects
// Public listing with optional ?category=&search=&featured=true
router.get("/", async (req, res, next) => {
  try {
    const { category, search, featured } = req.query;
    const query = { status: "published" };

    if (category && category !== "All") query.category = category;
    if (featured === "true") query.featured = true;
    if (search) query.$text = { $search: search };

    const projects = await Project.find(query).sort({ order: 1, createdAt: -1 });
    res.json({ success: true, count: projects.length, projects });
  } catch (err) {
    next(err);
  }
});

// Admin listing includes drafts.
router.get("/admin", protect, async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.json({ success: true, count: projects.length, projects });
  } catch (err) {
    next(err);
  }
});

router.get("/:slug", async (req, res, next) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug, status: "published" });
    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found." });
    }
    res.json({ success: true, project });
  } catch (err) {
    next(err);
  }
});

router.post(
  "/",
  protect,
  [
    body("title").trim().notEmpty().withMessage("Title is required."),
    body("description").trim().notEmpty().withMessage("Description is required."),
    body("category").isIn(["Full Stack", "Frontend", "Backend", "Android", "Cloud"]),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const payload = { ...req.body };
      payload.slug = payload.slug ? slugify(payload.slug) : slugify(payload.title);

      const exists = await Project.findOne({ slug: payload.slug });
      if (exists) payload.slug = `${payload.slug}-${Date.now().toString().slice(-4)}`;

      const project = await Project.create(payload);
      res.status(201).json({ success: true, project });
    } catch (err) {
      next(err);
    }
  }
);

router.put("/:id", protect, async (req, res, next) => {
  try {
    if (req.body.title && !req.body.slug) {
      req.body.slug = slugify(req.body.title);
    }
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found." });
    }
    res.json({ success: true, project });
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", protect, async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found." });
    }
    res.json({ success: true, message: "Project deleted." });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
