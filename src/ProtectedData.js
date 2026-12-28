import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import PageSpinner from "./components/ui/PageSpinner";
import { loadSession } from "./api";

function ProtectedData({ children }) {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    loadSession(true).then((session) => {
      setStatus(session ? "ready" : "unauthenticated");
    });
  }, []);

  if (status === "unauthenticated") {
    return <Navigate to="/login" replace />;
  }

  if (status === "loading") {
    return <PageSpinner label="กำลังตรวจสอบสิทธิ์..." />;
  }

  return children;
}

export default ProtectedData;
