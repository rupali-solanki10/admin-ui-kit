import React from "react";
import "./Layout.css";

export const Layout: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  return (
    <div className="layout-root">
      <aside className="layout-sidebar">
        <div className="layout-sidebar-title">Admin</div>
        <nav className="layout-nav">
          <a className="layout-nav-link">Dashboard</a>
          <a className="layout-nav-link">Users</a>
          <a className="layout-nav-link">Settings</a>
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
