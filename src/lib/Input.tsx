import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, ...rest }) => {
  return (
    <div className="ui-input">
      {label && <label>{label}</label>}
      <input {...rest} />
    </div>
  );
};

export default Input;
