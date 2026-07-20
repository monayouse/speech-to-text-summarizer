import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../Context/AuthContextProvider';
import './Navbar.css'
import { jwtDecode } from 'jwt-decode';
import axios from 'axios'

import logo from '../../assets/images/logo.png';
export default function Navbar() {


  const { token, settoken } = useContext(AuthContext)
  settoken(sessionStorage.getItem("token"))

  const navigate = useNavigate();

  async function logout() {

    //    sessionStorage.removeItem("token");
    // settoken(null)
    //     navigate("/login")
    // ********
    try {
      const data = await axios.post(
        "http://localhost:8080/api/auth/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`
          }
        }
      );

      console.log(data);
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("role");
      sessionStorage.removeItem("refreshToken");
      sessionStorage.removeItem("tokenExpiry");
      localStorage.removeItem("metid");
      settoken(null)
      navigate("/login")
    } catch (error) {
      console.log("error in file", error);
    }

  }
  // console.log(token);


  let role = sessionStorage.getItem("role");

  return <>
    <nav className="navbar navbar-expand-lg   w-100">
      <div className="container">

        <a className="navbar-brand  navimg" href="#">
          <img className='w-100' src={logo} alt="logo" style={{ height: "45px" }} />
        </a>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse " id="navbarNav">

          <ul className="navbar-nav ">

            <li className="nav-item">
              <Link className="nav-link" to="/home">Home</Link>
            </li>
            {token ? <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li> : ""}
            {token ? <li className="nav-item">
              <Link className="nav-link" to="/summary">Generate Summary</Link>
            </li> : ""}
          
            {token && role == "ROLE_ADMIN" ? <li className="nav-item">
              <Link className="nav-link" to="/dashboard">Dashboard</Link>
            </li> : ""}
            {token && role == "ROLE_ADMIN" ? <li className="nav-item">
              <Link className="nav-link" to="/usermanagement">User Management</Link>
            </li> : ""}


          </ul>


          <ul className="navbar-nav ms-auto ">

            {!token ? <li className="nav-item login-btn-nav">
              <Link className="nav-link" to="/login">Login</Link>
            </li> : ""}


            {!token ? <li className="nav-item register-btn-nav">
              <Link className="nav-link register-btn-nav" to="/register">Register</Link>
            </li> : ""}

            {token ? <li className="nav-item">
              <span onClick={logout} style={{ cursor: "pointer" }} className="nav-link" >Logout</span>
            </li> : ""}
            


          </ul>
        </div>
      </div>
    </nav>


  </>
}
