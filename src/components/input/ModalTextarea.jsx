import React from "react";

const ModalTextarea = ({ label, type, name, value, onChange, placeholder }) => {
  return (
    <>
      <label>{label}</label>
      <textarea
        type={type}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.name, e.target.value)}
        placeholder={placeholder}
        rows="10"
      ></textarea>
    </>
  );
};

export default ModalTextarea;
