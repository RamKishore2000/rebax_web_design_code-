import React from "react";
import { useNavigate } from "react-router-dom";
import Notificationimage from "../assets/gb.png";

const IncentiveBanner = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#000",
        fontFamily: "Arial, sans-serif",
        position: "relative",
      }}
    >
      {/* Close Icon Above Right Side */}
      <button
        onClick={() => navigate(-1)}
        style={{
          position: "absolute",
          top: "20px", // adjust vertical position
          right: "20px", // adjust horizontal position
          width: "32px",
          height: "32px",
          borderRadius: "20%",
          border: "1px solid #fff",
          background: "#000",
          color: "#fff",
          fontSize: "18px",
          fontWeight: "bold",
          cursor: "pointer",
          lineHeight: "28px",
          textAlign: "center",
          transition: "0.3s",
          zIndex: 10,
        }}
        onMouseOver={(e) => {
          e.target.style.background = "#fff";
          e.target.style.color = "#000";
        }}
        onMouseOut={(e) => {
          e.target.style.background = "#000";
          e.target.style.color = "#fff";
        }}
      >
        ×
      </button>

      {/* White Card */}
      <div
        style={{
          width: "98%",
          height: "420px",
          background: "#fff",
          borderRadius: "12px",
          overflow: "hidden",
          display: "flex",
          position: "relative",
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        }}
      >
        {/* Right Image Section */}
        <div
          style={{
            flex: "1.3",
            position: "relative",
          }}
        >
          <img
            src={Notificationimage}
            alt="Green Estate"
            style={{
              width: "100%",
              height: "100%",
              
              aspectRatio: "1/1",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default IncentiveBanner;
