const express=require('express');
const {isAuth} =require('../middleware/isAuth.middleware.js');
const upload= require ('../middleware/multer.js')
const {analyzeResume}=require('../controllers/interview.controller.js')

const interviewRouter=express.Router();
interviewRouter.post("/resume",isAuth,upload.single("resume"),analyzeResume)

module.exports=interviewRouter