import React, { useState } from "react";
import styles from "../deleteModal/delete_modal.module.css";
import { WarningIcon } from "../../../assets/svgicons/svgicons";
import { MessageCircleWarning } from "lucide-react";
import { DeleteSweepSharp, WarningAmber, WarningAmberRounded, WarningAmberSharp } from "@mui/icons-material";
import BtnLoader from "../../Loader/BtnLoader";

const DeleteModal = ({ onHide, onDelete,loading,module }) => {
  return (
    <div className={styles["model-wrapperr"]}>
      <div className={styles["model-container"]}>
        <div className={styles["rolemodal-section"]}>
          <div className={styles["warning-icon"]}>
            <WarningAmberRounded/>
            <p>Are you sure wants to remove this {module}</p>
          </div>

          <div className={styles["delet-role-modal-content"]}>
            <button className={styles["cancel-btn"]} onClick={onHide}>
              Cancel
            </button>
            <button className={styles["delete-role-btn"]} onClick={onDelete}>
             {loading ? <BtnLoader color="#000000"/> : "Delete"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
