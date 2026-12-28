import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import ErrorAlert from "./ui/ErrorAlert";
import { apiFetch } from "../api";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("รหัสผ่านไม่ตรงกัน กรุณากรอกใหม่");
      return;
    }

    setSubmitting(true);
    apiFetch("/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: formData.username,
        email: formData.email,
        password: formData.password,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
          return;
        }
        window.Swal.fire({
          icon: "success",
          title: "สมัครสมาชิกสำเร็จ",
        });
        setTimeout(() => navigate("/login"), 1200);
      })
      .catch(() => {
        setError("สมัครสมาชิกไม่สำเร็จ กรุณาลองใหม่");
      })
      .finally(() => setSubmitting(false));
  };

  return (
    <>
      <Navbar />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-4">
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h1 className="h3 card-title mb-3">สมัครสมาชิก</h1>
                <ErrorAlert message={error} />
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="username">
                      ชื่อผู้ใช้
                    </label>
                    <input
                      className="form-control"
                      type="text"
                      name="username"
                      id="username"
                      value={formData.username}
                      onChange={handleChange}
                      pattern="[A-Za-z0-9_]{3,32}"
                      title="ใช้ตัวอักษร ตัวเลข หรือ _ ความยาว 3-32 ตัว"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="email">
                      อีเมล
                    </label>
                    <input
                      className="form-control"
                      type="email"
                      name="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="password">
                      รหัสผ่าน
                    </label>
                    <input
                      className="form-control"
                      type="password"
                      name="password"
                      id="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="confirmPassword">
                      ยืนยันรหัสผ่าน
                    </label>
                    <input
                      className="form-control"
                      type="password"
                      name="confirmPassword"
                      id="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-warning w-100" disabled={submitting}>
                    {submitting ? "กำลังสมัคร..." : "สมัครสมาชิก"}
                  </button>
                </form>
                <p className="mt-3 mb-0">
                  มีบัญชีแล้ว? <Link to="/login">เข้าสู่ระบบ</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;
