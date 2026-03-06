const express = require("express");
const router = express.Router();
const ForgetController = require("../app/controllers/forgetController");

console.log("🔥 FORGET ROUTER LOADED");

// GET page
router.get("/reset-password", ForgetController.resetPasswordPage);

// POST form
router.post("/reset-password", ForgetController.resetPassword);

module.exports = router;
