const Experience = require("../models/Experience");

exports.createExperience = async (req, res) => {
  try {
    const exp = await Experience.create(req.body);
    res.status(201).json(exp);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create experience" });
  }
};

exports.getExperience = async (req, res) => {
  try {
    const exp = await Experience.find().sort({ year: -1 });
    res.json(exp);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch experience" });
  }
};
