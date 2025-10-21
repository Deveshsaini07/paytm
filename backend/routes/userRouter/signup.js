const {User, Account} = require('../../db');
const z = require('zod');
const jwt = require('jsonwebtoken');
const JWT_SECRET = require('../../config');



async function SignUp(req,res){
    try {
        const {username,firstname,lastname,password} = {...req.body};
        // zod
        if(!username || !firstname || !lastname || !password){
            res.status(400).json({
                msg:"necessary feilds"
            })
        }
        const prevUser = await User.findOne({username:username});
        if(prevUser){
            res.status(400).json({
                msg:"username already existes"
            });
            return;
        }
        const data = await User.create({
            username,
            firstname,
            lastname,
            password
        });
        const initialBalance = parseInt(1 + Math.random()*10000);
        const AccountEnter = await Account.create({
            userId:data._id,
            balance:initialBalance,
        });
        if(!AccountEnter){
            res.status(500).json({
                msg:"couldnt add data in Account"
            })
            return;
        }
        res.status(200).json({
            msg:"successfully signup"
        })
        
    }
    catch (error) {
        res.status(500).json({
            msg:"error in signUp"
        })
    }
}

module.exports =  {SignUp};