const express = require("express");
const { body } = require("express-validator");
const Experience = require("../models/Experience");
const { protect } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const { type } = req.query;
    const query = type ? { type } : {};
    const experience = await Experience.find(query).sort({ order: 1, startDate: -1 });
    res.json({ success: true, count: experience.length, experience });
  } catch (err) {
    next(err);
  }
});

router.post(
  "/",
  protect,
  [
    body("title").trim().notEmpty(),
    body("type").isIn(["Education", "Milestone", "Project", "Leadership", "Certification", "Achievement"]),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const entry = await Experience.create(req.body);
      res.status(201).json({ success: true, entry });
    } catch (err) {
      next(err);
    }
  }
);

router.put("/:id", protect, async (req, res, next) => {
  try {
    const entry = await Experience.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!entry) return res.status(404).json({ success: false, message: "Entry not found." });
    res.json({ success: true, entry });
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", protect, async (req, res, next) => {
  try {
    const entry = await Experience.findByIdAndDelete(req.params.id);
    if (!entry) return res.status(404).json({ success: false, message: "Entry not found." });
    res.json({ success: true, message: "Entry deleted." });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
