// src/components/Reports.js
import React, { useState, useRef, useMemo, useEffect } from "react";
import "../assets/styles/PushNotification.css";
import { Modal, Form } from "react-bootstrap";
import { createPortal } from "react-dom";
// Full view icons
import fullpush from "../assets/img/fullpush.svg";
import fullpushclicked from "../assets/img/fullpushclicked.svg";
import fullpushcredict from "../assets/img/fullpushcredit.svg";
import fullpushdeliver from "../assets/img/fullpushdelivered.svg";
import fullpushopened from "../assets/img/fullpushopened.svg";
import fullpushsubscription from "../assets/img/fullpushsubscription.svg";

// Breakdown icons
import push from "../assets/img/push.svg";
import pushclicked from "../assets/img/pushclicked.svg";
import pushcredict from "../assets/img/pushcredit.svg";
import pushdeliver from "../assets/img/pushdelivered.svg";
import pushopen from "../assets/img/pushopened.svg";
import pushsubscription from "../assets/img/pushsubscription.svg";
import reportclock from "../assets/img/report-clock.svg";
import up from "../assets/img/up.svg";
import down from "../assets/img/down.svg";
import close from "../assets/img/close-square.svg";
import calendar from "../assets/img/calendar.svg";
import filter1 from "../assets/img/filter1.svg"
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";

