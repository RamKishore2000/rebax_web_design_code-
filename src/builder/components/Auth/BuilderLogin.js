import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../assets/styles/BuilderLogin.css";
import builderImg from "../../assets/img/builderimg.png"; // replace with your actual image path
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function BuilderLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="builder-login-container">
      {/* Left Column */}
      <div className="left-col1 d-flex flex-column justify-content-center align-items-center text-center">
        <h1 className="builder-title mb-4 " style={{ marginTop: "140px" }}>
          Login as BUILDER
        </h1>
        <img src={builderImg} alt="Builder" className="builder-img mt-4" />
      </div>

      {/* Right Column */}
      <div className="right-col d-flex flex-column justify-content-center align-items-center">
        {/* Tabs */}
        <div className="tab-container">
          <div className="tab-active">Login</div>
          <div
            className="tab-inactive"
            onClick={() => navigate("/BuilderRegister")}
            style={{ cursor: "pointer" }}
          >
            Register
          </div>
        </div>

        {/* Form */}
        <form className="login-form mt-4">
          <div className="mb-3">
            <label className="form-label login-label-text">Email / Phone</label>
            <input
              type="text"
              className="form-control custom-input login-builder-input"
              placeholder="Enter Email/phone"
            />
          </div>

          <div className="mb-3 position-relative">
            <label className="form-label login-label-text">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              className="form-control custom-input login-builder-input"
              placeholder="Enter Password"
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye/>}
            </span>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3 mt-3">
            <div className="d-flex align-items-center">
              <input
                type="checkbox"
                id="remember"
                style={{ width: "18px", height: "18px" }}
              />
              <label htmlFor="remember" className="ms-2 builder-login-remember">
                Remember me
              </label>
            </div>

            <a href="/" className="forgot-link builder-forgot-pass">
              Forgot password?
            </a>
          </div>

          {/* Login Button */}
          <button type="submit" className=" login-btn w-100 mt-4" onClick={()=>{
                navigate('/builder-dashboard')
            }}>
            <span className="login-btn-text"> Login</span>
          </button>
        </form>
      </div>
    </div>
  );
}
