const express = require("express");
const router = express.Router();

const Controller = require("../app/controllers/Controller");

// GET /register
router.get("/", (req, res) => {
  res.render("item"); // trang đăng ký
});

// POST /register/createLoggin
router.post("/createLoggin", Controller.createLoggin);

// GET /register/login
router.get("/login", (req, res) => {
  res.render("loggin"); // trang đăng nhập
});

// POST /register/NextLoggin
router.post("/NextLoggin", Controller.NextLoggin);

//router.post("/refresh", Controller.refreshToken)

module.exports = router;
