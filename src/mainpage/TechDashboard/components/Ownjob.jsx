import React, { useEffect, useState } from "react";
import PageSpinner from "../../../components/ui/PageSpinner";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorAlert from "../../../components/ui/ErrorAlert";
import AppPagination from "../../../components/ui/AppPagination";
import StatusBadge from "../../../components/ui/StatusBadge";
import useLookups from "../../../hooks/useLookups";
import { api, apiFetch, loadSession } from "../../../api";
import { formatThaiDate } from "../../../utils/format";

const Ownjob = () => {
  const [jobs, setJobs] = useState([]);
  const [imageData, setImageData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [username, setUsername] = useState("");
  const itemsPerPage = 10;
  const { statusMap, jobTypeMap } = useLookups();
  const pageCount = Math.ceil(jobs.length / itemsPerPage);
  const currentJobs = jobs.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

  useEffect(() => {
    loadSession().then((session) => {
      if (!session || !session.username) {
        setError("ไม่พบข้อมูลผู้ใช้");
        setLoading(false);
        return;
      }
      setUsername(session.username);
    });
  }, []);

  useEffect(() => {
    if (!username) {
      return;
    }
    Promise.all([
      apiFetch(`/joblist/${username}`).then((response) => {
        if (!response.ok) throw new Error("โหลดงานของฉันไม่สำเร็จ");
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
  }, [username]);

  const handleCancelJob = (jobId) => {
    window.Swal.fire({
      title: "ต้องการยกเลิกการรับงานนี้หรือไม่?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "ยกเลิกงาน",
      cancelButtonText: "ปิด",
    }).then((result) => {
      if (!result.isConfirmed) return;
      apiFetch(`/cancelJob/${jobId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status_id: 1, technicial_username: null }),
      })
        .then((response) => {
          if (!response.ok) throw new Error("ยกเลิกงานไม่สำเร็จ");
          return response.json();
        })
        .then(() => {
          setJobs((current) => current.filter((job) => job.job_id !== jobId));
          window.Swal.fire({ icon: "success", title: "ยกเลิกงานสำเร็จ" });
        })
        .catch((err) => window.Swal.fire({ icon: "error", title: err.message }));
    });
  };

  const mergedData = currentJobs.map((job) => ({
    ...job,
    imageData: imageData.find((image) => image.job_id === job.job_id) || {},
  }));

  return (
    <div>
      <h1 className="h3 mb-3">งานของฉัน</h1>
      <ErrorAlert message={error} />
      {loading ? (
        <PageSpinner />
      ) : jobs.length === 0 ? (
        <EmptyState title="ยังไม่มีงานที่รับไว้" />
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
                      <button className="btn btn-outline-danger btn-sm text-nowrap" onClick={() => handleCancelJob(job.job_id)}>
                        ยกเลิกงาน
                      </button>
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
    </div>
  );
};

export default Ownjob;
