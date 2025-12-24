const express = require("express");
const router = express.Router();

const ctrl = require("../controllers/projectsController");
const auth = require("../middlewares/auth");
const role = require("../middlewares/role");

// Public
router.get("/", ctrl.getProjects);
router.get("/:slug", ctrl.getProjectBySlug);

// CMS (protected)
router.post("/", auth, role(["admin"]), ctrl.createProject);
router.put("/:id", auth, role(["admin"]), ctrl.updateProject);
router.delete("/:id", auth, role(["admin"]), ctrl.deleteProject);

module.exports = router;
