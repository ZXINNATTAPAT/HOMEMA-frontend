import React, { useEffect, useState } from "react";
import PageSpinner from "../../../components/ui/PageSpinner";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorAlert from "../../../components/ui/ErrorAlert";
import AppPagination from "../../../components/ui/AppPagination";
import StatusBadge from "../../../components/ui/StatusBadge";
import BsModal from "../../../components/ui/BsModal";
import useLookups from "../../../hooks/useLookups";
import { api, apiFetch } from "../../../api";
import { formatThaiDate } from "../../../utils/format";

const emptyJob = {
  job_id: "",
  job_tel: "",
  job_details: "",
  job_assign_date: "",
  job_assign_time: "",
  job_backup_tel: "",
  job_location: "",
  member_username: "",
  status_id: "",
  job_type_id: "",
  technicial_username: "",
};

const Joblist = () => {
  const [jobs, setJobs] = useState([]);
  const [imageData, setImageData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [editedJob, setEditedJob] = useState(emptyJob);
  const [showEdit, setShowEdit] = useState(false);
  const jobsPerPage = 10;
  const { statuses, jobTypes, statusMap, jobTypeMap } = useLookups();

  const pageCount = Math.ceil(jobs.length / jobsPerPage);
  const currentJobs = jobs.slice(currentPage * jobsPerPage, (currentPage + 1) * jobsPerPage);

  const loadJobs = () => {
    setLoading(true);
    Promise.all([
      apiFetch("/job").then((response) => {
        if (!response.ok) throw new Error("โหลดรายการงานไม่สำเร็จ");
        return response.json();
      }),
      api.get("/api/getImageData").then((response) => response.data).catch(() => []),
    ])
      .then(([jobRows, images]) => {
        setJobs(Array.isArray(jobRows) ? jobRows : []);
        setImageData(Array.isArray(images) ? images : []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleDeleteClick = (jobId) => {
    window.Swal.fire({
      title: "ต้องการลบงานนี้หรือไม่?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "ลบงาน",
      cancelButtonText: "ยกเลิก",
    }).then((result) => {
      if (!result.isConfirmed) return;
      apiFetch(`/job/${jobId}`, { method: "DELETE" })
        .then((response) => response.json())
        .then((data) => {
          if (data.success) {
            setJobs((current) => current.filter((job) => job.job_id !== jobId));
            window.Swal.fire("ลบแล้ว", "ลบรายการงานเรียบร้อย", "success");
          } else {
            window.Swal.fire("ผิดพลาด", "ลบงานไม่สำเร็จ", "error");
          }
        });
    });
  };

  const handleUpdateClick = () => {
    apiFetch(`/job/${editedJob.job_id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editedJob),
    })
      .then((response) => {
        if (!response.ok) throw new Error("บันทึกงานไม่สำเร็จ");
        return response.json();
      })
      .then(() => {
        setJobs((current) =>
          current.map((job) => (job.job_id === editedJob.job_id ? { ...job, ...editedJob } : job))
        );
        setShowEdit(false);
        window.Swal.fire({ icon: "success", title: "บันทึกงานสำเร็จ" });
      })
      .catch((err) => {
        window.Swal.fire({ icon: "error", title: err.message });
      });
  };

  const mergedData = currentJobs.map((job) => {
    const jobImageData = imageData.find((image) => image.job_id === job.job_id) || {};
    return { ...job, imageData: jobImageData };
  });

  return (
    <div>
      <h1 className="h3 mb-3">รายการงาน</h1>
      <ErrorAlert message={error} />
      {loading ? (
        <PageSpinner />
      ) : jobs.length === 0 ? (
        <EmptyState title="ยังไม่มีรายการงาน" />
      ) : (
        <>
          <div className="table-responsive bg-white rounded shadow-sm">
            <table className="table table-hover table-striped align-middle mb-0">
              <thead>
                <tr>
                  <th>รหัส</th>
                  <th>ลูกค้า</th>
                  <th>โทรศัพท์</th>
                  <th>สถานที่</th>
                  <th>รายละเอียด</th>
                  <th>วันที่</th>
                  <th>เวลา</th>
                  <th>สถานะ</th>
                  <th>ประเภท</th>
                  <th>ช่าง</th>
                  <th>รูป</th>
                  <th>จัดการ</th>
                </tr>
              </thead>
              <tbody>
                {mergedData.map((job) => (
                  <tr key={job.job_id}>
                    <td>{job.job_id}</td>
                    <td>{job.member_username}</td>
                    <td>{job.job_tel}</td>
                    <td>{job.job_location}</td>
                    <td>{job.job_details}</td>
                    <td>{formatThaiDate(job.job_assign_date)}</td>
                    <td>{job.job_assign_time}</td>
                    <td>
                      <StatusBadge id={job.status_id} name={statusMap[job.status_id]} />
                    </td>
                    <td>{jobTypeMap[job.job_type_id] || job.job_type_id}</td>
                    <td>{job.technicial_username || "-"}</td>
                    <td>
                      {job.imageData.file_data ? (
                        <img
                          src={`data:image/jpeg;base64,${job.imageData.file_data}`}
                          alt={`งาน ${job.job_id}`}
                          className="job-thumb rounded"
                        />
                      ) : (
                        <span className="text-secondary">ไม่มีรูป</span>
                      )}
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-outline-primary btn-sm text-nowrap"
                          onClick={() => {
                            setEditedJob(job);
                            setShowEdit(true);
                          }}
                        >
                          แก้ไข
                        </button>
                        <button
                          className="btn btn-outline-danger btn-sm text-nowrap"
                          onClick={() => handleDeleteClick(job.job_id)}
                        >
                          ลบ
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3">
            <AppPagination page={currentPage} pageCount={pageCount} onPageChange={setCurrentPage} />
          </div>
        </>
      )}

      <BsModal
        show={showEdit}
        title={`แก้ไขงาน #${editedJob.job_id}`}
        onClose={() => setShowEdit(false)}
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setShowEdit(false)}>
              ปิด
            </button>
            <button type="button" className="btn btn-warning" onClick={handleUpdateClick}>
              บันทึก
            </button>
          </>
        }
      >
        <div className="mb-3">
          <label className="form-label">โทรศัพท์</label>
          <input
            className="form-control"
            value={editedJob.job_tel || ""}
            onChange={(e) => setEditedJob({ ...editedJob, job_tel: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">โทรศัพท์สำรอง</label>
          <input
            className="form-control"
            value={editedJob.job_backup_tel || ""}
            onChange={(e) => setEditedJob({ ...editedJob, job_backup_tel: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">สถานที่</label>
          <input
            className="form-control"
            value={editedJob.job_location || ""}
            onChange={(e) => setEditedJob({ ...editedJob, job_location: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">รายละเอียด</label>
          <textarea
            className="form-control"
            rows="3"
            value={editedJob.job_details || ""}
            onChange={(e) => setEditedJob({ ...editedJob, job_details: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">สถานะ</label>
          <select
            className="form-select"
            value={editedJob.status_id || ""}
            onChange={(e) => setEditedJob({ ...editedJob, status_id: e.target.value })}
          >
            {statuses.map((status) => (
              <option key={status.status_id} value={status.status_id}>
                {status.status_name}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">ประเภทงาน</label>
          <select
            className="form-select"
            value={editedJob.job_type_id || ""}
            onChange={(e) => setEditedJob({ ...editedJob, job_type_id: e.target.value })}
          >
            {jobTypes.map((jobType) => (
              <option key={jobType.job_type_id} value={jobType.job_type_id}>
                {jobType.job_type_name}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-0">
          <label className="form-label">ช่างผู้รับงาน</label>
          <input
            className="form-control"
            value={editedJob.technicial_username || ""}
            onChange={(e) => setEditedJob({ ...editedJob, technicial_username: e.target.value })}
          />
        </div>
      </BsModal>
    </div>
  );
};

export default Joblist;
