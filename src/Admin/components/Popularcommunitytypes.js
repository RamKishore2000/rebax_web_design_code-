import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/Popularcommunitytypes.css";

// Layout components (remove if not using)
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";

import BookingIcon from "../assets/img/Booklead.svg";
import Searchh from "../assets/img/Searchh.svg";
import TotalVilla from "../assets/img/TotalVilla.svg";
import LeadIcon from "../assets/img/registerlead.svg";

import Villa from "../assets/img/Villa11.svg";
import Apartment from "../assets/img/Apartment11.svg";
import PlotIcon from "../assets/img/Plot11.svg";
import arrowleftt from "../assets/img/arrowleftt.svg"


const DATA = [
  {
    id: 1,
    name: "Gated",
    icon: Villa,
    totalBookings: 80,
    searches: 80,
    projectLeads: 12,
    registeredLeads: 80,
  },
  {
    id: 2,
    name: "Semi-Gated",
    icon: Apartment,
    totalBookings: 80,
    searches: 80,
    projectLeads: 12,
    registeredLeads: 80,
  },
  {
    id: 3,
    name: "Standalone",
    icon: PlotIcon,
    totalBookings: 80,
    searches: 80,
    projectLeads: 12,
    registeredLeads: 80,
  },
];

export default function PopularCommunityTypes() {
  const navigate = useNavigate();
  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  const items = useMemo(() => DATA, []);

  return (
    <div className="pct-page d-flex">
      <LeftNav />

      <div className="pct-content-wrap flex-grow-1">
        <TopNav />

        <div className="container-fluid">
          <div className="pct-card card pct-container-card mt-3">
            <div className="card-body">
              {/* Header */}
              <div className="d-flex justify-content-between align-items-start pct-header-row">
                <div className="d-flex align-items-center gap-2 pct-header-left">
                 <img src={arrowleftt} onClick={() => navigate("/webadmindashboard")} style={{cursor: "pointer"}}></img>
                  <h2 className="pct-page-title mb-0">Popular Community Types</h2>
                </div>

                <div className="d-flex gap-2 align-items-end pct-filters">
                  <div className="d-flex flex-column">
                    <label className="pct-label">City</label>
                    <select className="form-select form-select-sm pct-select" value={city} onChange={e => setCity(e.target.value)}>
                      <option value="">Select City</option>
                      <option>Hyderabad</option>
                      <option>Bengaluru</option>
                      <option>Chennai</option>
                    </select>
                  </div>

                  <div className="d-flex flex-column">
                    <label className="pct-label">State</label>
                    <select className="form-select form-select-sm pct-select" value={state} onChange={e => setState(e.target.value)}>
                      <option value="">Select State</option>
                      <option>Telangana</option>
                      <option>Karnataka</option>
                      <option>Tamil Nadu</option>
                    </select>
                  </div>

                  <button className="btn btn-primary pct-apply-btn">Apply</button>
                </div>
              </div>

              {/* Items grid (2 columns) */}
              <div className="pct-grid mt-3">
                {items.map(it => (
                  <div className="pct-item-card card" key={it.id}>
                    <div className="card-body pct-item-body">
                      <div className="d-flex">
                        {/* <div className="pct-rank">{it.id}</div> */}

                        <div className="pct-main flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start">
                            <div className="pct-title d-flex align-items-center">
                              <span className="pct-type">{it.id} Community Type: </span>
                              <span className="pct-type-name ms-1">{it.name}</span>
                              <img src={it.icon} alt={it.name} className="pct-type-icon ms-2" />
                            </div>
                          </div>

                          <div className="pct-borderline"></div>

                          {/* 2x2 stat grid */}
                          <ul className="pct-meta-grid list-unstyled mb-0">
                            <li className="pct-meta-cell">
                              <div className="pct-meta-left">
                                <img src={BookingIcon} alt="Bookings" className="pct-meta-icon" />
                                <span className="pct-meta-text">Total Bookings</span>
                              </div>
                              <div className="pct-meta-right">
                                <span className="pct-meta-value">{it.totalBookings}</span>
                              </div>
                            </li>

                            <li className="pct-meta-cell">
                              <div className="pct-meta-left">
                                <img src={Searchh} alt="Searches" className="pct-meta-icon" />
                                <span className="pct-meta-text">Searches</span>
                              </div>
                              <div className="pct-meta-right">
                                <span className="pct-meta-value">{it.searches}</span>
                              </div>
                            </li>

                            <li className="pct-meta-cell">
                              <div className="pct-meta-left">
                                <img src={LeadIcon} alt="Projects" className="pct-meta-icon" />
                                <span className="pct-meta-text">Register Leads</span>
                              </div>
                              <div className="pct-meta-right">
                                <span className="pct-meta-value">{it.projectLeads}</span>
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
