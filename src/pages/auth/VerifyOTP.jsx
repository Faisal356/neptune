import React, { useState } from "react";
import styles from "../auth/login.module.css";
import { jwtDecode } from "jwt-decode";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useLocation } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import { baseUrl } from "../../services/apiClient";

export const VerifyOTP = () => {
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [loading, setLoading] = useState(false);

  const { search } = useLocation();
  const token = new URLSearchParams(search).get("token");

  const handleChange = (element, index) => {
    console.log(element);

    const value = element.value;
    if (isNaN(parseInt(value)) && value !== "") return false;

    setOtp(otp.map((d, idx) => (idx === index ? value : d)));

    // Move focus to the next sibling if it exists and value is not empty
    if (value !== "" && element.nextElementSibling) {
      element.nextElementSibling.focus();
    }

    // Move focus to the previous sibling if value is empty and prevSibling exists
    if (value === "" && element.previousElementSibling) {
      element.previousElementSibling.focus();
    }
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    axios
      .post(
        `${baseUrl}auth/mfa/verify`,
        { otp: otp.join("") },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((response) => {
        if (response.data.status === 200) {
          const decoded = jwtDecode(response.data.nepA);
          localStorage.setItem("user", JSON.stringify(decoded));
          localStorage.setItem("token", response.data.nepA);
          localStorage.setItem("session_id", uuidv4().replace(/-/g, ""));
          localStorage.setItem("role-type", response.data.data.role_type);

          if (response.data.data.role_type === "SUPER" || response.data.data.role_type === "ADMIN") {
            setTimeout(()=>{
              window.location.href = "/home";
            },1000)
          } else{
            setTimeout(()=>{
              window.location.href = "/chat";
            },1000)
          }

        toast(response.data.msg);
        setLoading(false);
        }
      })
      .catch((error) => {
        toast(error.response.data.msg);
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
          <form className={styles["login-form"]} onSubmit={verifyOtp}>
            <div className={styles["otp-input"]}>
              {otp.map((data, index) => (
                <input
                  className={styles["otp-field"]}
                  type="text"
                  maxLength="1"
                  key={index}
                  value={data}
                  onChange={(e) => handleChange(e.target, index)}
                  onFocus={(e) => e.target.select()}
                />
              ))}
            </div>
            <button>{loading ? "Loading..." : "Verify OTP"}</button>
          </form>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default VerifyOTP;
