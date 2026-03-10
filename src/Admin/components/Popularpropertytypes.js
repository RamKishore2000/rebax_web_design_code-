import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/styles/Popularpropertytypes.css"; // <- ensure path matches where you save CSS

// If you have LeftNav / TopNav, keep these imports; otherwise remove them.
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";

import BookingIcon from "../assets/img/Booklead.svg";
import Searchh from "../assets/img/Searchh.svg";
import TotalVilla from "../assets/img/TotalVilla.svg";
import LeadIcon from "../assets/img/registerlead.svg";

import Villa from "../assets/img/Villa11.svg";
import Apartment from "../assets/img/Apartment11.svg";
import PlotIcon from "../assets/img/Plot11.svg";
import Commercial from "../assets/img/commercial11.svg";
import arrowleftt from "../assets/img/arrowleftt.svg"

// Define property types with icons and data
const PROPERTY_TYPES = [
  {
    id: 1,
    type: "Villa",
    icon: Villa,
    totalBookings: 80,
    searches: 80,
    totalProjects: 12,
    registeredLeads: 80,
  },
  {
    id: 2,
    type: "Apartment",
    icon: Apartment,
    totalBookings: 80,
    searches: 80,
    totalProjects: 12,
    registeredLeads: 80,
  },
  {
    id: 3,
    type: "Plot",
    icon: PlotIcon,
    totalBookings: 80,
    searches: 80,
    totalProjects: 12,
    registeredLeads: 80,
  },
  {
    id: 4,
    type: "Commercial",
    icon: Commercial,
    totalBookings: 80,
    searches: 80,
    totalProjects: 12,
    registeredLeads: 80,
  },
];

export default function PopularPropertyTypes() {
  const navigate = useNavigate();
  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  // use the property types defined above (they include icons)
  const items = useMemo(() => PROPERTY_TYPES, []);

  return (
    <div className="ppt-page d-flex">
      <LeftNav />

      <div className="ppt-content-wrap flex-grow-1">
        <TopNav />

        <div className="container-fluid">
          <div className="ppt-card card ppt-container-card mt-3">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start ppt-header-row">
                <div className="d-flex align-items-center gap-2 ppt-header-left">
                  <img src={arrowleftt} onClick={() => navigate("/webadmindashboard")} style={{cursor: "pointer"}}></img>
                  <h2 className="ppt-page-title mb-0">Popular Property Types</h2>
                </div>

                <div className="d-flex gap-2 align-items-end ppt-filters">
                  <div className="d-flex flex-column">
                    <label className="ppt-label">City</label>
                    <select className="form-select form-select-sm ppt-select" value={city} onChange={e=>setCity(e.target.value)}>
                      <option value="">Select City</option>
                      <option>Hyderabad</option>
                      <option>Bengaluru</option>
                      <option>Chennai</option>
                      <option>Mumbai</option>
                    </select>
                  </div>

                  <div className="d-flex flex-column">
                    <label className="ppt-label">State</label>
                    <select className="form-select form-select-sm ppt-select" value={state} onChange={e=>setState(e.target.value)}>
                      <option value="">Select State</option>
                      <option>Telangana</option>
                      <option>Karnataka</option>
                      <option>Tamil Nadu</option>
                      <option>Maharashtra</option>
                    </select>
                  </div>

                  <button className="btn btn-primary ppt-apply-btn">Apply</button>
                </div>
              </div>

              {/* grid: two columns */}
              <div className="ppt-grid mt-3">
                {items.map((it) => (
                  <div key={it.id} className="ppt-item-card card">
                    <div className="card-body ppt-item-body">
                      <div className="d-flex">
                        {/* <div className="ppt-rank">{it.id}</div> */}

                        <div className="ppt-main flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start">
                            <div className="ppt-title d-flex align-items-center">
                              <span className="ppt-type">{it.id} Property Type :</span>
                              <span className="ppt-type-name ms-1">{it.type}</span>
                              {/* show icon imported from assets */}
                              <img src={it.icon} alt={it.type} className="ppt-type-icon ms-2" />
                            </div>
                          </div>

                          <div className="ppt-borderline"></div>

                          {/* 2x2 stats grid */}
                          <ul className="ppt-meta-grid list-unstyled mb-0">
                            <li className="ppt-meta-cell">
                              <div className="ppt-meta-left">
                                <img src={BookingIcon} alt="Bookings" className="ppt-meta-icon" />
                                <span className="ppt-meta-text">Total Bookings:</span>
                              </div>
                              <div className="ppt-meta-right">
                                <span className="ppt-meta-value">{it.totalBookings}</span>
                              </div>
                            </li>

                            <li className="ppt-meta-cell">
                              <div className="ppt-meta-left">
                                <img src={Searchh} alt="Searches" className="ppt-meta-icon" />
                                <span className="ppt-meta-text">Searches:</span>
                              </div>
                              <div className="ppt-meta-right">
                                <span className="ppt-meta-value">{it.searches}</span>
                              </div>
                            </li>

                            <li className="ppt-meta-cell">
                              <div className="ppt-meta-left">
                                <img src={TotalVilla} alt="Projects" className="ppt-meta-icon" />
                                <span className="ppt-meta-text">Total {it.type} Projects:</span>
                              </div>
                              <div className="ppt-meta-right">
                                <span className="ppt-meta-value">{it.totalProjects}</span>
                              </div>
                            </li>

                            <li className="ppt-meta-cell">
                              <div className="ppt-meta-left">
                                <img src={LeadIcon} alt="Leads" className="ppt-meta-icon" />
                                <span className="ppt-meta-text">Registered Leads:</span>
                              </div>
                              <div className="ppt-meta-right">
                                <span className="ppt-meta-value">{it.registeredLeads}</span>
                              </div>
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
