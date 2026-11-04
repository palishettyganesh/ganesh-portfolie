const express = require("express");
const { body } = require("express-validator");
const rateLimit = require("express-rate-limit");
const Message = require("../models/Message");
const { protect } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

// Basic anti-spam: caps how many messages one IP can submit per window.
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 8,
  message: { success: false, message: "Too many messages sent. Please try again later." },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post(
  "/",
  contactLimiter,
  [
    body("name").trim().isLength({ min: 2, max: 120 }).withMessage("Name is required."),
    body("email").isEmail().withMessage("Enter a valid email."),
    body("message").trim().isLength({ min: 10, max: 5000 }).withMessage("Message is too short."),
    // Honeypot field: real visitors never fill this hidden input.
    body("website").optional({ checkFalsy: true }).isEmpty(),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      if (req.body.website) {
        // Silently accept-and-drop suspected bot submissions.
        return res.json({ success: true, message: "Message received." });
      }
      const { name, email, subject, message, projectType, timeline } = req.body;
      await Message.create({
        name,
        email,
        subject,
        message,
        projectType,
        timeline,
        ip: req.ip,
      });
      res.status(201).json({ success: true, message: "Message received." });
    } catch (err) {
      next(err);
    }
  }
);

router.get("/", protect, async (req, res, next) => {
  try {
    const { read, search } = req.query;
    const query = {};
    if (read === "true") query.isRead = true;
    if (read === "false") query.isRead = false;
    if (search) {
      query.$or = [
        { name: new RegExp(search, "i") },
        { email: new RegExp(search, "i") },
        { subject: new RegExp(search, "i") },
        { message: new RegExp(search, "i") },
      ];
    }
    const messages = await Message.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: messages.length, messages });
  } catch (err) {
    next(err);
  }
});

router.put("/:id/read", protect, async (req, res, next) => {
  try {
    const message = await Message.findByIdAndUpdate(
      req.params.id,
      { isRead: req.body.isRead ?? true },
      { new: true }
    );
    if (!message) return res.status(404).json({ success: false, message: "Message not found." });
    res.json({ success: true, message });
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", protect, async (req, res, next) => {
  try {
    const message = await Message.findByIdAndDelete(req.params.id);
    if (!message) return res.status(404).json({ success: false, message: "Message not found." });
    res.json({ success: true, message: "Message deleted." });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
