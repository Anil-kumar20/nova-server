const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/aboutController");
const auth = require("../middlewares/auth");
const role = require("../middlewares/role");

// Public (frontend)
router.get("/", ctrl.getAbout);

// CMS (admin only)
router.put("/", auth, role(["admin"]), ctrl.upsertAbout);

module.exports = router;
