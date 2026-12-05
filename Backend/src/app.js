const express=require('express');
const connectDb=require('./database/db');
const cookieParser = require('cookie-parser');
const cors=require('cors');
const authRouter = require('./routes/auth.route');
const userRouter = require('./routes/user.route');
const interviewRouter = require('./routes/interview.route');
const app=express();
connectDb();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));
app.use('/api/auth',authRouter);
app.use('/api/user',userRouter);
app.use('/api/interview',interviewRouter)
module.exports=app;