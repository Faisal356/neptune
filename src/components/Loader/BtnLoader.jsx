import React from "react";
import styles from "../../components/Loader/btnloader.module.css";

const BtnLoader = ({ color = "#FFFFFF" }) => {
  const style = {
    height: "20px",
    borderRadius: "50%",
    border: `3px dotted ${color}`,
    margin: "0 auto",
    overflow: "hidden",
    width: "20px",
  };
  return <div style={style} className={styles.loader}></div>;
};

export default BtnLoader;
