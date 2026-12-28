import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import Home from "./components/Home";
import Joblist from "./components/Joblist";
import Userlist from "./components/Userlist";

export const Dashboard = () => {
  const [view, setView] = useState("home");

  return (
    <DashboardLayout
      title="ผู้ดูแลระบบ"
      activeKey={view}
      onSelect={setView}
      items={[
        { key: "home", label: "แดชบอร์ด" },
        { key: "jobs", label: "รายการงาน" },
        { key: "users", label: "สมาชิก" },
      ]}
    >
      {view === "jobs" ? <Joblist /> : view === "users" ? <Userlist /> : <Home />}
    </DashboardLayout>
  );
};
