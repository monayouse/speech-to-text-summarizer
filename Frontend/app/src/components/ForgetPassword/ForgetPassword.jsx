import { useFormik } from 'formik';
import React, { useContext, useState } from 'react'
import { motion } from 'framer-motion';
import { RotatingLines } from 'react-loader-spinner';
import { FiMail } from 'react-icons/fi';
import axios from 'axios';
import { s } from 'framer-motion/client';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../Context/AuthContextProvider';
import { toast, ToastContainer } from 'react-toastify'

export default function ForgetPassword() {
    let user = {
        email: ""
    }

    const [isLoading, setisLoading] = useState(false)
    const [message, setmessege] = useState(null)
        const {  setCheckToken  } = useContext(AuthContext)
    
    const navigate= useNavigate()
 
   async function forgetPassword(values) {
    setisLoading(true)

      try {
      const {data} = await axios.post("http://localhost:8081/password/forgot-password", values)
      console.log(data,"in forget password");
      localStorage.setItem("resetPasswordToken",data.token)
      setCheckToken(data.token)

      // setmessege("success")
      toast.success("Password reset link sent to your email")

      setTimeout(function () {
        navigate("/checktoken")
      }, 1000)

    } catch (error) {
      console.log("error in froget", error);
      setmessege(" Email not found")
    }
    setisLoading(false)

        
    }


const formikObj = useFormik({
    initialValues: user,
    onSubmit: forgetPassword,

    validate: function (values) {

      setmessege(null)

      const errors = {}

      if (values.email.includes("@") === false || values.email.includes(".") === false) {
        errors.email = "email invalid"
      }
      return errors;
    }

  });



    return (
        
        <div className="vh-100  d-flex align-items-center justify-content-center login-register-bg  ">
          <ToastContainer position="top-center" autoClose={1000} />


      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5">

            <motion.div
              className="login  border-1 p-4 rounded-4"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 2, type: "spring", scale: { duration: 0.5 } }}
            >

              {message != null ? <div className="alert alert-danger">{message} </div> : ""}
              <h2 className='text-center mb-4 text-white' >Forget Password</h2>
              <p className='text-center text-white'>Enter your email to reset your password</p>
              <form onSubmit={formikObj.handleSubmit} >
                {/* **************************************** */}

                {/* email */}
                <motion.div
                  className="input-group mb-3"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.2 }}
                >

                  <span className="input-group-text icon-bg">
                    <FiMail className="fs-4 icon-color " />
                  </span>

                  <input
                    onBlur={formikObj.handleBlur}
                    onChange={formikObj.handleChange}
                    value={formikObj.values.email}
                    id='email'
                    type="text"
                    placeholder='email'
                    className='form-control'
                  />
                </motion.div>
                {formikObj.errors.email && formikObj.touched.email ? <div className="alert alert-danger"> {formikObj.errors?.email}</div> : ""}

                {/* **************************************** */}


                <motion.div
                  className="d-flex justify-content-center py-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.3 }}
                >
                  <button type="submit" disabled={formikObj.isValid === false || formikObj.dirty === false}
                    className='btn login-btn px-4 py-2 fs-5' > {isLoading ? <RotatingLines
                      visible={true}
                      height="45"
                      width="45"
                      color="white"
                      strokeWidth="5"
                      animationDuration="0.75"
                      ariaLabel="rotating-lines-loading"
                      wrapperStyle={{}}
                      wrapperClass=""
                    /> : "Submit"}
                  </button>
                </motion.div>

              </form>

            </motion.div>
          </div>
        </div>
      </div>

    </div>


    )
}
