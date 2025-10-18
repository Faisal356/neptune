import React, { useEffect, useRef, useState } from "react";
import styleModal from "../../../app.module.css";
import { CrossIcon } from "../../../assets/svgicons/svgicons";
import ModalInput from "../../input/ModalInput";
import UserService from "../../../services/UserService";
import useRole from "../../../hooks/useRole";
import ModalSelect from "../../input/ModalSelect";
import { toast } from "react-toastify";
import useOrganization from "../../../hooks/useOrganization";
import useSubscription from "../../../hooks/useSubscription";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import useDisableDefaultSelectOption from "../../../hooks/useDisableDefaultSelectOption";
import BtnLoader from "../../Loader/BtnLoader";
import OrganizationService from "../../../services/OrganizationService";
import RoleService from "../../../services/RoleService";
import Subscription from "../../../services/Subscription";

const Modal = ({ hideModal, selectedData, setUsers }) => {
  const [loading, setLoading] = useState({
    get: false,
    create: false,
  });

  const { organizations } = useOrganization(setLoading);
  const { roles } = useRole(setLoading);
  const { subscription } = useSubscription(setLoading);

  const [passwordType, setPasswordType] = useState("password");
  const [confirmPasswordType, setConfirmPasswordType] = useState("password");

  const [passwordIcon, setPasswordIcon] = useState(IoEyeOffOutline);
  const [confirmPasswordIcon, setConfirmPasswordIcon] =
    useState(IoEyeOffOutline);
  useDisableDefaultSelectOption();

  const [formData, setFormData] = useState({
    username: selectedData?.username,
    email: selectedData?.email,
    organization_id: selectedData?.organization_id,
    role_id: selectedData?.role_id,
    subscription_id: "",
    password: selectedData?.password,
    confirm_password: selectedData?.confirm_password,
    mfa_code: selectedData?.mfa_code,
  });

  const [changedFields, setChangedFields] = useState({});

  selectedData && delete formData.subscription_id;
  !selectedData && delete formData.mfa_code;
  // selectedData?.default === false && delete formData.email;

  const handleChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });
    if (selectedData) {
      setChangedFields((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleCheckbox = () => {
    setFormData((prev) => ({
      ...prev,
      mfa_code: formData?.mfa_code === true ? false : true,
    }));
  };

  const handleTogglePassword = () => {
    if (passwordType === "password") {
      setPasswordType("text");
      setPasswordIcon(IoEyeOutline);
    } else {
      setPasswordType("password");
      setPasswordIcon(IoEyeOffOutline);
    }
  };

  const handleToggleConfirmPassword = () => {
    if (confirmPasswordType === "password") {
      setConfirmPasswordType("text");
      setConfirmPasswordIcon(IoEyeOutline);
    } else {
      setConfirmPasswordType("password");
      setConfirmPasswordIcon(IoEyeOffOutline);
    }
  };

  const createUser = async (e) => {
    e.preventDefault();
    if (selectedData?.user_id) {
      if (formData.password !== formData.confirm_password) {
        toast("Password does not match!");
        return;
      } else {
        setLoading((prev) => ({ ...prev, create: true }));
        UserService.updateUserById(selectedData ? changedFields : formData, selectedData.user_id)
          .then(async (response) => {
            if (response.data.status === 200) {
              const organizationResponse = await OrganizationService.getorganizationbyId(response.data.data.organization_id);
              const roleResponse = await RoleService.getRolebyId(response.data.data.role_id);
              const subResponse = await Subscription.getSubscriptionbyId(response.data.data.subscription_id)
              setUsers((prevUsers) =>
                prevUsers.map((user) =>
                  user.user_id === selectedData.user_id
                    ? {
                      ...user, // Ensure existing user data is retained
                      ...(response?.data?.data || {}), // Spread response data
                      ...(organizationResponse?.data?.data || {}), // Spread organization response data
                      ...(roleResponse?.data?.data || {}), // Spread role response data
                      ...(subResponse?.data?.data || {}), // Spread sub-response data
                    }
                    : user // Keep other users unchanged
                )
              );

              hideModal();
            }
            toast(response?.data.msg);
            setLoading((prev) => ({ ...prev, create: false }));
          })
          .catch((error) => {
            toast(error?.response?.data.msg);
            setLoading((prev) => ({ ...prev, create: false }));
          });
      }
    } else {
      const allValues = Object.values(formData).every((value) => value);
      if (!allValues) {
        toast("All fields are required");
        return;
      }
      else if (formData.password !== formData.confirm_password) {
        toast("Password does not match!");
        return;
      } else {
        setLoading((prev) => ({ ...prev, create: true }));
        UserService.createUser(formData)
          .then(async (response) => {
            if (response.data.status === 200) {
              const organizationResponse = await OrganizationService.getorganizationbyId(response.data.data.organization_id);
              const roleResponse = await RoleService.getRolebyId(response.data.data.role_id);
              const subResponse = await Subscription.getSubscriptionbyId(response.data.data.subscription_id)
              setUsers((prev) => {
                return [
                  { ...response.data.data, ...organizationResponse.data.data, ...roleResponse.data.data, ...subResponse.data.data },
                  ...(Array.isArray(prev) ? prev : [])
                ];
              });
              hideModal();
            }
            toast(response.data.msg);
            setLoading((prev) => ({ ...prev, create: false }));
          })
          .catch((error) => {
            console.log(error);
            toast(error?.response?.data.msg);
            setLoading((prev) => ({ ...prev, create: false }));
          });
      }
    }
  };

  // useEffect(()=>{
  //   setFormData((prev)=>({...prev,organization_id:organizations[0]?.organization_id,role_id:roles[0]?.role_id,subscription_id:subscription[0]?.subscription_id}))
  // },[organizations,roles,subscription])

  return (
    <div className={styleModal["model-wrapper"]}>
      <div className={styleModal["model-container"]}>
        <div className={styleModal["modal-tital"]}>
          <h3> {selectedData ? "Edit" : "Create"} User</h3>{" "}
          <div onClick={hideModal}>
            <CrossIcon />
          </div>
        </div>
        <div className={styleModal["modal-section"]}>
          <form
            action=""
            className={styleModal["form-label"]}
            autoComplete="off"
          >
            <ModalInput
              label="Name"
              name="username"
              type="text"
              placeholder="Username"
              onChange={handleChange}
              value={formData.username}
            />

            <ModalInput
              label="Email Address"
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              value={formData.email}
            />

            <ModalSelect
              name="organization_id"
              label="Organization"
              onChange={handleChange}
              value={formData?.organization_id}
            >
              <option value="-1">Please Select Organization</option>
              {organizations.map((item, index) => (
                <option key={index + 1} value={item.organization_id}>
                  {item.organization_name}
                </option>
              ))}
            </ModalSelect>

            <ModalSelect
              name="role_id"
              label="Role"
              onChange={handleChange}
              value={formData.role_id}
            >
              <option value="-1">Please Select Role</option>
              {roles.map((item, index) => (
                <option key={index + 1} value={item.role_id}>
                  {item.role_name}
                </option>
              ))}
            </ModalSelect>

            {!selectedData && (
              <ModalSelect
                name="subscription_id"
                label="Subscription"
                onChange={handleChange}
              >
                <option value="-1">Please Select Subscription</option>
                {subscription.map((item, index) => (
                  <option key={index + 1} value={item.subscription_id}>
                    {item.subscription_name}
                  </option>
                ))}
              </ModalSelect>
            )}
            <label>
              {!selectedData ? "Create Password" : "Update Password"}
            </label>
            <div className={styleModal.modalInput}>
              <ModalInput
                type={passwordType}
                name="password"
                placeholder="******"
                onChange={handleChange}
                value={formData.password}
              />
              {formData.password?.length > 0 && (
                <span
                  className={styleModal.modalPasswordIcon}
                  onClick={handleTogglePassword}
                >
                  {passwordIcon}
                </span>
              )}
            </div>
            <label>Confirm Password</label>
            <div className={styleModal.modalInput}>
              <ModalInput
                type={confirmPasswordType}
                name="confirm_password"
                placeholder="******"
                onChange={handleChange}
                value={formData?.confirm_password}
              />
              {formData.confirm_password?.length > 0 && (
                <span
                  className={styleModal.modalPasswordIcon}
                  onClick={handleToggleConfirmPassword}
                >
                  {confirmPasswordIcon}
                </span>
              )}
            </div>
            {selectedData && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {formData.mfa_code === true ? (
                  <label>Disable Multi Factor Authentication</label>
                ) : (
                  <label>Enable Multi Factor Authentication</label>
                )}
                <label className={styleModal.switchModal}>
                  <input
                    name="mfa_code"
                    type="checkbox"
                    value={formData?.mfa_code}
                    onChange={handleCheckbox}
                    checked={formData?.mfa_code === true}
                  />
                  <span
                    className={`${styleModal.slider} ${styleModal.round}`}
                  ></span>
                </label>
              </div>
            )}
            <div className={styleModal["modal-content"]}>
              <button
                className={styleModal["create-btn"]}
                type="submit"
                onClick={createUser}
              >
                {loading?.create ? (
                  <BtnLoader />
                ) : selectedData ? (
                  "Update"
                ) : (
                  "Save"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Modal;
