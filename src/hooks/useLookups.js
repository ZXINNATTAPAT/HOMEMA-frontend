import { useEffect, useMemo, useState } from "react";
import { apiFetch } from "../api";

export default function useLookups() {
  const [statuses, setStatuses] = useState([]);
  const [jobTypes, setJobTypes] = useState([]);

  useEffect(() => {
    apiFetch("/status")
      .then((response) => response.json())
      .then((data) => setStatuses(Array.isArray(data) ? data : []))
      .catch(() => setStatuses([]));

    apiFetch("/job-types")
      .then((response) => response.json())
      .then((data) => setJobTypes(Array.isArray(data) ? data : []))
      .catch(() => setJobTypes([]));
  }, []);

  const statusMap = useMemo(() => {
    const map = {};
    statuses.forEach((item) => {
      map[item.status_id] = item.status_name;
    });
    return map;
  }, [statuses]);

  const jobTypeMap = useMemo(() => {
    const map = {};
    jobTypes.forEach((item) => {
      map[item.job_type_id] = item.job_type_name;
    });
    return map;
  }, [jobTypes]);

  return { statuses, jobTypes, statusMap, jobTypeMap };
}
