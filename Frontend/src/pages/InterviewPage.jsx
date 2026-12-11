import React, { useState } from 'react'
import Step1SetUp from '../components/Step1SetUp';
import Step2Interview from '../components/Step2Interview';
import Step3Report from '../components/Step3Report';
// for dummy data
// import dummyInterview from '../utils/dummyInterview';
// const DEV_MODE = import.meta.env.DEV && true;

function InterviewPage() {
    const[step,setStep]=useState(1);
    const[interviewData,setInterviewData]=useState(null);
    //  for dummy data
    // const [step, setStep] = useState(DEV_MODE ? 2 : 1);
    // const [interviewData, setInterviewData] = useState(
    //     DEV_MODE ? dummyInterview : null
    // ); 
  return (
    <div className='min-h-screen bg-gray-50'>
        {step===1 && (
            <Step1SetUp onStart={(data)=>{
                setInterviewData(data);
                setStep(2);
            }}/>
        )
        }
        {step===2 && (
            <Step2Interview interviewData={interviewData} 
            onFinish={(report)=>{setInterviewData(report);
                setStep(3);
            }}
           
            />
        )
        }
        { step===3 && (
            <Step3Report report={interviewData}/>
        )
        }
    </div>
  )
}

export default InterviewPage