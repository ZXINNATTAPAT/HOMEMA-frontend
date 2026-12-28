import React from "react";
import { NavLink } from "react-router-dom";
import { logout } from "../api";

export default function DashboardLayout({ title, items, activeKey, onSelect, children }) {
  const handleLogout = async () => {
    await logout();
    window.location.href = "/login";
  };

  const nav = (
    <div className="d-flex flex-column h-100">
      <div className="p-3 border-bottom border-secondary">
        <div className="fw-bold">HOMEMA</div>
        <div className="small text-white-50">{title}</div>
      </div>
      <nav className="nav flex-column p-2 gap-1">
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`btn text-start ${activeKey === item.key ? "btn-warning" : "btn-dark"}`}
            onClick={() => onSelect(item.key)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <div className="mt-auto p-3">
        <NavLink className="btn btn-outline-light w-100 mb-2" to="/">
          กลับหน้าเว็บ
        </NavLink>
        <button type="button" className="btn btn-outline-warning w-100" onClick={handleLogout}>
          ออกจากระบบ
        </button>
      </div>
    </div>
  );

  return (
    <div className="dashboard-shell bg-light">
      <nav className="navbar navbar-dark bg-dark d-lg-none">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">{title}</span>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#dashboardOffcanvas"
            aria-controls="dashboardOffcanvas"
            aria-label="เปิดเมนู"
          >
            <span className="navbar-toggler-icon" />
          </button>
        </div>
      </nav>

      <div
        className="offcanvas offcanvas-start text-bg-dark d-lg-none"
        tabIndex="-1"
        id="dashboardOffcanvas"
      >
        <div className="offcanvas-header">
          <h2 className="offcanvas-title h5">{title}</h2>
          <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="ปิด" />
        </div>
        <div className="offcanvas-body p-0">{nav}</div>
      </div>

      <div className="d-flex">
        <aside className="dashboard-sidebar bg-dark text-white d-none d-lg-block">{nav}</aside>
        <main className="flex-grow-1 p-3 p-lg-4">{children}</main>
      </div>
    </div>
  );
}
