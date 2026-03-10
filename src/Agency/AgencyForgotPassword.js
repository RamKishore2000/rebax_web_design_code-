import React, { useState } from "react";
import LeftNav from "../Agency/Common/AgencyLeftNav";
import TopNav from "../Agency/Common/AgencyTopNav";
import "../assets/styles/PersonalIDs.css";
import personalleft from "../assets/img/personal-left.svg";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // 👈 Import eye icons

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  // 👇 Track visibility for each password field
  const [showPassword, setShowPassword] = useState({
    newPassword: false,
    confirmPassword: false,
  });

  const togglePasswordVisibility = (field) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    console.log("Forgot Password Reset:", formData);
    navigate(-1);
  };

  return (
    <div style={{ background: "#fafbfc", minHeight: "100vh", marginTop: "72px" }}>
      <LeftNav />
      <div className="main-content" style={{ marginLeft: "250px" }}>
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
                  Forgot Password
                </h6>
              </div>

              {/* Email */}
              <div className="form-group mb-3">
                <label className="form-label personal-label">
                  Enter your registered email
                </label>
                <input
                  type="email"
                  name="email"
                  className="form-control personal-input"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              {/* OTP */}
              <div className="form-group mb-3">
                <label className="form-label personal-label">
                  Enter OTP sent to your email
                </label>
                <input
                  type="text"
                  name="otp"
                  className="form-control personal-input"
                  value={formData.otp}
                  onChange={handleChange}
                />
              </div>

              {/* New Password */}
              <div className="form-group mb-3" style={{ position: "relative" }}>
                <label className="form-label personal-label">
                  Enter new password
                </label>
                <input
                  type={showPassword.newPassword ? "text" : "password"}
                  name="newPassword"
                  className="form-control personal-input"
                  value={formData.newPassword}
                  onChange={handleChange}
                />
                <span
                  onClick={() => togglePasswordVisibility("newPassword")}
                  style={{
                    position: "absolute",
                    right: "15px",
                    top: "60%",
                    transform: "translateY(-50%)",
                    cursor: "pointer",
                    color: "#6b7280",
                  }}
                >
                  {showPassword.newPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              {/* Confirm Password */}
              <div className="form-group mb-3" style={{ position: "relative" }}>
                <label className="form-label personal-label">
                  Confirm new password
                </label>
                <input
                  type={showPassword.confirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  className="form-control personal-input"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
                <span
                  onClick={() => togglePasswordVisibility("confirmPassword")}
                  style={{
                    position: "absolute",
                    right: "15px",
                    top: "60%",
                    transform: "translateY(-50%)",
                    cursor: "pointer",
                    color: "#6b7280",
                  }}
                >
                  {showPassword.confirmPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              {/* Save Button */}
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
