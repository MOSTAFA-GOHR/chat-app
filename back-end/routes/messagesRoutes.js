const express = require("express");
const authController = require("../controllers/authController");
const { uploadFiles, resizing } = require("../utils/upload");
const messageController = require("../controllers/messageController");

const router = express.Router();

router.post(
  "/",
  authController.protect,
  uploadFiles,
  resizing,
  messageController.createMessage,
);

module.exports = router;
