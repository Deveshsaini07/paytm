const mongoose = require('mongoose');
const { number } = require('zod');

mongoose.connect('mongodb+srv://devesh07saini_db_user:nLW9t8ZTDyizYcPD@cluster0.luxrvsw.mongodb.net/paytm')
.then(()=>(
    console.log("connect to db")
))
.catch(()=>(
    console.log("cant connect to db")
));

const userSchema = new mongoose.Schema({
  username:String,
  firstname: String,
  lastname: String,
  password: String
});

const accountSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId, // Reference to User model
        ref: 'User',
        required: true
    },
    balance: {
        type: Number,
        required: true
    }
});

const Account = mongoose.model('Account', accountSchema);
const User = mongoose.model('User', userSchema);

module.exports = { User, Account };
