import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
    BsEnvelope,
    BsChatDots,
    BsHeadset,
    BsSend,
    BsCheckCircle
} from 'react-icons/bs';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import axios from 'axios';
import { serverUrl } from '../App';
function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        setSubmitted(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");
        setSubmitted(false);

        try {
            const result = await axios.post(
                serverUrl + "/api/contact/send",
                formData
            );

            console.log(result.data);

            setSubmitted(true);

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });

        } catch (err) {
            console.log(err);

            setError(
                err.response?.data?.message ||
                "Failed to send message. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    const contactInfo = [
        {
            icon: BsEnvelope,
            title: "Email Support",
            description: "Reach out for general questions and assistance."
        },
        {
            icon: BsChatDots,
            title: "Feedback",
            description: "Share your suggestions to help us improve InterviewIQ.AI."
        },
        {
            icon: BsHeadset,
            title: "Technical Support",
            description: "Facing any technical issues? Let us know."
        }
    ];

    const inputStyle = `w-full bg-gray-50 border border-gray-200
    rounded-xl px-4 py-3 outline-none focus:border-green-500
    focus:ring-2 focus:ring-green-100 transition-all text-sm`;

    return (
        <div className="min-h-screen bg-[#f3f3f3] flex flex-col">

            <Navbar />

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
                            CONTACT US
                        </span>

                        <h1 className="text-3xl md:text-4xl
            font-semibold text-gray-900 mt-6">

                            Get in{" "}
                            <span className="text-green-600">
                                Touch
                            </span>

                        </h1>

                        <p className="text-gray-500 mt-4 max-w-xl mx-auto">
                            Have questions, suggestions or feedback?
                            We'd love to hear from you.
                        </p>

                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-8 items-start">

                        {/* Left Section */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="bg-white rounded-3xl border
              border-gray-200 shadow-sm p-8"
                        >

                            <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                Let's Connect
                            </h2>

                            <p className="text-gray-500 leading-7 mb-8">
                                Whether you need assistance with your interviews
                                or want to share your experience, we are here
                                to help.
                            </p>

                            <div className="space-y-5">

                                {contactInfo.map((item) => {

                                    const Icon = item.icon;

                                    return (
                                        <motion.div
                                            key={item.title}
                                            whileHover={{ scale: 1.02 }}
                                            className="flex items-start gap-4
                      bg-gray-50 rounded-2xl p-5
                      border border-gray-100
                      hover:border-green-200 transition-all"
                                        >

                                            <div className="bg-green-100 text-green-600
                      p-3 rounded-xl shrink-0">

                                                <Icon size={24} />

                                            </div>

                                            <div>
                                                <h3 className="font-semibold text-gray-900 mb-1">
                                                    {item.title}
                                                </h3>

                                                <p className="text-sm text-gray-500 leading-6">
                                                    {item.description}
                                                </p>
                                            </div>

                                        </motion.div>
                                    );
                                })}

                            </div>

                        </motion.div>

                        {/* Right Section - Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="bg-white rounded-3xl border
              border-gray-200 shadow-sm p-8"
                        >

                            <h2 className="text-2xl font-bold text-gray-900 mb-6">
                                Send a Message
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-5">

                                {/* Name */}
                                <div>
                                    <label htmlFor="name"
                                        className="block text-sm font-medium text-gray-700 mb-2">
                                        Full Name
                                    </label>

                                    <input
                                        id="name"
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        className={inputStyle}
                                        required
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label htmlFor="email"
                                        className="block text-sm font-medium text-gray-700 mb-2">
                                        Email Address
                                    </label>

                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        className={inputStyle}
                                        required
                                    />
                                </div>

                                {/* Subject */}
                                <div>
                                    <label htmlFor="subject"
                                        className="block text-sm font-medium text-gray-700 mb-2">
                                        Subject
                                    </label>

                                    <input
                                        id="subject"
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="Enter subject"
                                        className={inputStyle}
                                        required
                                    />
                                </div>

                                {/* Message */}
                                <div>
                                    <label htmlFor="message"
                                        className="block text-sm font-medium text-gray-700 mb-2">
                                        Message
                                    </label>

                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Write your message..."
                                        rows={5}
                                        className={`${inputStyle} resize-none`}
                                        required
                                    />
                                </div>

                                {/* Submit Button */}
                                <motion.button
                                    type="submit"
                                    disabled={loading}
                                    whileHover={{ scale: loading ? 1 : 1.02 }}
                                    whileTap={{ scale: loading ? 1 : 0.98 }}
                                    className="w-full bg-green-600 hover:bg-green-700
                                    text-white font-semibold py-3 rounded-xl
                                    flex items-center justify-center gap-2
                                    cursor-pointer transition-all
                                    disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    <BsSend size={18} />

                                    {loading ? "Sending..." : "Send Message"}

                                </motion.button>

                                {/* success button */}
                                {submitted && (
                                    <div className="bg-green-50 border border-green-200
    text-green-700 rounded-xl p-4 flex items-center gap-3">

                                        <BsCheckCircle size={20} />

                                        Message sent successfully!

                                    </div>
                                )}

                                {error && (
                                    <div className="bg-red-50 border border-red-200
    text-red-600 rounded-xl p-4 text-sm">

                                        {error}

                                    </div>
                                )}


                            </form>

                        </motion.div>

                    </div>

                </div>

            </section>

            <Footer />

        </div>
    );
}

export default Contact;