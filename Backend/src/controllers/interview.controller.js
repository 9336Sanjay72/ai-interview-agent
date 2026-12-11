// // npm i pdfjs-dist  package used to convert pdf into data
// const fs =require('fs');
// const pdfjsLib = require("pdfjs-dist/legacy/build/pdf.mjs");
// const askAi =require('../services/groq.service.js');
// console.log("Interview controller loaded");
// const analyzeResume=async(req,res)=>{
//     console.log("Resume controller called");
//     try {
//         if(!req.file){
//             return res.status(400).json({message:"Resume required"});
//         }
//         const filePath=req.file.path;

//         const fileBuffer= await fs.promises.readFile(filePath);
//         const unit8Array=new Uint8Array(fileBuffer)
//         const pdf=await pdfjsLib.getDocument({data:unit8Array}).promise;
//         console.time("PDF Extraction");
//         let resumeText = "";
//          // extract text from all pages

//         for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
//         const page = await pdf.getPage(pageNum);
//         const content = await page.getTextContent();
//         const pageText = content.items.map((item) => item.str).join(" ");
//         resumeText += pageText + "\n";
//         }

//         const cleanText = resumeText
//         .replace(/\s+/g, " ")
//         .trim();
//         console.timeEnd("PDF Extraction");
//         const messages = [
//             {
//                 role: "system",
//                 content: `Extract structured data from resume.
//                     Return strictly valid JSON:
//                     {
//                     "role": "string",
//                     "experience": "string",
//                     "projects": ["project1", "project2"],
//                     "skills": ["skill1", "skill2"]
//                     }`
//             },
//             {
//                 role: "user",
//                 content: cleanText
//             }
//             ];
//             console.time("AI Response");
//             const aiResponse = await askAi(messages);
//             console.timeEnd("AI Response");
//             const parsed = JSON.parse(aiResponse);

//             fs.unlinkSync(filePath);


//             res.json({
//             role: parsed.role,
//             experience: parsed.experience,
//             projects: parsed.projects,
//             skills: parsed.skills,
//             resumeText: cleanText
//             });

//     } catch (error) {
//         console.error(error); 
//          console.log("API Status:", error.response?.status);
//         console.log("API Error:", error.response?.data);
//         console.log("API Headers:", error.response?.headers);

//         if (req.file && fs.existsSync(req.file.path)) {
//         fs.unlinkSync(req.file.path);
//         }
//         return res.status(500).json({ message: error.message });

//         }
// }
// module.exports={analyzeResume};


// npm i pdfjs-dist  package used to convert pdf into data
const User = require('../database/models/user.model.js')
const fs = require('fs');
const pdfjsLib = require("pdfjs-dist/legacy/build/pdf.mjs");
const askAi = require('../services/groq.service.js');
const Interview = require('../database/models/interview.model.js');
const { triggerAsyncId } = require('async_hooks');
console.log("Interview controller loaded");

