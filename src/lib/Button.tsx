import React from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  children,
  ...rest
}) => {
  const cls = `ui-button ${variant} ${size}`;
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
};

export default Button;
