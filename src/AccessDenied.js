import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./components/Navbar";

const AccessDenied = () => {
  return (
    <>
      <Navbar />
      <div className="container py-5">
        <div className="alert alert-warning" role="alert">
          <h1 className="h4">ไม่มีสิทธิ์เข้าถึงหน้านี้</h1>
          <p className="mb-3">บัญชีนี้ไม่สามารถเปิดหน้าดังกล่าวได้</p>
          <Link className="btn btn-warning" to="/">
            กลับหน้าแรก
          </Link>
        </div>
      </div>
    </>
  );
};

export default AccessDenied;
