import React, { useState } from "react";
import LeftNav from "../Agent/Common/LeftNav";
import TopNav from "../Agent/Common/TopNav";
import "../assets/styles/PersonalIDs.css";

import personalleft from "../assets/img/personal-left.svg";
import { useNavigate } from "react-router-dom"
 
export default function PersonalIDs() {
    const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
    const [autoAccept, setAutoAccept] = useState(true);
  const [autoReject, setAutoReject] = useState(true);

  const [formData, setFormData] = useState({
    refraId: "MH/A/12345/2020",
    aadhaar: "XXXX XXXX 4567",
    pan: "ABCDE1234F",
    gst: "27AADCB2230M1ZT",
    tan: "MUMB12345A",
  });
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
 
  return (
    <div style={{ background: "#fafbfc", minHeight: "100vh", marginTop:"72px" }}>
      <LeftNav />
      <div className="main-content" style={{ marginLeft: "250px"  }}>
        <TopNav />
        <div className="p-3">
          <div className="container-fluid px-4 py-3">
            <div className="card p-4 personal-ids-card">
              {/* Header */}
              {/* Header */}
<div className="d-flex justify-content-between align-items-center mb-4">
  <h6 className="personal-head mb-0"><img src={personalleft} style={{cursor:"pointer"}} className="me-2" width={28} height={28} onClick={()=>{
    navigate(-1)
  }}/>RegistrationSettings</h6>
 
  
</div>
 
 
           <div
      style={{
        fontFamily: "Manrope, sans-serif",
        background: "#fff",
        borderRadius: "12px",
        padding: "20px",
       
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      }}
    >
      {/* AUTO ACCEPT AGENTS */}
      <div style={{ marginBottom: "28px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h6
            style={{
              fontWeight: 700,
              margin: 0,
              fontSize: "16px",
              color: "#000",
            }}
          >
            Auto Accept Agents
          </h6>

          {/* Toggle */}
          <label
            style={{
              position: "relative",
              display: "inline-block",
              width: "46px",
              height: "24px",
            }}
          >
            <input
              type="checkbox"
              checked={autoAccept}
              onChange={() => setAutoAccept(!autoAccept)}
              style={{
                opacity: 0,
                width: 0,
                height: 0,
              }}
            />
            <span
              style={{
                position: "absolute",
                cursor: "pointer",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: autoAccept ? "#2563EB" : "#ccc",
                borderRadius: "24px",
                transition: "0.3s",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  height: "18px",
                  width: "18px",
                  left: autoAccept ? "25px" : "3px",
                  bottom: "3px",
                  backgroundColor: "#fff",
                  borderRadius: "50%",
                  transition: "0.3s",
                }}
              ></span>
            </span>
          </label>
        </div>

        <p style={{ margin: "8px 0", color: "#555", fontSize: "14px" }}>
          Auto-Accept Agent if the following conditions are met:
        </p>

        <label
          style={{
            fontSize: "14px",
            color: "#000",
            marginBottom: "4px",
            display: "block",
          }}
        >
          Minimum Bookings Required
        </label>

        <input
          type="number"
          defaultValue={5}
          style={{
            width: "100%",
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "14px",
          }}
        />

        <a
          href="#"
          style={{
            display: "inline-block",
            color: "#2563EB",
            fontSize: "14px",
            marginTop: "6px",
            textDecoration: "none",
            fontWeight: 500,
          }}
        >
          Verified Badge Required
        </a>
      </div>

      {/* AUTO REJECT AGENTS */}
      <div style={{ marginBottom: "28px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h6
            style={{
              fontWeight: 700,
              margin: 0,
              fontSize: "16px",
              color: "#000",
            }}
          >
            Auto Reject Agents
          </h6>

          {/* Toggle */}
          <label
            style={{
              position: "relative",
              display: "inline-block",
              width: "46px",
              height: "24px",
            }}
          >
            <input
              type="checkbox"
              checked={autoReject}
              onChange={() => setAutoReject(!autoReject)}
              style={{
                opacity: 0,
                width: 0,
                height: 0,
              }}
            />
            <span
              style={{
                position: "absolute",
                cursor: "pointer",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: autoReject ? "#2563EB" : "#ccc",
                borderRadius: "24px",
                transition: "0.3s",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  height: "18px",
                  width: "18px",
                  left: autoReject ? "25px" : "3px",
                  bottom: "3px",
                  backgroundColor: "#fff",
                  borderRadius: "50%",
                  transition: "0.3s",
                }}
              ></span>
            </span>
          </label>
        </div>

        <p style={{ margin: "8px 0", color: "#555", fontSize: "14px" }}>
          Auto-Reject Agent if the following condition is met:
        </p>

        <label
          style={{
            fontSize: "14px",
            color: "#000",
            marginBottom: "4px",
            display: "block",
          }}
        >
          No. of Revoked Builder Agreements
        </label>

        <input
          type="number"
          defaultValue={3}
          style={{
            width: "100%",
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "14px",
          }}
        />
      </div>
       <div style={{ marginBottom: "28px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h6
            style={{
              fontWeight: 700,
              margin: 0,
              fontSize: "16px",
              color: "#000",
            }}
          >
           Accept Non-Rera Agents
          </h6>

          {/* Toggle */}
          <label
            style={{
              position: "relative",
              display: "inline-block",
              width: "46px",
              height: "24px",
            }}
          >
            <input
              type="checkbox"
              checked={autoAccept}
              onChange={() => setAutoAccept(!autoAccept)}
              style={{
                opacity: 0,
                width: 0,
                height: 0,
              }}
            />
            <span
              style={{
                position: "absolute",
                cursor: "pointer",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: autoAccept ? "#2563EB" : "#ccc",
                borderRadius: "24px",
                transition: "0.3s",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  height: "18px",
                  width: "18px",
                  left: autoAccept ? "25px" : "3px",
                  bottom: "3px",
                  backgroundColor: "#fff",
                  borderRadius: "50%",
                  transition: "0.3s",
                }}
              ></span>
            </span>
          </label>
        </div>

        <p style={{ margin: "8px 0", color: "#555", fontSize: "14px" }}>
         when turn on non-rera agents can also registered to you
        </p>

       
      </div>

      
    </div>
    
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}