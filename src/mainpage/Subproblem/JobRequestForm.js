import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import ErrorAlert from "../../components/ui/ErrorAlert";
import { api, loadSession } from "../../api";
import { formatPhoneNumber } from "../../utils/format";
import { JOB_CATEGORIES } from "./jobCategories";

export default function JobRequestForm({ categoryId, onBack }) {
  const navigate = useNavigate();
  const category = JOB_CATEGORIES[categoryId];
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [jobLocation, setJobLocation] = useState("");
  const [jobTel, setJobTel] = useState("");
  const [jobBackupTel, setJobBackupTel] = useState("");
  const [jobAssignDate, setJobAssignDate] = useState("");
  const [jobAssignTime, setJobAssignTime] = useState("");
  const [jobDetails, setJobDetails] = useState("");
  const [jobTypeId, setJobTypeId] = useState(category.defaultType);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [memberUsername, setMemberUsername] = useState("");

  useEffect(() => {
    loadSession().then((session) => {
      setMemberUsername(session && session.username ? session.username : "");
    });
  }, []);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    setSelectedFile(file || null);
    setPreviewUrl(file ? URL.createObjectURL(file) : "");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!selectedFile) {
      setError("กรุณาเลือกรูปภาพประกอบงาน");
      return;
    }
    if (selectedFile.size > 1024 * 1024) {
      setError("ขนาดไฟล์ต้องไม่เกิน 1MB");
      return;
    }

    setSubmitting(true);
    try {
      const uploadData = new FormData();
      uploadData.append("sampleFiles", selectedFile);
      const uploadResponse = await api.post("/upload-to-folder", uploadData);
      const filename = uploadResponse.data?.filename;
      if (!filename) {
        throw new Error("อัปโหลดรูปไม่สำเร็จ");
      }

      const jobData = new FormData();
      jobData.append("sampleFiles", selectedFile);
      jobData.append("fileName", filename);
      jobData.append("job_location", jobLocation);
      jobData.append("job_tel", jobTel);
      jobData.append("job_backup_tel", jobBackupTel);
      jobData.append("job_assign_date", jobAssignDate);
      jobData.append("job_assign_time", jobAssignTime);
      jobData.append("job_details", jobDetails);
      jobData.append("job_type_id", jobTypeId);
      jobData.append("status_id", "1");
      jobData.append("member_username", memberUsername);

      await api.post("/upload-to-mysql", jobData);
      window.Swal.fire({
        icon: "success",
        title: "ส่งงานซ่อมสำเร็จ",
      });
      navigate("/report");
    } catch (err) {
      setError(err.response?.data?.error || err.message || "ส่งงานไม่สำเร็จ");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container py-4">
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <button type="button" className="btn btn-outline-secondary mb-3" onClick={onBack}>
              กลับไปเลือกหมวด
            </button>
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h1 className="h3 mb-3">แจ้งงานซ่อม: {category.title}</h1>
                <ErrorAlert message={error} />
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="job-image">
                      รูปภาพประกอบ
                    </label>
                    <input
                      id="job-image"
                      type="file"
                      accept="image/*"
                      className="form-control"
                      onChange={handleFileChange}
                      required
                    />
                    <div className="form-text">รองรับไฟล์รูปขนาดไม่เกิน 1MB</div>
                  </div>
                  {previewUrl ? (
                    <img src={previewUrl} alt="ตัวอย่างรูปที่เลือก" className="img-fluid img-thumbnail mb-3" />
                  ) : null}

                  <div className="mb-3">
                    <label className="form-label" htmlFor="job-type">
                      ประเภทงาน
                    </label>
                    <select
                      id="job-type"
                      className="form-select"
                      value={jobTypeId}
                      onChange={(e) => setJobTypeId(e.target.value)}
                    >
                      {category.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label" htmlFor="job-location">
                      ที่อยู่
                    </label>
                    <input
                      id="job-location"
                      className="form-control"
                      value={jobLocation}
                      onChange={(e) => setJobLocation(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="job-tel">
                      เบอร์ติดต่อ
                    </label>
                    <input
                      id="job-tel"
                      className="form-control"
                      value={jobTel}
                      onChange={(e) => setJobTel(formatPhoneNumber(e.target.value))}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="job-backup-tel">
                      เบอร์ติดต่อสำรอง
                    </label>
                    <input
                      id="job-backup-tel"
                      className="form-control"
                      value={jobBackupTel}
                      onChange={(e) => setJobBackupTel(formatPhoneNumber(e.target.value))}
                    />
                    <div className="form-text">ไม่บังคับ</div>
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label" htmlFor="job-date">
                        วันที่สะดวก
                      </label>
                      <input
                        id="job-date"
                        type="date"
                        className="form-control"
                        value={jobAssignDate}
                        onChange={(e) => setJobAssignDate(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label" htmlFor="job-time">
                        ช่วงเวลา
                      </label>
                      <input
                        id="job-time"
                        type="time"
                        className="form-control"
                        value={jobAssignTime}
                        onChange={(e) => setJobAssignTime(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="job-details">
                      รายละเอียดเพิ่มเติม
                    </label>
                    <textarea
                      id="job-details"
                      className="form-control"
                      rows="5"
                      value={jobDetails}
                      onChange={(e) => setJobDetails(e.target.value)}
                    />
                  </div>
                  <button className="btn btn-warning w-100" type="submit" disabled={submitting}>
                    {submitting ? "กำลังส่งงาน..." : "ส่งงานซ่อม"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
