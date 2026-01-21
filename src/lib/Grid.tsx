import React from "react";

export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: number;
}

export const Grid: React.FC<GridProps> = ({
  columns = 2,
  children,
  className = "",
  style,
  ...rest
}) => {
  const colsClass = `cols-${columns}`;
  return (
    <div
      className={`ui-grid ${colsClass} ${className}`}
      style={style}
      {...rest}
    >
      {children}
    </div>
  );
};

export default Grid;
