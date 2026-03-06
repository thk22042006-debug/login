const { User } = require("../models/model");
console.log("User model:", User);
const UserController = {
    //GET ALL USERS
  getAllUsers: async (req, res) => {
    try {
      const users = await User.find();
      res.status(200).json(users);
    } catch (err) {
      console.error(err);
      res.status(500).json(err);
    }
  },


  deleteUsers: async ( req, res)=>{
    try {
      const user =await User.findById(req.params.id)  // xóa thật findByIdanDelete
      res.status(200).json("Delete success")
    }catch ( err ){
       res.status(500).json(err);
    }
  }
};

module.exports = UserController;
