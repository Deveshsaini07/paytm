const { default: mongoose } = require('mongoose');
const {Account, User}  = require('../../db');

async function Transfer(req,res){
    try {
        const to = req.params.id;
        const {amount} = req.body;
        // amount = parseInt(amount);
        console.log(to,amount);
        console.log("control is in tranfer on backend");
        
        
        const userId = req.userId
        if(!to || !amount){
            res.status(400).json({
                msg:"need to as well as from"
            });
            return;
        }
        //check if user have sufficient balnace or not
        const currentUser = await Account.findOne({
            userId:userId
        });
        if(currentUser.balance<amount){
            res.status(400).json({
                msg:"insufficient balance"
            });
            return;
        }
        //check other user
        const otherUser = await Account.findOne({userId:to});
        if(!otherUser){
            res.status(400).json({
                msg:"user not found"
            });
            return;
        }
        //update balnce
        const session = await mongoose.startSession();
        session.startTransaction();
        await Account.findByIdAndUpdate(otherUser._id,{
            $inc:{balance:amount}
        }).session(session);
        await Account.findByIdAndUpdate(currentUser._id,{
            $inc:{balance:-amount}
        }).session(session);
        await session.commitTransaction();
        res.status(200).json({
            msg:"success"
        })

    } catch (error) {
        res.status(500).json({
            msg:"error in transfer"
        })
    }
}

module.exports = {Transfer};