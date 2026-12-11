import React from 'react'
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import { motion } from 'motion/react';
import {
  CircularProgressbar,
  buildStyles
} from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import {
  ResponsiveContainer,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Area
} from 'recharts';
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";



function Step3Report({ report }) {

  const navigate = useNavigate();

  if (!report) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <p className='text-gray-500 text-lg'>
          Loading Report...
        </p>
      </div>
    );
  }

  const {
    finalScore = 0,
    confidence = 0,
    communication = 0,
    correctness = 0,
    questionWiseScore = [],
  } = report;

  const score = finalScore;
  const percentage = score * 10;

  const downloadPDF = () => {
    const doc = new jsPDF("p", "mm", "a4");

    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const contentWidth = pageWidth - margin * 2;

    let currentY = 25;

    // =================== TITLE ====================
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.setTextColor(34, 197, 94);
    doc.text("AI Interview Performance Report", pageWidth / 2, currentY, {
      align: "center",
    });

    currentY += 5;
    // underline
    doc.setDrawColor(34, 197, 94);
    doc.line(margin, currentY + 2, pageWidth - margin, currentY + 2);

    currentY += 15;

    // =================== FINAL SCORE BOX ====================
    doc.setFillColor(240, 253, 244);
    doc.roundedRect(margin, currentY, contentWidth, 20, 4, 4, "F");

    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text(
      `Final Score: ${finalScore}/10`,
      pageWidth / 2,
      currentY + 12,
      { align: "center" }
    );

    currentY += 30;

    // =================== SKILLS BOX ====================
    doc.setFillColor(249, 250, 251);
    doc.roundedRect(margin, currentY, contentWidth, 30, 4, 4, "F")
    doc.setFontSize(12);

    doc.text(`Confidence: ${confidence}`, margin + 10, currentY + 10);
    doc.text(`Communication: ${communication}`, margin + 10, currentY + 18);
    doc.text(`Correctness: ${correctness}`, margin + 10, currentY + 26);

    currentY += 45;

    // =================== ADVICE ====================
    let advice = "";

    if (finalScore >= 8) {
      advice =
        "Excellent performance. Maintain confidence and structure. Continue refining clarity and supporting answers with strong real-world examples.";
    } else if (finalScore >= 5) {
      advice =
        "Good foundation shown. Improve clarity and structure. Practice delivering concise, confident answers with stronger supporting details.";
    } else {
      advice =
        "Significant improvement required. Focus on structured thinking, clarity, and confident delivery. Practice answering aloud regularly.";
    }

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(220);
    doc.roundedRect(margin, currentY, contentWidth, 35, 4, 4);

    doc.setFont("helvetica", "bold");
    doc.text("Professional Advice", margin + 10, currentY + 10);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    const splitAdvice = doc.splitTextToSize(advice, contentWidth - 20);
    doc.text(splitAdvice, margin + 10, currentY + 20);

    currentY += 50;

    // ---------------- QUESTION TABLE ----------------
    autoTable(doc, {
      startY: currentY,
      margin: { left: margin, right: margin },
      head: [["#", "Question", "Score", "Feedback"]],
      body: questionWiseScore.map((q, i) => [
        `${i + 1}`,
        q.question,
        `${q.score}/10`,
        q.feedback,
      ]),
      styles: {
        fontSize: 9,
        cellPadding: 5,
        valign: "top",
      },
      headStyles: {
    fillColor: [34, 197, 94],
    textColor: 255,
    halign: "center",
  },
  columnStyles: {
    0: { cellWidth: 10, halign: "center" }, // index
    1: { cellWidth: 55 }, // question
    2: { cellWidth: 20, halign: "center" }, // score
    3: { cellWidth: "auto" }, // feedback
  },
  alternateRowStyles: {
    fillColor: [249, 250, 251],
  },
});

doc.save("AI_Interview_Report.pdf");
  };

      const questionScoreData = questionWiseScore.map((score, index) => ({
        name: `Q${index + 1}`,
        score: score.score || 0
      }));

      const skills = [
        { label: "Confidence", value: confidence },
        { label: "Communication", value: communication },
        { label: "Correctness", value: correctness },
      ];

      let performanceText = "";
      let shortTagline = "";

      if(finalScore >= 8) {
      performanceText = "Ready for job opportunities.";
      shortTagline = "Excellent clarity and structured responses.";
    } else if (finalScore >= 5) {
      performanceText = "Needs minor improvement before interviews.";
      shortTagline = "Good foundation, refine articulation.";
    } else {
      performanceText = "Significant improvement required.";
      shortTagline = "Work on clarity and confidence.";
    }

    return (
      <div className='min-h-screen bg-linear-to-br from-gray-50 to-green-50 px-4 sm:px-6 lg:px-10 py-8'>

        <div className='mb-8 flex flex-col sm:flex-row sm:items-center
        sm:justify-between gap-4'>

          <div className='mb-10 w-full flex items-start gap-4 flex-wrap'>

            <button
              onClick={() => navigate("/history")}
              className='mt-1 p-3 rounded-full bg-white shadow hover:shadow-md transition'>
              <FaArrowLeft className='text-gray-600' />
            </button>

            <div>
              <h1 className='text-3xl font-bold text-gray-800'>
                Interview Analytics Dashboard
              </h1>

              <p className='text-gray-500 mt-2'>
                AI-powered performance insights
              </p>
            </div>

          </div>

          <button onClick={downloadPDF}
          className="bg-emerald-600 hover:bg-emerald-700
          text-white px-6 py-3 rounded-xl shadow-md transition-all
          duration-300 font-semibold text-sm sm:text-base whitespace-nowrap">
            Download PDF
          </button>

        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8'>

          <div className='space-y-6'>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-6 sm:p-8 text-center"
            >

              <h3 className='text-gray-500 mb-4 sm:mb-6 text-sm sm:text-base'>
                Overall Performance
              </h3>

              <div className="relative w-36 h-36 sm:w-44 sm:h-44 mx-auto">

                <CircularProgressbar
                  value={percentage}
                  text={`${score}/10`}
                  styles={buildStyles({
                    textSize: "18px",
                    pathColor: "#10b981",
                    textColor: "#ef4444",
                    trailColor: "#e5e7eb",
                  })}
                />

              </div>
              <div className="mt-4">
                <p className="font-semibold text-gray-800 text-sm sm:text-base">
                  {performanceText}
                </p>
                <p className="text-gray-500 text-xs sm:text-sm mt-1">
                  {shortTagline}
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className='bg-white rounded-2xl sm:rounded-3xl shadow-lg p-6 sm:p-8'
            >
              <h3 className="text-base sm:text-lg font-semibold text-gray-700 mb-6">
                Skill Evaluation
              </h3>

              <div className="space-y-5">
                {skills.map((s, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2 text-sm sm:text-base">
                      <span>{s.label}</span>
                      <span className='font-semibold text-green-600'>{s.value}</span>
                    </div>
                    <div className='bg-gray-200 h-2 sm:h-3 rounded-full'>
                      <div
                        className='bg-green-500 h-full rounded-full'
                        style={{ width: `${s.value * 10}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

            </motion.div>
          </div>
          <div className='lg:col-span-2 space-y-6'>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-5 sm:p-8"
            >
              <h3 className="text-base sm:text-lg font-semibold text-gray-700 mb-4 sm:mb-6">
                Performance Trend
              </h3>

              <div className='h-64 sm:h-72'>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={questionScoreData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis domain={[0, 10]} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="score"
                      stroke="#22c55e"
                      fill="#bbf7d0"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-5 sm:p-8"
            >
              <h3 className="text-base sm:text-lg font-semibold text-gray-700 mb-6">
                Question Breakdown
              </h3>
              <div className="space-y-6">
                {questionWiseScore.map((q, i) => (
                  <div key={i} className='bg-gray-50 p-4 sm:p-6 rounded-xl
                sm:rounded-2xl border border-gray-200'>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-4">
                      <div>
                        <p className="text-xs text-gray-400">
                          Question {i + 1}
                        </p>

                        <p className="font-semibold text-gray-800 text-sm sm:text-base leading-relaxed">
                          {q.question || "Question not available"}
                        </p>
                      </div>
                      <div className='bg-green-100 text-green-600 px-3 py-1 
              rounded-full font-bold text-xs sm:text-sm w-fit'>
                        {q.score ?? 0}/10
                      </div>
                    </div>
                    <div className='bg-green-50 border border-green-200 p-4 rounded-lg'>
                      <p className='text-xs text-green-600 font-semibold mb-1'>
                        AI Feedback
                      </p>
                      <p className='text-sm text-gray-700 leading-relaxed'>
                        {
                          q.feedback && q.feedback.trim() !== "" ?
                            q.feedback : "No feedback available for this question."
                        }
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </motion.div>
          </div>
        </div>

      </div>
    )
  }

  export default Step3Report;


// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   FaArrowLeft,
//   FaDownload,
//   FaMicrophone,
//   FaComments,
//   FaBullseye,
//   FaChartBar,
//   FaCheckCircle,
//   FaClipboardList
// } from 'react-icons/fa';

// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer
// } from 'recharts';

// function Step3Report({ report }) {

//   const navigate = useNavigate();

//   if (!report) {
//     return (
//       <div className='min-h-screen flex items-center justify-center bg-gray-50'>
//         <div className='text-center'>
//           <div className='w-10 h-10 border-4 border-emerald-200
//             border-t-emerald-600 rounded-full animate-spin mx-auto mb-4'>
//           </div>
//           <p className='text-gray-500 text-lg'>
//             Loading Report...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   const {
//     finalScore = 0,
//     confidence = 0,
//     communication = 0,
//     correctness = 0,
//     questionWiseScore = [],
//   } = report;

//   const questionScoreData = questionWiseScore.map((item, index) => ({
//     name: `Q${index + 1}`,
//     score: item.score || 0
//   }));

//   const skills = [
//     {
//       label: "Confidence",
//       value: confidence,
//       icon: FaMicrophone,
//       color: "text-emerald-600",
//       bg: "bg-emerald-50",
//       progress: "bg-emerald-500"
//     },
//     {
//       label: "Communication",
//       value: communication,
//       icon: FaComments,
//       color: "text-blue-600",
//       bg: "bg-blue-50",
//       progress: "bg-blue-500"
//     },
//     {
//       label: "Correctness",
//       value: correctness,
//       icon: FaBullseye,
//       color: "text-amber-600",
//       bg: "bg-amber-50",
//       progress: "bg-amber-500"
//     }
//   ];

//   let performanceText = "";
//   let shortTagline = "";
//   let performanceTitle = "";

//   if (finalScore >= 8) {
//     performanceTitle = "Excellent Performance";
//     performanceText = "Strong performance in this interview.";
//     shortTagline = "Excellent clarity and structured responses.";
//   } else if (finalScore >= 5) {
//     performanceTitle = "Good Foundation";
//     performanceText = "Needs minor improvement before interviews.";
//     shortTagline = "Refine articulation and technical clarity.";
//   } else {
//     performanceTitle = "Needs Improvement";
//     performanceText = "Significant improvement required.";
//     shortTagline = "Work on clarity and confidence.";
//   }

//   const getPercentage = (value) => {
//     return Math.max(0, Math.min(100, Number(value) * 10));
//   };

//   const getScoreColor = (score) => {
//     if (score >= 8) return "text-emerald-600 bg-emerald-50";
//     if (score >= 5) return "text-amber-600 bg-amber-50";
//     return "text-red-600 bg-red-50";
//   };

//   const getDifficultyColor = (difficulty) => {
//     if (difficulty?.toLowerCase() === "easy")
//       return "bg-emerald-100 text-emerald-700";

//     if (difficulty?.toLowerCase() === "medium")
//       return "bg-amber-100 text-amber-700";

//     if (difficulty?.toLowerCase() === "hard")
//       return "bg-red-100 text-red-700";

//     return "bg-gray-100 text-gray-600";
//   };

//   return (
//     <div className='min-h-screen bg-linear-to-br
//       from-gray-50 to-emerald-50 px-4 sm:px-6 lg:px-10 py-8'>

//       <div className='max-w-7xl mx-auto'>

//         {/* HEADER */}

//         <div className='mb-8 flex flex-col sm:flex-row
//           sm:items-center sm:justify-between gap-4'>

//           <div className='flex items-start gap-4'>

//             <button
//               onClick={() => navigate("/history")}
//               className='mt-1 p-3 rounded-full bg-white
//                 shadow hover:shadow-md transition print:hidden'
//             >
//               <FaArrowLeft className='text-gray-600' />
//             </button>

//             <div>
//               <h1 className='text-2xl sm:text-3xl font-bold text-gray-800'>
//                 Interview Analytics Dashboard
//               </h1>

//               <p className='text-gray-500 mt-2'>
//                 AI-powered performance insights
//               </p>
//             </div>

//           </div>

//           <button
//             onClick={() => window.print()}
//             className='flex items-center justify-center gap-2
//               bg-emerald-600 hover:bg-emerald-700 text-white
//               px-6 py-3 rounded-xl shadow-md transition-all
//               duration-300 font-semibold text-sm whitespace-nowrap
//               print:hidden'
//           >
//             <FaDownload />
//             Download PDF
//           </button>

//         </div>


//         {/* OVERALL SCORE CARD */}

//         <div className='relative overflow-hidden rounded-3xl
//           bg-linear-to-br from-emerald-950 via-emerald-800
//           to-emerald-600 p-6 sm:p-10 text-white shadow-lg mb-8'>

//           <div className='absolute -top-20 -right-20 w-72 h-72
//             bg-white/5 rounded-full'>
//           </div>

//           <div className='absolute -bottom-24 right-32 w-64 h-64
//             bg-white/5 rounded-full'>
//           </div>

//           <div className='relative flex flex-col md:flex-row
//             items-center gap-8 md:gap-12'>

//             {/* CIRCULAR SCORE */}

//             <div className='relative w-40 h-40 shrink-0'>

//               <svg
//                 viewBox="0 0 120 120"
//                 className='w-full h-full -rotate-90'
//               >
//                 <circle
//                   cx="60"
//                   cy="60"
//                   r="50"
//                   fill="none"
//                   stroke="rgba(255,255,255,0.15)"
//                   strokeWidth="9"
//                 />

//                 <circle
//                   cx="60"
//                   cy="60"
//                   r="50"
//                   fill="none"
//                   stroke="#6ee7b7"
//                   strokeWidth="9"
//                   strokeLinecap="round"
//                   strokeDasharray={2 * Math.PI * 50}
//                   strokeDashoffset={
//                     2 * Math.PI * 50 *
//                     (1 - getPercentage(finalScore) / 100)
//                   }
//                   className='transition-all duration-1000'
//                 />

//               </svg>

//               <div className='absolute inset-0 flex flex-col
//                 items-center justify-center'>

//                 <span className='text-4xl font-bold'>
//                   {Number(finalScore).toFixed(1)}
//                 </span>

//                 <span className='text-sm text-emerald-200'>
//                   OUT OF 10
//                 </span>

//               </div>
//             </div>


//             {/* PERFORMANCE TEXT */}

//             <div className='text-center md:text-left'>

//               <span className='text-xs font-semibold tracking-widest
//                 text-emerald-200 uppercase'>
//                 Overall Performance
//               </span>

//               <h2 className='text-3xl sm:text-4xl font-bold mt-3'>
//                 {performanceTitle}
//               </h2>

//               <p className='text-emerald-100 mt-3 text-lg'>
//                 {performanceText}
//               </p>

//               <p className='text-emerald-200 mt-2 text-sm'>
//                 {shortTagline}
//               </p>

//               <div className='inline-flex items-center gap-2 mt-5
//                 bg-white/10 px-4 py-2 rounded-full text-sm'>

//                 <FaCheckCircle />

//                 {questionWiseScore.length} Questions Evaluated

//               </div>

//             </div>

//           </div>

//         </div>


//         {/* SKILL CARDS */}

//         <div className='grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8'>

//           {skills.map((skill) => {

//             const Icon = skill.icon;

//             return (
//               <div
//                 key={skill.label}
//                 className='bg-white p-6 rounded-2xl border
//                   border-gray-100 shadow-sm hover:shadow-lg
//                   transition-all duration-300'
//               >

//                 <div className='flex items-center justify-between mb-5'>

//                   <div className={`p-3 rounded-xl ${skill.bg}`}>
//                     <Icon className={`text-xl ${skill.color}`} />
//                   </div>

//                   <span className='text-xs text-gray-400'>
//                     AI Evaluation
//                   </span>

//                 </div>

//                 <p className='text-gray-500 font-medium'>
//                   {skill.label}
//                 </p>

//                 <div className='flex items-baseline gap-1 mt-2'>

//                   <span className={`text-3xl font-bold ${skill.color}`}>
//                     {Number(skill.value).toFixed(1)}
//                   </span>

//                   <span className='text-gray-400 text-sm'>
//                     /10
//                   </span>

//                 </div>

//                 <div className='w-full h-2 bg-gray-100
//                   rounded-full mt-5 overflow-hidden'>

//                   <div
//                     className={`h-full rounded-full
//                       transition-all duration-1000 ${skill.progress}`}
//                     style={{
//                       width: `${getPercentage(skill.value)}%`
//                     }}
//                   />

//                 </div>

//                 <p className='text-xs text-gray-400 mt-2'>
//                   {getPercentage(skill.value).toFixed(0)}% score
//                 </p>

//               </div>
//             );
//           })}

//         </div>


//         {/* QUESTION-WISE CHART */}

//         <div className='bg-white rounded-2xl p-5 sm:p-8
//           shadow-sm border border-gray-100 mb-8'>

//           <div className='flex items-center gap-3 mb-6'>

//             <div className='bg-emerald-50 p-3 rounded-xl'>
//               <FaChartBar className='text-emerald-600 text-xl' />
//             </div>

//             <div>
//               <h2 className='text-xl font-bold text-gray-800'>
//                 Question-wise Performance
//               </h2>

//               <p className='text-sm text-gray-500 mt-1'>
//                 Individual scores across your interview
//               </p>
//             </div>

//           </div>

//           <div className='w-full h-72'>

//             <ResponsiveContainer width="100%" height="100%">

//               <BarChart
//                 data={questionScoreData}
//                 margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
//               >

//                 <CartesianGrid
//                   strokeDasharray="4 4"
//                   vertical={false}
//                   stroke="#e5e7eb"
//                 />

//                 <XAxis
//                   dataKey="name"
//                   axisLine={false}
//                   tickLine={false}
//                   tick={{ fill: "#6b7280", fontSize: 12 }}
//                 />

//                 <YAxis
//                   domain={[0, 10]}
//                   axisLine={false}
//                   tickLine={false}
//                   tick={{ fill: "#6b7280", fontSize: 12 }}
//                 />

//                 <Tooltip
//                   cursor={{ fill: "#ecfdf5" }}
//                   contentStyle={{
//                     borderRadius: "12px",
//                     border: "1px solid #e5e7eb"
//                   }}
//                 />

//                 <Bar
//                   dataKey="score"
//                   name="Score"
//                   fill="#10b981"
//                   radius={[8, 8, 0, 0]}
//                   maxBarSize={55}
//                 />

//               </BarChart>

//             </ResponsiveContainer>

//           </div>

//         </div>


//         {/* DETAILED QUESTION ANALYSIS */}

//         <div className='bg-white rounded-2xl p-5 sm:p-8
//           shadow-sm border border-gray-100'>

//           <div className='flex items-center gap-3 mb-6'>

//             <div className='bg-emerald-50 p-3 rounded-xl'>
//               <FaClipboardList className='text-emerald-600 text-xl' />
//             </div>

//             <div>
//               <h2 className='text-xl font-bold text-gray-800'>
//                 Detailed Question Analysis
//               </h2>

//               <p className='text-sm text-gray-500 mt-1'>
//                 Review your answers and personalized AI feedback
//               </p>
//             </div>

//           </div>

//           <div className='space-y-5'>

//             {questionWiseScore.map((item, index) => (

//               <div
//                 key={item._id || index}
//                 className='border border-gray-200 rounded-2xl
//                   p-5 hover:border-emerald-200 transition-all
//                   duration-300 break-inside-avoid'
//               >

//                 {/* QUESTION HEADER */}

//                 <div className='flex flex-wrap items-center
//                   justify-between gap-3 mb-4'>

//                   <div className='flex items-center gap-3'>

//                     <span className='text-sm font-semibold text-gray-400'>
//                       QUESTION {String(index + 1).padStart(2, "0")}
//                     </span>

//                     <span className={`px-3 py-1 rounded-full
//                       text-xs font-medium capitalize
//                       ${getDifficultyColor(item.difficulty)}`}>

//                       {item.difficulty || "General"}

//                     </span>

//                   </div>

//                   <span className={`px-4 py-2 rounded-xl
//                     font-bold ${getScoreColor(item.score || 0)}`}>

//                     {item.score || 0}/10

//                   </span>

//                 </div>


//                 {/* QUESTION */}

//                 <h3 className='font-semibold text-gray-800 text-lg mb-4'>
//                   {item.question}
//                 </h3>


//                 {/* USER ANSWER */}

//                 <div className='bg-gray-50 rounded-xl p-4 mb-4'>

//                   <p className='text-xs font-bold uppercase
//                     tracking-wider text-gray-500 mb-2'>

//                     Your Answer

//                   </p>

//                   <p className='text-gray-700 text-sm leading-relaxed
//                     whitespace-pre-wrap'>

//                     {item.answer || "No answer submitted."}

//                   </p>

//                 </div>


//                 {/* AI FEEDBACK */}

//                 <div className='bg-emerald-50 border
//                   border-emerald-100 rounded-xl p-4'>

//                   <div className='flex items-center gap-2 mb-2'>

//                     <FaCheckCircle className='text-emerald-600' />

//                     <p className='text-sm font-semibold text-emerald-800'>
//                       AI Feedback
//                     </p>

//                   </div>

//                   <p className='text-sm text-emerald-900
//                     leading-relaxed whitespace-pre-wrap'>

//                     {item.feedback || "Feedback not available."}

//                   </p>

//                 </div>


//                 {/* QUESTION METRICS */}

//                 <div className='grid grid-cols-3 gap-3 mt-4'>

//                   {[
//                     {
//                       label: "Confidence",
//                       value: item.confidence
//                     },
//                     {
//                       label: "Communication",
//                       value: item.communication
//                     },
//                     {
//                       label: "Correctness",
//                       value: item.correctness
//                     }
//                   ].map((metric) => (

//                     <div
//                       key={metric.label}
//                       className='bg-gray-50 rounded-xl p-3 text-center'
//                     >

//                       <p className='text-xs text-gray-500'>
//                         {metric.label}
//                       </p>

//                       <p className='text-lg font-bold text-gray-800 mt-1'>
//                         {metric.value || 0}/10
//                       </p>

//                     </div>

//                   ))}

//                 </div>

//               </div>

//             ))}

//             {questionWiseScore.length === 0 && (
//               <p className='text-center text-gray-500 py-8'>
//                 No question analysis available.
//               </p>
//             )}

//           </div>

//         </div>


//         {/* FOOTER */}

//         <div className='text-center mt-8 mb-4'>

//           <p className='text-sm text-gray-400'>
//             Generated by InterviewIQ • AI Interview Analytics
//           </p>

//           <button
//             onClick={() => navigate("/interview")}
//             className='mt-5 bg-emerald-600 hover:bg-emerald-700
//               text-white px-8 py-3 rounded-xl font-semibold
//               transition-all duration-300 shadow-md print:hidden'
//           >
//             Start Another Interview
//           </button>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default Step3Report;