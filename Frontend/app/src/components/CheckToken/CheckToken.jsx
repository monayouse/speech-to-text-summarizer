import { useFormik } from 'formik'
import React, { useContext, useState } from 'react'
import { FiMail } from 'react-icons/fi'
import { PiPassword } from 'react-icons/pi'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion';
import { AuthContext } from './../Context/AuthContextProvider';
import { toast, ToastContainer } from 'react-toastify'
export default function CheckToken() {

    let user = {
        token: ""
    }

    const [message, setmessege] = useState(null)
    const [isTokenTrue, setisTokenTrue] = useState(true)
    const { checkToken  } = useContext(AuthContext)


    async function checkUserToken(values) {
        console.log(checkToken, "check token in check token");
        
        console.log(values, "in check token");
        // if (values.token === checkToken) {
            // setmessege("success")
            sessionStorage.setItem("checkToken", values.token)

            toast.success("Code is correct")
            setisTokenTrue(true)
            
            setTimeout(function () {
        navigate("/resetpassword")
      }, 1000)

        // } else{
        //     setmessege("Code is incorrect")
        //     formikObj.resetForm()
        //     setisTokenTrue(false)
        // }

    }


const formikObj = useFormik({
    initialValues: user,
    onSubmit: checkUserToken,

    validate: function (values) {

      setmessege(null)

      const errors = {}

      if (!values.token.trim()) {
        errors.token = "Code is required"
      }
      return errors;
    }

  });
    const navigate= useNavigate()

  return (
    <>
    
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
              <h2 className='text-center mb-4 text-white' > Verify Your Email </h2>
              <p className='text-center text-white'>Enter the verification code sent to your email</p>
              <form onSubmit={formikObj.handleSubmit} >
                {/* **************************************** */}

                {/* token */}
                <motion.div
                  className="input-group mb-3"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.2 }}
                >

                  <span className="input-group-text icon-bg">
                    <PiPassword className="fs-4 icon-color " />
                  </span>

                  <input
                    onBlur={formikObj.handleBlur}
                    onChange={formikObj.handleChange}
                    value={formikObj.values.token}
                    id='token'
                    type="text"
                    placeholder='code'
                    className='form-control'
                  />
                </motion.div>
                {formikObj.errors.token && formikObj.touched.token ? <div className="alert alert-danger"> {formikObj.errors?.token}</div> : ""}

                {/* **************************************** */}

                <motion.div
                  className="d-flex justify-content-center py-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.3 }}
                >
                  <button type="submit" disabled={formikObj.isValid === false || formikObj.dirty === false}
                    className='btn login-btn px-4 py-2 fs-5' > 
                    Verify
                  </button>
                </motion.div>

              </form>

             

            {!isTokenTrue? <div className="text-center mt-3 p-3 bg-danger bg-opacity-10 rounded-3">

                <p className="text-danger fw-semibold mb-2">
                    Code is invalid or expired.
                </p>

                <Link 
                    to="/forgetpassword" 
                    className="text-danger fw-bold text-decoration-underline   "
                >
                    Resend Code 
                </Link>

            </div>: ""}

             

            </motion.div>
          </div>
        </div>
      </div>

    </div>
    
    </>
  )
}
