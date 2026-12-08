const express=require('express');
const {isAuth} =require('../middleware/isAuth.middleware.js');
const upload= require ('../middleware/multer.js')
const {analyzeResume, generateQuestion, submitAnswer, finishInterview, getMyInterviews, getInterviewReport}=require('../controllers/interview.controller.js')

const interviewRouter=express.Router();
interviewRouter.post("/resume",isAuth,upload.single("resume"),analyzeResume)
interviewRouter.post("/generate-questions",isAuth,generateQuestion)
interviewRouter.post("/submit-answer",isAuth,submitAnswer)
interviewRouter.post("/finish",isAuth,finishInterview)
interviewRouter.get("/get-interview",isAuth,getMyInterviews);
interviewRouter.get("/report/:id",isAuth,getInterviewReport);

module.exports=interviewRouter