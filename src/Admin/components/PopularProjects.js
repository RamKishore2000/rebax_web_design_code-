

import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/styles/PopularProjects.css"; // external CSS

import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";
import LocationIcon from "../assets/img/adminloc.svg"
import newlead from "../assets/img/newleads.svg"
import BookingIcon from "../assets/img/Booklead.svg";
import LeadIcon from "../assets/img/registerlead.svg";
import arrowleftt from "../assets/img/arrowleftt.svg"

// Fallback image (place one in public/assets/img/project1.jpg)
import modernimg from "../assets/img/modernbuilding.svg";

export default function PopularProjects() {
  const navigate = useNavigate();
  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  const projects = useMemo(
    () =>
      Array.from({ length: 6 }).map((_, i) => ({
        id: i + 1,
        title: i % 2 === 0 ? "HB Residences" : "Parkview Residences",
        area: "Jubilee Hills, Hyderabad",
        bookings: 110,
        leads: 16,
        registered: 11,
        img: modernimg,
      })),
    []
  );

   return (
    <div className="pb-page">
      <LeftNav />
      <div className="pb-content-wrap">
        <TopNav />

        {/* 🔹 PopularProjects content starts here */}
        <div className="pp2-page">
          {/* Header */}
          <div className="pp2-header">
            <div className="pp2-header-left">
               <img src={arrowleftt} onClick={() => navigate("/webadmindashboard")} style={{cursor: "pointer"}}></img>
              <h2 className="pp2-title">Popular Projects</h2>
            </div>

            <div className="pp2-filters">
              <div className="pp2-filter">
                <label className="pp2-label">City</label>
                <select
                  className="pp2-select"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                >
                  <option value="">Select City</option>
                  <option>Hyderabad</option>
                  <option>Bengaluru</option>
                  <option>Chennai</option>
                  <option>Mumbai</option>
                </select>
              </div>

              <div className="pp2-filter">
                <label className="pp2-label">State</label>
                <select
                  className="pp2-select"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                >
                  <option value="">Select State</option>
                  <option>Telangana</option>
                  <option>Karnataka</option>
                  <option>Tamil Nadu</option>
                  <option>Maharashtra</option>
                </select>
              </div>

              <button className="pp2-apply-btn">Apply</button>
            </div>
          </div>

          {/* Grid */}
          <div className="pp2-grid">
            {projects.map((p, idx) => (
              <div className="pp2-card" key={p.id}>
                <div className="pp2-img-wrap">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="pp2-img"
                    onError={(e) => (e.currentTarget.src = modernimg)}
                  />
                </div>
<div className="pp2-card-body">
  <h6 className="pp2-card-title">
    <span className="pp2-rank">{idx + 1}</span> {p.title}
  </h6>
<ul className="pp2-meta-grid">
  <li className="pp2-meta-cell">
    <img src={LocationIcon} alt="" className="pp2-meta-icon" />
    <span className="pp2-meta-label">{p.area}</span>
  </li>

  <li className="pp2-meta-cell">
    <img src={BookingIcon} alt="" className="pp2-meta-icon" />
    <span className="pp2-meta-label"><strong className="pp2-num">110</strong> Total Bookings</span>
  </li>

  <li className="pp2-meta-cell">
    <img src={LeadIcon} alt="" className="pp2-meta-icon" />
    <span className="pp2-meta-label"><strong className="pp2-num">11</strong> Registered Leads</span>
  </li>

  <li className="pp2-meta-cell">
    <img src={newlead} alt="" className="pp2-meta-icon" />
    <span className="pp2-meta-label"><strong className="pp2-num">16</strong> New Leads</span>
  </li>
</ul>
  
</div>


              </div>
            ))}
          </div>
        </div>
        {/* 🔹 PopularProjects content ends here */}
      </div>
    </div>
  );

}
