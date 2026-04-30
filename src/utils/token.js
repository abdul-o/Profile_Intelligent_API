const jwt = require("jsonwebtoken");

// Access token (3 mins)
exports.generateAccessToken = (user) => {
  return jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "3m" }
  );
};

// Refresh token (5 mins)
exports.generateRefreshToken = (user) => {
  return jwt.sign(
    { userId: user.id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "5m" }
  );
};