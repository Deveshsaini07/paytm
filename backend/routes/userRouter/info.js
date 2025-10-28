const { User } = require("../../db");

async function Info(req,res){
    try {
        const userId = req.userId;
        const data = await User.findById(userId);
        res.status(200).json({
            data
        })
    } catch (error) {
        res.send(500).json({
            msg:"error in get info"
        })
    }
}

module.exports = {Info};