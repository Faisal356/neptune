import React, { forwardRef } from "react";

const ModalSelect = forwardRef(({ label, type, name, onChange, children, value, selected}, ref) => {
  return (
    <>
      <label>{label}</label>
      <select
        type={type}
        name={name}
        value={value}
        ref={ref}
        selected
        onChange={(e) => onChange(e.target.name, e.target.value)}
      >{children}</select>
    </>
  );
});

export default ModalSelect;
