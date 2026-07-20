import { useFormik } from 'formik';
import React, { useState } from 'react'
import { RotatingLines } from 'react-loader-spinner';
import { motion } from 'framer-motion';
import { FiEye, FiEyeOff, FiLock } from 'react-icons/fi';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify'
export default function ResetPassword() {
    let newuser = {
        token: sessionStorage.getItem("checkToken"),
        newPassword: ""
    }

    const [isLoding, setisLoding] = useState(null)
    const [message, setmessege] = useState(null)
    const [showPassword, setShowPassword] = useState(false);

    const navigateToLogin = useNavigate()


    async function ResetPassword(values) {
        setisLoding(true)
        try {
            const data = await axios.post("http://localhost:8081/password/reset-password", values)

            console.log(data, "in reset password");
            // setmessege("password changed successfully")
                toast.success("password changed successfully")

            setTimeout(function () {
                navigateToLogin("/login")
            }, 1000)

        } catch (error) {
            console.log("error in reset password", error);
            setmessege("password reset failed")
        }
        setisLoding(false)
        localStorage.removeItem("resetPasswordToken")
    }

    const formikObj = useFormik({
        initialValues: newuser,
        onSubmit: ResetPassword,

        validate: function (values) {
            console.log(values);

            setmessege(null)
             const passwordRegex =/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;

            const errors = {}

            // if (values.newPassword.trim().length < 8) {
            //     errors.newPassword = "password must be at least 8 characters  "
            // }
               if (!passwordRegex.test(values.newPassword.trim())) {
                errors.newPassword =
                    "Please choose a stronger password (8+ characters, 1 uppercase letter, 1 number, and 1 special character).";
            }

            return errors;
        }

    });
    return (

        <div className="vh-100  d-flex align-items-center justify-content-center login-register-bg  ">

          <ToastContainer position="top-center" autoClose={1000} />
          
            <div className="container">
                <div className="row justify-content-center ">
                    <div className="col-lg-5">

                        <motion.div
                            className="login  border-1 p-4 rounded-4"
                            initial={{ opacity: 0, y: 100 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileHover={{ scale: 1.03 }}
                            transition={{ duration: 2, type: "spring", scale: { duration: 0.5 } }}
                        >

                            {message != null ? <div className="alert alert-success">{message} </div> : ""}
                            <h2 className='text-white mb-5'> Change Password </h2>
                            <form onSubmit={formikObj.handleSubmit} >
                                {/* **************************************** */}

                                {/* password  */}
                                <motion.div
                                    className="input-group mb-3"
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5, duration: 0.2 }}
                                >

                                    <span className="input-group-text icon-bg">
                                        <FiLock className="fs-4 icon-color" />
                                    </span>

                                    <input onBlur={formikObj.handleBlur}
                                        onChange={formikObj.handleChange}
                                        value={formikObj.values.newPassword}
                                        id='newPassword' 
                                        type={ showPassword? "text" : "password" }
                                         placeholder='new Password'
                                        className='form-control'
                                    />
                                     <span
                                        className="input-group-text icon-bg"
                                        style={{ cursor: "pointer" }}
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? (
                                            <FiEyeOff className="fs-5 icon-color" />
                                        ) : (
                                            <FiEye className="fs-5 icon-color" />
                                        )}
                                    </span>

                                </motion.div>
                                {formikObj.errors?.newPassword && formikObj.touched.newPassword ? <div className="alert alert-danger"> {formikObj.errors?.newPassword}</div> : ""}
                                {/* **************************************** */}


                                <motion.div
                                    className="d-flex justify-content-center py-3"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.7, duration: 0.3 }}
                                >
                                    <button type="submit" disabled={formikObj.isValid === false || formikObj.dirty === false}
                                        className='btn login-btn px-4 py-2 fs-5' > {isLoding ? <RotatingLines
                                            visible={true}
                                            height="45"
                                            width="45"
                                            color="white"
                                            strokeWidth="5"
                                            animationDuration="0.75"
                                            ariaLabel="rotating-lines-loading"
                                            wrapperStyle={{}}
                                            wrapperClass=""
                                        /> : "Reset Password"}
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
