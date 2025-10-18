import React from "react";

const ModalInput = ({ label, type, name, value, onChange, placeholder, readonly, disabled, id, className }) => {
  return (
    <>
      <label>{label}</label>
      <input
        type={type}
        id={id}
        name={name}
        value={value ? value : ""}
        onChange={(e) => onChange(e.target.name, e.target.value)}
        placeholder={placeholder}
        readOnly={readonly}
        disabled={disabled}
        className={className}
      />
    </>
  );
};

export default ModalInput;
