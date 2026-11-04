const express = require("express");
const streamifier = require("streamifier");
const Media = require("../models/Media");
const { protect } = require("../middleware/auth");
const upload = require("../utils/multerUpload");
const { cloudinary, isCloudinaryConfigured } = require("../config/cloudinary");

const router = express.Router();

function guardCloudinary(req, res, next) {
  if (!isCloudinaryConfigured) {
    return res.status(503).json({
      success: false,
      message:
        "Cloudinary is not configured yet. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET to your .env file.",
    });
  }
  next();
}

function streamUpload(buffer, options) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(options, (err, result) => {
      if (result) resolve(result);
      else reject(err);
    });
    streamifier.createReadStream(buffer).pipe(stream);
  });
}

router.post("/upload", protect, guardCloudinary, upload.single("file"), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file provided." });
    }
    const resourceType = req.file.mimetype.startsWith("video") ? "video" : "image";
    const result = await streamUpload(req.file.buffer, {
      folder: "ganesh-portfolio",
      resource_type: resourceType,
    });

    const media = await Media.create({
      url: result.secure_url,
      publicId: result.public_id,
      type: resourceType,
      format: result.format,
      width: result.width,
      height: result.height,
      duration: result.duration,
      bytes: result.bytes,
      project: req.body.projectId || undefined,
    });

    res.status(201).json({ success: true, media });
  } catch (err) {
    next(err);
  }
});

router.get("/", protect, async (req, res, next) => {
  try {
    const media = await Media.find().sort({ createdAt: -1 }).populate("project", "title");
    res.json({ success: true, count: media.length, media });
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", protect, guardCloudinary, async (req, res, next) => {
  try {
    const media = await Media.findById(req.params.id);
    if (!media) return res.status(404).json({ success: false, message: "Media not found." });

    await cloudinary.uploader.destroy(media.publicId, {
      resource_type: media.type === "video" ? "video" : "image",
    });
    await media.deleteOne();

    res.json({ success: true, message: "Media deleted." });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
