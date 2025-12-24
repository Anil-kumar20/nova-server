const Skill = require("../models/Skill");

// GET all skills (public)
exports.getSkills = async (req, res) => {
  try {
    const skills = await Skill.find().sort({ createdAt: -1 });
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch skills" });
  }
};

// CREATE skill (admin/editor)
exports.createSkill = async (req, res) => {
  try {
    const skill = await Skill.create(req.body);
    res.json(skill);
  } catch (err) {
    res.status(500).json({ message: "Failed to create skill" });
  }
};

// UPDATE skill (admin/editor)
exports.updateSkill = async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(skill);
  } catch (err) {
    res.status(500).json({ message: "Failed to update skill" });
  }
};

// DELETE skill (admin only)
exports.deleteSkill = async (req, res) => {
  try {
    await Skill.findByIdAndDelete(req.params.id);
    res.json({ message: "Skill deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete skill" });
  }
};
