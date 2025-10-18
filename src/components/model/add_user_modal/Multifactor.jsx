import React, { useEffect, useRef, useState } from "react";
import styleModal from "../../../app.module.css";
import { CrossIcon } from "../../../assets/svgicons/svgicons";
import QRCode from "react-qr-code";
import Loader from "../../Loader/Loader";
import AuthService from "../../../services/AuthService";
import { toast } from "react-toastify";
import BtnLoader from "../../Loader/BtnLoader";

const Multifactor = ({ hideModal }) => {
  const [response, setResponse] = useState(() => {
    const savedState = localStorage.getItem("response");
    return savedState ? JSON.parse(savedState) : null;
  });
  const [loadingP, setLoadingP] = useState(false);

  const [responseStatus, setResponseStatus] = useState(false);

  const handleTwoFactorAuth = (e) => {
    e.preventDefault();
    setLoadingP(true);
    setResponseStatus(true);
    if (!responseStatus) {
      AuthService.twoFactorAuth()
        .then((response) => {
          if (response.data.status === 200) {
            setResponse(response.data.data);
            setResponseStatus(true);
          }
          toast(response.data.msg);
        })
        .catch((error) => {
          toast(error.response?.data?.msg || "Failed to enable 2FA");
        })
        .finally(() => setLoadingP(false));
    } else {
      AuthService.disableTwoFactorAuth()
        .then((response) => {
          if (response.data.status === 200) {
            setResponse(null);
            localStorage.removeItem("response");
            setResponseStatus(false);
            toast(response.data.msg);
          }
        })
        .catch((error) => {
          toast(error.response?.data?.msg || "Failed to disable 2FA");
        })
        .finally(() => setLoadingP(false));
    }
  };

  useEffect(() => {
    if (response) {
      setResponseStatus(true);
      localStorage.setItem("response", JSON.stringify(response));
    }
  }, [response]);

  return (
    <div className={styleModal["model-wrapper"]}>
      <div className={styleModal["model-container"]}>
        <div className={styleModal["modal-tital"]}>
          <h3>Multifactor Authentication</h3>
          <div onClick={hideModal}>
            <CrossIcon />
          </div>
        </div>
        <div className={styleModal["modal-section"]}>
          {loadingP && (
           <BtnLoader color="#549ef7"/>
          )}
          {!responseStatus && (
            <div
              style={{
                height: "auto",
                margin: "20px auto 20px auto",
                maxWidth: "150px",
                width: "100%",
              }}
            >
              <QRCode
                size={256}
                style={{
                  height: "160px",
                  maxWidth: "100%",
                  width: "100%",
                }}
                value={response?.data || ""}
                viewBox={`0 0 256 256`}
              />
            </div>
          )}
          {!responseStatus && (
            <button
              className={styleModal["create-btn"]}
              type="button"
              onClick={(e) => handleTwoFactorAuth(e)}
            >
              Generate New
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Multifactor;
