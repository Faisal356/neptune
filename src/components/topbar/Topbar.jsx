import React, { useContext, useEffect, useRef } from "react";
import styles from "./topbar.module.css";
import { Link, useNavigate } from "react-router-dom";
import ProfileImg from "../../assets/images/user.png";
import UserContext from "../../context/UserContext";
import { useState } from "react";
import { logout } from "../../libs/Logout";
import Logo from "../../assets/images/Neptune.png";


export default function Topbar() {
  const { user } = useContext(UserContext);
  const [profileDrop,setProfileDrop] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  const _logOut = () => {
    const confirm = window.confirm("Are you sure, you want to log out?");
    if (confirm) {
      logout();
      window.location.href = "/";
    }
  };

  const profileDropdown = () => {
    setProfileDrop(!profileDrop);
  }


  const goToUserProfile = () => {
    navigate("/update-profile");
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setProfileDrop(false);
      }
    };
    document.addEventListener('click', handleClickOutside, true);
    return () => {
      document.removeEventListener('click', handleClickOutside, true);
    };
  }, [profileDropdown]);


  return (
    <div className={styles.topbar}>
      <div className={styles.topbarWrapper}>
        {/* <div
          style={{
            margin: "10px 0px 0px 10px",
            fontSize: "28px",
            cursor: "pointer",
          }}
          onClick={handleSidebarToggle}
        >
          <BsList />
        </div>

        {isChatSidebarVisibleIcon && (
          <div
            style={{
              margin: "10px 0px 0px 10px",
              fontSize: "28px",
              cursor: "pointer",
            }}
            onClick={handleChatSidebarToggle}
          >
            <BsList />
          </div>
        )} */}
        <div className={styles.topLeft}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <Link to="/dashboard">
                <img src={Logo} alt="Logo" />
              </Link>
            </div>
        </div>
        <div className={styles.topRight} ref={ref}>
          <div className={styles.profileImg}>
            {/* <img src={Noti} alt="Noti" /> */}
            <img src={ProfileImg} alt="Profile Image" onClick={profileDropdown} />
          </div>
          {profileDrop && (
            <div className={styles.profileDropdown}>
              <div className={styles.profileItemMenu}>
                <img src={ProfileImg} alt="Profile Image" />
                <div className={styles.profileItemData}>
                  <h5>{user?.username}</h5>
                  <p>{user?.email}</p>
                </div>
              </div>
              <div className={styles.profileItem} onClick={goToUserProfile}>
                <h5>Profile Setting</h5>
              </div>
              <div className={styles.profileItem} onClick={_logOut}>
                <h5>Logout</h5>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
