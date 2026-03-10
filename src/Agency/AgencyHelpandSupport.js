import React,{useEffect,useLayoutEffect} from "react";
import LeftNav from "../Agency/Common/AgencyLeftNav";
import TopNav from "../Agency/Common/AgencyTopNav";
import { useNavigate } from "react-router-dom";
import personalleft from "../assets/img/personal-left.svg";
import "../assets/styles/HelpSupport.css";
 
export default function HelpSupport() {
  const navigate = useNavigate();
   useLayoutEffect(() => {
    // temporarily hide scroll to avoid flash
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);

    // allow scrolling again after short delay
    requestAnimationFrame(() => {
      document.body.style.overflow = "";
    });
  }, []);
 
  return (
    <div  style={{ background: "#fafbfc", minHeight: "100vh", marginTop:"72px"   }}>
      <LeftNav />
      <div className="main-content" style={{ marginLeft: "250px"  }}>
        <TopNav />
        <div className="p-4">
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
                navigate('/AgencyFaq')
              }}>
                <span>FAQs</span>
                <span className="help-arrow">›</span>
              </div>
 
              <div className="help-item d-flex justify-content-between align-items-center mb-3" onClick={()=>{
                navigate('/AgencyContactSupport')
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