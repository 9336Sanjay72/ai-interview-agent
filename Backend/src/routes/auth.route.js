const express=require('express');
const authRouter=express.Router();
const Auth=require('../controllers/auth.controller');
authRouter.post('/google',Auth.googleAuth);
authRouter.get('/logout',Auth.loggedOut);
module.exports=authRouter;