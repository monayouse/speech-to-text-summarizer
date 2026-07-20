import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { FiClock, FiFileText, FiTrendingUp, FiUsers } from 'react-icons/fi';
import "./AdminDashboard.css";
import axios from 'axios';
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ColorRing } from 'react-loader-spinner';

export default function AdminDashboard() {
   
    

    const COLORS = ["#00c9ff", "#ff4d4d"];

    // async function getData() {
    //     try {
    //         const { data } = await axios.get("http://localhost:8080/admin/dashboard/snapshot", {
    //             headers: {
    //                 Authorization: `Bearer ${sessionStorage.getItem("token")}`
    //             }
    //         })
    //         console.log(data);

    //         setsuccessRate(data.successRate.toFixed(2) + "%");



    //         return data;
    //     }
    //     catch (e) {

    //     }

    // }
    // ****************************

    async function getData() {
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
                sessionStorage.setItem("tokenExpiry", Date.now() + 3600 * 1000);
            }

            
            const res = await axios.get(
                "http://localhost:8080/admin/dashboard/snapshot",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log(data?.recentJobs);
            console.log(data);
            

            return res.data;

        } catch (error) {
            console.log("dashboard error", error);
            throw error;
        }
    }

    const { data, isLoading  } = useQuery({
        queryKey: ['dashboard'],
        queryFn: getData
    });

    if (isLoading) {

        return<div className="vh-100 d-flex justify-content-center align-items-center">
            
                <ColorRing
                    visible={true}
                    height="100"
                    width="100"
                    ariaLabel="blocks-loading"
                    colors={['#6a11cb', '#2575fc', '#4facfe', '#00f2fe', '#a6c1ee']}
                />
            </div>
    }

  
    return (
        <div className="bg-light">
            <div className='container '>
            {/* header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                className="dashboardhead text-center"
            >
                <h2 className='fw-bold mt-4' >Admin Dashboard</h2>
                <p className='text-muted'>System analytics overview</p>
            </motion.div>
            {/* cards */}

            <div className="row gy-3 ">
                <motion.div
                 initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    className="col-md-3 ">
                    <div className="content bCard  rounded-4 p-4 d-flex  justify-content-between align-items-center ">
                        <div className="cont">
                            <h6> Users</h6>
                            <h3>{data?.totalUsers}</h3>
                        </div>
                        <div className="icon"> <FiUsers /></div>
                    </div>
                </motion.div>

                <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    className="col-md-3 ">
                    <div className="content pCard  rounded-4 p-4  d-flex  justify-content-between align-items-center ">
                        <div className="cont">
                            <h6> Documents</h6>
                            <h3>{data?.totalDocuments}</h3>
                        </div>
                        <div className="icon"> <FiFileText /></div>
                    </div>
                </motion.div>

                <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    whileHover={{ scale: 1.05 }} className="col-md-3 ">
                    <div className="content oCard  rounded-4 p-4  d-flex  justify-content-between align-items-center ">
                        <div className="cont">
                            <h6> Average Process Time</h6>
                            <h3>{data?.avgProcessTime}</h3>
                        </div>
                        <div className="icon"> <FiClock /></div>
                    </div>


                </motion.div>

                <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    className="col-md-3  ">
                    <div className="content gCard  rounded-4 p-4  d-flex  justify-content-between align-items-center ">
                        <div className="cont">
                            <h6> Success </h6>
                            <h3>{data?.successRate.toFixed(2)}</h3>
                        </div>
                        <div className="icon"> <FiTrendingUp /></div>
                    </div>
                </motion.div>
            </div>

            {/* CHARTS */}

            <div className="row mt-4 gy-4  ">
                {/*  BAR CHART */}
                {data?.topUsers && data?.topUsers?.length > 0 ?
                    <motion.div 
                       initial={{ opacity: 0, x: -70 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
             viewport={{ once: false, amount: 0.3 }}
                    className="col-md-10 card p-3">
                        <div className="barchart ">
                            <h5>Top Users Activity</h5>
                            <ResponsiveContainer width="100%" height={250}>
                                <BarChart data={data.topUsers}>
                                    <XAxis dataKey="name"
                                    label={{ value: "Users", position: "insideBottom", offset: -4 }} />
                                    <YAxis
                                    label={{ value: "chatCount", angle: -90, position: "insideLeft" }}
                                     />
                                    <Tooltip />
                                    <Bar dataKey="chatCount" fill="#644FA2" barSize={60} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div> : ""}

                     {data?.topUsers && data?.topUsers?.length > 0 ?
                    <motion.div 
                         initial={{ opacity: 0, x: -70 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
             viewport={{ once: false, amount: 0.3 }}
                    className="col-md-10 card p-3">
                        <div className="barchart ">
                            <h5>Top Users Activity</h5>
                            <ResponsiveContainer width="100%" height={250}>
                                <BarChart data={data.topUsers}>
                                    <XAxis dataKey="name" 
                                   label={{ value: "Users", position: "insideBottom", offset: -4 }}
                                    />
                                    <YAxis
                                    label={{ value: "Uploads", angle: -90, position: "insideLeft" }} />
                                    <Tooltip />
                                    <Bar dataKey="uploadCount" fill="#644FA2" barSize={60} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div> : ""}
            </div>

            {/* jobs */}

            <motion.div
             initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5 }}
             viewport={{ once: false, amount: 0.3 }}
             className="card mt-3 ">
                <h4 className='p-3'>Recent Jobs</h4>
                <div className="row g-3 p-3 ">

                  {data?.recentJobs && data?.recentJobs?.length > 0 ? data.recentJobs.map((job,i)=><motion.div
              whileHover={{ scale: 1.02 }} 
                className="col-md-6 "
                 key={i}>
                    <div className="jobs  p-3 rounded-4 d-flex justify-content-between   align-items-center">
                        <div className='d-flex' >
                        <span style={{ fontSize: "18px" }}>📄</span>

                            <h6 className='ms-2'>{job.fileName}</h6>
                        </div>

                        <div className="">
                            <span className='px-3 py-1 bg-success text-white rounded-4 fw-bold'>{job.status}</span>
                        </div>


                    </div>
                </motion.div>) :""}
               
            </div>
            </motion.div>


        </div>
        </div>
    )
}
