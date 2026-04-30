const rateLimit = require("express-rate-limit");

// Auth routes → strict
exports.authLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10,
  message: {
    status: "error",
    message: "Too many requests, please try again later"
  }
});

// API routes → relaxed
exports.apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  message: {
    status: "error",
    message: "Too many requests, please try again later"
  }
});