const {User} = require('../../db');
const JWT_SECRET = require('../../config.js');
const jwt = require('jsonwebtoken')

async function SignIn(req,res){
    try {
        const {username,password} =  req.body;
        // zod
        if(!username || !password){
            res.status(400).json({
                msg:"necessary feilds"
            });
            return;
        }
        
        const data = await User.findOne({username,password});
        
        if(!data){
            res.status(400).json({
                msg:"not auth"
            });
            return;
        }
        const userId = data._id;
        
        const token = jwt.sign( {userId} , JWT_SECRET);
        res.cookie('token',token,{
            httpOnly: true,
            sameSite: true,
        })
        res.status(200).json({
            msg:"logged in successfully"
        })
        return;
    }
    catch (error) {
        res.status(400).json({
            msg:"error in signin"
        })
    }
}

module.exports =  {SignIn};