const {User} = require('../../db');
const z = require('zod');



async function Update(req,res){
    try {
        const _id = req.userId;
        const {newpassword} = req.body;
        // zod
        if(!newpassword){
            res.status(400).json({
                msg:"necessary feilds"
            });
            return;
        }
        
        const data = await User.findById(_id);
        if(!data){
            res.status(404).json({
                msg:"no user found"
            });
            return;
        }
        
        const updateData = await User.findByIdAndUpdate(_id,{
            password:newpassword
        })
        res.status(200).json({
            updateData
        })
    }
    catch (error) {
        res.status(400).json({
            msg:"error in update password"
        })
    }
}

module.exports = {Update};