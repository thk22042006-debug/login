const { User }= require("../models/model")


class AdminController {
  // GET /admin/dashboard
  async dashboard(req, res) {
    try {
      const user = req.user;
      let admins = [];
      let users = [];

      //SUPERADMIN xem được tất cả
      if (user.role === "superadmin") {
        admins = await User.find({ role: "admin" }); //lấy tất cả các admin
        users = await User.find({ role: "user" });
      }
      if (user.role === "admin") {
        admins = [user]; //admin ko query db, chỉ xem được chính mình
      }
      // req.user được gắn vào từ auth.middleware
      res.render("admin/dashboard", {
        admin: user,
        admins,
        users,
      });
    } catch (error) {
      console.error("admin dashboard error: ", error);
      res.status(500).send("500");
    }
  }

  // GET /admin/user
  async listUsers(req, res) {
    try {
      const users = await User.find();
      res.render("admin/users", {
        admin: req.user,
        users,
      });
    } catch (error) {
      console.error("admin listUsers error: ", error);
      res.status(500).send("500");
    }
  }

  //GET /admin/profile
  profile(req, res) {
    res.render("admin/profile", {
      admin: req.user,
    });
  }

  //DELETE /admin/user/:id
  //deleteUser(req, res, next) {
  //  User.delete({ _id: req.params.id })
   //   .then(() => {
   //     res.redirect("/admin/users/trash");
   //   })
   //   .catch(next);
  //}

  //DELETE
  destroyUser(req, res, next) {
    User.deleteOne({ _id: req.params.id })
      .then(() => {
        res.redirect("/admin/users");

        //xóa hẳn
      })
      .catch(next);
  }


  //[POST ] /admin/handle-form-actions
  handleFormActions(req, res, next) {
    switch (req.body.action) {
      case "delete":
        User.delete({ _id: { $in: req.body.userIds } })
          //delete là hàm xóa mềm
          .then(() => res.redirect("/admin/users/trash"))
          .catch(next);
        break;
      default:
        res.json({ message: "Action is invalid" });
    }
  }
}


module.exports = new AdminController();