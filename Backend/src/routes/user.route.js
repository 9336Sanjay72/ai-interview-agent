const express=require('express');
const userRouter=express.Router();
const AuthMiddleware=require('../middleware/isAuth.middleware')
const user=require('../controllers/user.controller');
userRouter.get("/current-user",AuthMiddleware.isAuth,user.getCurrentUser);
module.exports=userRouter;