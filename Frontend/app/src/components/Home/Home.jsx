import React from "react";
import "./Home.css";
import { motion } from 'framer-motion';
import { useFormik } from "formik";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
import { Link } from 'react-router-dom';

export default function Home() {
















  return (
    <div className="all-data-in-home">
      <ToastContainer position="top-right" />
      <div className="home  vh-100 d-flex align-items-center ">
        <div className="overlay"></div>
        <div className="container">

          <div className="row ">
            {/* text */}
            <div className="col-lg-8 ">


              <motion.h1 className="home-title"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3 }}

              >
                Meeting <span className="span">Summarization</span>

              </motion.h1>

              <motion.p
                className="home-desc"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
              >
               Upload your video, audio, or document, and our system will generate a concise summary of your meeting.
              </motion.p>

              {/* *********button*********** */}

              

               {sessionStorage.getItem("token") ?<motion.label  
              className="upload-btn "
                  initial={{ opacity: 0, x: -60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.2, ease: "easeOut" }}
              >
                <Link to="/summary"
                className="text-decoration-none text-white"
                >
                  Get Started
                </Link>
                
                
              </motion.label>  : ""}


              {/* ***************** */}

            </div>

          </div>

        </div>
      </div>
      {/* new section------------------------------------------------------------ */}

      <div className="features container mt-5">
        <div className="row g-4 justify-content-center">

          <motion.div className="col-md-4   text-center px-3"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}

          >
            <div className="home-card-Data bg-danger py-5">
              <h2 >Speech Recognition</h2>

              <p className="mt-3 ">
                Transform spoken words into accurate text instantly using cutting-edge AI technology.
              </p>
            </div>
          </motion.div>

          <motion.div className="col-md-4   text-center px-3"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }} >
            <div className="home-card-Data bg-danger py-5">
              <h2 >Smart Summarization</h2>

              <p className="mt-3 ">
                Generate concise summaries of your audio files quickly and efficiently.        </p>
            </div>
          </motion.div>

          <motion.div className="col-md-4   text-center px-3"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            viewport={{ once: true }}

          >
            <div className="home-card-Data bg-danger py-5">
              <h2 >Fast & Accurate</h2>

              <p className="mt-3 ">
                Enjoy high-speed processing and extremely accurate transcription results.        </p>
            </div>
          </motion.div>

        </div>
      </div>

    </div>
  );
}