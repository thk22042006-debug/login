const jwt = require("jsonwebtoken");

const MiddlewareController = {
  // verify token
  verifyToken: (req, res, next) => {
    const token = req.headers.token;

    if (token) {
      const accessToken = token.split(" ")[1];

      jwt.verify(accessToken, process.env.MY_SECRET_KEY, (err, user) => {
        if (err) {
          return res.status(403).json("token is not valid");
        }

        req.user = user;
        next();
      });
    } else {
      return res.status(401).json("you're not authenticated");
    }
  },



  verifyTokenAndAdmin: ( req, res, next)=>{
    MiddlewareController.verifyToken(req, res, () =>{
      if( req.user.id==req.params.id || req.user.admin){
        next();
      }else{
        res.status(403).json("you are not admin");
      }
    })
  }
};

module.exports = MiddlewareController;
