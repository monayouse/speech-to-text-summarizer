import React from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ColorRing } from 'react-loader-spinner';
import axios from 'axios';
import { useState } from 'react';

export default function UserManagementPanel() {

    const [allUsers, setallUsers] = useState([])
    const [searchResult, setSearchResult] = useState([]);
    const [search, setSearch] = useState("");
    const queryClient = useQueryClient();


    async function getUserData() {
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
                "http://localhost:8080/admin/users",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            console.log(res.data);
            return res.data;

        } catch (error) {
            console.log("dashboard error", error);
            throw error;
        }
    }

    const { data, isLoading  } = useQuery({
        queryKey: ['getAllUsers'],
        queryFn: getUserData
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

    // pan
   async function panUser(id){
        console.log(id);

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

                const { data } = await axios.put(
                    `http://localhost:8080/admin/users/${id}/ban`,
                    null,
                    {
                        headers: {
                            Authorization: `Bearer ${sessionStorage.getItem("token")}`
                        }
                    }
                );
                console.log(data);
               queryClient.invalidateQueries(["getAllUsers"]);

        } catch (error) {
            console.log("error in pan", error);
        }

    }

    // promote

    async function promoteUser(id){
        console.log(id);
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

                const { data } = await axios.put(
                    `http://localhost:8080/admin/users/${id}/promote`,
                    null,
                    {
                        headers: {
                            Authorization: `Bearer ${sessionStorage.getItem("token")}`
                        }
                    }
                );
                console.log(data);
               queryClient.invalidateQueries(["getAllUsers"]);

        } catch (error) {
            console.log("error in pan", error);
        }

    }

    // delete

     async function deleteUser(id){
        console.log(id);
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

                const { data } = await axios.delete(
                    `http://localhost:8080/admin/users/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${sessionStorage.getItem("token")}`
                        }
                    }
                );
                console.log(data);
                toast.success("User deleted successfully");
               queryClient.invalidateQueries(["getAllUsers"]);

        } catch (error) {
            console.log("error in pan", error);
        }

    }

    // search

     async function filterUsers(name) {
        console.log(name);
        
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

            
            const data = await axios.get(
                `http://localhost:8080/admin/users/search?keyword=${name}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log(data);
            setSearchResult(data.data);
            
           

        } catch (error) {
            console.log("dashboard error", error);
            throw error;
        }
    }













  return (
    <div>
        <ToastContainer position="top-center" autoClose={1000} />

        <div className="container">

            <div className="row">
                <div className="col-md-6 mb-4 mt-3 m-auto ">
                    <input 
                    type="text"
                    className='form-control  rounded-4 '
                    placeholder='Search by username...'
                    value={search}
                    onChange={function(e){
                        setSearch(e.target.value)
                        filterUsers(e.target.value)
                    }}
                     />
                </div>
            </div>

            <div className="row">
                {search? searchResult?.map((user,idx)=>( 
                     <div key={idx} className="col-md-4 shadow-sm border-0  card">
                    <div className=" card-body  p-3">
                        <div className="head d-flex justify-content-end   ">
                            {user.enabled == true ? <span className='bg-success  rounded-3 px-2 text-white  '>active</span> 
                            : <span className='bg-danger  rounded-3 px-2 text-white  '>inactive</span>
                        
                        }
                            
                        </div>

                         <h2>{user.username}</h2>
                        
                        <p className="text-muted">{user.email}</p>
                        <span className="fw-bold bg-primary text-white px-2 rounded-3 ">
                            {user.roles[0]?.roleName =="ROLE_ADMIN" ? "Admin" : "User"}
                        </span>
                        
                        <div className="buttons d-flex mt-3 gap-2">
                            <button className="btn btn-outline-warning w-25"
                            onClick={function(){
                                panUser(user.id)
                            }}
                            >
                                 {user.enabled == true ? "Ban" : "Unban"}
                                
                                </button>
                            <button className='btn btn-outline-primary w-100'
                             onClick={function(){
                                promoteUser(user.id)
                            }}
                            >
                                 {user.roles[0]?.roleName =="ROLE_ADMIN" ? "Already Admin" : "Promote"}
                                </button>

                                 {user.roles[0]?.roleName =="ROLE_ADMIN" ? "" : <button className='btn btn-outline-danger w-25'
                             onClick={function(){
                                deleteUser(user.id)
                            }}
                            >
                                Delete
                            </button>}

                              

                        </div>
                    </div>
                </div>

                )) :  data?.map((user,idx)=>( 
                     <div key={idx} className="col-md-4 shadow-sm border-0  card">
                    <div className=" card-body  p-3">
                        <div className="head d-flex justify-content-end   ">
                            {user.enabled == true ? <span className='bg-success  rounded-3 px-2 text-white  '>active</span> 
                            : <span className='bg-danger  rounded-3 px-2 text-white  '>inactive</span>
                        
                        }
                            
                        </div>

                         <h2>{user.username}</h2>
                        
                        <p className="text-muted">{user.email}</p>
                        <span className="fw-bold bg-primary text-white px-2 rounded-3 ">
                            {user.roles[0]?.roleName =="ROLE_ADMIN" ? "Admin" : "User"}
                        </span>
                        
                        <div className="buttons d-flex mt-3 gap-2">
                            <button className="btn btn-outline-warning w-25"
                            onClick={function(){
                                panUser(user.id)
                            }}
                            >
                                 {user.enabled == true ? "Ban" : "Unban"}
                                
                                </button>
                            <button className='btn btn-outline-primary w-100'
                             onClick={function(){
                                promoteUser(user.id)
                            }}
                            >
                                 {user.roles[0]?.roleName =="ROLE_ADMIN" ? "Already Admin" : "Promote"}
                                </button>

                                 {user.roles[0]?.roleName =="ROLE_ADMIN" ? "" : <button className='btn btn-outline-danger w-25'
                             onClick={function(){
                                deleteUser(user.id)
                            }}
                            >
                                Delete
                            </button>}

                              

                        </div>
                    </div>
                </div>

                ))}



               
            </div>
      
        </div>

    </div>
  )
}



// ************





// import React, { useState } from "react";
// import { useQuery } from "@tanstack/react-query";
// import axios from "axios";
// import { ColorRing } from "react-loader-spinner";
import { useFormik } from 'formik';
import { toast, ToastContainer } from 'react-toastify';

// export default function UserManagementPanel() {
//   const [search, setSearch] = useState("");

//   // ======================
//   // API CALL
//   // ======================
//   async function getUserData() {
//     try {
//       let token = sessionStorage.getItem("token");
//       const tokenExpiry = sessionStorage.getItem("tokenExpiry");

//       // refresh token logic
//       if (token && tokenExpiry && Date.now() > tokenExpiry) {
//         const refreshToken = sessionStorage.getItem("refreshToken");

//         const { data } = await axios.post(
//           "http://localhost:8080/api/auth/refresh",
//           { refreshToken }
//         );

//         token = data.accessToken;

//         sessionStorage.setItem("token", data.accessToken);
//         sessionStorage.setItem("refreshToken", data.refreshToken);
//         sessionStorage.setItem("tokenExpiry", Date.now() + 3600 * 1000);
//       }

//       const res = await axios.get("http://localhost:8080/admin/users", {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       return res.data;
//     } catch (error) {
//       console.log("Error fetching users:", error);
//       throw error;
//     }
//   }

//   const { data, isLoading } = useQuery({
//     queryKey: ["getAllUsers"],
//     queryFn: getUserData,
//   });

//   // ======================
//   // LOADING
//   // ======================
//   if (isLoading) {
//     return (
//       <div className="vh-100 d-flex justify-content-center align-items-center">
//         <ColorRing
//           visible={true}
//           height="100"
//           width="100"
//           colors={["#6a11cb", "#2575fc", "#4facfe", "#00f2fe", "#a6c1ee"]}
//         />
//       </div>
//     );
//   }

//   // ======================
//   // FILTER USERS
//   // ======================
//   const filteredUsers = data?.filter(
//     (user) =>
//       user.username.toLowerCase().includes(search.toLowerCase()) ||
//       user.email.toLowerCase().includes(search.toLowerCase())
//   );

//   // ======================
//   // UI
//   // ======================
//   return (
//     <div className="container py-4">

//       {/* HEADER */}
//       <h2 className="fw-bold mb-3">User Management</h2>
//       <p className="text-muted mb-4">
//         Control users, roles and account status
//       </p>

//       {/* SEARCH */}
//       <div className="mb-4">
//         <input
//           className="form-control"
//           placeholder="Search by username or email..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </div>

//       {/* CARDS GRID */}
//       <div className="row g-3">

//         {filteredUsers?.map((user) => (
//           <div key={user.id} className="col-md-4 col-sm-6">

//             <div
//               className={`card shadow-sm border-0 h-100 user-card ${
//                 !user.enabled ? "opacity-50" : ""
//               }`}
//             >

//               <div className="card-body">

//                 {/* HEADER */}
//                 <div className="d-flex justify-content-between align-items-center mb-2">
//                   <h5 className="fw-bold mb-0">{user.username}</h5>

//                   {user.enabled ? (
//                     <span className="badge bg-success">Active</span>
//                   ) : (
//                     <span className="badge bg-secondary">Disabled</span>
//                   )}
//                 </div>

//                 {/* EMAIL */}
//                 <p className="text-muted mb-2">{user.email}</p>

//                 {/* ROLES */}
//                 <div className="mb-3">
//                   {user.roles.map((role) => (
//                     <span
//                       key={role.id}
//                       className={`badge me-1 ${
//                         role.roleName === "ROLE_ADMIN"
//                           ? "bg-danger"
//                           : "bg-primary"
//                       }`}
//                     >
//                       {role.roleName}
//                     </span>
//                   ))}
//                 </div>

//                 {/* ACTIONS */}
//                 <div className="d-flex gap-2 mt-3">

//                   <button className="btn btn-sm btn-outline-warning w-100">
//                     Ban
//                   </button>

//                   <button className="btn btn-sm btn-outline-success w-100">
//                     Promote
//                   </button>

//                   <button className="btn btn-sm btn-outline-danger w-100">
//                     Delete
//                   </button>

//                 </div>

//               </div>
//             </div>

//           </div>
//         ))}

//       </div>

//       {/* STYLE */}
//       <style>{`
//         .user-card {
//           transition: 0.2s ease-in-out;
//           border-radius: 12px;
//         }

//         .user-card:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 10px 25px rgba(0,0,0,0.15);
//         }
//       `}</style>

//     </div>
//   );
// }