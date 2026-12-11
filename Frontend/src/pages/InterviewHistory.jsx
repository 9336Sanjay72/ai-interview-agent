import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { serverUrl } from '../App';
import { FaArrowLeft } from 'react-icons/fa';
function InterviewHistory() {
    const[interview,setInterviews]=useState([]);
    const navigate=useNavigate();
    useEffect(()=>{
        const getMyInterviews=async()=>{
          try{
            const result=await axios.get(serverUrl+"/api/interview/get-interview",{withCredentials:true})
            console.log(result.data);
            setInterviews(result.data);

          }catch(err){
            console.log(err);
          }
        }
        getMyInterviews();
    },[])
  return (
    <div>
      <div className='min-h-screen bg-linear-to-br from-gray-50 to-emerald-50 py-10'>
        <div className='w-[90vw] lg:w-[70vw] max-w-[90%] mx-auto'>
            <div className='mb-10 w-full flex items-start gap-4 flex-wrap'>
              <button 
                onClick={()=>navigate("/")}
                className='mt-1 p-3 rounded-full bg-white shadow hover:shadow-md transition'>
                <FaArrowLeft className='text-gray-600'/>
                </button>
              <div>
                <h1 className='text-3xl font-bold text-gray-800'>
                  Interview History
                </h1>
                <p className='text-gray-500 mt-2'>
                  Track your past interviews and performance reports.
                </p>
              </div>
            </div>
        
        {interview.length===0 ?
          <div className='bg-white p-10 rounded-2xl shadow text-center'>
            <p className='text-gray-500'>No interviews found.Start your first Interview.</p>
          </div>
              :
          <div className='grid gap-3'>
           {
           interview.map((item,index)=>(
            <div key={index}
            onClick={() => {
    console.log("Interview ID:", item._id);
    navigate(`/report/${item._id}`);
}}
             className='bg-white p-6 rounded-2xl shadow-md hover:shadow-xl
            transition-all duration-300 cursor-pointer border border-gray-100'>
              <div className='flex flex-col md:flex-row md:items-center
              md:justify-between gap-4'>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {item.role}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    {item.experience} • {item.mode}
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className='flex items-center gap-6'>
                  {/* SCORE */}
                    <div className="text-right">
                      <p className="text-xl font-bold text-emerald-600">
                        {item.finalScore || 0}/10
                      </p>
                      <p className="text-xs text-gray-400">
                        Overall Score
                      </p>
                    </div>

                    {/* STATUS BADGE */}
                    <span
                      className={`px-4 py-1 rounded-full text-xs font-medium ${
                        item.status === "completed"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {item.status}
                    </span>
                </div>
              </div>
            </div>
           ))
            }

          </div>
        }
        </div>
      </div>
    </div>
  )
}

export default InterviewHistory


// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { serverUrl } from '../App';

// import {
//   FaArrowLeft,
//   FaArrowRight,
//   FaBriefcase,
//   FaCalendarAlt,
//   FaCheckCircle,
//   FaClock,
//   FaClipboardList,
//   FaChartLine,
//   FaSearch,
//   FaPlus,
//   FaInbox
// } from 'react-icons/fa';

// function InterviewHistory() {

//   const [interview, setInterviews] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("all");

//   const navigate = useNavigate();

//   useEffect(() => {

//     const getMyInterviews = async () => {
//       try {

//         const result = await axios.get(
//           serverUrl + "/api/interview/get-interview",
//           { withCredentials: true }
//         );

//         setInterviews(result.data);

//       } catch (err) {

//         console.log(err);
//         setError("Unable to load interview history.");

//       } finally {

//         setLoading(false);

//       }
//     };

//     getMyInterviews();

//   }, []);


//   // CHECK INTERVIEW STATUS

//   const isCompleted = (item) => {
//     return item.status?.toLowerCase() === "completed";
//   };


//   // CALCULATE STATISTICS

//   const totalInterviews = interview.length;

//   const completedInterviews = interview.filter(
//     (item) => isCompleted(item)
//   );

//   const completed = completedInterviews.length;

//   const pending = totalInterviews - completed;

//   const averageScore = completed > 0
//     ? (
//         completedInterviews.reduce(
//           (sum, item) => sum + Number(item.finalScore || 0),
//           0
//         ) / completed
//       ).toFixed(1)
//     : "0.0";


//   // SEARCH AND FILTER

//   const filteredInterviews = interview.filter((item) => {

//     const searchText = search.toLowerCase();

//     const matchesSearch =
//       item.role?.toLowerCase().includes(searchText) ||
//       item.mode?.toLowerCase().includes(searchText) ||
//       item.experience?.toLowerCase().includes(searchText);

//     const matchesFilter =
//       filter === "all" ||
//       (filter === "completed" && isCompleted(item)) ||
//       (filter === "pending" && !isCompleted(item));

//     return matchesSearch && matchesFilter;

//   });


//   // STATISTICS CARDS

//   const stats = [
//     {
//       label: "Total Interviews",
//       value: totalInterviews,
//       icon: FaClipboardList,
//       color: "text-emerald-600",
//       bg: "bg-emerald-50"
//     },
//     {
//       label: "Completed",
//       value: completed,
//       icon: FaCheckCircle,
//       color: "text-green-600",
//       bg: "bg-green-50"
//     },
//     {
//       label: "Pending",
//       value: pending,
//       icon: FaClock,
//       color: "text-amber-600",
//       bg: "bg-amber-50"
//     },
//     {
//       label: "Average Score",
//       value: `${averageScore}/10`,
//       icon: FaChartLine,
//       color: "text-blue-600",
//       bg: "bg-blue-50"
//     }
//   ];


//   return (

//     <div className="min-h-screen bg-linear-to-br
//       from-gray-50 to-emerald-50 py-8 sm:py-12 px-4">

//       <div className="max-w-6xl mx-auto">


//         {/* HEADER */}

//         <div className="flex items-start gap-4 mb-8">

//           <button
//             onClick={() => navigate("/")}
//             className="mt-1 p-3 rounded-full bg-white
//               shadow-sm hover:shadow-md hover:bg-gray-50
//               transition-all duration-300"
//           >
//             <FaArrowLeft className="text-gray-600" />
//           </button>

//           <div>

//             <h1 className="text-2xl sm:text-3xl
//               font-bold text-gray-800">
//               Interview History
//             </h1>

//             <p className="text-gray-500 mt-2 text-sm sm:text-base">
//               Track your past interviews and performance reports.
//             </p>

//           </div>

//         </div>


//         {/* HERO SECTION */}

//         <div className="relative overflow-hidden rounded-3xl
//           bg-linear-to-br from-emerald-950 via-emerald-800
//           to-emerald-600 text-white p-6 sm:p-10 mb-8 shadow-lg">

//           <div className="absolute -top-20 -right-20
//             w-72 h-72 bg-white/5 rounded-full">
//           </div>

//           <div className="absolute -bottom-28 right-24
//             w-64 h-64 bg-white/5 rounded-full">
//           </div>

//           <div className="relative flex flex-col md:flex-row
//             md:items-center md:justify-between gap-6">

//             <div>

//               <p className="text-xs uppercase tracking-widest
//                 font-semibold text-emerald-200 mb-3">
//                 Your Interview Journey
//               </p>

//               <h2 className="text-2xl sm:text-3xl font-bold">
//                 Every interview is a step forward.
//               </h2>

//               <p className="text-emerald-100 text-sm
//                 sm:text-base mt-3 max-w-xl">
//                 Review your performance, identify your strengths,
//                 and improve your interview skills.
//               </p>

//             </div>

//             <button
//               onClick={() => navigate("/interview")}
//               className="flex items-center justify-center gap-2
//                 bg-white text-emerald-800 px-6 py-3 rounded-xl
//                 font-semibold hover:bg-emerald-50
//                 transition-all duration-300 whitespace-nowrap"
//             >
//               <FaPlus />
//               New Interview
//             </button>

//           </div>

//         </div>


//         {/* STATISTICS */}

//         <div className="grid grid-cols-2 lg:grid-cols-4
//           gap-3 sm:gap-5 mb-8">

//           {stats.map((stat) => {

//             const Icon = stat.icon;

//             return (

//               <div
//                 key={stat.label}
//                 className="bg-white rounded-2xl p-4 sm:p-6
//                   border border-gray-100 shadow-sm
//                   hover:shadow-md transition-all duration-300"
//               >

//                 <div className={`w-11 h-11 rounded-xl
//                   flex items-center justify-center ${stat.bg}`}>

//                   <Icon className={`text-lg ${stat.color}`} />

//                 </div>

//                 <p className="text-gray-500 text-sm mt-4">
//                   {stat.label}
//                 </p>

//                 <h3 className={`text-2xl sm:text-3xl
//                   font-bold mt-1 ${stat.color}`}>

//                   {loading ? "—" : stat.value}

//                 </h3>

//               </div>

//             );

//           })}

//         </div>


//         {/* SEARCH AND FILTER SECTION */}

//         <div className="bg-white p-4 sm:p-5 rounded-2xl
//           border border-gray-100 shadow-sm mb-6">

//           <div className="flex flex-col lg:flex-row
//             lg:items-center lg:justify-between gap-4">

//             {/* SEARCH */}

//             <div className="relative w-full lg:max-w-sm">

//               <FaSearch className="absolute left-4 top-1/2
//                 -translate-y-1/2 text-gray-400" />

//               <input
//                 type="text"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Search interviews..."
//                 className="w-full pl-11 pr-4 py-3 rounded-xl
//                   bg-gray-50 border border-gray-200 outline-none
//                   focus:ring-2 focus:ring-emerald-200
//                   focus:border-emerald-500 transition-all"
//               />

//             </div>


//             {/* FILTER BUTTONS */}

//             <div className="flex gap-2 bg-gray-100
//               rounded-xl p-1 overflow-x-auto">

//               {[
//                 { label: "All", value: "all" },
//                 { label: "Completed", value: "completed" },
//                 { label: "Pending", value: "pending" }
//               ].map((item) => (

//                 <button
//                   key={item.value}
//                   onClick={() => setFilter(item.value)}
//                   className={`flex-1 px-4 py-2 rounded-lg
//                     text-sm font-medium transition-all duration-300
//                     whitespace-nowrap ${
//                       filter === item.value
//                         ? "bg-white text-emerald-700 shadow-sm"
//                         : "text-gray-500 hover:text-gray-800"
//                     }`}
//                 >

//                   {item.label}

//                 </button>

//               ))}

//             </div>

//           </div>

//         </div>


//         {/* LOADING STATE */}

//         {loading ? (

//           <div className="bg-white rounded-2xl p-16
//             text-center shadow-sm">

//             <div className="w-10 h-10 border-4
//               border-emerald-200 border-t-emerald-600
//               rounded-full animate-spin mx-auto mb-4">
//             </div>

//             <p className="text-gray-500">
//               Loading your interviews...
//             </p>

//           </div>

//         ) : error ? (

//           /* ERROR STATE */

//           <div className="bg-white rounded-2xl p-10 text-center">

//             <p className="text-red-500 font-medium">
//               {error}
//             </p>

//             <button
//               onClick={() => window.location.reload()}
//               className="mt-4 px-6 py-2 rounded-xl
//                 bg-emerald-600 text-white hover:bg-emerald-700"
//             >
//               Try Again
//             </button>

//           </div>

//         ) : filteredInterviews.length === 0 ? (

//           /* EMPTY STATE */

//           <div className="bg-white rounded-3xl p-12 sm:p-16
//             text-center shadow-sm border border-gray-100">

//             <div className="w-20 h-20 rounded-full bg-emerald-50
//               flex items-center justify-center mx-auto mb-5">

//               <FaInbox className="text-emerald-500 text-3xl" />

//             </div>

//             <h3 className="text-xl font-bold text-gray-800">
//               No Interviews Found
//             </h3>

//             <p className="text-gray-500 mt-2">

//               {interview.length === 0
//                 ? "Start your first interview and track your progress."
//                 : "No interviews match your search or filter."}

//             </p>

//             {interview.length === 0 ? (

//               <button
//                 onClick={() => navigate("/interview")}
//                 className="mt-6 bg-emerald-600 hover:bg-emerald-700
//                   text-white px-6 py-3 rounded-xl font-semibold
//                   transition-all"
//               >
//                 Start Interview
//               </button>

//             ) : (

//               <button
//                 onClick={() => {
//                   setSearch("");
//                   setFilter("all");
//                 }}
//                 className="mt-6 text-emerald-600 font-semibold"
//               >
//                 Clear Filters
//               </button>

//             )}

//           </div>

//         ) : (

//           /* INTERVIEW LIST */

//           <div>

//             <div className="flex items-center justify-between mb-4">

//               <h2 className="text-lg font-bold text-gray-800">
//                 Your Interviews
//               </h2>

//               <span className="text-sm text-gray-400">
//                 {filteredInterviews.length} results
//               </span>

//             </div>

//             <div className="grid gap-4">

//               {filteredInterviews.map((item) => (

//                 <div
//                   key={item._id}
//                   className="group bg-white rounded-2xl
//                     border border-gray-100 shadow-sm
//                     hover:shadow-lg hover:border-emerald-200
//                     transition-all duration-300 p-5 sm:p-6"
//                 >

//                   {/* CARD TOP */}

//                   <div className="flex flex-col sm:flex-row
//                     sm:items-start sm:justify-between gap-4">

//                     <div className="flex items-start gap-4">

//                       <div className="w-12 h-12 shrink-0
//                         bg-emerald-50 rounded-xl flex
//                         items-center justify-center">

//                         <FaBriefcase className="text-emerald-600
//                           text-xl" />

//                       </div>

//                       <div>

//                         <h3 className="text-lg font-bold
//                           text-gray-800 group-hover:text-emerald-700
//                           transition-colors">

//                           {item.role}

//                         </h3>

//                         <span className="inline-block mt-2
//                           bg-gray-100 text-gray-600 px-3 py-1
//                           rounded-lg text-xs font-medium">

//                           {item.mode} Interview

//                         </span>

//                       </div>

//                     </div>


//                     {/* STATUS BADGE */}

//                     <span className={`inline-flex items-center
//                       gap-2 self-start px-3 py-1.5 rounded-full
//                       text-xs font-semibold ${
//                         isCompleted(item)
//                           ? "bg-emerald-100 text-emerald-700"
//                           : "bg-amber-100 text-amber-700"
//                       }`}>

//                       {isCompleted(item)
//                         ? <FaCheckCircle />
//                         : <FaClock />}

//                       {isCompleted(item) ? "Completed" : "Pending"}

//                     </span>

//                   </div>


//                   {/* EXPERIENCE */}

//                   <p className="text-gray-500 text-sm
//                     leading-relaxed mt-4 line-clamp-2">

//                     {item.experience}

//                   </p>


//                   {/* DATE */}

//                   <div className="flex items-center gap-2
//                     text-gray-400 text-xs mt-4">

//                     <FaCalendarAlt />

//                     {new Date(item.createdAt).toLocaleDateString(
//                       "en-IN",
//                       {
//                         day: "numeric",
//                         month: "long",
//                         year: "numeric"
//                       }
//                     )}

//                   </div>


//                   <div className="border-t border-gray-100
//                     my-5">
//                   </div>


//                   {/* SCORE AND REPORT BUTTON */}

//                   <div className="flex flex-wrap items-center
//                     justify-between gap-4">

//                     <div className="flex-1 max-w-xs">

//                       <p className="text-xs text-gray-400 mb-1">
//                         Overall Score
//                       </p>

//                       {isCompleted(item) ? (

//                         <>

//                           <p className="text-2xl font-bold
//                             text-emerald-600">

//                             {Number(item.finalScore || 0).toFixed(1)}

//                             <span className="text-sm font-normal
//                               text-gray-400">

//                               /10

//                             </span>

//                           </p>

//                           <div className="w-full h-2 bg-gray-100
//                             rounded-full mt-3 overflow-hidden">

//                             <div
//                               className="h-full bg-emerald-500
//                                 rounded-full transition-all
//                                 duration-700"
//                               style={{
//                                 width: `${Math.max(
//                                   0,
//                                   Math.min(
//                                     100,
//                                     Number(item.finalScore || 0) * 10
//                                   )
//                                 )}%`
//                               }}
//                             />

//                           </div>

//                         </>

//                       ) : (

//                         <p className="text-sm font-medium
//                           text-gray-400">

//                           Not evaluated yet

//                         </p>

//                       )}

//                     </div>


//                     <button
//                       onClick={() => navigate(`/report/${item._id}`)}
//                       className="flex items-center justify-center
//                         gap-2 bg-emerald-50 text-emerald-700
//                         hover:bg-emerald-600 hover:text-white
//                         px-5 py-3 rounded-xl font-semibold
//                         text-sm transition-all duration-300"
//                     >

//                       View Report

//                       <FaArrowRight className="text-xs" />

//                     </button>

//                   </div>

//                 </div>

//               ))}

//             </div>

//           </div>

//         )}


//         {/* FOOTER */}

//         <p className="text-center text-gray-400 text-sm mt-10">

//           InterviewIQ • Your AI Interview Companion

//         </p>

//       </div>

//     </div>

//   );
// }

// export default InterviewHistory;
