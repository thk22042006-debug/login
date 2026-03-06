const express = require("express");
const router = express.Router();

const HomeController = require("../app/controllers/HomeController");

// ROUTE /home
router.get("/home",HomeController.index);
router.get("/homepage",HomeController.homepage)


module.exports = router;
