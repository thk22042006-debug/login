const Users = require("../models/model");
const jwt = require("jsonwebtoken");

class LogginController {
  // ====== REGISTER ======
  createLoggin = async (req, res) => {
    console.log("REQ BODY:", req.body);
    const { sdt, username, email, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Thiếu username hoặc password" });
    }

    try {
      await Users.User.create({
        sdt,
        username,
        email,
        password,
        provider: "local",
      });

      return res.redirect("/register/login");
    } catch (err) {
      console.error("REGISTER ERROR:", err);

      if (err.code === 11000) {
        return res.status(400).json({
          message: "Username hoặc email đã tồn tại",
        });
      }

      return res.status(500).json({
        message: "Lỗi khi đăng ký",
        error: err.message,
      });
    }
  };

  // ====== ACCESS TOKEN ======
  //generateAccessToken(user) {
  //  return jwt.sign(
   //   { id: user._id || user.id, admin: user.admin },
    //  process.env.MY_SECRET_KEY,
    //  { expiresIn: "1d" },
   // );
 // }

  // ====== REFRESH TOKEN ======
  //generateRefreshToken(user) {
   // return jwt.sign(
    //  { id: user._id || user.id, admin: user.admin },
    //  process.env.MY_SECRET_KEY,
    //  { expiresIn: "365d" },
   // );
  //}

  // ====== LOGIN ======
  NextLoggin = async (req, res) => {
    console.log("REQ BODY:", req.body);

    try {
      const user = await Users.User.findOne({ username: req.body.username });

      if (!user) {
        return res.json({ message: "username không tồn tại" });
      }

      if (user.password !== req.body.password) {
        return res.json({ message: "mật khẩu không đúng" });
      }

      //const accessToken = this.generateAccessToken(user);
      //const refreshToken = this.generateRefreshToken(user);

      //user.accessToken = accessToken;
      //await user.save();

      //res.cookie("refreshToken", refreshToken, {
       // httpOnly: true,
       // secure: false,
      //  sameSite: "strict",
      //  path: "/",
      //});

      //const { password, ...others } = user._doc;

      
      //return res.status(200).json({
       // ...others,
      //  accessToken,
     // });
      req.login(user, (err) => {
        if(user.role==="admin"|| user.admin === true){
          return res.redirect("/admin/dashboard");
        }
        if(err){
          return res.status(500).json({message: "login faild", error: err.message})
        }
        return res.redirect("/")
      })
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: "lỗi server" });
    }
  };

  // ====== REFRESH TOKEN ======
  //refreshToken = (req, res) => {
  //  const refreshToken = req.cookies.refreshToken;

   // if (!refreshToken) {
   //   return res.status(401).json("you are not authorized");
   // }

   // jwt.verify(refreshToken, process.env.MY_SECRET_KEY, (err, user) => {
    //  if (err) {
     //   return res.status(403).json("refresh token is not valid");
     // }

     // const newAccessToken = this.generateAccessToken(user);
     // const newRefreshToken = this.generateRefreshToken(user);

     // res.cookie("refreshToken", newRefreshToken, {
     //   httpOnly: true,
     //   secure: false,
     //   sameSite: "strict",
     //   path: "/",
      //});

      //return res.status(200).json({
       // accessToken: newAccessToken,
     // });
    //});
 // };
}

module.exports = new LogginController();


/* 
const Users = require("../models/model");
const bcrypt = require('bcrypt);
class Loggin{
   register: async( req, res) =>{
    try {
        const salt = await bcrypt.genSalt(10);
        const hashed = await bcrypt.hash(req.body.password, salt);
          // create neww user
        const newUser = await new User({
            username: req.body.username,
            email: req.body.email,
            sdt: req.body.sdt,
            password: hashed,
        })
        const user = await newUser.save();
        res.redirect("/loggin");
    }
    catch( err ){
       res.json(err)
    }
    }
}
*/
