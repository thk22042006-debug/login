const verifyAdmin = (req, res, next) => {
  if (!req.isAuthenticated || !req.isAuthenticated()) {
    return res.status(401).json("you're not authenticated");
  }

  if (req.user.role === "superadmin" ) {
    return next();
  } 
  if(req.user.role==="admin"){
    return res.redirect("/my/home");
  }
  if(req.user.role==="user"){
   return res.redirect("/homepage");
  }
 
  return res.status(403).json("you're not allowed");
};

module.exports = { verifyAdmin };
