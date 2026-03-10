import React, { useState, useEffect } from "react";
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";
import LeadAnalytics from "../components/Charts/LeadAnalytics";
import SourceAnalytics from "../components/Charts/SourceAnalytics";
import "../assets/styles/dashboard.css";

// Images
import totalleads from "../assets/img/totalleads.svg";
import sitevisit from "../assets/img/sitevisit.svg";
import invoicesent from "../assets/img/invoicesent.svg";
import bookinglead from "../assets/img/bookingleads.svg";
import activeleads from "../assets/img/activeleads.svg";
import prospectleads from "../assets/img/prospectleads.svg";
import export1 from "../assets/img/export.svg";
import filter1 from "../assets/img/filter1.svg";
import calendar from "../assets/img/calendar.svg";

export default function Dashboard() {
  const [selectedTab, setSelectedTab] = useState("year");
  const [showFilterModal, setShowFilterModal] = useState(false);

  const [stats, setStats] = useState({
    totalLeads: 186,
    activeLeads: 173,
    prospectLeads: 126,
    bookedLeads: 112,
    invoiceSent: 121,
    siteVisit: 146,
  });

  const [leadAnalytics, setLeadAnalytics] = useState([]);
  const [sourceAnalytics, setSourceAnalytics] = useState([]);

  // Filter modal states
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [openPicker, setOpenPicker] = useState(null); // "start" | "end"

  const [selectedCityManager, setSelectedCityManager] = useState("");
  const [selectedManager, setSelectedManager] = useState("");
  const [selectedSubUser, setSelectedSubUser] = useState("");

  const cityManagers = ["John Smith", "Sarah Johnson", "Michael Brown", "Lisa Davis"];
  const managers = ["David Miller", "Jennifer Garcia", "Christopher Martinez"];
  const subUsers = ["Emily Clark", "Kevin Lewis", "Rachel White"];

  useEffect(() => {
    const fullLeadData = [
      { month: "Jan", active: 40, prospect: 20, booked: 10, invoice: 15, site: 25 },
      { month: "Feb", active: 35, prospect: 18, booked: 12, invoice: 20, site: 22 },
      { month: "Mar", active: 30, prospect: 25, booked: 15, invoice: 18, site: 20 },
      { month: "Apr", active: 50, prospect: 30, booked: 20, invoice: 25, site: 30 },
    ];

    const fullSourceData = [
      { month: "Jan", acres: 20, magic: 30, google: 15, facebook: 25, housing: 10 },
      { month: "Feb", acres: 25, magic: 28, google: 20, facebook: 18, housing: 15 },
      { month: "Mar", acres: 22, magic: 26, google: 18, facebook: 20, housing: 12 },
      { month: "Apr", acres: 30, magic: 40, google: 25, facebook: 28, housing: 18 },
    ];

    if (selectedTab === "year") {
      setLeadAnalytics(fullLeadData);
      setSourceAnalytics(fullSourceData);
    } else if (selectedTab === "month") {
      setLeadAnalytics([fullLeadData[3]]);
      setSourceAnalytics([fullSourceData[3]]);
    } else if (selectedTab === "previous") {
      setLeadAnalytics([fullLeadData[2]]);
      setSourceAnalytics([fullSourceData[2]]);
    }
  }, [selectedTab]);

  // ✅ Config for stat cards
  const statConfig = [
    { label: "Total Leads", key: "totalLeads", img: totalleads },
    { label: "Active Leads", key: "activeLeads", img: activeleads },
    { label: "Prospect Leads", key: "prospectLeads", img: prospectleads },
    { label: "Booked Leads", key: "bookedLeads", img: bookinglead },
    { label: "Invoice Sent", key: "invoiceSent", img: invoicesent },
    { label: "Site Visit Done", key: "siteVisit", img: sitevisit },
  ];

  const handleClearFilters = () => {
    setStartDate(null);
    setEndDate(null);
    setSelectedCityManager("");
    setSelectedManager("");
    setSelectedSubUser("");
  };

  // ✅ Custom Scroll Picker component
  const ScrollDatePicker = ({ onSave, onCancel }) => {
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const years = Array.from({ length: 20 }, (_, i) => 2020 + i);

    const [selected, setSelected] = useState({ day: 2, month: "Feb", year: 2021 });

    const handleScroll = (e, type) => {
      const index = Math.round(e.target.scrollTop / 40);
      if (type === "day") setSelected({ ...selected, day: days[index] });
      if (type === "month") setSelected({ ...selected, month: months[index] });
      if (type === "year") setSelected({ ...selected, year: years[index] });
    };

    return (
      <div className="custom-scroll-picker-overlay">
        <div className="custom-scroll-picker">
          <div className="picker-columns">
            <div className="picker-highlight" />
            {/* Days */}
            <div className="scroll-column" onScroll={(e) => handleScroll(e, "day")}>
              {days.map((d) => (
                <div key={d} className={d === selected.day ? "active" : ""}>
                  {String(d).padStart(2, "0")}
                </div>
              ))}
            </div>
            {/* Months */}
            <div className="scroll-column" onScroll={(e) => handleScroll(e, "month")}>
              {months.map((m) => (
                <div key={m} className={m === selected.month ? "active" : ""}>
                  {m}
                </div>
              ))}
            </div>
            {/* Years */}
            <div className="scroll-column" onScroll={(e) => handleScroll(e, "year")}>
              {years.map((y) => (
                <div key={y} className={y === selected.year ? "active" : ""}>
                  {y}
                </div>
              ))}
            </div>
          </div>
          <div className="picker-actions">
            <button onClick={onCancel}>Cancel</button>
            <button onClick={() => onSave(selected)}>Save</button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="d-flex">
      <LeftNav />
      <div className="main-content flex-grow-1">
        <TopNav />

        <div className="dashboard mt-2">
          <div className="dashboard-text px-3 mb-4">Dashboard</div>

          {/* Tabs + Buttons */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="tabs-container mt-2">
              <button
                className={`tab-btn ${selectedTab === "month" ? "active" : ""}`}
                onClick={() => setSelectedTab("month")}
              >
                This Month
              </button>
              <button
                className={`tab-btn ${selectedTab === "previous" ? "active" : ""}`}
                onClick={() => setSelectedTab("previous")}
              >
                Previous Month
              </button>
              <button
                className={`tab-btn ${selectedTab === "year" ? "active" : ""}`}
                onClick={() => setSelectedTab("year")}
              >
                This Year
              </button>
            </div>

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

          {/* ✅ Dynamic Stat Cards */}
          <div className="row g-4 mb-4">
            {statConfig.map((stat) => (
              <div key={stat.key} className="col-lg-4 col-md-6 col-12">
                <div className="card stat-card">
                  <div className="card-body d-flex flex-column justify-content-between h-100">
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="lead-label">{stat.label}</div>
                      <img src={stat.img} alt={stat.label} width="44" />
                    </div>
                    <div className="stats-value">{stats[stat.key]}</div>
                    <div className="stats-small">vs previous month</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <LeadAnalytics data={leadAnalytics} />
          <SourceAnalytics data={sourceAnalytics} />
        </div>
      </div>

      {/* ✅ Custom Filter Modal */}
      {showFilterModal && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content custom-modal">
              <div className="modal-header border-0">
                <h5 className="modal-title">Filters</h5>
                <button
                  type="button"
                  className="btn-close ms-auto"
                  onClick={() => setShowFilterModal(false)}
                ></button>
              </div>

              <div className="modal-body">
                {/* Date Range */}
                <h6 className="mb-3">Filter by Date</h6>
                <div className="row mb-4">
                  <div className="col">
                    <div
                      className="date-input-wrapper"
                      onClick={() => setOpenPicker("start")}
                    >
                      <input
                        readOnly
                        className="form-control datepicker-input"
                        value={startDate || "Select Start Date"}
                      />
                      <img src={calendar} alt="calendar" className="calendar-icon" />
                    </div>
                  </div>
                  <div className="col">
                    <div
                      className="date-input-wrapper"
                      onClick={() => setOpenPicker("end")}
                    >
                      <input
                        readOnly
                        className="form-control datepicker-input"
                        value={endDate || "Select End Date"}
                      />
                      <img src={calendar} alt="calendar" className="calendar-icon" />
                    </div>
                  </div>
                </div>

                {/* Users */}
                <h6 className="mb-3">Filter by Users</h6>
                <div className="mb-3">
                  <select
                    className="form-select"
                    value={selectedCityManager}
                    onChange={(e) => setSelectedCityManager(e.target.value)}
                  >
                    <option value="">Select City Manager</option>
                    {cityManagers.map((cm, i) => (
                      <option key={i} value={cm}>
                        {cm}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <select
                    className="form-select"
                    value={selectedManager}
                    onChange={(e) => setSelectedManager(e.target.value)}
                  >
                    <option value="">Select Manager</option>
                    {managers.map((m, i) => (
                      <option key={i} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <select
                    className="form-select"
                    value={selectedSubUser}
                    onChange={(e) => setSelectedSubUser(e.target.value)}
                  >
                    <option value="">Select Sub User</option>
                    {subUsers.map((s, i) => (
                      <option key={i} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="modal-footer border-0">
                <button className="btn clear-btn" onClick={handleClearFilters}>
                  Clear Filters
                </button>
                <button
                  className="btn apply-btn"
                  onClick={() => setShowFilterModal(false)}
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ✅ Scroll Picker */}
      {openPicker && (
        <ScrollDatePicker
          onCancel={() => setOpenPicker(null)}
          onSave={(val) => {
            const formatted = `${val.day}-${val.month}-${val.year}`;
            if (openPicker === "start") setStartDate(formatted);
            else setEndDate(formatted);
            setOpenPicker(null);
          }}
        />
      )}
    </div>
  );
}
