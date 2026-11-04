const express = require("express");
const { body } = require("express-validator");
const rateLimit = require("express-rate-limit");
const Admin = require("../models/Admin");
const { protect } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");
const { generateToken, sendTokenCookie } = require("../utils/generateToken");

const router = express.Router();

// Slows down brute-force attempts against the single admin login form.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: "Too many login attempts. Try again later." },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post(
  "/login",
  loginLimiter,
  [
    body("email").isEmail().withMessage("Enter a valid email."),
    body("password").notEmpty().withMessage("Password is required."),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const admin = await Admin.findOne({ email: email.toLowerCase() }).select("+password");

      if (!admin || !(await admin.comparePassword(password))) {
        return res.status(401).json({ success: false, message: "Invalid credentials." });
      }

      admin.lastLogin = new Date();
      await admin.save();

      const token = generateToken(admin._id);
      sendTokenCookie(res, token);

      res.json({
        success: true,
        token, // also returned for clients that prefer header-based auth
        admin: { id: admin._id, name: admin.name, email: admin.email },
      });
    } catch (err) {
      next(err);
    }
  }
);

router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ success: true, message: "Logged out." });
});

router.get("/me", protect, (req, res) => {
  res.json({
    success: true,
    admin: { id: req.admin._id, name: req.admin.name, email: req.admin.email },
  });
});

router.put(
  "/password",
  protect,
  [
    body("currentPassword").notEmpty(),
    body("newPassword").isLength({ min: 8 }).withMessage("New password must be at least 8 characters."),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const admin = await Admin.findById(req.admin._id).select("+password");
      const ok = await admin.comparePassword(req.body.currentPassword);
      if (!ok) {
        return res.status(401).json({ success: false, message: "Current password is incorrect." });
      }
      admin.password = req.body.newPassword;
      await admin.save();
      res.json({ success: true, message: "Password updated." });
    } catch (err) {
      next(err);
    }
  }
);

module.exports = router;
