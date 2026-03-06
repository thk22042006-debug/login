const express = require("express");
const router = express.Router();

const UserController = require("../app/controllers/UserController")
const MiddlewareController = require("../app/middelwares/auth.middelware")

// Get all users
router.get("/all", MiddlewareController.verifyToken, UserController.getAllUsers);


// DELETE USER BY ID

module.exports = router;