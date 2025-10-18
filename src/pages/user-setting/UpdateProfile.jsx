import React, { useContext, useRef, useState } from "react";
import styles from "../../app.module.css";
import { useNavigate } from "react-router-dom";
import ModalInput from "../../components/input/ModalInput";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
import UserContext from "../../context/UserContext";
import ProfileImg from "../../assets/images/profile.jpg";
import UserService from "../../services/UserService";
import useDisableDefaultSelectOption from "../../hooks/useDisableDefaultSelectOption";
import { FaArrowLeft } from "react-icons/fa6";
import Multifactor from "../../components/model/add_user_modal/Multifactor";
import { createPortal } from "react-dom";
import BtnLoader from "../../components/Loader/BtnLoader";

const UpdateProfile = () => {
  const { user: selectedUser } = useContext(UserContext);
  const roleType = localStorage.getItem("role-type");
  const [loading, setLoading] = useState({ get: false, create: false });
  const navigate = useNavigate();
  const [isShowModal, setIsShowModal] = useState(false);

  const [passwordType, setPasswordType] = useState("password");
  const [confirmPasswordType, setConfirmPasswordType] = useState("password");
  const [responseUser, setResponseUser] = useState(null);

  const [passwordIcon, setPasswordIcon] = useState(IoEyeOffOutline);
  const [confirmPasswordIcon, setConfirmPasswordIcon] =
    useState(IoEyeOffOutline);
  useDisableDefaultSelectOption();

  const [formData, setFormData] = useState({
    username: selectedUser?.username || "",
    email: selectedUser?.email || "",
    organization_id: selectedUser?.organization_id || "",
    role_id: selectedUser?.role_id || "",
    password: "",
    confirmPassword: "",
  });

  const _handleModal = () => {
    setIsShowModal(!isShowModal)
  };

  const navigateBack = () => {
    if (responseUser) {
      navigate("/dasboard");
    } else {
      navigate("/chat");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleTogglePassword = () => {
    setPasswordType((prevType) =>
      prevType === "password" ? "text" : "password"
    );
    setPasswordIcon((prevIcon) =>
      prevIcon === IoEyeOffOutline ? IoEyeOutline : IoEyeOffOutline
    );
  };

  const handleToggleConfirmPassword = () => {
    setConfirmPasswordType((prevType) =>
      prevType === "password" ? "text" : "password"
    );
    setConfirmPasswordIcon((prevIcon) =>
      prevIcon === IoEyeOffOutline ? IoEyeOutline : IoEyeOffOutline
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading((prev) => ({ ...prev, create: true }));

    try {
      const response = await UserService.updateUser(
        formData,
        selectedUser.user_id
      );
      if (response.data.status === 200) {
        localStorage.setItem("user", JSON.stringify(response.data.data));

        setResponseUser(
          response.data.data.role_type === "SUPER" ||
            response.data.data.role_type === "ADMIN"
        );

        toast(response.data.msg);

        setTimeout(() => {
          const redirectPath = responseUser ? "/home" : "/chat";
          window.location.href = redirectPath;
        }, 1000);
      }
    } catch (error) {
      toast(error.response?.data?.msg || "An error occurred");
    } finally {
      setLoading((prev) => ({ ...prev, create: false }));
    }
  };

  const style = { cursor: "not-allowed" };

  return (
    <>
      <div className={styles["details-section"]}>
        {isShowModal &&
          createPortal(<Multifactor hideModal={_handleModal} />, document.body)}
        <div className={styles["details-table-profile"]}>
          <div className={styles.back} onClick={navigateBack}>
            <FaArrowLeft />
          </div>
          <div className={styles["settings-table"]}>
            {/* <div className={styles["profile-section"]}>
              <div>
                <img
                  src={ProfileImg}
                  className={styles.profileImg}
                  alt="Profile"
                />
              </div>
            </div> */}
            <div className={styles["form-label"]}>
              <label>Name</label>
              <ModalInput
                type="text"
                name="username"
                placeholder="Username"
                onChange={handleChange}
                value={formData?.username}
              />
              <label>Email</label>
              <ModalInput
                type="text"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                value={formData?.email}
              />
              <label>Organization</label>
              <ModalInput
                type="text"
                name="organization_id"
                placeholder="Organization"
                id="updateorganization"
                value={selectedUser?.organization}
                disabled
                style={style}
              />
              <label>Role</label>
              <ModalInput
                type="text"
                name="role_id"
                placeholder="Role"
                value={roleType}
                disabled
                style={style}
              />
              <label>Create Password</label>
              <div className={styles.modalInput}>
                <ModalInput
                  type={passwordType}
                  name="password"
                  placeholder="******"
                  onChange={handleChange}
                  value={formData?.password}
                />
                {formData.password && (
                  <span
                    className={styles.modalPasswordIcon}
                    onClick={handleTogglePassword}
                  >
                    {passwordIcon}
                  </span>
                )}
              </div>
              <label>Confirm Password</label>
              <div className={styles.modalInput}>
                <ModalInput
                  type={confirmPasswordType}
                  name="confirmPassword"
                  placeholder="******"
                  onChange={handleChange}
                  value={formData?.confirmPassword}
                />
                {formData.confirmPassword && (
                  <span
                    className={styles.modalPasswordIcon}
                    onClick={handleToggleConfirmPassword}
                  >
                    {confirmPasswordIcon}
                  </span>
                )}
              </div>
              <div className={styles["details-content-profile"]}>
                <button className={styles["save-btn"]} onClick={handleSubmit}>
                  {loading.create ? <BtnLoader/> : "Save"}
                </button>
                <div className={styles.multi}>
                  <h4>Multi-Factor Authentication</h4>
                  <label className={styles.switch}>
                    <input
                      type="checkbox"
                      onChange={_handleModal}
                      checked={isShowModal}
                    />
                    <span className={`${styles.slider} ${styles.round}`}></span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default UpdateProfile;
