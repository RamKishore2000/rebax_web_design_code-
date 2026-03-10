import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/Popularpropertyspecs.css"

// Common layout
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";


import BookingIcon from "../assets/img/Booklead.svg";
import Searchh from "../assets/img/Searchh.svg";
import SFT from "../assets/img/sfticon.svg"
import  LeadIcon from "../assets/img/registerlead.svg";
import homeadmin from "../assets/img/homeadmin.svg";
import arrowleftt from "../assets/img/arrowleftt.svg"

// Property spec icons
// import HomeIcon from "../assets/img/home.svg";

const DATA = [
  {
    id: 1,
    spec: "2 BHK",
    icon: BookingIcon,
     icon1:homeadmin,
    totalBookings: 80,
    searches: 80,
    Registerleads:80,
    sftRange: "950 - 1100 SFT",
    registeredLeads: 80,
  },
  {
    id: 2,
    spec: "3 BHK",
    icon: Searchh,
    icon1:homeadmin,
    totalBookings: 80,
    searches: 80,
    Registerleads:80,
    sftRange: "950 - 1100 SFT",
    registeredLeads: 80,
  },
  {
    id: 3,
    spec: "4 BHK",
    icon: SFT,
    icon1:homeadmin,
    totalBookings: 80,
    searches: 80,
    Registerleads:80,
    sftRange: "950 - 1100 SFT",
    registeredLeads: 80,
  },
 
];

export default function PopularPropertySpecs() {
  const navigate = useNavigate();
  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  const items = useMemo(() => DATA, []);

  return (
    <div className="pps-page d-flex">
      <LeftNav />

      <div className="pps-content-wrap flex-grow-1">
        <TopNav />

        <div className="container-fluid">
          <div className="pps-card card pps-container-card mt-3">
            <div className="card-body">
              {/* Header */}
              <div className="d-flex justify-content-between align-items-start pps-header-row">
                <div className="d-flex align-items-center gap-2 pps-header-left">
                 <img src={arrowleftt} onClick={() => navigate("/webadmindashboard")} style={{cursor: "pointer"}}></img>
                  <h2 className="pps-page-title mb-0">Popular Property Specs</h2>
                </div>

                <div className="d-flex gap-2 align-items-end pps-filters">
                  <div className="d-flex flex-column">
                    <label className="pps-label">City</label>
                    <select
                      className="form-select form-select-sm pps-select"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    >
                      <option value="">Select City</option>
                      <option>Hyderabad</option>
                      <option>Bengaluru</option>
                      <option>Chennai</option>
                    </select>
                  </div>

                  <div className="d-flex flex-column">
                    <label className="pps-label">State</label>
                    <select
                      className="form-select form-select-sm pps-select"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                    >
                      <option value="">Select State</option>
                      <option>Telangana</option>
                      <option>Karnataka</option>
                      <option>Tamil Nadu</option>
                    </select>
                  </div>

                  <button className="btn btn-primary pps-apply-btn">Apply</button>
                </div>
              </div>

              {/* Cards grid */}
              <div className="pps-grid mt-3">
                {items.map((it) => (
                  <div className="pps-item-card card" key={it.id}>
                    <div className="card-body pps-item-body">
                      <div className="d-flex">
                       

                        <div className="pps-main flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start">
                            <div className="pps-title d-flex align-items-center">
                              <span className="pps-type"> {it.id}. Property Spec:</span>
                              <span className="pps-type-name ms-1">{it.spec}</span>
                              <img
                                src={it.icon1}
                                alt={it.spec}
                                className="pps-type-icon ms-2"
                              />
                            </div>
                          </div>

                          <div className="pps-borderline"></div>

                          {/* 2x2 grid */}
                          <ul className="pps-meta-grid list-unstyled mb-0">
                            <li className="pps-meta-cell">
                              <div className="pps-meta-left">
                                <img src={BookingIcon} alt="Bookings" className="pps-meta-icon" />
                                <span className="pps-meta-text">Total Bookings</span>
                              </div>
                              <div className="pps-meta-right">
                                <span className="pps-meta-value">{it.totalBookings}</span>
                              </div>
                            </li>

                            <li className="pps-meta-cell">
                              <div className="pps-meta-left">
                                <img src={Searchh} alt="Searches" className="pps-meta-icon" />
                                <span className="pps-meta-text">Searches</span>
                              </div>
                              <div className="pps-meta-right">
                                <span className="pps-meta-value">{it.searches}</span>
                              </div>
                            </li>

                            <li className="pps-meta-cell">
                              <div className="pps-meta-left">
                                <img src={SFT} alt="Range" className="pps-meta-icon" />
                                <span className="pps-meta-text">SFT Range</span>
                              </div>
                              <div className="pps-meta-right">
                                <span className="pps-meta-value ">{it.sftRange}</span>
                              </div>
                            </li>
                            <li className="pps-meta-cell">
                              <div className="pps-meta-left">
                                <img src={LeadIcon} alt="Range" className="pps-meta-icon" />
                                <span className="pps-meta-text">registeredLeads</span>
                              </div>
                              <div className="pps-meta-right">
                                <span className="pps-meta-value">{it.Registerleads}</span>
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
