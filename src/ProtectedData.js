import React, { useState, useEffect } from "react";
import Login from "./components/Loginpage";
import { apiFetch } from "./api";

function ProtectedData({ children }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("No token found");
      return;
    }

    apiFetch("/protected")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error retrieving protected data");
        }
        return response.json();
      })
      .then((payload) => {
        setData(payload);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, []);

  if (error) {
    return <Login />;
  }

  if (!data) {
    return <div></div>;
  }

  return children;
}

export default ProtectedData;
