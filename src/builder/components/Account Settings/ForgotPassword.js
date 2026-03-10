import React, { useState } from "react";
import LeftNav from "../common/LeftNav";
import TopNav from "../common/TopNav";
import "../../assets/styles/PersonalIDs.css";
import personalleft from "../../assets/img/personal-left.svg";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState({
    new: false,
    confirm: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const togglePassword = (field) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSave = () => {
    console.log("Forgot Password Reset:", formData);
    navigate(-1);
  };

  return (
    <div className="d-flex" style={{ background: "#fafbfc", minHeight: "100vh" }}>
      <LeftNav />
      <div className="main-content flex-grow-1">
        <TopNav />
        <div className="p-3">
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
                  alt="Back"
                />
                Forgot Password
              </h6>
            </div>

            {/* Email */}
            <div className="form-group mb-3">
              <label className="form-label personal-label mb-2">Enter your registered email</label>
              <input
                type="email"
                name="email"
                className="form-control personal-input mt-2 mb-3"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            {/* OTP */}
            <div className="form-group mb-3">
              <label className="form-label personal-label mb-2">Enter OTP sent to your email</label>
              <input
                type="text"
                name="otp"
                className="form-control personal-input mt-2 mb-3 "
                value={formData.otp}
                onChange={handleChange}
              />
            </div>

            {/* New Password */}
            <div className="form-group mb-3">
              <label className="form-label personal-label mb-2">Enter new password</label>
              <div className="password-input-wrapper mt-2 mb-3">
                <input
                  type={showPassword.new ? "text" : "password"}
                  name="newPassword"
                  className="form-control personal-input flex-grow-1 border-0 shadow-none"
                  value={formData.newPassword}
                  onChange={handleChange}
                />
                <span
                  className="password-toggle-icon"
                  onClick={() => togglePassword("new")}
                >
                  {showPassword.new ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="form-group mb-3">
              <label className="form-label personal-label mb-2">Confirm new password</label>
              <div className="password-input-wrapper mt-2 mb-3">
                <input
                  type={showPassword.confirm ? "text" : "password"}
                  name="confirmPassword"
                  className="form-control personal-input flex-grow-1 border-0 shadow-none"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
                <span
                  className="password-toggle-icon"
                  onClick={() => togglePassword("confirm")}
                >
                  {showPassword.confirm ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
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
  );
}
