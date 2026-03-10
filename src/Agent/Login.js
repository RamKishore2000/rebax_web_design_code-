// src/Login.js
import React, { useState } from "react";
import agentImg from "../assets/agent2.png";
import builderImg from "../assets/builds.png";
import agencyImg from "../assets/glasses.png";
import { useNavigate } from "react-router-dom";

// ✅ Clean professional admin icon
const adminImg = "https://cdn-icons-png.flaticon.com/512/2206/2206368.png";

function Login() {
  const [selectedRole, setSelectedRole] = useState(null);
  const navigate = useNavigate();

  const handleContinue = () => {
    if (selectedRole === "agent") {
      navigate("/AgentLogin");
    } else if (selectedRole === "builder") {
      navigate("/BuilderLogin");
    } else if (selectedRole === "agency") {
      navigate("/AgencyLogin");
    } else if (selectedRole === "admin") {
      navigate("/AdminLogin");
    }
  };

  const roles = [
    { id: "agent", label: "AGENT", img: agencyImg },
    { id: "builder", label: "BUILDER", img: builderImg },
    { id: "agency", label: "AGENCY", img: agentImg },
    { id: "admin", label: "ADMIN", img: adminImg },
  ];

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Please select your role to continue!</h2>

      {/* ✅ All four boxes in a single line */}
      <div style={styles.rolesContainer}>
        {roles.map((role) => (
          <div
            key={role.id}
            style={{
              ...styles.card,
              border:
                selectedRole === role.id
                  ? "2px solid #6F70FA"
                  : "2px solid transparent",
              backgroundColor:
                selectedRole === role.id ? "#E2E2FE" : "#F4F4F4",
            }}
            onClick={() => setSelectedRole(role.id)}
          >
            <img src={role.img} alt={role.label} style={styles.image} />
            <p style={styles.label}>{role.label}</p>
          </div>
        ))}
      </div>

      {/* Continue Button */}
      <button
        style={{
          ...styles.button,
          backgroundColor: selectedRole ? "#6F70FA" : "#ccc",
          cursor: selectedRole ? "pointer" : "not-allowed",
        }}
        disabled={!selectedRole}
        onClick={handleContinue}
      >
        Continue
        
      </button>
    </div>
  );
}

// ✅ Updated styles for 4-in-a-row layout
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: "32px",
    fontWeight: "500",
    marginBottom: "50px",
  },
  rolesContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "40px",
  },
  card: {
    backgroundColor: "#F4F4F4",
    borderRadius: "12px",
    padding: "15px",
    width: "200px", // ⬅️ smaller width
    height: "200px", // ⬅️ smaller height
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    cursor: "pointer",
    transition: "0.3s",
  },
  image: {
    width: "130px",
    height: "130px",
    objectFit: "contain",
  },
  label: {
    fontWeight: "700",
    fontSize: "18px",
    textAlign: "center",
    fontFamily: "'Poppins', sans-serif",
    marginTop: "10px",
  },
  button: {
    padding: "10px 40px",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "500",
    color: "#fff",
  },
};

export default Login;
