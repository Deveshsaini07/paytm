const {User} = require( '../../db');

async function Find(req,res){
    try {
        const firstname = req.query.firstname;
        // const lastname = req.query.lastname;
        if(!firstname){
            res.status(400).json({
                msg:"need atleast firtname"
            });
            return;
        }
        const data = await User.find({
            firstname:firstname
        }).select('-password');
        res.status(200).json({
            data
        });
    } catch (error) {
        res.status(500).json({
            msg:"error in find"
        })
    }
}

module.exports = {Find};