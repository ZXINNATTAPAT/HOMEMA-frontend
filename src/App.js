import React from "react";
import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Mainpages from "./mainpage/Mainpages";
import Requestlist from "./mainpage/Requestlist";
import Mainproblem from "./mainpage/Mainproblem";
import Register from "./components/Register";
import Login from "./components/Loginpage";
import Tse from "./components/FileUploadForm";
import ProtectedData from "./ProtectedData";
import Search from "./mainpage/Search";
import { Dashboard } from "./mainpage/AdminDashboard/Dashboard";
import { Dashboard1 } from "./mainpage/TechDashboard/Dashboard1";
import UserReport from "./mainpage/UserReport";
import PrivateRoute from "./PrivateRoute";
import Forum from "./components/Forum";

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <div className="content-container">
          <Routes>
            <Route
              path="/dashboard"
              element={
                <ProtectedData>
                  <PrivateRoute allowedRole="admin">
                    <Dashboard />
                  </PrivateRoute>
                </ProtectedData>
              }
            />
            <Route
              path="/test"
              element={
                <ProtectedData>
                  <PrivateRoute allowedRole="admin">
                    <Tse />
                  </PrivateRoute>
                </ProtectedData>
              }
            />
            <Route
              path="/dashboard_tech"
              element={
                <ProtectedData>
                  <PrivateRoute allowedRole="tech">
                    <Dashboard1 />
                  </PrivateRoute>
                </ProtectedData>
              }
            />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Mainpages />} />
            <Route path="/request" element={<Requestlist />} />
            <Route
              path="/mainproblem"
              element={
                <ProtectedData>
                  <Mainproblem />
                </ProtectedData>
              }
            />
            <Route path="/list" element={<Search />} />
            <Route
              path="/report"
              element={
                <ProtectedData>
                  <UserReport />
                </ProtectedData>
              }
            />
            <Route path="/forum" element={<Forum />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
