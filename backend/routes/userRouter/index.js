const express = require('express');
const { SignIn } = require("./signin.js");
const { SignUp } = require("./signup.js");
const { Update } = require("./update.js");
const { Find } = require("./find.js");
const { Info } = require("./info.js");
const auth = require('../../middleware/auth.js');

const userRouter = express.Router();

userRouter.post('/signin',SignIn);
userRouter.get('/info',auth,Info);
userRouter.post('/signup',SignUp);
userRouter.patch('/update',auth,Update);
userRouter.get('/find',auth,Find);

module.exports = userRouter;