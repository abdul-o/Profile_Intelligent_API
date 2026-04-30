const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  id: String,
  name: String,
  gender: String,
  gender_probability: Number,
  sample_size: Number,
  age: Number,
  age_group: String,
  country_id: String,
  country_name: String,
  country_probability: Number,
  created_at: String,
  refresh_token: String
});

module.exports = mongoose.model("Profile", profileSchema);