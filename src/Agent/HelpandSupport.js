import React from "react";
import LeftNav from "./Common/LeftNav";
import TopNav from "./Common/TopNav";
import { useNavigate } from "react-router-dom";
import personalleft from "../assets/img/personal-left.svg";
import "../assets/styles/HelpSupport.css";
 
export default function HelpSupport() {
  const navigate = useNavigate();
 
  return (
    <div  style={{ background: "#fafbfc", minHeight: "100vh",   }}>
      <LeftNav />
      <div className="main-content" style={{ marginLeft: "250px"  }}>
        <TopNav />
        <div className="p-4" style={{
    marginTop: "72px",
    overflowY: "auto",
    scrollBehavior: "auto",
    overscrollBehavior: "contain"
  }}>
          <div className="">
            <div className="card p-4 help-card">
              {/* Header */}
              <div className="d-flex align-items-center mb-4">
                <img
                  src={personalleft}
                  className="me-2"
                  width={28}
                  height={28}
                  alt="back"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate(-1)}
                />
                <h6 className="mb-0 help-title">Help and Support</h6>
              </div>
 
              {/* List Items */}
              <div className="help-item d-flex justify-content-between align-items-center mb-3" onClick={()=>{
                navigate('/FaQ')
              }}>
                <span>FAQs</span>
                <span className="help-arrow">›</span>
              </div>
 
              <div className="help-item d-flex justify-content-between align-items-center mb-3" onClick={()=>{
                navigate('/ContactSupport')
              }}>
                <span>Contact Support</span>
                <span className="help-arrow">›</span>
              </div>
 
              <div className="help-item d-flex justify-content-between align-items-center">
                <span>Legal, Terms & Conditions</span>
                <span className="help-arrow">›</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}