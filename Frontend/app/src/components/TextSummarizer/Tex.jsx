import React, { useState } from 'react'
import "./tex.css"
import { useFormik } from 'formik';
import { motion } from 'framer-motion';
import { ColorRing } from 'react-loader-spinner';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { FaComments } from "react-icons/fa";
import { data, useNavigate } from 'react-router-dom';
import api from './../api';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { jsPDF } from "jspdf";


export default function Tex() {

    let uploudeFileBtn = {
        file: null
    }
    const allowedExtensions = [
        "txt", "pdf", "docx", "mp3", "wav", "m4a", "mp4", "mov", "mkv", "avi"
    ];
    const [summary, setSummary] = useState([]);
    const [isLoading, setisLoading] = useState(false)
    const [isExtractiveLoading, setisExtractiveLoading] = useState(false)


    const [meetingId, setmeetingId] = useState(null)
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const [longorshortbutton, setlongorshortbutton] = useState("long")
    const [summaryType, setsummaryType] = useState(null)
    const [fileExtention, setfileExtention] = useState(null)
    const [reconstruct, setreconstruct] = useState(false)
    const [video, setvideo] = useState("")
    const [generateAudio, setgenerateAudio] = useState(false)
    const [audio, setaudio] = useState("")
    const [newMetId, setnewMetId] = useState(false)
    const [notification, setNotification] = useState("false")
    const [downloadBtn, setdownloadBtn] = useState(false)

    const [isAudioLoading, setisAudioLoading] = useState(false)
    const [isVideoLoading, setisVideoLoading] = useState(false)

    const [audioBtn, setAudioBtn] = useState(false)
    const [videoBtn, setVideoBtn] = useState(false)

const [extension, setExtension] = useState("");














    async function uploudeFile(values) {
        setnewMetId(true)
        setVideoBtn(false)
        setAudioBtn(false)
        setgenerateAudio(false)
        setreconstruct(false)

        const formData = new FormData();
        formData.append("file", values.file);
        for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }

        try {
            const tokenExpiry = sessionStorage.getItem("tokenExpiry");
            let token = sessionStorage.getItem("token");

            if (token && tokenExpiry && Date.now() > tokenExpiry) {

                const refreshToken = sessionStorage.getItem("refreshToken");
                const { data } = await axios.post(
                    "http://localhost:8080/api/auth/refresh",
                    { refreshToken }
                );

                token = data.accessToken;
                sessionStorage.setItem("token", data.accessToken);
                sessionStorage.setItem("refreshToken", data.refreshToken);
                sessionStorage.setItem(
                    "tokenExpiry",
                    Date.now() + 3600 * 1000
                );
            }

            // ********
            console.log(summaryType);

            // abstractive
            if (summaryType == "abstractive") {
                setisLoading(true)

                const { data } = await axios.post(
                    `http://localhost:8080/ai/upload-summarize-abstractive/${longorshortbutton}?getNotified=${notification}`,

                    formData,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data",
                            Authorization: `Bearer ${sessionStorage.getItem("token")}`
                        },
                        withCredentials: true
                    }
                );
                setdownloadBtn(true)
                console.log(data);
                queryClient.invalidateQueries({ queryKey: ['dashboard'] });
                setmeetingId(data.meetingId)
                localStorage.setItem("metidFromSummary", data.meetingId)

                const parsed = parseSummary(data.summary);
                setSummary(parsed);
                setAudioBtn(true)


            }
            else if (summaryType == "extractive") {

                const file = values.file;

               const extension = file.name.split(".").pop().toLowerCase();
                    setExtension(extension);
                console.log("Extension:", extension);

                setisExtractiveLoading(true);
                const { data } = await axios.post(
                    `http://localhost:8080/ai/upload-summarize-extractive?getNotified=${notification}`,

                    formData,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data",
                            Authorization: `Bearer ${sessionStorage.getItem("token")}`
                        },
                        withCredentials: true
                    }
                );
                setdownloadBtn(true)
                console.log(data.keypoints, "keypoints");
                queryClient.invalidateQueries({ queryKey: ['dashboard'] });
                setmeetingId(data.meeting_id)
                localStorage.setItem("metidFromSummary", data.meeting_id)
                console.log(data.meeting_id, "extr");
                setAudioBtn(true)


                if (extension == "txt" || extension == "pdf" || extension == "docx") {
                    console.log(data.keypoints[0].text, "textttttttttttttttttttttttt");

                    const parsed = parseSummary(data.keypoints[0].text);
                    setSummary(parsed)
                }
                else {
                    const keypoints = data.keypoints || [];

                    const sortedKeypoints = [...keypoints].sort((a, b) => {
                        if (a.start !== b.start) return a.start - b.start;
                        return a.end - b.end;
                    });

                    const groupsMap = new Map();

                    sortedKeypoints.forEach((item) => {
                        const key = item.timestamp;

                        if (!groupsMap.has(key)) {
                            groupsMap.set(key, {
                                timestamp: item.timestamp,
                                items: []
                            });
                        }

                        groupsMap.get(key).items.push(item.text);
                    });

                    const groups = Array.from(groupsMap.values());

                    const formattedSummary = [
                        {
                            title: "",
                            items: groups.flatMap(g => [
                                `${g.timestamp}`,
                                ...g.items.map(t => `- ${t}`)
                            ])
                        }
                    ];

                    setSummary(formattedSummary);
                    setVideoBtn(true)
                }

                // reconstruct---------------------------------------------------
                // if (extension == "mp4" || extension == "mov" || extension == "mkv" || extension == "avi") {

                //     setreconstruct(true)

                //     const res = await axios.get(
                //         `http://localhost:8080/ai/reconstruct/${localStorage.getItem("metidFromSummary")}?getNotified=${notification}`,
                //         {
                //             responseType: "blob",
                //             headers: {
                //                 Authorization: `Bearer ${sessionStorage.getItem("token")}`
                //             }
                //         }
                //     );
                //     console.log(res);
                //     const videoUrl = URL.createObjectURL(res.data);
                //     setvideo(videoUrl);

                // }

            }

            //***** audio */
         

            // const resAdio = await axios.get(
            //     `http://localhost:8080/ai/summary-to-audio/${localStorage.getItem("metidFromSummary")}?getNotified=${notification}`,
            //     {
            //         responseType: "blob",
            //         headers: {
            //             Authorization: `Bearer ${sessionStorage.getItem("token")}`
            //         }
            //     }
            // );

            // console.log(resAdio, "audio");
            // setgenerateAudio(true)
            // const url = URL.createObjectURL(resAdio.data);
            // setaudio(url);


        } catch (error) {
            console.log("error in file", error);
        }
        setisLoading(false)
        setisExtractiveLoading(false);
        formikObj.resetForm();
        document.getElementById("file").value = "";
        document.getElementById("extractiveFile").value = "";

    }

    async function convertSummaryToVideo(){
        setreconstruct(false)
        setisVideoLoading(true)
        
        

      try{

           const tokenExpiry = sessionStorage.getItem("tokenExpiry");
            let token = sessionStorage.getItem("token");

            if (token && tokenExpiry && Date.now() > tokenExpiry) {

                const refreshToken = sessionStorage.getItem("refreshToken");
                const { data } = await axios.post(
                    "http://localhost:8080/api/auth/refresh",
                    { refreshToken }
                );

                token = data.accessToken;
                sessionStorage.setItem("token", data.accessToken);
                sessionStorage.setItem("refreshToken", data.refreshToken);
                sessionStorage.setItem(
                    "tokenExpiry",
                    Date.now() + 3600 * 1000
                );
            }
            // ****************************************

           if (extension == "mp4" || extension == "mov" || extension == "mkv" || extension == "avi") {
           
            
                    
                    const res = await axios.get(
                        `http://localhost:8080/ai/reconstruct/${localStorage.getItem("metidFromSummary")}?getNotified=${notification}`,
                        {
                            responseType: "blob",
                            headers: {
                                Authorization: `Bearer ${sessionStorage.getItem("token")}`
                            }
                        }
                    );
                    //  console.log( `http://localhost:8080/ai/reconstruct/${localStorage.getItem("metidFromSummary")}?getNotified=${notification}`,extension);
                    console.log(res);
                    setreconstruct(true)
                    const videoUrl = URL.createObjectURL(res.data);
                    setvideo(videoUrl);

                }

      }
         catch(error){
            console.log("error in video", error);
         }

            setisVideoLoading(false)    

    }

    async function convertSummaryToAudio(){
         setgenerateAudio(false)
         setisAudioLoading(true)

        try{
               const tokenExpiry = sessionStorage.getItem("tokenExpiry");
            let token = sessionStorage.getItem("token");

            if (token && tokenExpiry && Date.now() > tokenExpiry) {

                const refreshToken = sessionStorage.getItem("refreshToken");
                const { data } = await axios.post(
                    "http://localhost:8080/api/auth/refresh",
                    { refreshToken }
                );

                token = data.accessToken;
                sessionStorage.setItem("token", data.accessToken);
                sessionStorage.setItem("refreshToken", data.refreshToken);
                sessionStorage.setItem(
                    "tokenExpiry",
                    Date.now() + 3600 * 1000
                );
            }
            // ********************



                const resAdio = await axios.get(
                `http://localhost:8080/ai/summary-to-audio/${localStorage.getItem("metidFromSummary")}?getNotified=${notification}`,
                {
                    responseType: "blob",
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem("token")}`
                    }
                }
            );

            console.log(resAdio, "audio");
            setgenerateAudio(true)
            const url = URL.createObjectURL(resAdio.data);
            setaudio(url);

            
            

        }
        catch(error){
            console.log("error in audio", error);
        }
            setisAudioLoading(false)


    }







    const formikObj = useFormik({
        initialValues: uploudeFileBtn,
        onSubmit: uploudeFile,

        validate: function (values) {
            console.log(values);

            const errors = {}

            if (values.file == null) {
                errors.file = "Please upload a file"
                toast.error("Please upload a file")
                return errors
            }

            const extension = values.file.name.split(".").pop().toLowerCase()
            if (!allowedExtensions.includes(extension)) {
                errors.file = "Invalid file type"
                toast.error("Invalid file type")
                console.log("ni");

            }

            return errors;
        }

    });

    //old
    // function parseSummary(text) {
    //     if (!text) return [];

    //     const sections = [];


    //     let cleanText = text.replace(/\*\*/g, '').trim();

    //     const sectionRegex = /-?\s*([A-Za-z0-9 &]+):/g;
    //     let matches = [...cleanText.matchAll(sectionRegex)];

    //     for (let i = 0; i < matches.length; i++) {
    //         const title = matches[i][1].trim();
    //         const start = matches[i].index + matches[i][0].length;
    //         const end = i + 1 < matches.length ? matches[i + 1].index : cleanText.length;
    //         const content = cleanText.slice(start, end).trim();

    //         const section = {
    //             title,
    //             items: [],
    //             subsections: []
    //         };


    //         const points = content.split(/\n| - /).map(p => p.replace(/^-/, '').trim()).filter(p => p);
    //         points.forEach(p => section.items.push(p));

    //         sections.push(section);
    //     }

    //     return sections;
    // }

    async function goToChatBot() {

        try {

            const tokenExpiry = sessionStorage.getItem("tokenExpiry");
            let token = sessionStorage.getItem("token");


            if (token && tokenExpiry && Date.now() > tokenExpiry) {
                const refreshToken = sessionStorage.getItem("refreshToken");
                const { data } = await axios.post(
                    "http://localhost:8080/api/auth/refresh",
                    { refreshToken }
                );

                token = data.accessToken;
                sessionStorage.setItem("token", data.accessToken);
                sessionStorage.setItem("refreshToken", data.refreshToken);
                sessionStorage.setItem(
                    "tokenExpiry",
                    Date.now() + 3600 * 1000
                );
            }


            if (localStorage.getItem("metid") && newMetId == false) {
                console.log(localStorage.getItem("metid"));

                navigate(`/chatbot/${localStorage.getItem("metid")}`)
            }
            else {
                const { data } = await axios.post(
                    `http://localhost:8080/ai/chat/${meetingId}/init`,
                    null,
                    {
                        headers: {
                            Authorization: `Bearer ${sessionStorage.getItem("token")}`
                        }
                    }
                );
                console.log(data, "intit");
                localStorage.setItem("metid", data.conversationId)
                setnewMetId(false)
                navigate(`/chatbot/${data.conversationId}`)
            }



        } catch (error) {
            console.log("goToChatBot", error);
        }
    }


    function parseSummary(text) {
        if (!text) return [];


        const cleanText = text
            .replace(/\*\*/g, '')
            .replace(/##/g, '')
            .trim();


        const rawSections = cleanText.split(/\n\s*\n/);

        const result = [];

        let currentSection = null;

        rawSections.forEach(block => {

            const lines = block
                .split("\n")
                .map(l => l.trim())
                .filter(Boolean);

            if (lines.length === 0) return;


            let title = null;
            let contentLines = [];

            if (!lines[0].startsWith("-")) {
                title = lines[0];
                contentLines = lines.slice(1);
            } else {
                title = "";
                contentLines = lines;
            }


            const items = contentLines
                .map(line => line.replace(/^\s*[-*]\s+/, '').trim())
                .filter(Boolean);

            result.push({
                title,
                items
            });
        });

        return result;
    }

    async function downloadTranscript() {
        console.log("ok");

        try {
            const tokenExpiry = sessionStorage.getItem("tokenExpiry");
            let token = sessionStorage.getItem("token");

            if (token && tokenExpiry && Date.now() > tokenExpiry) {

                const refreshToken = sessionStorage.getItem("refreshToken");
                const { data } = await axios.post(
                    "http://localhost:8080/api/auth/refresh",
                    { refreshToken }
                );

                token = data.accessToken;
                sessionStorage.setItem("token", data.accessToken);
                sessionStorage.setItem("refreshToken", data.refreshToken);
                sessionStorage.setItem(
                    "tokenExpiry",
                    Date.now() + 3600 * 1000
                );
            }
            // ***************************************


            const data = await axios.get(
                `http://localhost:8080/ai/get-meeting-transcript/${localStorage.getItem("metidFromSummary")}`,

                { headers: { Authorization: `Bearer ${sessionStorage.getItem("token")}` } }
            );

            console.log(data.data.correctedTranscript);

            const doc = new jsPDF();

            const lines = doc.splitTextToSize(data.data.correctedTranscript, 180);

            doc.text(lines, 10, 20);

            doc.save("transcript.pdf");


        }
        catch (error) {
            console.log("download error", error);
        }
    }









    return (
        <div className='summrization bg-secondary'>
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
            <motion.h1 className='text-center pt-5 summary-header'
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, type: "spring" }}
                style={{ textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}
            >
                File Summarizer
                <motion.div className=" summary-header-line m-auto mt-2 rounded-5"
                    style={{ height: "4px" }}
                    initial={{ width: 0 }}
                    animate={{ width: '100px' }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >

                </motion.div>

            </motion.h1>
            <div className="container">

                <div className="row mt-5 gx-4 gy-3">

                    {/* left */}
                    <motion.div
                        className="col-md-5   mycard"
                        initial={{ opacity: 0, x: -100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                    >
                        <motion.div
                            className="summary_left p-3 bg-white rounded-4">
                            <div className="">
                                <h2 className='py-2 left-h2-summary'> Upload Your Content </h2>

                                <form onSubmit={formikObj.handleSubmit}  >

                                    {/* on/off */}
                                    <h3>Notifications</h3>
                                    <div className="bg-light w-50  p-2 rounded-5">
                                        <div className={`notification_toggle  rounded-5     m-auto  position-relative ${notification}`}>
                                            <button
                                                type='button'
                                                onClick={function () {
                                                    setNotification("false")
                                                }}
                                                className={"  w-50  border-0  rounded-5 "
                                                }

                                            >
                                                off
                                            </button>

                                            <button
                                                type='button'
                                                onClick={function () {
                                                    setNotification("true")
                                                }} className={"  w-50  border-0  rounded-5 "}
                                            >
                                                on</button>

                                        </div>
                                    </div>

                                    {/* ******* */}

                                    {/* *****abstractive********* */}
                                    <div className="abst bg-light w-100 m-auto rounded-3 mt-3">

                                        <div className="text-center mb-3">

                                            <h3 className="summary-title">
                                                Abstractive Summary
                                            </h3>

                                            <p className="summary-desc">
                                                Create fluent and readable summaries that highlight the most important points in seconds.
                                            </p>

                                        </div>
                                        {/* long / short */}
                                        <div className="bg-light w-50 m-auto p-2 rounded-5">
                                            <div className={`toggle  rounded-5     m-auto  position-relative ${longorshortbutton}`}>
                                                <button
                                                    type='button'
                                                    onClick={function () {
                                                        setlongorshortbutton("long")
                                                    }}
                                                    className={"  w-50  border-0  rounded-5 "
                                                    }

                                                >
                                                    long
                                                </button>

                                                <button
                                                    type='button'
                                                    onClick={function () {
                                                        setlongorshortbutton("short")
                                                    }} className={"  w-50  border-0  rounded-5 "}
                                                >
                                                    short</button>

                                            </div>
                                        </div>
                                        {/* **** */}
                                        <motion.label

                                            className={`upload-btn-summary w-100 position-relative mt-3 ${isLoading ? "disabled-upload" : ""}`}
                                        >

                                            {isLoading ? <ColorRing
                                                visible={true}
                                                height="80"
                                                width="80"
                                                ariaLabel="color-ring-loading"
                                                wrapperStyle={{}}
                                                wrapperClass="color-ring-wrapper"
                                                colors={['#e0aaff', '#d8b4fe', '#cdb4db', '#e9cfff', '#f3e8ff']}
                                            /> : <> <span > Upload   </span>
                                                <p className='text-muted p-support mt-2'>Supports: TXT, PDF, DOCX, Audio & Video</p>  </>}

                                            <input
                                                onChange={(event) => {
                                                    setsummaryType("abstractive")
                                                    const file = event.currentTarget.files[0];
                                                    formikObj.setFieldValue("file", file, false);
                                                    setTimeout(() => {
                                                        formikObj.submitForm();
                                                    }, 0);
                                                }}

                                                id='file'
                                                type="file"
                                                hidden
                                                accept=".txt,.pdf,.docx,.mp3,.wav,.m4a,.mp4,.mov,.mkv,.avi"
                                                disabled={isLoading}

                                            />

                                        </motion.label>
                                    </div>

                                    {/* ***extraactive*** */}
                                    <div className=" bg-light rounded-3 extractive w-100 m-auto mt-3">
                                        <div className="text-center mb-3">

                                            <h3 className="summary-title">
                                                Extractive Summary
                                            </h3>

                                            <p className="summary-desc">
                                                Extract the most important sentences directly
                                                from the original content without rewriting.
                                            </p>

                                        </div>

                                        <motion.label

                                            className={`upload-btn-summary w-100 position-relative mt-3 ${isExtractiveLoading ? "disabled-upload" : ""}`}
                                        >

                                            {isExtractiveLoading ? <ColorRing
                                                visible={true}
                                                height="80"
                                                width="80"
                                                ariaLabel="color-ring-loading"
                                                wrapperStyle={{}}
                                                wrapperClass="color-ring-wrapper"
                                                colors={['#e0aaff', '#d8b4fe', '#cdb4db', '#e9cfff', '#f3e8ff']}
                                            /> : <> <span > Upload   </span>
                                                <p className='text-muted p-support mt-2'>Supports: TXT, PDF, DOCX, Audio & Video</p>  </>}

                                            <input
                                                onChange={(event) => {
                                                    setsummaryType("extractive")
                                                    const file = event.currentTarget.files[0];
                                                    formikObj.setFieldValue("file", file, false);
                                                    setTimeout(() => {
                                                        formikObj.submitForm();
                                                    }, 0);
                                                }}

                                                id='extractiveFile'
                                                type="file"
                                                hidden
                                                accept=".txt,.pdf,.docx,.mp3,.wav,.m4a,.mp4,.mov,.mkv,.avi"
                                                disabled={isExtractiveLoading}

                                            />

                                        </motion.label>
                                    </div>


                                </form>
                            </div>

                            {/* <p className='text-center mt-4 '>
                                <span className=' rounded-4 py-1 px-3 or-span '>OR</span>
                            </p>

                            <div className="left_text bg-dangerrounded-4 ">
                                <textarea name="" id=""
                                    className='w-100 form-control border-0 bg-light p-3 rounded-4'
                                    rows="5"
                                    placeholder="Type your text here..."
                                    onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.25)'}
                                    onBlur={(e) => e.target.style.boxShadow = 'none'}
                                >
                                </textarea>

                                <motion.button

                                    className='upload-btn-summary-text w-100 mt-3'
                                    whileHover={{ scale: 1.05 }}

                                >  Generate summary
                                </motion.button>

                            </div> */}

                        </motion.div>
                    </motion.div>

                    {/* right */}

                    <motion.div
                        className="col-md-7   mycard "
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                    >
                        <div className="summary_right p-3 bg-white rounded-4">
                            <h2 className='py-2 left-h2-summary'>  Summary Result </h2>
                            {/* ******************* */}
                       <div className="d-flex justify-content-end ">
                             {/* Download btn */}
                            {downloadBtn ? <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 1 * 0.1 }}
                                className=" me-2  d-flex align-items-center justify-content-end ">
                                <button
                                    className=" mdownload-btn "
                                    onClick={function () {
                                        downloadTranscript()
                                    }}
                                >
                                    Download Transcript
                                </button>
                            </motion.div> : ""}

                            {/*audio btn */}
                             {audioBtn ? <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 1 * 0.1 }}
                                className="  d-flex align-items-center justify-content-end ">
                                    <button
                                    className="  mdownload-btn "
                                    onClick={function () {
                                        convertSummaryToAudio()
                                    }}
                                >
                                  
                                     {isAudioLoading ?<ColorRing
                                                visible={true}
                                                height="30"
                                                width="30"
                                                ariaLabel="color-ring-loading"
                                                wrapperStyle={{}}
                                                wrapperClass="color-ring-wrapper"
                                                colors={['#e0aaff', '#d8b4fe', '#cdb4db', '#e9cfff', '#f3e8ff']}
                                            /> : "  convert Summary to Audio"}
                                </button>
                                   
                               
                            </motion.div> : ""}

                            {/* video btn */}

                                {videoBtn ? <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 1 * 0.1 }}
                                className="  d-flex align-items-center justify-content-end ">

                                    <button
                                    className=" ms-auto mdownload-btn "
                                    onClick={function () {
                                        convertSummaryToVideo()
                                    }}
                                >
                                           {isVideoLoading ?<ColorRing
                                                visible={true}
                                                height="30"
                                                width="30"
                                                ariaLabel="color-ring-loading"
                                                wrapperStyle={{}}
                                                wrapperClass="color-ring-wrapper"
                                                colors={['#e0aaff', '#d8b4fe', '#cdb4db', '#e9cfff', '#f3e8ff']}
                                            /> : "  convert Summary to Video"}
                                </button>
                        
                            </motion.div> : ""}
                       </div>


                            {/* **************** */}


                            <div className="my_summary px-2 mt-3">
                                {summary.map((sec, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: i * 0.1 }}
                                    >
                                        <h4>{sec.title}</h4>
                                        {sec.items.length > 0 && (
                                            <ul>
                                                {sec.items.map((item, idx) => <li key={idx}>{item}</li>)}
                                            </ul>
                                        )}

                                        {sec.subsections && sec.subsections.map((sub, sidx) => (
                                            <div key={sidx} style={{ marginLeft: '20px', marginTop: '8px' }}>
                                                <h5>{sub.title}</h5>
                                                <ul>
                                                    {sub.items.map((item, subidx) => <li key={subidx}>{item}</li>)}
                                                </ul>
                                            </div>
                                        ))}
                                    </motion.div>
                                ))}

                            </div>
                        </div>


                        {reconstruct && (
                            <div className="video d-flex justify-content-center  mt-4">
                                <video src={video} controls
                                    className='w-75 '
                                    height={500}>

                                </video>
                            </div>
                        )}

                        {generateAudio && (

                            <div className="audio d-flex justify-content-center  mt-4 mb-3">
                                <audio src={audio} controls
                                    className='w-100 '
                                >

                                </audio>
                            </div>

                        )}
                    </motion.div>

                </div>
            </div>

            {/* CHAT BUTTON */}
            <motion.div
                className="chat-badge"
                initial={{ scale: 0, y: 100 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ delay: 0.6, type: "spring" }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => { goToChatBot() }}
            >
                <FaComments size={26} />
                <span className="chat-dot"></span>
            </motion.div>

        </div>

    )
}

// // ***********************************






















