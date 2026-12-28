import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import AccessDenied from "./AccessDenied";
import PageSpinner from "./components/ui/PageSpinner";
import { loadSession } from "./api";

function isTechRole(role) {
  return String(role || "").toLowerCase().startsWith("tech");
}

const PrivateRoute = ({ children, allowedRole }) => {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    loadSession().then((session) => {
      if (!session) {
        setStatus("unauthenticated");
        return;
      }
      const userRole = session.roles;
      if (allowedRole === "admin" && userRole === "admin") {
        setStatus("ok");
        return;
      }
      if (allowedRole === "tech" && isTechRole(userRole)) {
        setStatus("ok");
        return;
      }
      setStatus("denied");
    });
  }, [allowedRole]);

  if (status === "unauthenticated") {
    return <Navigate to="/login" replace />;
  }

  if (status === "denied") {
    return <AccessDenied />;
  }

  if (status === "loading") {
    return <PageSpinner label="กำลังตรวจสอบสิทธิ์..." />;
  }

  return children;
};

export default PrivateRoute;
