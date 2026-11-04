const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

// Verifies the JWT sent either as an httpOnly cookie or a Bearer token,
// then attaches the authenticated admin to req.admin.
async function protect(req, res, next) {
  try {
    let token;

    if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    } else if (req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ success: false, message: "Not authenticated." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.id);

    if (!admin) {
      return res.status(401).json({ success: false, message: "Admin account no longer exists." });
    }

    req.admin = admin;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Session invalid or expired." });
  }
}

module.exports = { protect };
