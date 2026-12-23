const express = require("express");
const authcontroller = require("../controllers/authController");
const usersController = require("../controllers/usersController");

const router = express.Router();

router.get("/me", authcontroller.protect, authcontroller.me);
router.get("/", authcontroller.protect, usersController.getAllUsers);
module.exports = router;
