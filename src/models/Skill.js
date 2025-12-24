const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    level: {
      type: String, // Beginner | Intermediate | Advanced
      required: true,
    },
    icon: {
      type: String, // optional icon/image URL
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Skill", skillSchema);
