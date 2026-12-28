import React, { useState, useEffect } from "react";
import "../styles/Navbars.css";
import { apiFetch } from "../api";

function AuthButtons() {
  const [error, setError] = useState(null);

  function delete_token() {
    localStorage.removeItem("token");

    window.Swal.fire({
      icon: "error",
      title: "Session time out",
    });
    window.location.href = "/login";
  }

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("No token found");
      return undefined;
    }

    const timeoutId = setTimeout(() => {
      delete_token();
    }, 2 * 3600 * 1000);

    apiFetch("/protected")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error retrieving protected data");
        }
        return response.json();
      })
      .catch((err) => {
        setError(err.message);
      });

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div>
      {error ? (
        <a className="btn btn-warning" href="/login">
          เข้าสู่ระบบ / สมัครสมาชิก
        </a>
      ) : (
        <button className=" btn btn-warning" type="button" onClick={delete_token}>
          Logout
        </button>
      )}
    </div>
  );
}

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary  text-content shadow-sm rounded">
      <div className="container">
        <button
          className="navbar-toggler "
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarTogglerDemo03"
          aria-controls="navbarTogglerDemo03"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <i className="fa-solid fa-bars "></i>
        </button>

        <div
          className="navbar-brand card logos"
          style={{ width: "350px", height: "200px", border: "none" }}
        ></div>
        <div className="collapse navbar-collapse " id="navbarTogglerDemo03">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active " aria-current="page" href="/">
                หน้าแรก
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link " href="/list">
                รายชื่อผู้ให้บริการ
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link " href="/report">
                รายการงาน
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link " href="/forum">
                ติดต่อ
              </a>
            </li>
          </ul>

          <div className="d-flex">
            <AuthButtons />
          </div>
        </div>
      </div>
    </nav>
  );
}
