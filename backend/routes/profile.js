const express = require("express");
const { body } = require("express-validator");
const Profile = require("../models/Profile");
const { protect } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

async function getOrCreateProfile() {
  let profile = await Profile.findOne();
  if (!profile) profile = await Profile.create({});
  return profile;
}

// Public: visitors need this to render the hero, footer, contact block, etc.
router.get("/", async (req, res, next) => {
  try {
    const profile = await getOrCreateProfile();
    res.json({ success: true, profile });
  } catch (err) {
    next(err);
  }
});

// Admin only: edit any profile field without touching source code.
router.put(
  "/",
  protect,
  [
    body("email").optional({ checkFalsy: true }).isEmail().withMessage("Enter a valid email."),
    body("phone").optional({ checkFalsy: true }).isLength({ max: 30 }),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const profile = await getOrCreateProfile();
      const editable = [
        "name",
        "headline",
        "heroTitle",
        "heroSubtitle",
        "bio",
        "university",
        "phone",
        "email",
        "location",
        "availability",
        "isAvailable",
        "social",
        "profileImage",
        "resumeUrl",
      ];
      editable.forEach((field) => {
        if (req.body[field] !== undefined) profile[field] = req.body[field];
      });
      if (req.body.resumeUrl) profile.resumeUpdatedAt = new Date();
      await profile.save();
      res.json({ success: true, profile });
    } catch (err) {
      next(err);
    }
  }
);

module.exports = router;
