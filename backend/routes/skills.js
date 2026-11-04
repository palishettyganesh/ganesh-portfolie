const express = require("express");
const { body } = require("express-validator");
const Skill = require("../models/Skill");
const { protect } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};
    const skills = await Skill.find(query).sort({ order: 1, name: 1 }).populate("relatedProjects", "title slug");
    res.json({ success: true, count: skills.length, skills });
  } catch (err) {
    next(err);
  }
});

router.post(
  "/",
  protect,
  [
    body("name").trim().notEmpty(),
    body("category").isIn(["Frontend", "Backend", "Database", "Cloud", "Mobile", "Tools", "Professional"]),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const skill = await Skill.create(req.body);
      res.status(201).json({ success: true, skill });
    } catch (err) {
      next(err);
    }
  }
);

router.put("/:id", protect, async (req, res, next) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!skill) return res.status(404).json({ success: false, message: "Skill not found." });
    res.json({ success: true, skill });
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", protect, async (req, res, next) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) return res.status(404).json({ success: false, message: "Skill not found." });
    res.json({ success: true, message: "Skill deleted." });
  } catch (err) {
    next(err);
  }
});

router.put("/reorder/bulk", protect, async (req, res, next) => {
  try {
    const { order } = req.body; // [{ id, order }]
    await Promise.all(
      order.map((item) => Skill.findByIdAndUpdate(item.id, { order: item.order }))
    );
    res.json({ success: true, message: "Skill order updated." });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
