const About = require("../models/About");

// GET about content (public)
exports.getAbout = async (req, res) => {
  try {
    const about = await About.findOne();
    res.json(about);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch about data" });
  }
};

// CREATE or UPDATE about content (admin only)
exports.upsertAbout = async (req, res) => {
  try {
    const { title, description, image } = req.body;

    let about = await About.findOne();

    if (about) {
      about.title = title;
      about.description = description;
      about.image = image;
      await about.save();
    } else {
      about = await About.create({ title, description, image });
    }

    res.json(about);
  } catch (err) {
    res.status(500).json({ message: "Failed to save about data" });
  }
};
