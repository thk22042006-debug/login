const { User } = require("../models/model");

class ForgetController {
  // GET /forget/reset-password
  static resetPasswordPage(req, res) {
    return res.render("forgetpass");
  }

  // POST /forget/reset-password
  static async resetPassword(req, res) {
    try {
      const { email, sdt, newPassword } = req.body;

      if (!email || !sdt || !newPassword) {
        return res.status(400).send("Thiếu dữ liệu");
      }

      const user = await User.findOne({ email, sdt });
      if (!user) {
        return res.status(404).send("Email hoặc SĐT không tồn tại");
      }

      user.password = newPassword; 
      await user.save();
      res.redirect("/register/login");
      
    } catch (err) {
      console.error(err);
      res.status(500).send("Lỗi server");
    }
  }
}

module.exports = ForgetController;
