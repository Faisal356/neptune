import React, { useState } from "react";
import styles from "../auth/login.module.css";
import AuthService from "../../services/AuthService";
import { jwtDecode } from "jwt-decode";
import { v4 as uuidv4 } from "uuid";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { IoEyeOutline } from "react-icons/io5";
import { IoEyeOffOutline } from "react-icons/io5";
import BtnLoader from "../../components/Loader/BtnLoader";
import { useForm } from "react-hook-form";


export const Login = () => {

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      email:"",
      password:""
    }
  });

  const onSubmit = data => {
    login(data);
  }

  const [loading, setLoading] = useState(false);

  const [type, setType] = useState("password");
  const [icon, setIcon] = useState(IoEyeOffOutline);

  const handleToggle = () => {
    if (type === "password") {
      setIcon(IoEyeOutline);
      setType("text");
    } else {
      setIcon(IoEyeOffOutline);
      setType("password");
    }
  };

  const login = async (data) => {
    setLoading(true);
    AuthService.login(data)
      .then((response) => {
        if (response.data.status === 200) {
          const decoded = jwtDecode(response.data.nepA);
          if (decoded.mfa_status === "ON") {
            window.location.href = `/verify-otp?token=${response.data.nepA}`;
          } else {
            localStorage.setItem("user", JSON.stringify(decoded));
            localStorage.setItem("token", response.data.nepA);
            localStorage.setItem("session_id", uuidv4().replace(/-/g, ""));
            localStorage.setItem("role-type", response.data.data.role_type);
            window.location.href = "/dashboard";
            if (response.data.data.username === "Super" || response.data.data.username === "Admin") {
              setTimeout(() => {
                window.location.href = "/dashboard";
              }, 1000)
            } else {
              setTimeout(() => {
                window.location.href = "/chat";
              }, 1000)
            }
          }
        }
        toast(response.data.msg);
        setLoading(false);
      })
      .catch((error) => {
        toast(error.response?.data.msg);
        setLoading(false);
      });
  };


  return (
    <>
      <div className={styles["login-page"]}>
        <div className={styles.form}>
          <span className={styles["from-logo"]}>
            <h2>Neptune</h2>
          </span>
          <form className={styles["login-form"]} onSubmit={handleSubmit(onSubmit)}>
            <label>Email</label>
            <div className={styles.passwordToggle}>
              <input
                type="text"
                name="email"
                placeholder="Email"
                {...register("email",{ required: true })}
              />
            </div>
            {errors?.email?.type === 'required' && <p className={styles.errorStyle}>Email is required</p>}
            <label>Password</label>
            <div className={styles.passwordToggle}>
              <input
                type={type}
                placeholder="Password"
                name="password"
                {...register("password",{ required: true})}
              />
              {errors?.password?.length > 0 && <span class={styles.passwordIcon} onClick={handleToggle}>
                {icon}
              </span>}
            </div>
            {errors?.password?.type === 'required' && <p className={styles.errorStyle}>Password is required</p>}
            <button type="submit">{loading ? <BtnLoader /> : "Login"}</button>
          </form>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default Login;
