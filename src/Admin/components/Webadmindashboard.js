
import React, { useState, useRef, useEffect, useMemo } from "react";
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";
import LeadAnalytics from "../components/Charts/LeadAnalytics";
import SourceAnalytics from "../components/Charts/SourceAnalytics";
import { Modal, Form, Button } from "react-bootstrap";
import "../assets/styles/Webadmindashboard.css";
import {createPortal} from "react-dom";
import "../assets/styles/dashboard.css";
import "../assets/styles/CRMFilterModal.css";

// Images
import totalleads from "../assets/img/totalleads.svg";
import sitevisit from "../assets/img/sitevisit.svg";
import invoicesent from "../assets/img/invoicesent.svg";
import bookinglead from "../assets/img/bookingleads.svg";
import activeleads from "../assets/img/activeleads.svg";
import prospectleads from "../assets/img/prospectleads.svg";
import export1 from "../assets/img/export.svg";
import filter1 from "../assets/img/filter1.svg";
import close from "../assets/img/close-square.svg";
import calendar from "../assets/img/calendar.svg";
import up from "../assets/img/up.svg";
import down from "../assets/img/down.svg"

import popularbuilder1 from "../assets/img/popularbuilder1.svg";
import popularagents1 from "../assets/img/popularagents1.svg";
import popularagencies1 from "../assets/img/popularagencies1.svg";
import popularprojects1 from "../assets/img/popularprojects1.svg";
import popularlocations1 from "../assets/img/popularlocations1.svg";
import propertytypes1 from "../assets/img/propertytypes1.svg";
import communitytypes1 from "../assets/img/communitytypes1.svg";
import propertyspecs1 from "../assets/img/propertyspecs1.svg";
import { useNavigate } from "react-router-dom";


export default function Dashboard() {

  const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0, width: 0 });
 
 
  // 📅 Custom Date Picker States
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [currentDateType, setCurrentDateType] = useState("");
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(0);
  const [selectedYearIdx, setSelectedYearIdx] = useState(0);
    const [openDropdown, setOpenDropdown] = useState(null);
    const [hiddenDatasetsSource, setHiddenDatasetsSource] = useState({});
  const [hiddenDatasetsLead, setHiddenDatasetsLead] = useState({});
 
  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };
 
 
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  const startYear = 2015;
  const endYear = new Date().getFullYear() + 20;
  const years = Array.from(
    { length: endYear - startYear + 1 },
    (_, i) => (startYear + i).toString()
  );
 
  // ✅ Function to calculate days in month with leap year
  const getDaysInMonth = (monthIdx, year) => {
    return new Date(year, monthIdx + 1, 0).getDate();
  };
 
  // ✅ Memoized days array based on selected month + year
  const days = useMemo(() => {
    const y = parseInt(years[selectedYearIdx] || new Date().getFullYear());
    const m = selectedMonthIdx >= 0 ? selectedMonthIdx : new Date().getMonth();
    const totalDays = getDaysInMonth(m, y);
 
    // clamp selected day if overflow (e.g., 31 Jan → Feb → 28)
    if (selectedDayIdx >= totalDays) {
      setSelectedDayIdx(totalDays - 1);
    }
 
    return Array.from({ length: totalDays }, (_, i) =>
      (i + 1).toString().padStart(2, "0")
    );
  }, [selectedMonthIdx, selectedYearIdx, years, selectedDayIdx]);
 
  const dayRef = useRef(null);
  const monthRef = useRef(null);
  const yearRef = useRef(null);
 
