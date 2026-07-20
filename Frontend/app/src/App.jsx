import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/Home/Home.jsx';
import Login from './components/Login/Login.jsx'
import Register from './components/Register/Register.jsx';
import Layout from './components/Layout/Layout.jsx'
import ForgetPassword from './components/ForgetPassword/ForgetPassword.jsx'
import ResetPassword from './components/ResetPassword/ResetPassword.jsx'
import ProtectedRoot from './components/ProtectedRoot/ProtectedRoot';
import AuthContextProvider, { AuthContext } from './components/Context/AuthContextProvider';
import CheckToken from './components/CheckToken/CheckToken.jsx'
import About from './components/About/About';

import Tex from './components/TextSummarizer/tex.jsx'
import Chatbot from './components/Chatbot/Chatbot';
import AdminDashboard from './components/AdminDashboard/AdminDashboard';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import UserManagementPanel from './components/UserManagementPanel/UserManagementPanel';


const router = createBrowserRouter([

  {
      path: '', element: <Layout />, children: [
      // { path: '/', element: <ProtectedRoot> <Home />  </ProtectedRoot> },
      // {  path: "/home",  element: <ProtectedRoot> <Home /> </ProtectedRoot>},
      { path: '/', element:  <Home />  },
      {  path: "/home",  element:  <Home />},
      {  path: "/about",  element: <ProtectedRoot> <About /> </ProtectedRoot>},

      {  path: "/summary",  element: <ProtectedRoot> <Tex /> </ProtectedRoot>},
      {  path: "/chatbot/:meetingId",  element: <ProtectedRoot> <Chatbot /> </ProtectedRoot>},
      {  path: "/dashboard",  element: <ProtectedRoot> <AdminDashboard /> </ProtectedRoot>},
      {  path: "/usermanagement",  element: <ProtectedRoot> <UserManagementPanel /> </ProtectedRoot>},
      { path: '/login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: '/forgetpassword', element: <ForgetPassword /> },
      {path: '/resetpassword', element: <ResetPassword /> },
      { path: '/checktoken', element: <CheckToken /> },
      { path: '*', element: <h1 className="text-center mt-5">404 Not Found</h1>},
   
    ]
  }
])

function App() {

  let queryClient = new QueryClient({})

  

  return  <>
   <QueryClientProvider client={queryClient}>
  <AuthContextProvider>

    <RouterProvider router={router} />

  </AuthContextProvider>
  </QueryClientProvider>


    </>
  
}

export default App
