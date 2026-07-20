import React from 'react'
import "./About.css";
import { motion } from 'framer-motion';


export default function About () {
    return (
        <>
            <div className="aboutt min-vh-100">
                <div className="container pt-4 ">
                    <h1 className='text-center   aboutheader'>
                        About <span className='platform'> Our Platform</span>
                    </h1>
                    {/* des */}
                    <div className="row justify-content-center mt-4 ">
                        <div
                            className="  px-4  col-md-7 about-description rounded-4 border border-white py-3"
                        >
                            <div className='text-center '>
                                <p>
                                    Our AI-powered platform converts speech into
                                    text and generates smart summaries instantly.
                                    It's fast, accurate, and easy to use – designed to save you time
                                    and make understanding audio effortless.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* card */}

                    <div className="row mt-5 gx-3 gy-2">

                        <motion.div className="col-md-4   about-card"
                            initial={{ opacity: 0, y: 100, rotateX: -30 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                            transition={{
                                duration: 0.8,
                                type: "spring",
                                stiffness: 50,
                                delay: 0.1
                            }}
                            viewport={{ once: true }}
                            whileHover={{
                                scale: 1.05,
                                rotateY: 5,
                                transition: { duration: 0.3 }
                            }}
                        >
                            <div className="about-card-conten p-4 bg-white  ">
                                <h2 className='about-cont-line'>Smart Summarization</h2>
                                <p className='mt-4 '>
                                      Generate concise and meaningful summaries from transcripts
        using both abstractive and extractive AI models.
                                </p>
                            </div>
                        </motion.div>
                        {/* *** */}
                        <motion.div className="col-md-4   about-card"
                            initial={{ opacity: 0, y: 100, rotateX: -30 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                            transition={{
                                duration: 0.8,
                                type: "spring",
                                stiffness: 50,
                                delay: 0.1
                            }}
                            viewport={{ once: true }}
                            whileHover={{
                                scale: 1.05,
                                rotateY: 5,
                                transition: { duration: 0.3 }
                            }}
                        >
                            <div className="about-card-conten p-4 bg-white  ">
                                <h2 className='about-cont-line'>AI Chat Assistant</h2>
    <p className='mt-4'>
        Interact with your summarized content through an intelligent
        chatbot that answers questions and provides quick insights.
    </p>
                            </div>
                        </motion.div>
                        {/* *** */}
                        
                        <motion.div className="col-md-4   about-card"
                            initial={{ opacity: 0, y: 100, rotateX: -30 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                            transition={{
                                duration: 0.8,
                                type: "spring",
                                stiffness: 50,
                                delay: 0.1
                            }}
                            viewport={{ once: true }}
                            whileHover={{
                                scale: 1.05,
                                rotateY: 5,
                                transition: { duration: 0.3 }
                            }}
                        >
                            <div className="about-card-conten p-4 bg-white  ">
                               <h2 className='about-cont-line'>Speech Recognition</h2>
    <p className='mt-4'>
        Convert spoken audio into highly accurate text using advanced
        AI-powered speech recognition technology.
    </p>
                            </div>
                        </motion.div>

                    </div>


                </div>

            </div>

        </>
    )
}
