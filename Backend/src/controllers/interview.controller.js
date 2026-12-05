// npm i pdfjs-dist  package used to convert pdf into data
const fs =require('fs');
const pdfjsLib = require("pdfjs-dist/legacy/build/pdf.mjs");
const askAi =require('../services/groq.service.js');
console.log("Interview controller loaded");
const analyzeResume=async(req,res)=>{
    console.log("Resume controller called");
    try {
        if(!req.file){
            return res.status(400).json({message:"Resume required"});
        }
        const filePath=req.file.path;

        const fileBuffer= await fs.promises.readFile(filePath);
        const unit8Array=new Uint8Array(fileBuffer)
        const pdf=await pdfjsLib.getDocument({data:unit8Array}).promise;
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
module.exports={analyzeResume};