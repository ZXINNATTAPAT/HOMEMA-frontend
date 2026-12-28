import React from "react";
import BsModal from "./ui/BsModal";
import useLookups from "../hooks/useLookups";
import PageSpinner from "./ui/PageSpinner";

const JobTypeModal = ({ show, handleClose }) => {
  const { jobTypes } = useLookups();

  return (
    <BsModal show={show} title="ประเภทงาน" onClose={handleClose}>
      {jobTypes.length === 0 ? (
        <PageSpinner label="กำลังโหลดประเภทงาน..." />
      ) : (
        <div className="table-responsive">
          <table className="table table-striped align-middle mb-0">
            <thead>
              <tr>
                <th>รหัส</th>
                <th>ชื่อประเภท</th>
              </tr>
            </thead>
            <tbody>
              {jobTypes.map((jobType) => (
                <tr key={jobType.job_type_id}>
                  <td>{jobType.job_type_id}</td>
                  <td>{jobType.job_type_name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </BsModal>
  );
};

export default JobTypeModal;
