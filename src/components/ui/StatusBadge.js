import React from "react";

const STATUS_CLASS = {
  1: "text-bg-warning",
  2: "text-bg-primary",
  3: "text-bg-success",
  4: "text-bg-secondary",
};

export default function StatusBadge({ id, name }) {
  const tone = STATUS_CLASS[Number(id)] || "text-bg-secondary";
  return <span className={`badge ${tone}`}>{name || `สถานะ ${id}`}</span>;
}
