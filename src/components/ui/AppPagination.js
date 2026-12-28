import React from "react";

export default function AppPagination({ page, pageCount, onPageChange }) {
  if (pageCount <= 1) return null;

  const current = Math.min(Math.max(page, 0), pageCount - 1);

  return (
    <nav aria-label="การแบ่งหน้า">
      <ul className="pagination justify-content-end flex-wrap">
        <li className={`page-item ${current === 0 ? "disabled" : ""}`}>
          <button
            type="button"
            className="page-link"
            onClick={() => onPageChange(current - 1)}
            disabled={current === 0}
          >
            ก่อนหน้า
          </button>
        </li>
        {Array.from({ length: pageCount }, (_, index) => (
          <li key={index} className={`page-item ${current === index ? "active" : ""}`}>
            <button type="button" className="page-link" onClick={() => onPageChange(index)}>
              {index + 1}
            </button>
          </li>
        ))}
        <li className={`page-item ${current >= pageCount - 1 ? "disabled" : ""}`}>
          <button
            type="button"
            className="page-link"
            onClick={() => onPageChange(current + 1)}
            disabled={current >= pageCount - 1}
          >
            ถัดไป
          </button>
        </li>
      </ul>
    </nav>
  );
}
