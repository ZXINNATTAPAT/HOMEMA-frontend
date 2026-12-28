import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import PageSpinner from "../components/ui/PageSpinner";
import EmptyState from "../components/ui/EmptyState";
import ErrorAlert from "../components/ui/ErrorAlert";
import AppPagination from "../components/ui/AppPagination";
import StatusBadge from "../components/ui/StatusBadge";
import useLookups from "../hooks/useLookups";
import { apiFetch, loadSession } from "../api";
import { formatThaiDate } from "../utils/format";

const UserReport = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [username, setUsername] = useState("");
  const itemsPerPage = 10;
  const { statusMap } = useLookups();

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

  const pageCount = Math.ceil(jobs.length / itemsPerPage);
  const pageJobs = jobs.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

  useEffect(() => {
    if (!username) {
      return;
    }

    apiFetch(`/memlist/${username}`)
      .then((response) => {
        if (!response.ok) throw new Error("โหลดรายการงานไม่สำเร็จ");
        return response.json();
      })
      .then((data) => {
        setJobs(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [username]);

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

  return (
    <>
      <Navbar />
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h1 className="h3 mb-0">รายการงานของคุณ</h1>
          <Link to="/mainproblem" className="btn btn-warning">
            แจ้งงานใหม่
          </Link>
        </div>
        <ErrorAlert message={error} />
        {loading ? (
          <PageSpinner />
        ) : jobs.length === 0 ? (
          <EmptyState title="ยังไม่มีรายการงาน">
            <Link to="/mainproblem">เริ่มแจ้งงานซ่อม</Link>
          </EmptyState>
        ) : (
          <>
            <div className="table-responsive bg-white rounded shadow-sm">
              <table className="table table-hover table-striped align-middle mb-0">
                <thead>
                  <tr>
                    <th>ผู้แจ้ง</th>
                    <th>เบอร์โทรศัพท์</th>
                    <th>สถานที่</th>
                    <th>รายละเอียด</th>
                    <th>วันที่</th>
                    <th>เวลา</th>
                    <th>สถานะงาน</th>
                    <th>จัดการ</th>
                  </tr>
                </thead>
                <tbody>
                  {pageJobs.map((job) => (
                    <tr key={job.job_id}>
                      <td>{job.member_username}</td>
                      <td>{job.job_tel}</td>
                      <td>{job.job_location}</td>
                      <td>{job.job_details}</td>
                      <td>{formatThaiDate(job.job_assign_date)}</td>
                      <td>{job.job_assign_time}</td>
                      <td>
                        <StatusBadge id={job.status_id} name={statusMap[job.status_id]} />
                      </td>
                      <td>
                        <button
                          className="btn btn-outline-danger btn-sm text-nowrap"
                          onClick={() => handleDeleteClick(job.job_id)}
                        >
                          ลบงาน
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
    </>
  );
};

export default UserReport;