const analyzeResume = async (req, res) => {
    console.log("Resume controller called");
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Resume required" });
        }
        const filePath = req.file.path;

        const fileBuffer = await fs.promises.readFile(filePath);
        const unit8Array = new Uint8Array(fileBuffer)
        const pdf = await pdfjsLib.getDocument({ data: unit8Array }).promise;
        console.time("PDF Extraction");
        let resumeText = "";
        // extract text from all pages

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
            const page = await pdf.getPage(pageNum);
            const content = await page.getTextContent();
            const pageText = content.items.map((item) => item.str).join(" ");
            resumeText += pageText + "\n";
        }

        const cleanText = resumeText
            .replace(/\s+/g, " ")
            .trim();
        console.timeEnd("PDF Extraction");
        const messages = [
            {
                role: "system",
                content: `Extract structured data from resume.
                    Return strictly valid JSON:
                    {
                    "role": "string",
                    "experience": "string",
                    "projects": ["project1", "project2"],
                    "skills": ["skill1", "skill2"]
                    }`
            },
            {
                role: "user",
                content: cleanText
            }
        ];
        console.time("AI Response");
        const aiResponse = await askAi(messages);
        console.timeEnd("AI Response");
        const parsed = JSON.parse(aiResponse);

        fs.unlinkSync(filePath);


        res.json({
            role: parsed.role,
            experience: parsed.experience,
            projects: parsed.projects,
            skills: parsed.skills,
            resumeText: cleanText
        });

    } catch (error) {
        console.error(error);
        console.log("API Status:", error.response?.status);
        console.log("API Error:", error.response?.data);
        console.log("API Headers:", error.response?.headers);

        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        return res.status(500).json({ message: error.message });

    }
}
const generateQuestion = async (req, res) => {
    try {
        let { role, experience, mode, resumeText, projects, skills } = req.body;
        role = role?.trim();
        experience = experience?.trim();
        mode = mode?.trim();

        if (!role || !experience || !mode) {
            return res.status(400).json({
                message: "Role,Experience,and MOde are required"
            })
        }
        const user = await User.findById(req.userId)
        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }
        if (user.credits < 20) {
            return res.status(400).json({
                message: "Not enought credits.Minimum 20 credits required."
            });
        }
        const projectText = Array.isArray(projects) && projects.length
            ? projects.join(", ")
            : "None";

        const skillsText = Array.isArray(skills) && skills.length
            ? skills.join(", ")
            : "None";

        const safeResume = resumeText?.trim() || "None";

        const userPrompt = `
          Role:${role}
          Experience:${experience}
          InterviewMode:${mode}
          Projects:${projectText}
          Skills:${skillsText}
          Resume:${safeResume} `;

        if (!userPrompt.trim()) {
            return res.status(400).json({
                message: "Prompt content is empty."
            });
        }
        // prompt for generating personalized interview questions
        const messages = [
            {
                role: "system",
                content: `
        You are a real human interviewer conducting a professional interview.

        Speak in simple, natural English as if you are directly talking to the candidate.

        Generate exactly 5 interview questions.

        Strict Rules:
        - Each question must contain between 15 and 25 words.
        - Each question must be a single complete sentence.
        - Do NOT number them.
        - Do NOT add explanations.
        - Do NOT add extra text before or after.
        - Return ONLY valid JSON in this format:
            {
                "questions": [
                    "Question 1",
                    "Question 2",
                    "Question 3",
                    "Question 4",
                    "Question 5"
                ]
            }
        - Keep language simple and conversational.
        - Questions must feel practical and realistic.
        Difficulty progression:
        Question 1 -> easy
        Question 2 -> easy
        Question 3 -> medium
        Question 4 -> medium
        Question 5 -> hard

        Make questions based on the candidate's role, experience, projects, skills, and resume details.
        `
            },
            {
                role: "user",
                content: userPrompt
            }
        ];
        const aiResponse = await askAi(messages);
        if (!aiResponse || !aiResponse.trim()) {
            return res.status(500).json({
                message: "AI return empty response."
            });
        }
        const parsed = JSON.parse(aiResponse);
        const questionsArray = parsed.questions;

        if (
            !Array.isArray(questionsArray) ||
            questionsArray.length !== 5 ||
            !questionsArray.every(q => typeof q === "string" && q.trim())
        ) {
            return res.status(500).json({
                message: "AI failed to generate valid questions."
            });
        }
        // yaha seinteriview create karane ka code

        const interview = await Interview.create({
            userId: user._id,
            role,
            experience,
            mode,
            resumeText: safeResume,
            questions: questionsArray.map((q, index) => ({
                question: q,
                difficulty: ["easy", "easy", "medium", "medium", "hard"][index],
                timeLimit: [60, 60, 90, 90, 120][index],
            }))
        })
        user.credits -= 20;
        await user.save();
        return res.json({
            interviewId: interview._id,
            creditsLeft: user.credits,
            userName: user.name,
            questions: interview.questions
        });

    } catch (error) {
        console.log("Interview Error:", error.message);
        return res.status(500).json({
            message: "Failed to generate interview."
        });
    }
}
const submitAnswer = async (req, res) => {
    try {
        const { interviewId, questionIndex, answer, timeTaken } = req.body;
        console.log("Interview ID:", interviewId);
        console.log("User ID:", req.userId);
        console.log("Question Index:", questionIndex);
        const interview = await Interview.findOne({
            _id: interviewId,
            userId: req.userId
        });
        console.log("Interview Found:", interview);

        if (!interview) {
            return res.status(404).json({
                message: "Interview not found."
            });
        }
        const question = interview.questions[questionIndex];
        if (!Number.isInteger(questionIndex) || !question) {
            return res.status(400).json({
                message: "Invalid question index."
            });
        }
        if (!answer) {
            question.score = 0;
            question.feedback = "You did not submit an answer.";
            question.answer = "";
            await interview.save();
            return res.json({
                feedback: question.feedback
            });
        }
        // if time exceeded
        if (timeTaken > question.timeLimit) {
            question.score = 0;
            question.feedback = "Time limit exceeded. Answer not evalu"; // partially covered on the right
            question.answer = answer;

            await interview.save();
            return res.json({
                feedback: question.feedback
            });
        }
        const messages = [
            {
                role: "system",
                content: `
            You are a professional human interviewer evaluating a candidate's answer in a real interview.

            Evaluate naturally and fairly, like a real person would.

            Score the answer in these areas (0 to 10):

            1. Confidence - Does the answer sound clear, confident, and well-presented?
            2. Communication - Is the language simple, clear, and easy to understand?
            3. Correctness - Is the answer accurate, relevant, and complete?

            Rules:
            - Be realistic and unbiased.
            - Do not give random high scores.
            - If the answer is weak, score low.
            - If the answer is strong and detailed, score high.
            - Consider clarity, structure, and relevance.
            Calculate:
            finalScore = average of confidence, communication, and correctness (rounded to nearest whole number).

            Feedback Rules:
            - Write natural human feedback.
            - 10 to 15 words only.
            - Sound like real interview feedback.
            - Can suggest improvement if needed.
            - Do NOT repeat the question.
            - Do NOT explain scoring.
            - Keep tone professional and honest.

            Return ONLY valid JSON in this format:
            {
            "confidence": number,
            "communication": number,
            "correctness": number,
            "finalScore": number,
            "feedback": "short human feedback"
            }
            `
            },
            {
                role: "user",
                content: `
            Question: ${question.question}
            Answer: ${answer}
            `
            }
        ];
        const aiResponse = await askAi(messages);
        const parsed = JSON.parse(aiResponse);
        question.answer = answer;
        question.confidence = parsed.confidence;
        question.communication = parsed.communication;
        question.correctness = parsed.correctness;
        question.score = Math.round(
            (parsed.confidence +
                parsed.communication +
                parsed.correctness) / 3
        );
        question.feedback = parsed.feedback;

        await interview.save();
        return res.status(200).json({
            feedback: parsed.feedback
        })

    } catch (error) {
        return res.status(500).json({
            message: `failed to submit answer ${error}`
        })
    }
}

