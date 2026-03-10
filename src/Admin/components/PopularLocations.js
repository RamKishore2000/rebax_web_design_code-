import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/PopularLocations.css";

import LeftNav from "../components/common/LeftNav"; // keep if you have it
import TopNav from "../components/common/TopNav";   // keep if you have it


import BookingIcon from "../assets/img/Booklead.svg";
import Searchh from "../assets/img/Searchh.svg";
import  ProjectVector from "../assets/img/projectVector.svg";
import  LeadIcon from "../assets/img/registerlead.svg";
import locationadmin from "../assets/img/locationadmin.svg"
import arrowleftt from "../assets/img/arrowleftt.svg"


// Small inline icon components (no external assets required)
// const IconProject = ({className=""}) => (
//   <span className={className} aria-hidden>📁</span>
// );
// const IconSearch = ({className=""}) => (
//   <span className={className} aria-hidden>🔍</span>
// );
// const IconUsers = ({className=""}) => (
//   <span className={className} aria-hidden>👥</span>
// );
// const IconBookings = ({className=""}) => (
//   <span className={className} aria-hidden>📄</span>
// );

export default function PopularLocations() {
  const navigate = useNavigate();
  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  const locations = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, i) => ({
        id: i + 1,
        title: `${i + 1} Jubilee hills, Hyderabad`,
        totalBookings: 80,
        searches: 80,
        projectLeads: 12,
        registeredLeads: 80,
      })),
    []
  );

  return (
    <div className="ploc-page d-flex">
      <LeftNav />

      <div className="ploc-content-wrap flex-grow-1">
        <TopNav />

        <div className="container-fluid">
          <div className="ploc-card card ploc-container-card mt-3">
            <div className="card-body">
              <div className="d-flex align-items-start justify-content-between ploc-header-row">
                <div className="d-flex align-items-center gap-2 ploc-header-left">
                   <img src={arrowleftt} onClick={() => navigate("/webadmindashboard")} style={{cursor: "pointer"}}></img>
                  <h2 className="ploc-page-title mb-0">Popular Locations</h2>
                </div>

                <div className="d-flex gap-2 align-items-end ploc-filters">
                  <div className="d-flex flex-column">
                    <label className="ploc-label">City</label>
                    <select className="form-select form-select-sm ploc-select" value={city} onChange={e=>setCity(e.target.value)}>
                      <option value="">Select City</option>
                      <option>Hyderabad</option>
                      <option>Bengaluru</option>
                      <option>Chennai</option>
                      <option>Mumbai</option>
                    </select>
                  </div>

                  <div className="d-flex flex-column">
                    <label className="ploc-label">State</label>
                    <select className="form-select form-select-sm ploc-select" value={state} onChange={e=>setState(e.target.value)}>
                      <option value="">Select State</option>
                      <option>Telangana</option>
                      <option>Karnataka</option>
                      <option>Tamil Nadu</option>
                      <option>Maharashtra</option>
                    </select>
                  </div>

                  <button className="btn btn-primary ploc-apply-btn">Apply</button>
                </div>
              </div>

              {/* grid with two columns like screenshot */}
              <div className="ploc-grid mt-3">
                {locations.map((loc) => (
                  <div className="ploc-item card ploc-item-card" key={loc.id}>
                    <div className="ploc-item-body card-body">
                      <div className="d-flex align-items-start">
                        {/* <div className="ploc-rank">{loc.id}</div> */}

                        <div className="ploc-item-content flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start">
                            <div className="ploc-title-wrap">
                              <div className="ploc-location-title">{loc.title} <span className="ploc-location-pin"><img src={locationadmin} alt="Project Leads" className="ploc-meta-icon" /></span></div>
<div className="border-lineee"> </div>
                              
                            </div>
                          </div>
<ul className="ploc-meta-grid">
  <li className="ploc-meta-cell">
    <span className="ploc-meta-left">
      <img src={BookingIcon} alt="Bookings" className="ploc-meta-icon" />
      <span className="ploc-meta-text">Total Bookings:</span>
    </span>
    <span className="ploc-meta-value">{loc.totalBookings}</span>
  </li>

  <li className="ploc-meta-cell">
    <span className="ploc-meta-left">
      <img src={Searchh} alt="Searches" className="ploc-meta-icon" />
      <span className="ploc-meta-text">Searches:</span>
    </span>
    <span className="ploc-meta-value">{loc.searches}</span>
  </li>

  <li className="ploc-meta-cell">
    <span className="ploc-meta-left">
      <img src={ProjectVector} alt="Project Leads" className="ploc-meta-icon" />
      <span className="ploc-meta-text">Project Leads:</span>
    </span>
    <span className="ploc-meta-value">{loc.projectLeads}</span>
  </li>

  <li className="ploc-meta-cell">
    <span className="ploc-meta-left">
      <img src={LeadIcon} alt="Registered Leads" className="ploc-meta-icon" />
      <span className="ploc-meta-text">Registered Leads:</span>
    </span>
    <span className="ploc-meta-value">{loc.registeredLeads}</span>
  </li>
</ul>


                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
