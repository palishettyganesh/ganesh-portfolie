const multer = require("multer");

// Files are held in memory only long enough to stream to Cloudinary —
// nothing is ever written to disk on the server.
const storage = multer.memoryStorage();

const ALLOWED_MIME = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "video/mp4",
  "video/webm",
  "video/quicktime",
];

function fileFilter(req, file, cb) {
  if (!ALLOWED_MIME.includes(file.mimetype)) {
    return cb(new Error("Unsupported file type."), false);
  }
  cb(null, true);
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB ceiling
});

module.exports = upload;
