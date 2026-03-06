console.log("🔥 SERVER FILE RUNNING:", __filename);

require("dotenv").config();
const express = require("express");

const cors = require("cors");
const path = require("path");
const methodOverride = require("method-override");
const session = require("express-session");
const passport = require("passport");

const app = express();
const port = process.env.PORT || 3000;


/* ================== MIDDLEWARE ================== */
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(methodOverride("_method"));


/* ================== VIEW ENGINE ================== */
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "resources/view"));

/* ================== SESSION (BẮT BUỘC CHO PASSPORT) ================== */
app.use(
  session({
    secret: "secret_key",
    resave: false,
    saveUninitialized: false,
  }),
);

/* ================== PASSPORT ================== */
require("./config/passport");
app.use(passport.initialize());
app.use(passport.session());
app.use((req, res, next) => {
  console.log(">>> INCOMING:", req.method, req.url);
  next();
});
app.use((req, res, next) => {
  console.log("🔐 isAuthenticated:", req.isAuthenticated?.());
  console.log("👤 req.user:", req.user);
  next();
});
/* ================== STATIC FILES ================== */
app.use((req, res, next) => {
  if (req.url.includes('/css') || req.url.includes('/public')) {
    console.log("📂 Static file request:", req.url);
  }
  next();
});
app.use(express.static(path.join(__dirname, "public")));
/* ================== ROUTES ================== */
const LogRouter = require("./routers/loggin");
const AdminRouter = require("./routers/admin")
const homeRouter = require("./routers/home");
const allUserRouter = require("./routers/allUsers");
const forgetRouter = require("./routers/forget");


app.use("/forget", forgetRouter);
app.use("/users", allUserRouter);
app.use("/register", LogRouter);
app.use("/admin", AdminRouter);

app.use("/auth", require("./routers/auth"));
app.use("/my", homeRouter);
app.use("/", (req, res)=> res.redirect("/my/homepage"))

/* ================== DATABASE ================== */
const db = require("./config/db/index");
db.connect();

/* ================== SERVER ================== */


app.listen(port, () => {
  console.log("Server running at http://localhost:" + port);
});
