const express = require("express");
const router = express.Router();

const {
  createExperience,
  getExperience,
} = require("../controllers/experienceController");

// PUBLIC
router.get("/", getExperience);

// ADMIN (can add auth later)
router.post("/", createExperience);

module.exports = router;
