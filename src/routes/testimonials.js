const express = require("express");
const router = express.Router();

const ctrl = require("../controllers/testimonialController");
const auth = require("../middlewares/auth");
const role = require("../middlewares/role");

// Public
router.get("/", ctrl.getTestimonials);

// CMS
router.post("/", auth, role(["admin", "editor"]), ctrl.createTestimonial);
router.put("/:id", auth, role(["admin", "editor"]), ctrl.updateTestimonial);
router.delete("/:id", auth, role(["admin"]), ctrl.deleteTestimonial);

module.exports = router;
