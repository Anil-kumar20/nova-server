const express = require("express");
const router = express.Router();

const ctrl = require("../controllers/blogsController");
const auth = require("../middlewares/auth");
const role = require("../middlewares/role");

// Public
router.get("/", ctrl.getBlogs);
router.get("/:slug", ctrl.getBlogBySlug);

// CMS
router.post("/", auth, role(["admin", "editor"]), ctrl.createBlog);
router.put("/:id", auth, role(["admin", "editor"]), ctrl.updateBlog);
router.delete("/:id", auth, role(["admin"]), ctrl.deleteBlog);

module.exports = router;
