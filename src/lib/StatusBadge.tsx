import React from "react";

export type Status = "Pending" | "Complete" | "Error" | "Draft";

export interface StatusBadgeProps {
  status: Status | string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const s = String(status || "").toLowerCase();
  let cls = "status-badge ";
  if (s.includes("pend")) cls += "status-pending";
  else if (s.includes("comp") || s.includes("complete"))
    cls += "status-complete";
  else if (s.includes("err") || s.includes("fail")) cls += "status-error";
  else cls += "status-draft";

  return <span className={cls}>{status}</span>;
};

export default StatusBadge;
