const express = require("express");
const router = express.Router();

const ctrl = require("../controllers/messagesController");
const auth = require("../middlewares/auth");
const role = require("../middlewares/role");

// Public (portfolio contact form)
router.post("/", ctrl.createMessage);

// CMS (admin inbox)
router.get("/", auth, role(["admin"]), ctrl.getMessages);
router.put("/:id/read", auth, role(["admin"]), ctrl.markRead);
router.delete("/:id", auth, role(["admin"]), ctrl.deleteMessage);

module.exports = router;
