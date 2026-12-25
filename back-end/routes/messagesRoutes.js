const express = require("express");
const authController = require("../controllers/authController");
const { uploadFiles, resizing } = require("../utils/upload");
const messageController = require("../controllers/messageController");

const router = express.Router();

router.use(authController.protect);

router.post("/:id", uploadFiles, resizing, messageController.createMessage);
router.get("/conversations", messageController.getConversations);

router.get("/:id", messageController.getMessages);

module.exports = router;