//    controller to finish interview

const finishInterview = async (req, res) => {
    try {
        const { interviewId } = req.body;
        const interview = await Interview.findById(interviewId);

        if (!interview) {
            return res.status(404).json({ message: "failed to find Interview" })
        }
        const totalQuestions = interview.questions.length;

        let totalScore = 0;
        let totalConfidence = 0;
        let totalCommunication = 0;
        let totalCorrectness = 0;

        interview.questions.forEach((q) => {
            totalScore += q.score || 0;
            totalConfidence += q.confidence || 0;
            totalCommunication += q.communication || 0;
            totalCorrectness += q.correctness || 0;
        });
        const finalScore = totalQuestions ? totalScore / totalQuestions : 0;
        const avgConfidence = totalQuestions ? totalConfidence / totalQuestions : 0;
        const avgCommunication = totalQuestions ? totalCommunication / totalQuestions : 0;
        const avgCorrectness = totalQuestions ? totalCorrectness / totalQuestions : 0;
        interview.finalScore = finalScore;
        interview.status = "completed";
        await interview.save();
        return res.status(200).json({
            finalScore: Number(finalScore.toFixed(1)),
            confidence: Number(avgConfidence.toFixed(1)),
            communication: Number(avgCommunication.toFixed(1)),
            correctness: Number(avgCorrectness.toFixed(1)),
            questionWiseScore: interview.questions.map((q) => ({
                question: q.question,
                score: q.score || 0,
                feedback: q.feedback || "",
                confidence: q.confidence || 0,
                communication: q.communication || 0,
                correctness: q.correctness || 0,
            })),
        })

    } catch (error) {
        return res.status(500).json({ message: `failed to finish ${error}` })
    }
}

const getMyInterviews = async (req, res) => {
    try {
        const interview = await Interview.find({ userId: req.userId })
            .sort({ createdAt: -1 })
            .select("role experience mode finalScore status createdAt");
        return res.status(200).json(interview)
    } catch (error) {
        return res.status(500).json({ message: `failed to find currentuser Interview ${error}` })
    }
}
const getInterviewReport = async (req, res) => {
    try {
        const interview = await Interview.findById(req.params.id)
        if (!interview) {
            return res.status(404).json({ message: "Interview not found" });
        }
        const totalQuestions = interview.questions.length;
        let totalConfidence = 0;
        let totalCommunication = 0;
        let totalCorrectness = 0;

        interview.questions.forEach((q) => {
            totalConfidence += q.confidence || 0;
            totalCommunication += q.communication || 0;
            totalCorrectness += q.correctness || 0;
        });
        const avgConfidence = totalQuestions ? totalConfidence / totalQuestions : 0;
        const avgCommunication = totalQuestions ? totalCommunication / totalQuestions : 0;
        const avgCorrectness = totalQuestions ? totalCorrectness / totalQuestions : 0;

        return res.status(200).json({
            finalScore: interview.finalScore,
            confidence: Number(avgConfidence.toFixed(1)),
            communication: Number(avgCommunication.toFixed(1)),
            correctness: Number(avgCorrectness.toFixed(1)),
            questionWiseScore: interview.questions
        });
    } catch (error) {
        return res.status(500).json({ message: `failed to find currentuser Interview Report ${error}` })
    }
}
module.exports = { analyzeResume, generateQuestion, submitAnswer, finishInterview, getMyInterviews, getInterviewReport };