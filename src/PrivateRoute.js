import React from "react";
import jwt_decode from "jwt-decode";
import AccessDenied from "./AccessDenied";
import Login from "./components/Loginpage";

function isTechRole(role) {
  return String(role || "").toLowerCase().startsWith("tech");
}

const PrivateRoute = ({ children, allowedRole }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Login />;
  }

  try {
    const decodedToken = jwt_decode(token);
    const userRole = decodedToken.roles;

    if (allowedRole === "admin" && userRole === "admin") {
      return children;
    }

    if (allowedRole === "tech" && isTechRole(userRole)) {
      return children;
    }

    return <AccessDenied />;
  } catch (error) {
    return <Login />;
  }
};

export default PrivateRoute;
