import React from "react";
import styles from "../../app.module.css";
import UserImg from "../../assets/images/Mask group.png";
import { BsPencil, BsTrash } from "react-icons/bs";
import { RemoveCircleSharp } from "@mui/icons-material";
import { CrossIcon } from "../../assets/svgicons/svgicons";

const SideDetail = ({
  selectedData,
  setSideDetailToogle,
  handleDelete,
  handleUpdate,
  upgradeModal,
  renewModal,
  isRenewModal,
  isUpgradeModal
}) => {
  return (
    <div className={styles["bg-sideDetail"]}>
      <div className={styles.sideUpper}>
        <h6>User Profile</h6>
        <div
          onClick={() => {
            setSideDetailToogle(false);
          }}
        >
  <CrossIcon />
        </div>
      </div>
      <div className={styles.sideContent}>
        <div className={styles.contentRelated}>
          <img src={UserImg} alt="SideUserImage" />
          <span>{selectedData?.username}</span>
        </div>
        <div className={styles.sideOtherData}>
          <h4>Services</h4>
          <p>ChatBot Service</p>
        </div>
        <div className={styles.sideOtherData}>
          <h4>Email</h4>
          <p>{selectedData?.email}</p>
        </div>
        <div className={styles.sideOtherData}>
          <h4>Role</h4>
          <p>{selectedData?.role_name}</p>
        </div>
        <div className={styles.sideOtherData}>
          <h4>Subscription</h4>
          <p>{selectedData?.subscription_name}</p>
        </div>
        <div className={styles.sideOtherData}>
          <h4>Tokens</h4>
          <p>{selectedData?.tokens}</p>
        </div>
        <div className={styles.sideOtherData}>
          <h4>Embedding Tokens</h4>
          <p>{selectedData?.embedding_tokens}</p>
        </div>
        {/* <div className={styles.sideOtherData}>
          <label>Upgrade Package:</label>
          <label className={styles.switch}>
            <input
              type="checkbox"
              onChange={upgradeModal}
              checked={isUpgradeModal}
            />
            <span className={`${styles.slider} ${styles.round}`}></span>
          </label>
        </div>
        <div className={styles.sideOtherData}>
          <label>Renew Package:</label>
          <label className={styles.switch}>
            <input
              type="checkbox"
              onChange={renewModal}
              checked={isRenewModal}
            />
            <span className={`${styles.slider} ${styles.round}`}></span>
          </label>
        </div> */}
        <div className={styles.sideDetailButton}>
          <button type="button" onClick={handleUpdate}>
            <BsPencil />
            Edit
          </button>
          <button type="button" onClick={handleDelete}>
            <BsTrash />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default SideDetail;
