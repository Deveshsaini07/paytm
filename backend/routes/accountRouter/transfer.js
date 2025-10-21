const {Account, User}  = require('../../db');

async function Transfer(req,res){
    try {
        let {to,amount} = req.body;
        amount = parseInt(amount);
        console.log(to,amount);
        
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
        await Account.findByIdAndUpdate(otherUser._id,{
            $inc:{balance:amount}
        })
        await Account.findByIdAndUpdate(currentUser._id,{
            $inc:{balance:-amount}
        })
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