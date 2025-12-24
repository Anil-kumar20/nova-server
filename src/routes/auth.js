const express = require("express");
const router = express.Router();
const { login } = require("../controllers/authController");

// CMS login
router.post("/login", login);

module.exports = router;
