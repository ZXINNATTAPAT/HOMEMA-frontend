import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import Joblist from "./components/Joblist";
import Ownjob from "./components/Ownjob";

export const Dashboard1 = () => {
  const [view, setView] = useState("accept");

  return (
    <DashboardLayout
      title="แดชบอร์ดช่าง"
      activeKey={view}
      onSelect={setView}
      items={[
        { key: "accept", label: "งานที่รอรับ" },
        { key: "own", label: "งานของฉัน" },
      ]}
    >
      {view === "own" ? <Ownjob /> : <Joblist />}
    </DashboardLayout>
  );
};
