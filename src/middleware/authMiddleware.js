const jwt = require("jsonwebtoken");

exports.protect = (req, res, next) => {
  try {
    // ✅ Get token from cookies
    const token = req.cookies.access_token;

    if (!token) {
      return res.status(401).json({
        status: "error",
        message: "Not authorized, no token"
      });
    }

    // 🔐 Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to request
    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      status: "error",
      message: "Invalid or expired token"
    });
  }
};