import React, { useState, useRef, useMemo, useEffect } from "react";
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";
import { Modal, Form } from "react-bootstrap";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import "../assets/styles/RegistrationLead.css";
import "../assets/styles/dashboard.css"; // ✅ use same styles

// ✅ Images
import leadleft from "../assets/img/lead-left.svg";
import filterIcon from "../assets/img/filter1.svg";
import close from "../assets/img/close-square.svg";
import calendar from "../assets/img/calendar.svg";
import down from "../assets/img/down.svg";
import up from "../assets/img/up.svg";

const RegistrationLead = () => {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  // Dashboard-style picker states
  const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0, width: 0 });
  const [filters, setFilters] = useState({ startDate: "", endDate: "" });
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [currentDateType, setCurrentDateType] = useState("");
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(0);
  const [selectedYearIdx, setSelectedYearIdx] = useState(0);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  // Date picker arrays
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

  const handleClearFilters = () => setFilters({ startDate: "", endDate: "" });

  return (
     <div className="d-flex">
             <LeftNav />
             <div className="main-content flex-grow-1">
               <TopNav />
                <div className="p-3">
           <div className="pages-card">
        <div className="registrationlead-container">
          <div className="registrationlead-header">
            <h5 className="registrationlead-title">
              <img
                src={leadleft}
                className="registrationlead-backicon"
                alt="back"
                onClick={() => navigate(-1)}
              />
              Registration Lead
            </h5>

            <div className="d-flex justify-content-end align-items-center">
              <div className="d-flex gap-4 align-items-center">
                <div className="total-leads-crm">
                  Total Leads : <span className="total-leads-crm-value">25</span>
                </div>

                <button
                  className="filter-btn-crm d-flex align-items-center gap-2 px-3 rounded-3"
                  onClick={() => setShowModal(true)}
                >
                  <img src={filterIcon} alt="filter" width="18" />
                  <span className="crm-filter-btn">Filters</span>
                </button>
              </div>
            </div>
          </div>

          {/* Example cards */}
          {[...Array(3)].map((_, i) => (
            <div className="registrationlead-card" key={i}>
              <div className="registrationlead-cardleft">
                <h4>John Smith</h4>
                <p>+91 9876543210</p>
                <p>Project : Urban Heights</p>
                <p>Builder : Metro Developers</p>
                <p>Registered Date & Time : May 5, 2025 2:00 AM</p>
              </div>
              <div className="registrationlead-cardstatus">
                <span style={{ background: "#e6f9ec", color: "#28a745" }}>Active</span>
              </div>
            </div>
          ))}

          {/* 🔹 Filter Modal (Same as Dashboard) */}
          <Modal
            show={showModal}
            onHide={() => setShowModal(false)}
            centered
            dialogClassName="custom-filter-modal2"
          >
            <div className="filter-modal-content">
              <div className="filter-title mb-4">Filters</div>
              <button className="filter-close-btn" onClick={() => setShowModal(false)}>
                <img src={close} alt="close" />
              </button>

              <label className="filter-label mt-4 mb-3">Select Dates</label>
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

              <label className="filter-label mt-4 mb-3">Lead</label>
              <div className="filter-dropdown">
                <Form.Select onClick={() => toggleDropdown("lead")}>
                  <option>Select Lead</option>
                  <option>Lead 1</option>
                  <option>Lead 2</option>
                </Form.Select>
                <img
                  src={openDropdown === "lead" ? down : up}
                  alt="dropdown"
                  className="dropdown-icon"
                />
              </div>

              <label className="filter-label mt-4 mb-3">Select Agent/Agency</label>
              <div className="filter-dropdown">
                <Form.Select onClick={() => toggleDropdown("agent")}>
                  <option>Select Builder</option>
                  <option>Builder 1</option>
                  <option>Builder 2</option>
                </Form.Select>
                <img
                  src={openDropdown === "agent" ? down : up}
                  alt="dropdown"
                  className="dropdown-icon"
                />
              </div>

              <label className="filter-label mt-4 mb-3">Marked As</label>
              <div className="filter-dropdown">
                <Form.Select onClick={() => toggleDropdown("marked")}>
                  <option>Select Marked Leads</option>
                  <option>Active</option>
                  <option>Dead</option>
                  <option>Booked</option>
                </Form.Select>
                <img
                  src={openDropdown === "marked" ? down : up}
                  alt="dropdown"
                  className="dropdown-icon"
                />
              </div>

              <label className="filter-label mt-4 mb-3">Project</label>
              <div className="filter-dropdown">
                <Form.Select onClick={() => toggleDropdown("project")}>
                  <option>Select Project</option>
                  <option>Urban Heights</option>
                  <option>Metro City</option>
                </Form.Select>
                <img
                  src={openDropdown === "project" ? down : up}
                  alt="dropdown"
                  className="dropdown-icon"
                />
              </div>

              <div className="filter-footer">
                <button className="btn-clear2" onClick={handleClearFilters}>
                  Reset
                </button>
                <button className="btn-apply2" onClick={() => setShowModal(false)}>
                  Apply
                </button>
              </div>

              {isDatePickerVisible &&
                createPortal(
                  <>
                    <div
                      className="datepicker-fullscreen"
                      onClick={() => setIsDatePickerVisible(false)}
                    ></div>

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

                        <div
                          className="datepicker-col"
                          ref={dayRef}
                          onScroll={() => handleScroll(dayRef, setSelectedDayIdx, days.length)}
                        >
                          <div className="datepicker-item spacer"></div>
                          {days.map((d, i) => (
                            <div
                              key={i}
                              className={`datepicker-item ${i === selectedDayIdx ? "selected" : ""}`}
                            >
                              {d}
                            </div>
                          ))}
                          <div className="datepicker-item spacer"></div>
                        </div>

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
                              className={`datepicker-item ${i === selectedMonthIdx ? "selected" : ""}`}
                            >
                              {m}
                            </div>
                          ))}
                          <div className="datepicker-item spacer"></div>
                        </div>

                        <div
                          className="datepicker-col"
                          ref={yearRef}
                          onScroll={() => handleScroll(yearRef, setSelectedYearIdx, years.length)}
                        >
                          <div className="datepicker-item spacer"></div>
                          {years.map((y, i) => (
                            <div
                              key={i}
                              className={`datepicker-item ${i === selectedYearIdx ? "selected" : ""}`}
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
                  document.body
                )}
            </div>
          </Modal>
        </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationLead;
