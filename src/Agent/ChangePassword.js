import React, { useState } from "react";
import LeftNav from "./Common/LeftNav";
import TopNav from "./Common/TopNav";
import "../assets/styles/PersonalIDs.css";
import personalleft from "../assets/img/personal-left.svg";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // 👈 icon for toggle

export default function ChangePassword() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Track visibility for each field
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    console.log("Password Changed:", formData);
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
                  Change Password
                </h6>
              </div>

              {/* Current Password */}
              <div className="form-group mb-3" style={{ position: "relative" }}>
                <label className="form-label personal-label">Current Password</label>
                <input
                  type={showPassword.current ? "text" : "password"}
                  name="currentPassword"
                  className="form-control personal-input"
                  value={formData.currentPassword}
                  onChange={handleChange}
                />
                <span
                  onClick={() =>
                    setShowPassword((prev) => ({ ...prev, current: !prev.current }))
                  }
                  style={{
                    position: "absolute",
                    right: "12px",
                    top: "40%",
                    cursor: "pointer",
                    color: "#6B7280",
                  }}
                >
                  {showPassword.current ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              {/* New Password */}
              <div className="form-group mb-3" style={{ position: "relative" }}>
                <label className="form-label personal-label">New Password</label>
                <input
                  type={showPassword.new ? "text" : "password"}
                  name="newPassword"
                  className="form-control personal-input"
                  value={formData.newPassword}
                  onChange={handleChange}
                />
                <span
                  onClick={() =>
                    setShowPassword((prev) => ({ ...prev, new: !prev.new }))
                  }
                  style={{
                    position: "absolute",
                    right: "12px",
                    top: "40%",
                    cursor: "pointer",
                    color: "#6B7280",
                  }}
                >
                  {showPassword.new ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              {/* Confirm Password */}
              <div className="form-group mb-3" style={{ position: "relative" }}>
                <label className="form-label personal-label">Retype New Password</label>
                <input
                  type={showPassword.confirm ? "text" : "password"}
                  name="confirmPassword"
                  className="form-control personal-input"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
                <span
                  onClick={() =>
                    setShowPassword((prev) => ({ ...prev, confirm: !prev.confirm }))
                  }
                  style={{
                    position: "absolute",
                    right: "12px",
                    top: "40%",
                    cursor: "pointer",
                    color: "#6B7280",
                  }}
                >
                  {showPassword.confirm ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              {/* Forgotten Password Link */}
              <p
                className="mt-2"
                style={{ color: "#1877f2", fontSize: "14px", cursor: "pointer" }}
                onClick={() => navigate("/ForgetPassword")}
              >
                Forgotten your password?
              </p>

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
