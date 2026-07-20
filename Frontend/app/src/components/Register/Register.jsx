import { useFormik } from 'formik'
import React, { useState } from 'react'
import { RotatingLines } from 'react-loader-spinner'
import { useNavigate } from 'react-router-dom'
import { FiMail, FiLock, FiUser, FiKey, FiEyeOff, FiEye } from 'react-icons/fi';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useQueryClient } from '@tanstack/react-query';
import { toast, ToastContainer } from 'react-toastify'

export default function Register() {

  let user = {
    username: "",
    email: "",
    password: ""
  }

  const [errorInLogin, seterrorInLogin] = useState(null)
  const [isLoding, setisLoding] = useState(false)
    const [showPassword, setShowPassword] = useState(false);
  const navigateToLogin = useNavigate()
  const queryClient = useQueryClient();



  async function Register(values) {

    try {
      const data = await axios.post("http://localhost:8080/api/auth/register", values)
      // console.log(data,"in register");

      // seterrorInLogin("success")
      toast.success("Account created successfully");
       queryClient.invalidateQueries(["getAllUsers"]);

      setTimeout(function () {
        navigateToLogin("/login")
      }, 1000)

    } catch (error) {
      console.log("error in register", error);
      seterrorInLogin(" username or email already exists")
    }


  }



  const formikObj = useFormik({
    initialValues: user,
    onSubmit: Register,

    validate: function (values) {

      seterrorInLogin(null)
      const passwordRegex =/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;


      const errors = {}

      if (values.username.trim().length < 2 || values.username.trim().length > 15) {
        errors.username = "name must be from 2 characters to 15 characters "
      }

      if (values.email.includes("@") === false || values.email.includes(".") === false) {
        errors.email = "email invalid"
      }
      // if (values.password.trim().length < 8) {
      //   errors.password = "password must be at least 8 characters  "
      // }

         if (!passwordRegex.test(values.password.trim())) {
                errors.password =
                    "Please choose a stronger password (8+ characters, 1 uppercase letter, 1 number, and 1 special character).";
            }

      return errors;
    }

  });

  return <>

    <div className="vh-100  d-flex align-items-center justify-content-center login-register-bg  ">
<ToastContainer position="top-center" autoClose={2000} />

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

              {errorInLogin != null ? <div className="alert alert-danger">{errorInLogin} </div> : ""}
              <h2 className='loginh2'> Register now : </h2>
              <form onSubmit={formikObj.handleSubmit} >
                {/* **************************************** */}
                {/* name */}
                <motion.div
                  className="input-group mb-3"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.2 }}
                >

                  <span className="input-group-text icon-bg">
                    <FiUser className="fs-4 icon-color " />
                  </span>

                  <input
                    onBlur={formikObj.handleBlur}
                    onChange={formikObj.handleChange}
                    value={formikObj.values.username}
                    id='username'
                    type="text"
                    placeholder='name'
                    className='form-control'
                  />
                </motion.div>
                {formikObj.errors.username && formikObj.touched.username ? <div className="alert alert-danger"> {formikObj.errors?.username}</div> : ""}

                {/*  */}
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

                {/* password  */}
                {/* <motion.div
                  className="input-group mb-3"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8, duration: 0.2 }}
                >

                  <span className="input-group-text icon-bg">
                    <FiLock className="fs-4 icon-color" />
                  </span>

                  <input onBlur={formikObj.handleBlur}
                    onChange={formikObj.handleChange}
                    value={formikObj.values.password}
                    id='password' type="password" placeholder='password'
                    className='form-control'
                  />

                </motion.div>
                {formikObj.errors?.password && formikObj.touched.password ? <div className="alert alert-danger"> {formikObj.errors?.password}</div> : ""} */}
                
                <motion.div
  className="input-group mb-3"
  initial={{ opacity: 0, x: -30 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ delay: 0.8, duration: 0.2 }}
>
  <span className="input-group-text icon-bg">
    <FiLock className="fs-4 icon-color" />
  </span>

  <input
    onBlur={formikObj.handleBlur}
    onChange={formikObj.handleChange}
    value={formikObj.values.password}
    id="password"
    name="password"
    type={showPassword ? "text" : "password"}
    placeholder="password"
    className="form-control"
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
                {formikObj.errors?.password && formikObj.touched.password ? <div className="alert alert-danger"> {formikObj.errors?.password}</div> : ""} 

                {/* **************************************** */}


                <motion.div
                  className="d-flex justify-content-center py-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3, duration: 0.3 }}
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
                    /> : "Register"}
                  </button>
                </motion.div>

              </form>

            </motion.div>
          </div>
        </div>
      </div>

    </div>



  </>
}
