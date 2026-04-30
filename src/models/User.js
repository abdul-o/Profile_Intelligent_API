const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  id: String, // UUID v7
  github_id: { type: String, unique: true },
  username: String,
  email: String,
  refresh_token: String,
  avatar_url: String,
  role: {
    type: String,
    enum: ["admin", "analyst"],
    default: "analyst"
  },
  is_active: {
    type: Boolean,
    default: true
  },
  last_login_at: Date,
  created_at: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("User", userSchema);