//XÁC THỰC JWT TOKEN


const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next)=>{
    const authHeader = req.headers.token;
    if(!authHeader){
        return res.status(401).json("you're not authenticated");

    }
    
    const accessToken = authHeader.split(" ")[1];
    jwt.verify(accessToken, process.env.MY_SECRET_KEY,( err, user)=>{
        if(err){
            return res.status(403).json("token is not valid");
            
        }
        req.user = user;
        next();
    })
}

module.exports = { verifyToken};