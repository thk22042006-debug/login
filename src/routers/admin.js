const express = require("express");
const router = express.Router();

const { verifyAdmin}= require("../app/middelwares/admin.middleware");
const AdminController = require("../app/controllers/AdminController");
 

router.get("/dashboard", verifyAdmin, AdminController.dashboard);
router.get("/users", verifyAdmin, AdminController.listUsers);

router.get("/profile", verifyAdmin, AdminController.profile);



router.delete("/users/:id/force", verifyAdmin, AdminController.destroyUser);
router.post("/users/handle-form-actions", verifyAdmin, AdminController.handleFormActions)

module.exports = router;