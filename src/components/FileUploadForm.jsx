import React, { useState, useEffect } from "react";
import { api } from "../api";

const MyComponent = () => {
  const [jobData, setJobData] = useState([]);
  const [imageData, setImageData] = useState([]);

  useEffect(() => {
    api
      .get("/api/getJobData")
      .then((response) => {
        setJobData(response.data);
      })
      .catch((error) => {
        console.error("Error fetching job data:", error);
      });

    api
      .get("/api/getImageData")
      .then((response) => {
        setImageData(response.data);
      })
      .catch((error) => {
        console.error("Error fetching image data:", error);
      });
  }, []);

  const mergedData = jobData.map((job) => {
    const image = imageData.find((item) => item.job_id === job.job_id) || {};
    return {
      ...job,
      imageData: image,
    };
  });

  return (
    <div>
      <h1>Data from APIs</h1>
      <table className="table">
        <thead>
          <tr>
            <th>Job Tel</th>
            <th>Job Details</th>
            <th>Job Location</th>
            <th>Image</th>
          </tr>
        </thead>
        <tbody>
          {mergedData.map((data, index) => (
            <tr key={data.job_id || index}>
              <td>{data.job_tel}</td>
              <td>{data.job_details}</td>
              <td>{data.job_location}</td>
              <td>
                {data.imageData.file_data ? (
                  <img
                    src={`data:image/jpeg;base64,${data.imageData.file_data}`}
                    alt={` ${index}`}
                    width="100"
                    height="100"
                  />
                ) : (
                  "No image data available"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyComponent;
