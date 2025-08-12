import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import LoginPage from "./features/login/Login";
import SignupPage from "./features/signup/Signup";
import UploadResumePage from "./features/uploadResume/UploadResume";
import ResultPage from "./features/result/ResultPage";
import "./index.css";

export default function App() {
  return (
    <Router>
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <Navbar />
        
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '1rem',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <Routes>
            <Route
              path="/"
              element={
                <div style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}>
                  {/* Your home page content goes here */}
                </div>
              }
            />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/upload-resume" element={<UploadResumePage />} />
            <Route path="/results" element={<ResultPage />} />
          </Routes>
        </div>
        
        <Footer />
      </div>
    </Router>
  );
}