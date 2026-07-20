import React from 'react'
import { Navigate } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode';

export default function ProtectedRoot( {children} ) {

    if(sessionStorage.getItem("token") == null){
        return <Navigate to="/login"/>
    }

         
          let role = sessionStorage.getItem("role");
          
      const isDashRoute = location.pathname.includes("dashboard");
      
  if (isDashRoute && role != "ROLE_ADMIN") {
    if (sessionStorage.getItem("token") != null) {
      return <Navigate to="/*"/>
    }
  return <Navigate to="/login"/>
  }
   
    
    
  return (
    children
    
  )
}