const PushNotificationReports = () => {
  const [activeFilter, setActiveFilter] = useState("This Year");
  const [openIndex, setOpenIndex] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // ✅ Dashboard-style calendar + dropdown states
  const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0, width: 0 });
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    reportType: "Agency",
    successRate: "",
  });
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [currentDateType, setCurrentDateType] = useState("");
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(0);
  const [selectedYearIdx, setSelectedYearIdx] = useState(0);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const startYear = 2015;
  const endYear = new Date().getFullYear() + 20;
  const years = Array.from({ length: endYear - startYear + 1 }, (_, i) => (startYear + i).toString());

  const getDaysInMonth = (monthIdx, year) => new Date(year, monthIdx + 1, 0).getDate();

  const days = useMemo(() => {
    const y = parseInt(years[selectedYearIdx] || new Date().getFullYear());
    const m = selectedMonthIdx >= 0 ? selectedMonthIdx : new Date().getMonth();
    const totalDays = getDaysInMonth(m, y);
    if (selectedDayIdx >= totalDays) setSelectedDayIdx(totalDays - 1);
    return Array.from({ length: totalDays }, (_, i) => (i + 1).toString().padStart(2, "0"));
  }, [selectedMonthIdx, selectedYearIdx, years, selectedDayIdx]);

  const dayRef = useRef(null);
  const monthRef = useRef(null);
  const yearRef = useRef(null);

  const openDatePicker = (type, e) => {
    setCurrentDateType(type);
    const rect = e.currentTarget.getBoundingClientRect();
    setPickerPosition({
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX,
      width: rect.width,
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
      dayIdx = today.getDate() - 1;
      monthIdx = today.getMonth();
      yearIdx = years.indexOf(today.getFullYear().toString());
    }

    setSelectedDayIdx(dayIdx >= 0 ? dayIdx : 0);
    setSelectedMonthIdx(monthIdx >= 0 ? monthIdx : 0);
    setSelectedYearIdx(yearIdx >= 0 ? yearIdx : 0);
    setIsDatePickerVisible(true);
  };

  useEffect(() => {
    if (!isDatePickerVisible) return;
    const ITEM_HEIGHT = 40;
    const scrollTo = (ref, index) => {
      if (!ref.current) return;
      ref.current.scrollTop = index * ITEM_HEIGHT;
    };
    requestAnimationFrame(() => {
      scrollTo(dayRef, selectedDayIdx);
      scrollTo(monthRef, selectedMonthIdx);
      scrollTo(yearRef, selectedYearIdx);
    });
  }, [isDatePickerVisible, selectedDayIdx, selectedMonthIdx, selectedYearIdx]);

  const handleScroll = (ref, setIndex, itemCount) => {
    if (!ref.current) return;
    const ITEM_HEIGHT = 40;
    const { scrollTop } = ref.current;
    const index = Math.round(scrollTop / ITEM_HEIGHT);
    if (index >= 0 && index < itemCount) setIndex(index);
  };

  const handleSaveDate = () => {
    const day = days[selectedDayIdx];
    const month = months[selectedMonthIdx];
    const year = years[selectedYearIdx];
    setFilters((prev) => ({ ...prev, [currentDateType]: `${day} ${month} ${year}` }));
    setIsDatePickerVisible(false);
  };

  const handleClearFilters = () => setFilters({ startDate: "", endDate: "", reportType: "", successRate: "" });

  // 🔹 Stats + Breakdown (original content)
  const stats = [
    { label: "No of Push", value: 423, icon: fullpush },
    { label: "Credits Used", value: 1245, icon: fullpushcredict },
    { label: "Total Delivered", value: 219, icon: fullpushdeliver },
    { label: "Total Opened", value: 754, icon: fullpushopened },
    { label: "Total Clicked", value: 672, icon: fullpushclicked },
    { label: "Total Subscriptions", value: 1234, icon: fullpushsubscription },
  ];

  const breakdown = [
    {
      title: "Agent",
      notification: "Project Launch Notification",
      sentTo: "All Subscribed Agents",
      successRate: "8.7%",
      date: "12/06/2025, 11:25am",
      details: [
        { label: "Push Sent", value: 245, icon: push },
        { label: "Credits Used", value: 232, icon: pushcredict },
        { label: "Delivered", value: 2335, icon: pushdeliver },
        { label: "Opened", value: 3445, icon: pushopen },
        { label: "Clicked", value: 24445, icon: pushclicked },
        { label: "Registrations", value: 24445, icon: pushsubscription },
      ],
    },
  ];

  return (
    <div className="reports-section">
      {/* Filters header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="time-tab-group">
          {["This Month", "Previous Month", "This Year"].map((tab) => (
            <button
              key={tab}
              className={`time-tab ${activeFilter === tab ? "active" : ""}`}
              onClick={() => setActiveFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <button className="btn-filter-report" onClick={() => setShowModal(true)}>
          <img src={filter1} alt="filter" />
          <span className="btn-filter-reporttext">Filters</span>
        </button>
      </div>

      {/* Stats */}
      <div className="row g-3 mb-4">
        {stats.map((s, idx) => (
          <div className="col-md-4 col-12" key={idx}>
            <div className="stats-card d-flex justify-content-between">
              <div>
                <h5 className="report-push-card">{s.value}</h5>
                <p className="report-push-cardvalue mt-3">{s.label}</p>
              </div>
              <div className="stats-icon-wrapper">
                <img src={s.icon} width={44} height={44} alt={s.label} className="stats-icon" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Breakdown */}
      <div className="reports-breakdown">
        <h6 className="mb-4 mt-4 push-report-breakdown">
          Reports Breakdown ({activeFilter})
        </h6>
        {breakdown.map((b, idx) => (
          <div
            className={`report-card mb-3 ${openIndex === idx ? "open" : ""}`}
            key={idx}
          >
           
            {/* Whole header clickable */}
            <div
              className="report-header"
              onClick={() =>
                setOpenIndex(openIndex === idx ? null : idx)
              }
              style={{ cursor: "pointer" }}
            >
              {/* Title & Dropdown */}
              <div className="d-flex justify-content-between align-items-center">
                <h6 className="report-push-title">{b.title}</h6>
                <img
                  src={openIndex === idx ? down : up}
                  width={34}
                  height={34}
                  alt="toggle"
                  className="report-toggle"
                />
              </div>

              {/* Notification info */}
              <p className="mb-1">
                <span className="report-push-notifytitle">
                  Notification Title:
                </span>{" "}
                <span className="report-push-notifyvalue">{b.notification}</span>
                <br />
                <span className="report-push-notifytitle">Sent To:</span>{" "}
                <span className="report-push-notifyvalue">{b.sentTo}</span>
                <br />
              </p>

              {/* Success rate & Date */}
              <div className="d-flex justify-content-between align-items-center">
                <span className="success-text">
                  <span className="report-push-notifytitle">Success Rate:</span>{" "}
                  <span className="report-push-notifyrate">{b.successRate}</span>
                </span>
                <small className="d-flex align-items-center text-muted">
                  <img
                    src={reportclock}
                    width={11}
                    height={11}
                    className="me-1"
                    alt="clock"
                  />
                  {b.date}
                </small>
              </div>
            </div>

            {/* Expanded Details */}
           {openIndex === idx && (
            <div className="mt-4">
  <div  style={{marginTop:"20px"}}>
    <hr/>
    <div className="report-details  row" style={{marginTop:"40px"}}>
    {b.details.map((d, i) => (
      <div key={i} className="col-md-4 col-12 mb-3">
        <div className="d-flex align-items-center justify-content-center">
          <img
            src={d.icon}
            alt={d.label}
            className="me-2 breakdown-icon"
          />
          <span>
            {d.label}: <strong>{d.value}</strong>
          </span>
        </div>
      </div>
    ))}
    </div>
  </div>
  </div>
)}

          </div>
        ))}
      </div>

      {/* ✅ Filter Modal (Dashboard Style) */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered dialogClassName="custom-filter-modal2">
        <div className="filter-modal-content">
          <div className="filter-title mb-4">Filter Reports</div>
          <button className="filter-close-btn" onClick={() => setShowModal(false)}>
            <img src={close} alt="close" />
          </button>

          {/* Date Range */}
          <label className="filter-label mt-3 mb-3">Date Range</label>
          <div className="filter-date-row">
            <div className="filter-date-field" onClick={(e) => openDatePicker("startDate", e)}>
              <span>{filters.startDate || "From"}</span>
              <img src={calendar} alt="calendar" className="calendar-icon" />
            </div>
            <div className="filter-date-field" onClick={(e) => openDatePicker("endDate", e)}>
              <span>{filters.endDate || "To"}</span>
              <img src={calendar} alt="calendar" className="calendar-icon" />
            </div>
          </div>

          {/* Report Type */}
          <label className="filter-label mt-4 mb-3">Report Type</label>
<div className="filter-checkbox-group">
  {["Agent", "Agency", "Builder"].map((type) => (
    <div key={type} className="filter-checkbox">
      <input
        type="checkbox"
        className="custom-checkbox"
        checked={filters.reportType === type}
        onChange={() => setFilters((prev) => ({ ...prev, reportType: type }))}
      />
      <label className="push-notify-report">{type}</label>
    </div>
  ))}
</div>


          {/* Success Rate */}
          <label className="filter-label mt-4 mb-3">Success Rate</label>
          <div className="filter-dropdown">
            <Form.Select onClick={() => toggleDropdown("successRate")}>
              <option>Select Success rate range</option>
              <option>0% - 25%</option>
              <option>25% - 50%</option>
              <option>50% - 75%</option>
              <option>75% - 100%</option>
            </Form.Select>
            <img src={openDropdown === "successRate" ? up : down} alt="dropdown" className="dropdown-icon" />
          </div>

          <div className="filter-footer">
            <button className="btn-clear2" onClick={handleClearFilters}>
              Clear Filters
            </button>
            <button className="btn-apply2" onClick={() => setShowModal(false)}>
              Apply
            </button>
          </div>

          {/* ✅ Custom Date Picker Portal */}
          {isDatePickerVisible &&
            createPortal(
              <>
                <div className="datepicker-fullscreen" onClick={() => setIsDatePickerVisible(false)}></div>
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
                    <div className="datepicker-col" ref={dayRef} onScroll={() => handleScroll(dayRef, setSelectedDayIdx, days.length)}>
                      <div className="datepicker-item spacer"></div>
                      {days.map((d, i) => (
                        <div key={i} className={`datepicker-item ${i === selectedDayIdx ? "selected" : ""}`}>
                          {d}
                        </div>
                      ))}
                      <div className="datepicker-item spacer"></div>
                    </div>

                    {/* Month */}
                    <div className="datepicker-col" ref={monthRef} onScroll={() => handleScroll(monthRef, setSelectedMonthIdx, months.length)}>
                      <div className="datepicker-item spacer"></div>
                      {months.map((m, i) => (
                        <div key={i} className={`datepicker-item ${i === selectedMonthIdx ? "selected" : ""}`}>
                          {m}
                        </div>
                      ))}
                      <div className="datepicker-item spacer"></div>
                    </div>

                    {/* Year */}
                    <div className="datepicker-col" ref={yearRef} onScroll={() => handleScroll(yearRef, setSelectedYearIdx, years.length)}>
                      <div className="datepicker-item spacer"></div>
                      {years.map((y, i) => (
                        <div key={i} className={`datepicker-item ${i === selectedYearIdx ? "selected" : ""}`}>
                          {y}
                        </div>
                      ))}
                      <div className="datepicker-item spacer"></div>
                    </div>

                    <div className="datepicker-actions">
                      <button className="cancel-btn" onClick={() => setIsDatePickerVisible(false)}>
                        Cancel
                      </button>
                      <button className="save-btn" onClick={handleSaveDate}>
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              </>,
              document.body
            )}
        </div>
      </Modal>
    </div>
  );
};
export default PushNotificationReports;
