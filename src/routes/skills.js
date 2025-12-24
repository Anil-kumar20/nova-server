const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/skillsController");
const auth = require("../middlewares/auth");
const role = require("../middlewares/role");

// Public (frontend)
router.get("/", ctrl.getSkills);

// CMS
router.post("/", auth, role(["admin", "editor"]), ctrl.createSkill);
router.put("/:id", auth, role(["admin", "editor"]), ctrl.updateSkill);
router.delete("/:id", auth, role(["admin"]), ctrl.deleteSkill);

module.exports = router;
