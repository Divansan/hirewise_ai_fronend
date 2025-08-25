import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Login from "./features/login/Login";  // Changed from LoginPage to Login
import Dashboard from "./features/dashboard/Dashboard";  // You'll need to create this
import SignupPage from "./features/signup/Signup";
import UploadResumePage from "./features/uploadResume/UploadResume";
import ResultPage from "./features/result/ResultPage";
import HomePage from "./features/home/HomePage";
import "./index.css";

export default function App() {
  return (
    <Router>
      <Navbar />
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '1rem',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        zIndex: 1
      }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/upload-resume" element={<UploadResumePage />} />
          <Route path="/results" element={<ResultPage />} />
          <Route path="/job-listings" element={<div>Job Listings Page</div>} />
          <Route path="/skills-analysis" element={<div>Skills Analysis Page</div>} />
          {/* Redirect any unknown paths to login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}