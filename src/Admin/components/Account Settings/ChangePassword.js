// src/pages/ChangePassword.js
import React, { useState } from "react";
import LeftNav from "../common/LeftNav";
import TopNav from "../common/TopNav";
import "../../assets/styles/PersonalIDs.css"; 
import personalleft from "../../assets/img/personal-left.svg";
import { useNavigate } from "react-router-dom";

export default function ChangePassword() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const togglePasswordVisibility = (field) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSave = () => {
    console.log("Password Changed:", formData);
    navigate(-1);
  };

  return (
    <div className="d-flex" style={{ background: "#fafbfc", minHeight: "100vh" }}>
      <LeftNav />
      <div className="main-content flex-grow-1">
        <TopNav />
        <div className="p-4">
          <div className="">
            <div className="card p-4 personal-ids-card">
              {/* Header */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h6 className="personal-head mb-0">
                  <img
                    src={personalleft}
                    style={{ cursor: "pointer" }}
                    className="me-2"
                    width={28}
                    height={28}
                    onClick={() => navigate(-1)}
                  />
                  Change Password
                </h6>
              </div>

              {/* Form */}
              <div className="form-group mb-3">
                <label className="form-label personal-label">Current Password</label>
                <div style={{ position: "relative" }}>
                  <input
                    type={showPassword.currentPassword ? "text" : "password"}
                    name="currentPassword"
                    className="form-control personal-input"
                    value={formData.currentPassword}
                    onChange={handleChange}
                    style={{ paddingRight: "40px" }}
                  />
                  <span
                    onClick={() => togglePasswordVisibility("currentPassword")}
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                      color: "#6c757d",
                      display: "flex",
                      alignItems: "center"
                    }}
                  >
                    {showPassword.currentPassword ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                      </svg>
                    )}
                  </span>
                </div>
              </div>

              <div className="form-group mb-3">
                <label className="form-label personal-label">New Password</label>
                <div style={{ position: "relative" }}>
                  <input
                    type={showPassword.newPassword ? "text" : "password"}
                    name="newPassword"
                    className="form-control personal-input"
                    value={formData.newPassword}
                    onChange={handleChange}
                    style={{ paddingRight: "40px" }}
                  />
                  <span
                    onClick={() => togglePasswordVisibility("newPassword")}
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                      color: "#6c757d",
                      display: "flex",
                      alignItems: "center"
                    }}
                  >
                    {showPassword.newPassword ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                      </svg>
                    )}
                  </span>
                </div>
              </div>

              <div className="form-group mb-3">
                <label className="form-label personal-label">Retype New Password</label>
                <div style={{ position: "relative" }}>
                  <input
                    type={showPassword.confirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    className="form-control personal-input"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    style={{ paddingRight: "40px" }}
                  />
                  <span
                    onClick={() => togglePasswordVisibility("confirmPassword")}
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                      color: "#6c757d",
                      display: "flex",
                      alignItems: "center"
                    }}
                  >
                    {showPassword.confirmPassword ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                      </svg>
                    )}
                  </span>
                </div>
              </div>

              <p
                className="mt-2"
                style={{ color: "#1877f2", fontSize: "14px", cursor: "pointer" }}
                onClick={() => navigate("/AdminForgotpassword")}
              >
                Forgotten your password?
              </p>

              <div className="d-flex justify-content-end">
                <button
                  className="personal-uspbtn d-flex justify-content-center align-items-center px-4"
                  onClick={handleSave}
                  style={{ minWidth: "120px" }}
                >
                  <span className="personal-uspbtntext">Save</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
