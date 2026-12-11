const express=require('express');
const paymentRouter=express.Router();
const AuthMiddleware=require('../middleware/isAuth.middleware');
const { createOrder, verifyPayment } = require('../controllers/payment.controller');
paymentRouter.post("/order",AuthMiddleware.isAuth,createOrder);
paymentRouter.post("/verify",AuthMiddleware.isAuth,verifyPayment);
module.exports=paymentRouter;