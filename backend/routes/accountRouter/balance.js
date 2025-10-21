const { default: mongoose } = require('mongoose');
const {Account} = require('../../db');

async function Balance(req,res){
    try {
        const userId = req.userId;
        console.log(userId);
        
        const data = await Account.findOne({userId:userId});
        if(!data){
            res.status(404).json({
                msg:"no balnce found"
            });
            return;
        }
        res.status(200).json({
            data
        })
    } catch (error) {
        res.status(500).json({
            msg:"error in balance"
        })
    }
}

module.exports = {Balance}