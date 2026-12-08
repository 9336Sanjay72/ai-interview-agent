import React, { useEffect } from 'react'
import maleVideo from "../assets/videos/male-ai.mp4";
import femaleVideo from "../assets/videos/female-ai.mp4";
import Timer from './Timer';
import {motion} from "motion/react";
import { FaMicrophone,FaMicrophoneSlash } from 'react-icons/fa';
import { useState,useRef } from 'react';
import axios from 'axios';
import { serverUrl } from '../App';
import { BsArrowRight } from 'react-icons/bs';

function Step2Interview({interviewData,onFinish}) {
  const{interviewId,questions,userName}=interviewData;
  const [isIntroPhase, setIsIntroPhase] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const recognitionRef = useRef(null);
  const [isAIPlaying, setIsAIPlaying] = useState(false);
  const [isQuestionSpoken, setIsQuestionSpoken] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [timeLeft, setTimeLeft] = useState(
    questions?.[0]?.timeLimit || 60
  );

  const [selectedVoice, setSelectedVoice] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [voiceGender, setVoiceGender] = useState("female");
  const [subtitle, setSubtitle] = useState("");
  const videoRef=useRef(null);
  const currentQuestion=questions?.[currentIndex];
  const [interimText, setInterimText] = useState("");

      // voice loading 
       useEffect(()=>{
        const loadVoices=()=>{
          const voices =window.speechSynthesis.getVoices();
          if(!voices.length)return;
          //try known for female voices first
          const femaleVoice=
              voices.find(v=>
                v.name.toLowerCase().includes('zira')||
                v.name.toLowerCase().includes("samantha")||
                v.name.toLowerCase().includes("female")
              );
              if(femaleVoice){
                setSelectedVoice(femaleVoice);
                setVoiceGender("female");
                return;
              }
              // try male voices
          const maleVoice=
              voices.find(v=>
                v.name.toLowerCase().includes('david')||
                v.name.toLowerCase().includes("mark")||
                v.name.toLowerCase().includes("male")
              );
              if(maleVoice){
                setSelectedVoice(maleVoice);
                setVoiceGender("male");
                return;
              }

              // first voice
              setSelectedVoice(voices[0]);
              setVoiceGender("female")
        }
        loadVoices();
        window.speechSynthesis.onvoiceschanged=loadVoices;
       },[])

       const videoSource=voiceGender ==="male" ? maleVideo:femaleVideo;


       /* ------ speak <function---></function--->*/
       const speakText=(text)=>{
        return new Promise((resolve)=>{
          if(!window.speechSynthesis||!selectedVoice){
            resolve();
            return;
          }
          window.speechSynthesis.cancel();
          const humanText=text
          .replace(/,/g,", ... ")
          .replace(/\./g,",. ... ");

          const utternce=new SpeechSynthesisUtterance(humanText);
          utternce.voice=selectedVoice;
          utternce.rate=0.92;
          utternce.pitch=1.05
          utternce.volume=1;

          utternce.onstart=()=>{
              setIsAIPlaying(true);
              stopMic();
              videoRef.current?.play();
          };

          utternce.onend=()=>{
            videoRef.current?.pause();
            videoRef.current.currentTime=0;
            setIsAIPlaying(false);
                
          setTimeout(()=>{
            setSubtitle("");
            resolve();
          },300);
          };
          utternce.onerror = (event) => {
          console.error("Speech Error:", event.error);
          videoRef.current?.pause();
          setIsAIPlaying(false);
          setSubtitle("");
          resolve();
         };
          setSubtitle(text);

          window.speechSynthesis.speak(utternce);
        });
       }
      //  speak function done

      // intro speaking
        
      useEffect(()=>{
        if(!selectedVoice){
          return;
        }
        const runIntro=async()=>{
          if (isIntroPhase) {
            await speakText(
              `Hi ${userName}, it's great to meet you today. I hope you're feeling confident and ready.`
            );

            await speakText(
              "I'll ask you a few questions. Just answer naturally, and take your time. Let's begin."
            );
            setIsIntroPhase(false);
          }
          else if (currentQuestion) {
          setIsQuestionSpoken(false);
          await new Promise(r => setTimeout(r, 800));
          if (currentIndex === questions.length - 1) {
              await speakText(
                  "Alright, this one might be a bit more challenging."
              );
          }
          await speakText(currentQuestion.question);
          setIsQuestionSpoken(true);
          if (isMicOn) startMic();
          }
        }
        runIntro();
      },[selectedVoice,isIntroPhase,currentIndex]);



     /* ------ timer ------ */

      useEffect(() => {
          if (!isQuestionSpoken || isAIPlaying || isSubmitting)
              return;
          if (!currentQuestion )
              return;
          if (timeLeft <= 0) {
              submitAnswer();
              return;
          }
          const timer = setTimeout(() => {
              setTimeLeft(prev => Math.max(0, prev - 1));
          }, 1000);
          return () => clearTimeout(timer);
      }, [isQuestionSpoken, isAIPlaying, isSubmitting,
          currentQuestion, timeLeft]);

    /* voice to text conversion */
      useEffect(() => {
          const SpeechRecognition =
              window.SpeechRecognition ||
              window.webkitSpeechRecognition;

          if (!SpeechRecognition) return;

          const recognition = new SpeechRecognition();

          recognition.lang = "en-US";
          recognition.continuous = true;
          recognition.interimResults = true;

          recognition.onresult = (event) => {
              let transcript = "";
              let temporary = "";

              for (let i = event.resultIndex; i < event.results.length; i++) {

                  if (event.results[i].isFinal) {
                      transcript += event.results[i][0].transcript + " ";
                  } else {
                      temporary += event.results[i][0].transcript + " ";
                  }
              }

              if (transcript) {
                  setAnswer(prev => prev + transcript);
              }

              setInterimText(temporary);
          };

          recognition.onerror = (event) => {
              console.error("Microphone error:", event.error);
          };

          recognitionRef.current = recognition;

          return () => {
              recognition.abort();
              recognitionRef.current = null;
          };

      }, []);
      const startMic = () => {
          if (recognitionRef.current) {
              try {
                  recognitionRef.current.start();
              } catch (error) {
                  console.log("Mic Start Error:", error);
              }
          }
      };
      const stopMic = () => {
        if (recognitionRef.current) {
          recognitionRef.current.stop();
        }
      };

      const toggleMic=()=>{
        if(isMicOn){
          stopMic();
        }else{
          startMic();
        }
        setIsMicOn(!isMicOn);
      };

      /* submit Answer */
      const submitAnswer = async () => {
          if (isSubmitting || !isQuestionSpoken || feedback)
              return;
          stopMic();
          setIsSubmitting(true);
          setIsQuestionSpoken(false);
          try {
              const result = await axios.post(
                  serverUrl + "/api/interview/submit-answer",
                  {
                      interviewId,
                      questionIndex: currentIndex,
                      answer,
                      timeTaken: currentQuestion.timeLimit - timeLeft
                  },
                  { withCredentials: true }
              );
              setFeedback(result.data.feedback);
              await speakText(result.data.feedback);
          } catch (error) {
              console.log("Submit Answer Error:", error);
          } finally {
              setIsSubmitting(false);
          }
      };

      const handleNext = async () => {
          if (isAIPlaying || isSubmitting) return;
          stopMic();
          setIsQuestionSpoken(false);
          if (currentIndex + 1 >= questions.length) {
              await finishInterview();
              return;
          }
          const nextIndex = currentIndex + 1;
          setAnswer("");
          setInterimText("");
          setFeedback("");
          setTimeLeft(questions[nextIndex].timeLimit);
          await speakText(
              "Alright, let's move to the next question."
          );
          setCurrentIndex(nextIndex);
      };
             {/* function tofinish Interview* here we have to create report */}

      const finishInterview=async()=>{
          stopMic();
          setIsMicOn(false);
        try{
          const result=await axios.post(serverUrl+"/api/interview/finish",{
            interviewId},{withCredentials:true});
            console.log(result.data)
            onFinish(result.data);
        } catch (error) {
          console.log(error);
        }
      }
  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-50 via-white to-teal-100 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-[1400px] min-h-[80vh] bg-white rounded-3xl shadow-2xl border border-gray-200 flex flex-col lg:flex-row overflow-hidden">

        {/* video section */}
        <div className="w-full lg:w-[35%] bg-white flex flex-col items-center p-6 space-y-6 border-r border-gray-200">
            <div className='w-full max-w-md rounded-2xl overflow-hidden shadow-xl'>
                <video
                  src={videoSource}
                  key={videoSource}
                  ref={videoRef}
                  muted
                  playsInline
                  preload="auto"
                  className="w-full h-auto object-cover"
                />
            </div>

                {/* subtitle pending */}
            {subtitle && (
              <div className='w-full max-w-md bg-gray-50 border border-gray-200 
              rounded-xl p-4 shadow-md'> 
              <p className='text-gray-700 text-sm sm:text-base font-medium
              text-center leading-relaxed'>
                {subtitle}
              </p>
              </div>
            )}

                 {/* timer Area */}
            <div className='w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-md p-6 space-y-5'>
              <div className='flex justify-between items-center'>
                 <span className='text-sm text-gray-500'>
                    Interview Status
                 </span>
                 { isAIPlaying &&  < span className='text-sm font-semibold text-emerald-600'>
                    {isAIPlaying ?"AI Speaking ...":""}
                 </span>}
              </div>
              <div className='h-px bg-gray-200'></div>
              <div className='flex justify-center'>
                <Timer timeLeft={timeLeft} totalTime={currentQuestion?.timeLimit || 60}/>
                </div>
              <div className='grid grid-cols-2 gap-6 text-center'>
                <div>
                  <span className='text-2xl font-bold text-emerald-600 '>1</span>
                  <span className='text-xs text-gray-400'>Current Questions</span>
                </div>
                <div>
                  <span className='text-2xl font-bold text-emerald-600 '>5</span>
                  <span className='text-xs text-gray-400'>Total Questions</span>
                </div>
              </div>
            </div>
        </div>

        {/* text section */}

        <div className='flex-1 flex flex-col p-4 sm:p-6 md:p-8 relative'>
           <h2 className='text-xl sm:text-2xl font-bold text-emerald-600 mb-6'>
              AI Smart Interview
           </h2>
           <div className='relative mb-6 bg-gray-50 p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-sm'>
            <p className='text-xs sm:text-sm text-gray-400 mb-2'>
              Question {currentIndex+1} of {questions.length}
            </p>
            <div className='text-base sm:text-lg font-semibold text-gray-800
            leading-relaxed pr-16'>
              {currentQuestion?.question}
            </div>
           </div>

           <textarea placeholder="Type your answer here..."
                onChange={(e)=>setAnswer(e.target.value)}
                value={answer + interimText}
               className="flex-1 bg-gray-100 p-4 sm:p-6 
               rounded-2xl resize-none outline-none border border-gray-200 focus:ring-2
                focus:ring-emerald-500 transition text-gray-800"/>
    { !feedback ? (<div className='flex items-center gap-4 mt-6'>
            <motion.button
                onClick={toggleMic}
                disabled={!isQuestionSpoken || isAIPlaying || isSubmitting}
                whileTap={{scale:0.9}}
                className='w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full
                bg-black text-white rounded-lg'>
                {isMicOn ?<FaMicrophone size={20} /> :<FaMicrophoneSlash size={20}/>}
              </motion.button>
              {/* submit answer  */}
            <motion.button
            onClick={submitAnswer}
            disabled={isSubmitting  ||isAIPlaying || !isQuestionSpoken}
                whileTap={{ scale: 0.95 }}
                className='flex-1 bg-gradient-to-r from-emerald-600 to-teal-500 text-white py-3 sm:py-4 rounded-2xl shadow-lg hover:opacity-90 transition font-semibold disabled:bg-gray-500'>
                {isSubmitting?"Sumitting...":"Submit Answer"}
            </motion.button>            
          </div>):(
            <motion.div className='mt-6 bg-emerald-50  border border-emerald-200 p-5 rounded-2xl shadow-sm'>
                <p className='text-emerald-600 font-medium mb-4'>{feedback}</p>
                <button 
                onClick={handleNext}
                className='w-full bg-gradient-to-r from-emerald-600 to-teal-500 text-white py-3 rounded-xl shadow-md hover:opacity-90 transition flex items-center justify-center gap-1'
                disabled={isAIPlaying || isSubmitting}>
                  Next Question<BsArrowRight size={18}/>
                </button>
            </motion.div>
            )}
        </div>
      </div>
    </div>
  )
}

export default Step2Interview











      // Mount
      // ↓
      // Load Voice
      // ↓
      // Intro Speak
      // ↓
      // Question Speak
      // ↓
      // Mic ON
      // ↓
      // Timer Running
      // ↓
      // Submit
      // ↓
      // Feedback Speak
      // ↓
      // Next Question
      // ↓
      // Repeat
      // ↓
      // Finish