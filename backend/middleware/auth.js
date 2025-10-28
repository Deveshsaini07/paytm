const jwt = require('jsonwebtoken');
const JWT_SECRET = require('../config');

function auth(req,res,next){
    try {
        const token =  req.cookies.token;
        console.log("token is",token);
        
        const data = jwt.verify(token, JWT_SECRET);
        console.log(data);
        
        req.userId = data.userId;
        console.log("auth here", req.userId);
        next();
    } catch (error) {
        res.status(403).json({
            msg:"unauthorized"
        })
    }
}

module.exports = auth