const openDatePicker = (type, e) => {
  setCurrentDateType(type);
 
  // save position of clicked element
  const rect = e.currentTarget.getBoundingClientRect();
  setPickerPosition({
    top: rect.top + window.scrollY,  // position below field
    left: rect.left + window.scrollX,
    width: rect.width
  });
 
  const savedDate = filters[type];
  let dayIdx, monthIdx, yearIdx;
 
  if (savedDate) {
    const [d, m, y] = savedDate.split(" ");
    dayIdx = parseInt(d, 10) - 1;
    monthIdx = months.indexOf(m);
    yearIdx = years.indexOf(y);
  } else {
    const today = new Date();
    const d = today.getDate().toString().padStart(2, "0");
    const m = months[today.getMonth()];
    const y = today.getFullYear().toString();
    dayIdx = parseInt(d, 10) - 1;
    monthIdx = months.indexOf(m);
    yearIdx = years.indexOf(y);
  }
 
  setSelectedDayIdx(dayIdx >= 0 ? dayIdx : 0);
  setSelectedMonthIdx(monthIdx >= 0 ? monthIdx : 0);
  setSelectedYearIdx(yearIdx >= 0 ? yearIdx : 0);
 
  setIsDatePickerVisible(true);
};
 
 
  // 📅 scroll to selected index when opening date picker
  useEffect(() => {
    if (!isDatePickerVisible) return;
 
    const scrollToIndex = (ref, index) => {
      if (!ref.current) return;
      ref.current.scrollTop = index * ITEM_HEIGHT;
    };
 
    requestAnimationFrame(() => {
      scrollToIndex(dayRef, selectedDayIdx);
      scrollToIndex(monthRef, selectedMonthIdx);
      scrollToIndex(yearRef, selectedYearIdx);
    });
  }, [isDatePickerVisible, selectedDayIdx, selectedMonthIdx, selectedYearIdx]);
 
  const handleSaveDate = () => {
    const day = days[selectedDayIdx] ?? days[0];
    const month = months[selectedMonthIdx] ?? months[0];
    const year = years[selectedYearIdx] ?? years[0];
    const picked = `${day} ${month} ${year}`;
    setFilters((prev) => ({ ...prev, [currentDateType]: picked }));
    setIsDatePickerVisible(false);
  };
 
  const ITEM_HEIGHT = 40; // must match your CSS
  let scrollTimeout = null;
 
  const handleScroll = (ref, setIndex, itemCount) => {
    if (!ref.current) return;
    const { scrollTop } = ref.current;
    const index = Math.round(scrollTop / ITEM_HEIGHT);
 
    if (index >= 0 && index < itemCount) {
      setIndex(index);
    }
 
    if (scrollTimeout) clearTimeout(scrollTimeout);
 
    scrollTimeout = setTimeout(() => {
      if (!ref.current) return;
      const snapIndex = Math.round(ref.current.scrollTop / ITEM_HEIGHT);
      const clamped = Math.max(0, Math.min(snapIndex, itemCount - 1));
 
      ref.current.scrollTo({
        top: clamped * ITEM_HEIGHT,
        behavior: "smooth",
      });
 
      setIndex(clamped);
    }, 150);
  };
 
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
  });
  const handleClearFilters = () => {
    setFilters({ startDate: "", endDate: "" });
  };
 
  // Apply filter handler
  

  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState("This Year");
  const [showFilterModal, setShowFilterModal] = useState(false);

  

  const stats = {
    "This Month": {
      totalLeads: 80,
      activeLeads: 70,
      prospectLeads: 45,
      bookedLeads: 30,
      invoiceSent: 25,
      siteVisit: 40,
    },
    "Previous Month": {
      totalLeads: 120,
      activeLeads: 100,
      prospectLeads: 65,
      bookedLeads: 50,
      invoiceSent: 48,
      siteVisit: 70,
    },
    "This Year": {
      totalLeads: 186,
      activeLeads: 173,
      prospectLeads: 126,
      bookedLeads: 112,
      invoiceSent: 121,
      siteVisit: 146,
    },
  };

  const statConfig = [
    { label: "Total Leads", key: "totalLeads", img: totalleads },
    { label: "Active Leads", key: "activeLeads", img: activeleads },
    { label: "Prospect Leads", key: "prospectLeads", img: prospectleads },
    { label: "Booked Leads", key: "bookedLeads", img: bookinglead },
    { label: "Invoice Sent", key: "invoiceSent", img: invoicesent },
    { label: "Site Visit Done", key: "siteVisit", img: sitevisit },
  ];

  // Clear filter handler
 

  // Apply filter handler
  const handleApplyFilters = () => {
    console.log("Applied Filters:", filters);
    setShowFilterModal(false);
  };

  return (
    <div className="d-flex">
      <LeftNav />
      <div className="main-content flex-grow-1">
        <TopNav />
        <div className="p-4">
        <div style={{border:"1px solid #E2E4E9",borderRadius:"10px"}} className="p-4">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4 ">
            <div className="dashboard-text px-3 mb-4">Dashboard</div>
            <div className="d-flex justify-content-center align-items-center">
              <button className="export-btn me-2">
                <img src={export1} alt="export" />
                <span className="export-text">Export</span>
              </button>
              <button
                className="export-btn me-2"
                onClick={() => setShowFilterModal(true)}
              >
                <img src={filter1} alt="filter" />
                <span className="export-text">Filters</span>
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="tabs-container mb-4">
            {["This Month", "Previous Month", "This Year"].map((tab) => (
              <button
                key={tab}
                className={`tab-btn ${selectedTab === tab ? "active" : ""}`}
                onClick={() => setSelectedTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Stat Cards */}
          <div className="row g-4 mb-4">
            {statConfig.map((stat) => (
              <div key={stat.key} className="col-lg-4 col-md-6 col-12">
                <div className="card stat-card">
                  <div className="card-body d-flex flex-column justify-content-between h-100">
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="lead-label">{stat.label}</div>
                      <img src={stat.img} alt={stat.label} width="40" />
                    </div>
                    <div className="stats-value">
                      {stats[selectedTab][stat.key]}
                    </div>
                    <div className="stats-small">vs previous month</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Revenue Card */}
          <div className="overview-card revenue-card mb-4">
            <div className="overview-header">
              <span className="overview-label">Revenue</span>
              <span className="revenue-percent">↑ 12.5%</span>
            </div>
            <div className="revenue-amount">₹12,45,780</div>
            <div className="revenue-subtitle">Total Revenue from Subscriptions</div>
          </div>

          {/* Invoices Overview Card */}
          <div className="overview-card invoices-card mb-4">
            <h3 className="invoices-title">Invoices Overview</h3>

            <div className="invoice-stats-row">
              <div className="invoice-stat-box">
                <div className="invoice-stat-value">876</div>
                <div className="invoice-stat-label">Total Invoices Raised</div>
              </div>
              <div className="invoice-stat-box">
                <div className="invoice-stat-value">199</div>
                <div className="invoice-stat-label">Invoices Fulfilled</div>
              </div>
            </div>

            <div className="fulfillment-section2">
              <div className="fulfillment-header2">
                <span className="fulfillment-label2">Fulfillment Progress</span>
                <span className="fulfillment-percentage2">40% (876 / 199)</span>
              </div>
              <div className="progress-bar-container2">
                <div className="progress-bar-fill2" style={{width: '40%'}}></div>
              </div>
            </div>

            <div className="agents-agencies-row">
              <div className="agent-box-small">
                <h4 className="agent-box-title">Agents</h4>
                <div className="agent-detail-row">
                  <span>Raised :</span>
                  <span className="agent-value">320</span>
                </div>
                <div className="agent-detail-row">
                  <span>Fulfilled :</span>
                  <span className="agent-value">289</span>
                </div>
                <div className="agent-detail-row">
                  <span>Ratio :</span>
                  <span className="agent-value">90 %</span>
                </div>
                <div className="ratio-bar purple-bar" style={{width: '90%'}}></div>
              </div>

              <div className="agent-box-small">
                <h4 className="agent-box-title">Agencies</h4>
                <div className="agent-detail-row">
                  <span>Raised :</span>
                  <span className="agent-value">320</span>
                </div>
                <div className="agent-detail-row">
                  <span>Fulfilled :</span>
                  <span className="agent-value">289</span>
                </div>
                <div className="agent-detail-row">
                  <span>Ratio :</span>
                  <span className="agent-value">70 %</span>
                </div>
                <div className="ratio-bar green-bar" style={{width: '70%'}}></div>
              </div>
            </div>
          </div>

          {/* Charts */}
          <LeadAnalytics selectedTab={selectedTab} />
          

          {/* Popular Lists Section */}
          <div className="popular-lists-section">
            <h3 className="popular-lists-title">Popular Lists</h3>

            <div className="popular-list-item" onClick={() => navigate("/PopularBuilder")} cursor="pointer" >
              <div className="popular-icon-wrapper purple-icon"  >
                <img src={popularbuilder1} alt="Popular Builders" className="popular-icon" />
              </div>
              <div className="popular-content" >
                <div className="popular-name" >Popular Builders</div>
                <div className="popular-count">25 Active Projects</div>
              </div>
              <div className="popular-arrow">›</div>
            </div>

            <div className="popular-list-item" onClick={() => navigate("/PopularAgents")}>
              <div className="popular-icon-wrapper blue-icon">
                <img src={popularagents1} alt="Popular Agents" className="popular-icon" />
              </div>
              <div className="popular-content">
                <div className="popular-name">Popular Agents</div>
                <div className="popular-count">150 Bookings</div>
              </div>
              <div className="popular-arrow">›</div>
            </div>

            <div className="popular-list-item"  onClick={() => navigate("/PopularAgencies")} >
              <div className="popular-icon-wrapper purple-icon">
                <img src={popularagencies1} alt="Popular Agencies" className="popular-icon" />
              </div>
              <div className="popular-content">
                <div className="popular-name">Popular Agencies</div>
                <div className="popular-count">45 Bookings</div>
              </div>
              <div className="popular-arrow">›</div>
            </div>

            <div className="popular-list-item"  onClick={() => navigate("/PopularProjects")}>
              <div className="popular-icon-wrapper blue-icon">
                <img src={popularprojects1} alt="Popular Projects" className="popular-icon" />
              </div>
              <div className="popular-content">
                <div className="popular-name">Popular Projects</div>
                <div className="popular-count">120 Bookings</div>
              </div>
              <div className="popular-arrow">›</div>
            </div>

            <div className="popular-list-item"  onClick={() => navigate("/PopularLocations")}>
              <div className="popular-icon-wrapper blue-icon">
                <img src={popularlocations1} alt="Popular Locations" className="popular-icon" />
              </div>
              <div className="popular-content">
                <div className="popular-name">Popular Locations</div>
                <div className="popular-count">30 Searches</div>
              </div>
              <div className="popular-arrow">›</div>
            </div>

            <div className="popular-list-item"  onClick={() => navigate("/Popularpropertytypes")}>
              <div className="popular-icon-wrapper purple-icon">
                <img src={propertytypes1} alt="Property Types" className="popular-icon" />
              </div>
              <div className="popular-content">
                <div className="popular-name">Property Types</div>
                <div className="popular-count">8 Categories</div>
              </div>
              <div className="popular-arrow">›</div>
            </div>

            <div className="popular-list-item"  onClick={() => navigate("/Popularcommunitytypes")}>
              <div className="popular-icon-wrapper purple-icon">
                <img src={communitytypes1} alt="Community Types" className="popular-icon" />
              </div>
              <div className="popular-content">
                <div className="popular-name">Community Types</div>
                <div className="popular-count">5 Types</div>
              </div>
              <div className="popular-arrow">›</div>
            </div>

            <div className="popular-list-item"onClick={() => navigate("/PopularPropertySpecs")} cursor="pointer" >
              <div className="popular-icon-wrapper blue-icon">
                <img src={propertyspecs1} alt="Property Specs" className="popular-icon" />
              </div>
              <div className="popular-content">
                <div className="popular-name">Property Specs</div>
                <div className="popular-count">12 Specifications</div>
              </div>
              <div className="popular-arrow">›</div>
            </div>

            <button className="download-full-report-btn">Download Full Report</button>
          </div>

          {/* Filter Modal */}
{/* <Modal
  show={showFilterModal}
  onHide={() => setShowFilterModal(false)}
  centered
  dialogClassName="custom-filter-modal2"
>
  <Modal.Header>
    <Modal.Title>Filters</Modal.Title>
    <button
      className="btn-custom-close"
      onClick={() => setShowFilterModal(false)}
    >
      <img src={close} alt="Close" />
    </button>
  </Modal.Header>

  <Modal.Body>
    <label className="form-label">Filter by date</label>
    <div className="d-flex gap-3">
      <Form.Control
        type="date"
        value={filters.startDate}
        onChange={(e) =>
          setFilters({ ...filters, startDate: e.target.value })
        }
      />
      <Form.Control
        type="date"
        value={filters.endDate}
        onChange={(e) =>
          setFilters({ ...filters, endDate: e.target.value })
        }
      />
    </div>
  </Modal.Body>

  <Modal.Footer>
    <Button
      variant="outline-primary"
      className="btn-clear2"
      onClick={handleClearFilters}
    >
      Clear Filters
    </Button>
    <Button
      variant="primary"
      className="btn-apply2"
      onClick={handleApplyFilters}
    >
      Apply
    </Button>
  </Modal.Footer>
</Modal> */}
   <Modal
  show={showFilterModal}
  onHide={() => setShowFilterModal(false)}
  centered
  dialogClassName="custom-filter-modal2"
>
  <div className="filter-modal-content ">
    {/* Close Button */}
   
 
    {/* Title */}
    <div className="filter-title mb-4">Filters</div>
     <button
      className="filter-close-btn"
      onClick={() => setShowFilterModal(false)}
    >
      <img src={close} alt="close" />
    </button>
 
    {/* Date Filter */}
    <label className="filter-label mt-4 mb-3">Filter by date</label>
    <div className="filter-date-row">
 <div className="filter-date-field" onClick={(e) => openDatePicker("startDate", e)}>
  <span>{filters.startDate || "Select Start Date"}</span>
  <img src={calendar} alt="calendar" className="calendar-icon" />
</div>
 
<div className="filter-date-field" onClick={(e) => openDatePicker("endDate", e)}>
  <span>{filters.endDate || "Select End Date"}</span>
  <img src={calendar} alt="calendar" className="calendar-icon" />
</div>
 
</div>
 
 
    {/* User Filters */}
    <label className="filter-label mt-4 mb-3">Filter by users</label>
    <div className="filter-dropdown">
        <Form.Select
          onClick={() => toggleDropdown("userType")}
        >
          <option>Select User Type</option>
          <option>Agent</option>
          <option>Agency</option>
          <option>Builder</option>
        </Form.Select>
        <img
          src={openDropdown === "userType" ? down : up}
          alt="dropdown"
          className="dropdown-icon"
        />
      </div>

    <div className="filter-dropdown">
        <Form.Select
          onClick={() => toggleDropdown("city")}
        >
          <option>Select City Manager</option>
          <option>City Manager 1</option>
          <option>City Manager 2</option>
        </Form.Select>
        <img
          src={openDropdown === "city" ? down : up}
          alt="dropdown"
          className="dropdown-icon"
        />
      </div>
 
  <div className="filter-dropdown">
        <Form.Select
          onClick={() => toggleDropdown("manager")}
        >
          <option>Select Manager</option>
          <option>Manager 1</option>
          <option>Manager 2</option>
        </Form.Select>
        <img
          src={openDropdown === "manager" ? down : up}
          alt="dropdown"
          className="dropdown-icon"
        />
      </div>
 
    <div className="filter-dropdown">
        <Form.Select
          onClick={() => toggleDropdown("subuser")}
        >
          <option>Select Sub-User</option>
          <option>Sub-User 1</option>
          <option>Sub-User 2</option>
        </Form.Select>
        <img
          src={openDropdown === "subuser" ? down : up}
          alt="dropdown"
          className="dropdown-icon"
        />
      </div>
<div className="filter-footer">
  <button className="btn-clear2" onClick={handleClearFilters}>
    Clear Filters
  </button>
  <button className="btn-apply2" onClick={handleApplyFilters}>
    Apply
  </button>
</div>
 
{isDatePickerVisible &&
  createPortal(
    <>
      {/* 🔹 Full-page transparent dark background */}
      <div
        className="datepicker-fullscreen"
        onClick={() => setIsDatePickerVisible(false)}
      ></div>
 
      {/* 🔹 Your existing picker — unchanged */}
      <div
        className="datepicker-overlay"
        style={{
          top: pickerPosition.top,
          left: pickerPosition.left,
          width: pickerPosition.width,
          position: "absolute",
        }}
      >
        <div className="datepicker-box">
          <div className="selection-line m-3"></div>
 
          {/* Day */}
          <div
            className="datepicker-col"
            ref={dayRef}
            onScroll={() =>
              handleScroll(dayRef, setSelectedDayIdx, days.length)
            }
          >
            <div className="datepicker-item spacer"></div>
            {days.map((d, i) => (
              <div
                key={i}
                className={`datepicker-item ${
                  i === selectedDayIdx ? "selected" : ""
                }`}
              >
                {d}
              </div>
            ))}
            <div className="datepicker-item spacer"></div>
          </div>
 
          {/* Month */}
          <div
            className="datepicker-col"
            ref={monthRef}
            onScroll={() =>
              handleScroll(monthRef, setSelectedMonthIdx, months.length)
            }
          >
            <div className="datepicker-item spacer"></div>
            {months.map((m, i) => (
              <div
                key={i}
                className={`datepicker-item ${
                  i === selectedMonthIdx ? "selected" : ""
                }`}
              >
                {m}
              </div>
            ))}
            <div className="datepicker-item spacer"></div>
          </div>
 
          {/* Year */}
          <div
            className="datepicker-col"
            ref={yearRef}
            onScroll={() =>
              handleScroll(yearRef, setSelectedYearIdx, years.length)
            }
          >
            <div className="datepicker-item spacer"></div>
            {years.map((y, i) => (
              <div
                key={i}
                className={`datepicker-item ${
                  i === selectedYearIdx ? "selected" : ""
                }`}
              >
                {y}
              </div>
            ))}
            <div className="datepicker-item spacer"></div>
          </div>
 
          <div className="datepicker-actions">
            <button
              className="cancel-btn"
              onClick={() => setIsDatePickerVisible(false)}
            >
              Cancel
            </button>
            <button className="save-btn" onClick={handleSaveDate}>
              Save
            </button>
          </div>
        </div>
      </div>
    </>,
    document.body // ✅ renders outside modal container
  )}
 
  </div>
</Modal>
 




        </div>
        </div>
      </div>
    </div>
  );
}
