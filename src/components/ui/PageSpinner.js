import React from "react";

export default function PageSpinner({ label = "กำลังโหลด..." }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5">
      <div className="spinner-border text-warning" role="status">
        <span className="visually-hidden">{label}</span>
      </div>
      <p className="mt-3 mb-0 text-secondary">{label}</p>
    </div>
  );
}
