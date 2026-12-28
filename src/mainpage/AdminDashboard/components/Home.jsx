import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import PageSpinner from "../../../components/ui/PageSpinner";
import { apiFetch } from "../../../api";

function Home() {
  const [jobCount, setJobCount] = useState(0);
  const [categoryCount, setCategoryCount] = useState(0);
  const [customerCount, setCustomerCount] = useState(0);
  const [technicianCount, setTechnicianCount] = useState(0);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiFetch("/graph").then((response) => response.json()),
      apiFetch("/jobcount").then((response) => response.json()),
      apiFetch("/jobtypecount").then((response) => response.json()),
      apiFetch("/membercount").then((response) => response.json()),
      apiFetch("/techcount").then((response) => response.json()),
    ])
      .then(([graph, jobsCount, categories, customers, technicians]) => {
        setJobs(Array.isArray(graph) ? graph : []);
        setJobCount(jobsCount[0]?.count || 0);
        setCategoryCount(categories[0]?.count || 0);
        setCustomerCount(customers[0]?.count || 0);
        setTechnicianCount(technicians[0]?.count || 0);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <PageSpinner />;

  const cards = [
    { label: "งานทั้งหมด", value: jobCount, tone: "primary" },
    { label: "ประเภทงาน", value: categoryCount, tone: "warning" },
    { label: "ลูกค้า", value: customerCount, tone: "success" },
    { label: "ช่าง", value: technicianCount, tone: "danger" },
  ];

  return (
    <div>
      <h1 className="h3 mb-4">แดชบอร์ดผู้ดูแล</h1>
      <div className="row g-3 mb-4">
        {cards.map((card) => (
          <div className="col-6 col-xl-3" key={card.label}>
            <div className={`card text-bg-${card.tone} h-100`}>
              <div className="card-body">
                <div className="small">{card.label}</div>
                <div className="display-6">{card.value}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="row g-3">
        <div className="col-lg-6">
          <div className="card h-100">
            <div className="card-body">
              <h2 className="h5">จำนวนงานรายเดือน</h2>
              <div style={{ width: "100%", height: 280 }}>
                <ResponsiveContainer>
                  <BarChart data={jobs}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="total_jobs" name="จำนวนงาน" fill="#0d6efd" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="card h-100">
            <div className="card-body">
              <h2 className="h5">แนวโน้มงาน</h2>
              <div style={{ width: "100%", height: 280 }}>
                <ResponsiveContainer>
                  <LineChart data={jobs}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="total_jobs" name="จำนวนงาน" stroke="#dc3545" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
