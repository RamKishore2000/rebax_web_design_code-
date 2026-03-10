import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/Notificationswebadmin.css"; // make sure this path matches your project

// LeftNav / TopNav - keep your actual imports
import LeftNav from "./Common/LeftNav";
import TopNav from "./Common/TopNav";
import { useParams, useNavigate } from "react-router-dom";
// image assets (ensure these files exist at these paths)
import ellipsewedadmin from "../assets/img/ellipsenotiadmin.svg";
import newuserweb from "../assets/img/newuserweb.svg";
import subendweb from "../assets/img/subendweb.svg";
import Crmactivity from "../assets/img/crmactivityweb.svg";
import newsubweb from "../assets/img/newsubweb.svg"
import Notificationimage  from '../assets/gb.png'
import Estate from '../assets/estate.jpg'
import leadleft from "../assets/img/lead-left.svg";


export default function NotificationsFullPage() {
  // toggles whether all items are marked read (demo state only)
  const [allRead, setAllRead] = useState(false);
  const [showMarkAll, setShowMarkAll] = useState(false);
const navigate = useNavigate();

  const handleToggleMenu = () => {
    setShowMarkAll((prev) => !prev); // toggle visibility
  };
  function handleMarkAllRead() {
    setAllRead(true);
  }

  return (
    <div style={{marginTop:"72px" }}>
      <LeftNav />

      <div className="main-content" style={{ marginLeft: "250px"  }}>
        <TopNav />

        <div className="container-fluid ntf-outer">
          <div className="card ntf-container-card mt-3">
            <div className="card-body">

              {/* Header: title + 3-dot menu */}
              {/* Header: title + 3-dot menu */}
<div className="d-flex justify-content-between align-items-start ntf-header-row">
  <div className="d-flex align-items-center gap-2">
    <h5 className="lead-head" ><img src={leadleft} className="me-2" alt="back" /> Notifications</h5>
  </div>

  <div style={{ position: "relative" }}>
    <button
      className="btn btn-outline-secondary ntf-more-top"
      title="More"
      type="button"
      onClick={handleToggleMenu}
    >
      {ellipsewedadmin && <img src={ellipsewedadmin} alt="more" className="ntf-3dot" />}
    </button>

    {showMarkAll && (
      <button
        className="btn btn-sm ntf-markall-btn"
        onClick={handleMarkAllRead}
        type="button"
        style={{
          position: "absolute",
          top: "100%",
          right: 0,
          marginTop: "4px",
          background: "#fff",
          border: "1px solid #ccc",
          zIndex: 10,
          whiteSpace: "nowrap",
        }}
      >
        Mark All Read
      </button>
    )}
  </div>
</div>


              {/* Hero / Contact support */}
              

              {/* ========== TODAY group (Mark All Read appears ONLY here) ========== */}
              <div className="ntf-group mt-4 mb-4">
                <div className="d-flex justify-content-between align-items-center mb-2 ntf-group-header">
                  <strong>Today</strong>

                  {/* Mark All Read - intentionally only in Today header */}
                 
                </div>

                {/* Item 1 (dot + time) */}
                <div
      style={{
        width: "100%",
       width:"100%",
        margin: "20px auto",
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        fontFamily: "Arial, sans-serif",
        overflow: "hidden",
        border: "1px solid #e5e5e5"
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding:"10px",
          cursor: "pointer",
      
        }}
        
      >
        <img
          src={Estate}
          alt="logo"
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "30%",
            marginRight: "10px"
          }}
        />
        <div>
          <h4 style={{ margin: "0", fontSize: "16px", color: "#000" }}>
            Green Estates
          </h4>
         
        </div>
        <span
          style={{
            marginLeft: "auto",
            fontSize: "12px",
            color: "#999"
          }}
        >
          Just now
        </span>
      </div>

      {/* Body */}
      <div style={{ padding: "10px" }}>
         <p style={{ margin: "0", color: "#000000", fontSize: "16px", fontWeight:"600"}}>
            New Incentive Plan 💰
          </p>
        <p style={{ margin: "0 0 10px 0", color: "#333", fontSize: "14px" }}>
          Earn ₹5,000 extra per booking for Green Estate
        </p>

        {/* Image Banner */}
        <div
          style={{
           
            width: "100%",
            height: "260px",
            borderRadius: "10px",
            overflow: "hidden",
            display:"flex",
            justifyContent:"left",
            cursor:"pointer"
          }}
          onClick={() => navigate('/NotificationImg')}
        >
          <img
            src={Notificationimage}
            alt="Green Estate"
           
          />

          {/* Overlay Text */}
         

          {/* Contact Info */}
         
        </div>
      </div>
    </div>
  
                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={newuserweb} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">New User Registration</div>
                        <div className="ntf-item-sub">Sarah Johnson joined the platform</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">
                        <span
                          className="ntf-dot"
                          style={{ width: 8, height: 8, borderRadius: 999, background: "#FACC15", display: "inline-block", marginRight: 8 }}
                        />
                        {allRead ? "Read" : "Just now"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Item 2 (no dot) */}
                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={newsubweb} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">New Subscription</div>
                        <div className="ntf-item-sub">Via 'Premium Features Access' notification</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">{allRead ? "Read" : "3h ago"}</div>
                    </div>
                  </div>
                </div>

                {/* Item 3 (dot + time) */}
                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={subendweb} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">Subscription Ended</div>
                        <div className="ntf-item-sub">Non-renewal: Michael Brown</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">
                        <span
                          className="ntf-dot"
                          style={{ width: 8, height: 8, borderRadius: 999, background: "#FACC15", display: "inline-block", marginRight: 8 }}
                        />
                        {allRead ? "Read" : "2h ago"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Item 4 (no dot) */}
                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={Crmactivity} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">CRM Activity</div>
                        <div className="ntf-item-sub">Support ticket resolved by Admin Team</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">{allRead ? "Read" : "7h ago"}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ========== YESTERDAY group (manually written) ========== */}
              <div className="ntf-group mb-4">
                <div className="mb-2  ntf-group-header"><strong>Yesterday</strong></div>

                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={subendweb} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">New Subscription</div>
                        <div className="ntf-item-sub">Via 'Premium Features Access' notification</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">
                        <span
                          className="ntf-dot"
                          style={{ width: 8, height: 8, borderRadius: 999, background: "#FACC15", display: "inline-block", marginRight: 8 }}
                        />
                        3h ago
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={Crmactivity} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">CRM Activity</div>
                        <div className="ntf-item-sub">Support ticket resolved by Admin Team</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">7h ago</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ========== Specific date group (manually written) ========== */}
              <div className="ntf-group mb-4">
                <div className="mb-2  ntf-group-header"><strong>13-08-25</strong></div>

                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={newuserweb} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">New User Registration</div>
                        <div className="ntf-item-sub">Sarah Johnson joined the platform</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">Just now</div>
                    </div>
                  </div>
                </div>

                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={newsubweb} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">New Subscription</div>
                        <div className="ntf-item-sub">Via 'Premium Features Access' notification</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">3h ago</div>
                    </div>
                  </div>
                </div>

                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={subendweb} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">Subscription Ended</div>
                        <div className="ntf-item-sub">Non-renewal: Michael Brown</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">5h ago</div>
                    </div>
                  </div>
                </div>

                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={Crmactivity} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">CRM Activity</div>
                        <div className="ntf-item-sub">Support ticket resolved by Admin Team</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">7h ago</div>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
