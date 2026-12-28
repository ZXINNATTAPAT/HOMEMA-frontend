import React, { useEffect, useState } from "react";
import PageSpinner from "../../../components/ui/PageSpinner";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorAlert from "../../../components/ui/ErrorAlert";
import AppPagination from "../../../components/ui/AppPagination";
import BsModal from "../../../components/ui/BsModal";
import { apiFetch } from "../../../api";

const emptyUser = {
  member_id: "",
  email: "",
  roles: "user",
  username: "",
};

const Userlist = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [editedUser, setEditedUser] = useState(emptyUser);
  const [showEdit, setShowEdit] = useState(false);
  const itemsPerPage = 10;
  const pageCount = Math.ceil(users.length / itemsPerPage);
  const pageUsers = users.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

  useEffect(() => {
    apiFetch("/member")
      .then((response) => {
        if (!response.ok) throw new Error("โหลดรายชื่อสมาชิกไม่สำเร็จ");
        return response.json();
      })
      .then((data) => setUsers(Array.isArray(data) ? data : []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleDeleteClick = (user) => {
    window.Swal.fire({
      title: "ต้องการลบสมาชิกนี้หรือไม่?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "ลบสมาชิก",
      cancelButtonText: "ยกเลิก",
    }).then((result) => {
      if (!result.isConfirmed) return;
      apiFetch(`/member/${user.member_id}`, { method: "DELETE" }).then((response) => {
        if (response.status === 204 || response.ok) {
          setUsers((current) => current.filter((item) => item.member_id !== user.member_id));
          window.Swal.fire({ icon: "success", title: "ลบสมาชิกสำเร็จ" });
        } else {
          window.Swal.fire({ icon: "error", title: "ลบสมาชิกไม่สำเร็จ" });
        }
      });
    });
  };

  const handleUpdateClick = () => {
    apiFetch(`/member/${editedUser.member_id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: editedUser.username,
        email: editedUser.email,
        roles: editedUser.roles,
      }),
    })
      .then((response) => {
        if (!response.ok) throw new Error("บันทึกสมาชิกไม่สำเร็จ");
        return response.json();
      })
      .then(() => {
        setUsers((current) =>
          current.map((user) => (user.member_id === editedUser.member_id ? editedUser : user))
        );
        setShowEdit(false);
        window.Swal.fire({ icon: "success", title: "บันทึกสมาชิกสำเร็จ" });
      })
      .catch((err) => window.Swal.fire({ icon: "error", title: err.message }));
  };

  const roleBadge = (role) => {
    if (role === "admin") return "text-bg-danger";
    if (String(role).startsWith("tech")) return "text-bg-primary";
    return "text-bg-secondary";
  };

  return (
    <div>
      <h1 className="h3 mb-3">รายการสมาชิก</h1>
      <ErrorAlert message={error} />
      {loading ? (
        <PageSpinner />
      ) : users.length === 0 ? (
        <EmptyState title="ยังไม่มีสมาชิก" />
      ) : (
        <>
          <div className="table-responsive bg-white rounded shadow-sm">
            <table className="table table-hover table-striped align-middle mb-0">
              <thead>
                <tr>
                  <th>รหัส</th>
                  <th>อีเมล</th>
                  <th>สิทธิ์</th>
                  <th>ชื่อผู้ใช้</th>
                  <th>จัดการ</th>
                </tr>
              </thead>
              <tbody>
                {pageUsers.map((user) => (
                  <tr key={user.member_id}>
                    <td>{user.member_id}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`badge ${roleBadge(user.roles)}`}>{user.roles}</span>
                    </td>
                    <td>{user.username}</td>
                    <td>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-outline-primary btn-sm text-nowrap"
                          onClick={() => {
                            setEditedUser(user);
                            setShowEdit(true);
                          }}
                        >
                          แก้ไข
                        </button>
                        <button
                          className="btn btn-outline-danger btn-sm text-nowrap"
                          onClick={() => handleDeleteClick(user)}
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
        title="แก้ไขข้อมูลสมาชิก"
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
          <label className="form-label">ชื่อผู้ใช้</label>
          <input
            className="form-control"
            value={editedUser.username || ""}
            onChange={(e) => setEditedUser({ ...editedUser, username: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">อีเมล</label>
          <input
            className="form-control"
            value={editedUser.email || ""}
            onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
          />
        </div>
        <div className="mb-0">
          <label className="form-label">สิทธิ์</label>
          <select
            className="form-select"
            value={editedUser.roles || "user"}
            onChange={(e) => setEditedUser({ ...editedUser, roles: e.target.value })}
          >
            <option value="user">user</option>
            <option value="tech">tech</option>
            <option value="admin">admin</option>
            {editedUser.roles && !["user", "tech", "admin"].includes(editedUser.roles) ? (
              <option value={editedUser.roles}>{editedUser.roles}</option>
            ) : null}
          </select>
        </div>
      </BsModal>
    </div>
  );
};

export default Userlist;
