const mongoose = require("mongoose");

const aboutSchema = new mongoose.Schema({
  heroTitle: String,
  heroSubtitle: String,

  title: String,
  description: String,

  skills: [String],

  interests: [String],

  email: String,
  location: String,
}, { timestamps: true });

module.exports = mongoose.model("About", aboutSchema);
