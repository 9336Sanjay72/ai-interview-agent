import React from 'react'
import {motion} from "motion/react";
import { useState } from 'react';
import {
  FaUserTie,
  FaBriefcase,
  FaFileUpload,
  FaMicrophoneAlt,
  FaChartLine,
} from "react-icons/fa";
import axios from 'axios';
import { serverUrl } from '../App';
import { useDispatch, useSelector } from 'react-redux';
import { setUserData } from '../redux/userSlice';


function Step1SetUp({onStart}) {
    const{userData}=useSelector((state)=>state.user)
    const dispatch=useDispatch();
    const [role, setRole] = useState("");
    const [experience, setExperience] = useState("");
    const [mode, setMode] = useState("Technical");
    const [resumeFile, setResumeFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [projects, setProjects] = useState([]);
    const [skills, setSkills] = useState([]);
    const [resumeText, setResumeText] = useState("");
    const [analysisDone, setAnalysisDone] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    // const handleStart = () => {
    //     onStart({
            // role,
            // experience,
            // mode,
            // projects,
            // skills,
            // resumeText
    //     });
    // };

const handleStart=async()=>{
  setLoading(true);
  try {
    const result=await axios.post(serverUrl+"/api/interview/generate-questions",{        role,
            experience,
            mode,
            projects,
            skills,
            resumeText},{withCredentials:true});
    console.log(result.data);
    if(userData){
      dispatch(setUserData({...userData,credits:result.data.creditsLeft}))
    }
    setLoading(false);
    onStart(result.data)


  } catch (error) {
    console.log(error);
    setLoading(false);
  }
}
const handleUploadResume = async () => {

    if (!resumeFile || analyzing) return;

    setAnalyzing(true);

    const formdata = new FormData();
    formdata.append("resume", resumeFile);

    try {
        const result = await axios.post(
            serverUrl + "/api/interview/resume",
            formdata,
            { withCredentials: true }
        );

        console.log(result.data);

        setRole(result.data.role || "");
        setExperience(result.data.experience || "");
        setProjects(result.data.projects || []);
        setSkills(result.data.skills || []);
        setResumeText(result.data.resumeText || "");
        setAnalysisDone(true);

    } catch (error) {
        console.log(error.response?.data || error.message);
    } finally {
        setAnalyzing(false);
    }
};

  
  // function to remove resume and its analyzed data

    const handleRemoveResume = () => {
      setResumeFile(null);
      setProjects([]);
      setSkills([]);
      setResumeText("");
      setAnalysisDone(false);
      setRole("");
      setExperience("");
    };
  return (
    <motion.div
      initial={{opacity:0}}
      animate={{opacity:1}}
      transition={{duration:0.6}}
      className='min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4'>
      <div className='w-full max-w-6xl bg-white rounded-3xl
      shadow-2xl grid md:grid-cols-2 overflow-hidden'>
        <motion.div
          initial={{ x: -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className='relative bg-gradient-to-br from-green-50 to-green-100 p-12 flex flex-col justify-center'>
              <h2 className='text-4xl font-bold text-gray-800 mb-6'>Start Your Ai Interview</h2>
              <p className='text-gray-600 mb-10'>
                Practice real iterview scenarios powered by AI.
                Improve communication, technical skills, and confidence.
              </p>
              <div className='space-y-5'>
            {[
              {
                icon: <FaUserTie className="text-green-600 text-xl" />,
                text: "Choose Role & Experience",
              },
              {
                icon: <FaMicrophoneAlt className="text-green-600 text-xl" />,
                text: "Smart Voice Interview",
              },
              {
                icon: <FaChartLine className="text-green-600 text-xl" />,
                text: "Performance Analytics",
              },
            ].map((item, index) => (
              <motion.div key={index}
               initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay:0.3+index*0.15 }}
                whileHover={{scale:1.03}}
                className='flex items-center space-x-4  bg-white p-4
                rounded-xl shadow-sm cursor-pointer'> 
                {item.icon}
                <span className='text-gray-700 font-medium'>{item.text}</span>
                </motion.div>
            ))
            }
              </div>
        </motion.div>

        {/* right wala dabba */}
        <motion.div
         initial={{ x: 80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className='p-12 bg-white'
        >
          <h2 className='text-3xl font-bold text-gray-800 mb-8'>
            Interview SetUp
          </h2>

          <div className='space-y-6'>
            <div className='relative'>
              <FaUserTie className='absolute top-4 left-4 text-gray-400'/>
              <input type='text' placeholder='Enter role'
              className='w-full pl-12 pr-4 py-3 border border-gray-200
              rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition'
              onChange={(e)=>setRole(e.target.value)} value={role}/> 
            </div>

            <div className='relative'>
              <FaBriefcase className='absolute top-4 left-4 text-gray-400'/>
              <input type='text' placeholder='Experience (e.g. 2 years)'
              className='w-full pl-12 pr-4 py-3 border border-gray-200
              rounded-xl focus:ring-2 focus-green-500 outline-none transition'
              onChange={(e)=>setExperience(e.target.value)} value={experience}/> 
            </div>

            <select value={mode} className='w-full py-3 px-4 border border-gray-200 rounded-xl 
              focus:ring-2 focus:ring-green-500
              outline-none transition'
              onChange={(e)=>setMode(e.target.value)}
              > 
              <option value="Technical">Technical Interview</option>
              <option value="HR">HR Interview</option>
              </select>
              {
                !analysisDone && (
                  <motion.div
                  whileHover={{scale:1.02}}
                  onClick={()=>document.getElementById("resumeUpload").click()}
                   className='border-2 border-dashed border-gray-300 
                  rounded-xl p-8 text-center cursor-pointer
                  hover:border-green-500 hover:bg-green-50 transition'>
                    <FaFileUpload className='text-4xl mx-auto text-green-600 mb-3'/>
                    <input type='file'
                    accept='application/pdf'
                    id="resumeUpload"
                    className='hidden'
                    onChange={(e)=>setResumeFile(e.target.files[0])}/>

                    <p className='text-gray-600 font-medium '>
                      {resumeFile ? resumeFile.name :"Click to upload resume (optional)"}
                    </p>
                    {resumeFile && (
                      <motion.button 
                      whileHover={{scale:1.02}}
                      onClick={(e)=>{e.stopPropagation();handleUploadResume()}}
                      className='mt-4 bg-gray-900 text-white px-4 py-2 
                      rounded-lg hover:bg-gray-800 transition'>
                        {analyzing ? "Analyzing...": "Analyze Resume"}

                      </motion.button>
                    )}
                  </motion.div>
                )}

              {/* code after resume analysis which shows projects and skills */}

              {analysisDone && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-5"
                >
                 
                  {/* resume analysis heading */}
                  <div className="flex items-center gap-3 border-b border-gray-100 pb-4">

                    <span className="flex items-center justify-center
                    w-10 h-10 shrink-0 rounded-full bg-green-100
                    text-green-600 text-xl">
                      ✓
                    </span>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-800">
                        Resume Analysis Result
                      </h3>

                      <p className="text-sm text-gray-500">
                        Your resume has been successfully analyzed.
                      </p>
                    </div>
                    {/* button to remove resume */}
                    <button
                      type="button"
                      onClick={handleRemoveResume}
                      className="px-3 py-1.5 text-sm font-medium
                      text-red-600 bg-red-50 border border-red-200
                      rounded-lg hover:bg-red-100 hover:border-red-300
                      transition-all duration-200 cursor-pointer"
                    >
                      Remove
                    </button>

                  </div>

                  {/* projects detection code */}

                  {projects.length > 0 && (
                    <div>
                      <p className="font-semibold text-gray-800 mb-3">
                        Detected Projects
                        <span className="ml-2 text-sm font-normal text-gray-500">
                          ({projects.length})
                        </span>
                      </p>

                      <ul className="space-y-3 max-h-48 overflow-y-auto pr-1">
                        {projects.map((p, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 bg-gray-50
                            border border-gray-200 rounded-xl p-4 text-sm
                            text-gray-700 hover:border-green-300
                            hover:bg-green-50 transition-all duration-200"
                          >
                            <span className="font-semibold text-green-600">
                              {i + 1}.
                            </span>

                            <span className="min-w-0 break-words">{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* projects detection code ends here */}


                  {/* skills detection code */}

                  {skills.length > 0 && (
                    <div className="border-t border-gray-100 pt-4">

                      <p className="font-semibold text-gray-800 mb-3">
                        Detected Skills
                        <span className="ml-2 text-sm font-normal text-gray-500">
                          ({skills.length})
                        </span>
                      </p>

                      <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto pr-1">
                        {skills.map((skill, i) => (
                          <span
                            key={i}
                            className="px-3 py-1.5 bg-green-50 text-green-700
                            border border-green-200 rounded-full text-sm
                            font-medium hover:bg-green-100
                            hover:border-green-400 transition-all duration-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                    </div>
                  )}

                  {/* skills detection code ends here */}

  </motion.div>
)}

{/* resume analysis code ends here */}
              <motion.button 
              onClick={handleStart}
                disabled={!role ||!experience ||analyzing||loading}
                whileHover={{scale:1.03}}
                whileTap={{scale:0.95}}
                className='w-full disabled:bg-gray-600 bg-green-600
              hover:bg-green-700 text-white py-3 rounded-full
              text-lg font-semibold transition duration-300 shadow-md'>
             {loading ? "starting...": "Start Interview"}
          </motion.button>
            </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Step1SetUp