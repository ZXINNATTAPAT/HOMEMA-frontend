import React, { useState } from "react";
import Navbar from "../components/Navbar";
import JobRequestForm from "./Subproblem/JobRequestForm";

const categories = [
  { id: 1, label: "ระบบน้ำ", icon: "fas fa-faucet" },
  { id: 2, label: "ระบบไฟ", icon: "fa-solid fa-lightbulb" },
  { id: 3, label: "เครื่องใช้ไฟฟ้า", icon: "fa-solid fa-plug" },
  { id: 4, label: "โครงสร้าง", icon: "fa-solid fa-house" },
  { id: 5, label: "บริการและซ่อมบำรุง", icon: "fa-solid fa-screwdriver-wrench" },
  { id: 6, label: "เบ็ดเตล็ด", icon: "fa-solid fa-wrench" },
];

const Mainproblem = () => {
  const [categoryId, setCategoryId] = useState(0);

  if (categoryId) {
    return <JobRequestForm categoryId={categoryId} onBack={() => setCategoryId(0)} />;
  }

  return (
    <>
      <Navbar />
      <main className="container py-4">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h1 className="h3 text-center mb-4">แจ้งงานซ่อม</h1>
                <div className="d-grid gap-3">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      className="btn btn-warning btn-lg text-dark"
                      onClick={() => setCategoryId(category.id)}
                    >
                      <i className={`${category.icon} me-2`} />
                      {category.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Mainproblem;
