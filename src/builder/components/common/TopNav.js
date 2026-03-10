import React, { useState } from "react";
import "../../assets/styles/TopNav.css";
import { ChevronDown } from "react-bootstrap-icons";
import bell from "../../assets/img/topnotification.svg";
import searchIcon from "../../assets/img/searchblack.svg";
import filterIcon from "../../assets/img/topfilter.svg";
import downarrow from "../../assets/img/downarrow.svg";
import { useNavigate } from "react-router-dom";

export default function TopNav() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  // 🔹 Whenever search changes, broadcast it globally
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    // 🔥 Dispatch a custom event for global search
    window.dispatchEvent(
      new CustomEvent("globalSearch", { detail: value })
    );
  };

  return (
    <nav className="topnav1 navbar bg-white shadow-sm px-4 d-flex justify-content-between align-items-center">
      <div className="search-box1 d-flex align-items-center ">
        <img src={searchIcon} alt="search" className="search-icon1" />
        <input
          type="search"
          className="form-control search-input1"
          placeholder="Search leads, projects, tasks..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>

      {/* Right Side */}
      <div className="d-flex align-items-center gap-3">
        {/* Notification */}
        <div
          onClick={() => {
            navigate("/builder-notification");
          }}
        >
          <img
            src={bell}
            alt="notification"
            width="48"
            height="48"
            style={{ cursor: "pointer" }}
          />
        </div>

        {/* Profile */}
        <div
          className="profile-pill d-flex align-items-center"
          onClick={() => {
            navigate("/builder-profile");
          }}
        >
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="me-2"
            width="33"
            height="33"
            style={{ borderRadius: "8px" }}
          />
          <span className="profile-names">Murali Krishna</span>
          <img src={downarrow} className="ms-2" size={20} />
        </div>
      </div>
    </nav>
  );
}
