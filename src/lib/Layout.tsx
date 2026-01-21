import React from "react";

export const Layout: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  return (
    <div className="layout-root">
      <aside className="layout-sidebar">
        <div style={{ fontWeight: 700 }}>Admin</div>
        <nav style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <a style={{ color: "#fff", textDecoration: "none" }}>Dashboard</a>
          <a style={{ color: "#fff", textDecoration: "none" }}>Users</a>
          <a style={{ color: "#fff", textDecoration: "none" }}>Settings</a>
        </nav>
      </aside>
      <div className="layout-main">
        <header className="layout-header">Welcome back — Admin</header>
        {children}
      </div>
    </div>
  );
};

export default Layout;
