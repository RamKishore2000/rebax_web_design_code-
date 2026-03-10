import React from "react";
import "../../assets/styles/TopNav.css";

import bell from "../../assets/img/topnotification.svg";
import searchIcon from "../../assets/img/searchblack.svg";
import filterIcon from "../../assets/img/topfilter.svg";
import downarrow from "../../assets/img/downarrow.svg"
import { useNavigate } from "react-router-dom";

export default function TopNav() {
   const navigate = useNavigate();

  const handleClick = () => {
    // Navigate to another page, e.g., "/profile"
    navigate("/AgentProfile");
  };
  return (
     <nav className="topnav navbar bg-white shadow-sm px-4 d-flex justify-content-between align-items-center">
      {/* Search Bar */}
      <div className="search-box d-flex align-items-center justify-content-center"  >
        <img src={searchIcon} alt="search" className="search-icon1  d-flex align-items-center justify-content-center" />
        <input
          type="text"
          className="form-control search-input"
          placeholder="Search leads, projects, tasks..."
        />
       
      </div>

      {/* Right Side */}
      <div className="d-flex align-items-center gap-3">
        {/* Notification */}
        <div
       onClick={() => navigate("/Notification")} cursor="pointer">
          <img src={bell} alt="notification" width="48" height="48" />
        </div>

        {/* Profile */}
        <div className="profile-pill d-flex align-items-center"
        onClick={handleClick}>
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="me-2"
            width="33"
            height="33"
            style={{borderRadius:"8px"}}
          />
          <span className="profile-name">Murali Krishna</span>
          <img src={downarrow} className="ms-2 " size={20} />
        </div>
      </div>
    </nav>
  );
}
