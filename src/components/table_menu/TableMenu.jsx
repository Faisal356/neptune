import React, { useEffect, useRef } from "react";
import styles from "../table_menu/table_menu.module.css";
import { Link } from "react-router-dom";

function TableMenu({
  handleDelete,
  handleUpdate,
  upgradeModal,
  renewModal,
  viewDetailsLink,
  viewDetailsName,
  assignToUsersLink,
  assignToUsersName,
  Deleterole,
  handleDownload,
  downloadname,
  upgrade,
  renew,
  onClickOutside,
  show
}) {

  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        onClickOutside && onClickOutside();
      }
    };
    document.addEventListener('click', handleClickOutside, true);
    return () => {
      document.removeEventListener('click', handleClickOutside, true);
    };
  }, [ onClickOutside ]);

  if(!show)
    return null;

  return (
    <div className={styles["bg-menu"]} ref={ref}>
      <div className={styles["view_details"]}>
        {viewDetailsLink && viewDetailsName && (
          <Link to={viewDetailsLink}>{viewDetailsName}</Link>
        )}
        {assignToUsersLink && assignToUsersName && (
          <Link to={assignToUsersLink}>{assignToUsersName}</Link>
        )}
        {handleDelete && Deleterole && (
          <div className={styles["delet_rle"]} onClick={handleDelete}>
            {Deleterole}
          </div>
        )}

        {handleUpdate && viewDetailsName && (
          <div className={styles["delet_rle"]} onClick={handleUpdate}>
            {viewDetailsName}
          </div>
        )}

        {handleDownload && (
          <div className={styles["delet_rle"]} onClick={handleDownload}>
            {downloadname || "Download"}{" "}
          </div>
        )}
          {upgrade && (
          <div className={styles["delet_rle"]} onClick={upgradeModal}>
            {upgrade || "Upgrade"}{" "}
          </div>
        )}
          {renew && (
          <div className={styles["delet_rle"]} onClick={renewModal}>
            {renew || "Renew"}{" "}
          </div>
        )}
      </div>
    </div>
  );
}

export default TableMenu;
