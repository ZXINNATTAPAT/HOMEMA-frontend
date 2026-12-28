import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import ErrorAlert from "./ui/ErrorAlert";
import { api, clearSession, setCsrfToken } from "../api";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage("");

    try {
      const response = await api.post("/login", { email, password });
      clearSession();
      setCsrfToken(response.data.csrfToken);
      const userRoles = response.data.roles;

      if (userRoles === "admin") {
        navigate("/dashboard");
      } else if (String(userRoles).startsWith("tech")) {
        navigate("/dashboard_tech");
      } else {
        navigate("/mainproblem");
      }
    } catch (error) {
      setErrorMessage("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-4">
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h1 className="h3 card-title mb-3">เข้าสู่ระบบ</h1>
                <ErrorAlert message={errorMessage} />
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="login-email">
                      อีเมล
                    </label>
                    <input
                      id="login-email"
                      className="form-control"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="login-password">
                      รหัสผ่าน
                    </label>
                    <input
                      id="login-password"
                      className="form-control"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-warning w-100" disabled={submitting}>
                    {submitting ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
                  </button>
                </form>
                <p className="mt-3 mb-0">
                  ยังไม่มีบัญชี? <Link to="/register">สมัครสมาชิก</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
