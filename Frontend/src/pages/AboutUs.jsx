import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  BsRobot,
  BsBullseye,
  BsEye,
  BsStars
} from 'react-icons/bs';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function AboutUs() {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const values = [
    {
      icon: BsBullseye,
      title: "Our Mission",
      description: "Make interview preparation accessible to every student and job seeker."
    },
    {
      icon: BsEye,
      title: "Our Vision",
      description: "Help candidates become confident and skilled professionals."
    },
    {
      icon: BsStars,
      title: "Our Approach",
      description: "Provide personalized interview practice through artificial intelligence."
    }
  ];

  return (
    <div className="min-h-screen bg-[#f3f3f3] flex flex-col">

      {/* Navbar */}
      <Navbar />

      {/* About Us Section */}
      <section className="flex-1 px-6 py-20">

        <div className="max-w-6xl mx-auto">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >

            <span className="bg-green-100 text-green-600
            px-4 py-2 rounded-full text-sm font-semibold">
              ABOUT US
            </span>

            <h2 className="text-3xl md:text-4xl font-semibold
            text-gray-900 mt-6">

              Building Confidence with{" "}
              <span className="text-green-600">
                AI Intelligence
              </span>

            </h2>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Making interview preparation smarter,
              personalized and more accessible.
            </p>

          </motion.div>

          {/* Main Container */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-3xl border
            border-gray-200 shadow-sm p-8 md:p-12"
          >

            <div className="grid md:grid-cols-2 gap-12 items-center">

              {/* Left Section */}
              <div>

                <div className="flex items-center gap-3 mb-6">

                  <div className="bg-green-600 text-white
                  p-3 rounded-xl">
                    <BsRobot size={28} />
                  </div>

                  <h3 className="text-3xl font-bold text-gray-900">
                    InterviewIQ
                    <span className="text-green-600">.AI</span>
                  </h3>

                </div>

                <p className="text-gray-500 leading-8 mb-5">
                  InterviewIQ.AI is an AI-powered interview
                  preparation platform designed to bridge
                  the gap between academic knowledge and
                  real-world interviews.
                </p>

                <p className="text-gray-500 leading-8">
                  Our platform helps students and job seekers
                  practice technical and HR interviews,
                  improve communication skills, and receive
                  personalized feedback to identify areas
                  for improvement.
                </p>

              </div>

              {/* Right Section */}
              <div className="space-y-5">

                {values.map((item, index) => {

                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.15
                      }}
                      whileHover={{ scale: 1.02 }}
                      className="flex items-start gap-4
                      bg-gray-50 border border-gray-100
                      rounded-2xl p-5 hover:border-green-200
                      transition-all"
                    >

                      <div className="bg-green-100
                      text-green-600 p-3 rounded-xl shrink-0">

                        <Icon size={24} />

                      </div>

                      <div>

                        <h4 className="font-semibold
                        text-gray-900 mb-2">
                          {item.title}
                        </h4>

                        <p className="text-gray-500
                        text-sm leading-relaxed">
                          {item.description}
                        </p>

                      </div>

                    </motion.div>
                  );
                })}

              </div>

            </div>

          </motion.div>

        </div>

      </section>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default AboutUs;