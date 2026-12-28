import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../Photo/HOMEMAlogo.png";
import { loadSession, logout } from "../api";

function AuthButtons() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  useEffect(() => {
    loadSession(true)
      .then((session) => {
        setLoggedIn(Boolean(session));
      })
      .finally(() => {
        setChecking(false);
      });
  }, []);

  if (checking) {
    return (
      <div className="spinner-border spinner-border-sm text-warning" role="status">
        <span className="visually-hidden">กำลังตรวจสอบการเข้าสู่ระบบ</span>
      </div>
    );
  }

  if (!loggedIn) {
    return (
      <NavLink className="btn btn-warning" to="/login">
        เข้าสู่ระบบ / สมัครสมาชิก
      </NavLink>
    );
  }

  return (
    <button className="btn btn-outline-secondary" type="button" onClick={handleLogout}>
      ออกจากระบบ
    </button>
  );
}

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          <img src={logo} alt="HOMEMA" />
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#homemaNavbar"
          aria-controls="homemaNavbar"
          aria-expanded="false"
          aria-label="เปิดเมนู"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="homemaNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
                หน้าแรก
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/list">
                รายชื่อผู้ให้บริการ
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/report">
                รายการงาน
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/forum">
                ติดต่อ
              </NavLink>
            </li>
          </ul>
          <AuthButtons />
        </div>
      </div>
    </nav>
  );
}
