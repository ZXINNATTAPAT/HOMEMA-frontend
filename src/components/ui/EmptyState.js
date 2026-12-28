import React from "react";

export default function EmptyState({ title, children }) {
  return (
    <div className="alert alert-secondary" role="status">
      <strong>{title}</strong>
      {children ? <div className="mt-2">{children}</div> : null}
    </div>
  );
}
