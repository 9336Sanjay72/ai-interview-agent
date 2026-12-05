
import React from 'react'
import {
  BsRobot,
  BsGithub,
  BsLinkedin,
  BsArrowUpRight,
  BsStars
} from 'react-icons/bs'

function Footer() {
  return (
    <footer className='bg-[#f3f3f3] px-4 pt-16 pb-6'>

      <div className='max-w-6xl mx-auto bg-white rounded-3xl
      shadow-sm border border-gray-200 px-8 md:px-12 py-10'>

        {/* Main Footer */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-10'>

          {/* Brand */}
          <div>
            <div className='flex items-center gap-3 mb-5'>
              <div className='bg-green-600 text-white p-2.5 rounded-xl'>
                <BsRobot size={22} />
              </div>

              <h2 className='text-2xl font-bold text-gray-900'>
                InterviewIQ<span className='text-green-600'>.AI</span>
              </h2>
            </div>

            <p className='text-gray-500 text-sm leading-7 max-w-sm'>
              AI-powered interview preparation platform designed to improve
              communication skills, technical knowledge and professional confidence.
            </p>

            <div className='flex gap-3 mt-6'>
              <a href='https://github.com'
                target='_blank'
                rel='noreferrer'
                className='w-10 h-10 rounded-full bg-gray-100
                hover:bg-green-100 hover:text-green-600
                flex items-center justify-center transition-all'>
                <BsGithub size={18} />
              </a>

              <a href='https://linkedin.com'
                target='_blank'
                rel='noreferrer'
                className='w-10 h-10 rounded-full bg-gray-100
                hover:bg-green-100 hover:text-green-600
                flex items-center justify-center transition-all'>
                <BsLinkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className='font-bold text-gray-900 mb-5'>
              Quick Links
            </h3>

            <ul className='space-y-3 text-sm text-gray-500'>
              <li><a href='#home' className='hover:text-green-600'>Home</a></li>
              <li><a href='#features' className='hover:text-green-600'>Features</a></li>
              <li><a href='#about' className='hover:text-green-600'>About Us</a></li>
              <li><a href='#contact' className='hover:text-green-600'>Contact</a></li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className='font-bold text-gray-900 mb-5'>
              Our Features
            </h3>

            <ul className='space-y-3 text-sm text-gray-500'>
              <li>Technical Interviews</li>
              <li>AI HR Interviews</li>
              <li>Voice-Based Practice</li>
              <li>Performance Analysis</li>
              <li>Resume-Based Questions</li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className='border-t border-gray-200 mt-10 pt-6
        flex flex-col md:flex-row justify-between items-center gap-4'>

          <p className='text-gray-500 text-xs text-center'>
            © {new Date().getFullYear()} InterviewIQ.AI. All rights reserved.
          </p>

          <p className='text-gray-500 text-xs flex items-center gap-1'>
            Built with <BsStars className='text-green-600' />
            AI to make interview preparation smarter.
          </p>

        </div>

      </div>
    </footer>
  )
}

export default Footer


// import React from 'react'
// import { BsRobot } from 'react-icons/bs'
// function Footer() {
//   return (
//     <div className='bg-[#f3f3f3] flex justify-center px-4 pb-10 py-4 pt-10'>
//         <div className='w-full max-w-6xl bg-white rounded-[24px]
//          shadow-sm border border-gray-200 py-8 px-3 text-center'>
//             <div className='flex justify-center items-center gap-3 mb-3'>
//               <div className='bg-black text-white p-2 rounded-lg'>
//                 <BsRobot size={16}/>
//               </div>
//               <h2>InterviewIQ.AI</h2>
//             </div>
//             <p className='text-gray-500 text-sm max-w-xl mx-auto'>
//                 AI-powered interview preparation platform designed to improve
//                 communication skills, technical depth and professional confidence.
//             </p>
//        </div> 
//     </div>
//   )
// }

// export default Footer