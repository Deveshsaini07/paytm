const express = require('express');
const { SignIn } = require("./signin.js");
const { SignUp } = require("./signup.js");
const { Update } = require("./update.js");
const { Find } = require("./find.js");
const auth = require('../../middleware/auth.js');

const userRouter = express.Router();

userRouter.get('/signin',SignIn);
userRouter.post('/signup',SignUp);
userRouter.patch('/update',auth,Update);
userRouter.get('/find',auth,Find);

module.exports = userRouter;