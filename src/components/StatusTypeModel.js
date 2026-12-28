import React from "react";
import BsModal from "./ui/BsModal";
import useLookups from "../hooks/useLookups";
import PageSpinner from "./ui/PageSpinner";

const StatusTypeModal = ({ show, handleClose }) => {
  const { statuses } = useLookups();

  return (
    <BsModal show={show} title="สถานะงาน" onClose={handleClose}>
      {statuses.length === 0 ? (
        <PageSpinner label="กำลังโหลดสถานะ..." />
      ) : (
        <div className="table-responsive">
          <table className="table table-striped align-middle mb-0">
            <thead>
              <tr>
                <th>รหัส</th>
                <th>ชื่อสถานะ</th>
              </tr>
            </thead>
            <tbody>
              {statuses.map((statusType) => (
                <tr key={statusType.status_id}>
                  <td>{statusType.status_id}</td>
                  <td>{statusType.status_name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </BsModal>
  );
};

export default StatusTypeModal;
