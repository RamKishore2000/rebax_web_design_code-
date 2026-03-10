import React, { useState, useRef, useEffect, useMemo } from "react";
import "../assets/styles/CRMFilterModal.css";
import { Modal, Form } from "react-bootstrap";
import { createPortal } from "react-dom";
import close from "../assets/img/close-square.svg";
import calendar from "../assets/img/calendar.svg";
import downloadIcon from "../assets/img/downloadleads.svg";
import importIcon from "../assets/img/downloadexport.svg";
import up from "../assets/img/up.svg";
import down from "../assets/img/down.svg";

const CRMFilterModal = ({ show, onClose }) => {
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [currentDateType, setCurrentDateType] = useState("");
  const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0, width: 0 });
   const [openDropdown, setOpenDropdown] = useState(null);
  
    const toggleDropdown = (name) => {
      setOpenDropdown(openDropdown === name ? null : name);
    };
  

  const [filters, setFilters] = useState({
    createdStart: "",
    createdEnd: "",
    siteVisitStart: "",
    siteVisitEnd: "",
    leadStatus: "",
    leadSource: "",
    leadOwner: "",
    attachedProject: "",
    registeredLeads: false,
    registeredProject: "",
    registeredBuilder: "",
    markedLeads: "",
    invoiceStage: "",
    invoiceStatus: "",
  });

  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const startYear = 2015;
  const endYear = new Date().getFullYear() + 20;
  const years = Array.from({ length: endYear - startYear + 1 }, (_, i) => (startYear + i).toString());

  const getDaysInMonth = (monthIdx, year) => new Date(year, monthIdx + 1, 0).getDate();
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(0);
  const [selectedYearIdx, setSelectedYearIdx] = useState(0);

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
  const ITEM_HEIGHT = 40;
  let scrollTimeout = null;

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

  const handleScroll = (ref, setIndex, itemCount) => {
    if (!ref.current) return;
    const { scrollTop } = ref.current;
    const index = Math.round(scrollTop / ITEM_HEIGHT);
    if (index >= 0 && index < itemCount) setIndex(index);
    if (scrollTimeout) clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      if (!ref.current) return;
      const snapIndex = Math.round(ref.current.scrollTop / ITEM_HEIGHT);
      const clamped = Math.max(0, Math.min(snapIndex, itemCount - 1));
      ref.current.scrollTo({ top: clamped * ITEM_HEIGHT, behavior: "smooth" });
      setIndex(clamped);
    }, 150);
  };

  const handleSaveDate = () => {
    const day = days[selectedDayIdx] ?? days[0];
    const month = months[selectedMonthIdx] ?? months[0];
    const year = years[selectedYearIdx] ?? years[0];
    const picked = `${day} ${month} ${year}`;
    setFilters((prev) => ({ ...prev, [currentDateType]: picked }));
    setIsDatePickerVisible(false);
  };

  const handleChange = (field, value) => setFilters((prev) => ({ ...prev, [field]: value }));

  const handleDownload = () => console.log("Download Leads", filters);
  const handleImport = () => console.log("Import Leads", filters);

  return (
    <Modal show={show} onHide={onClose} centered dialogClassName="custom-filter-modal3">
      <div className="filter-modal-content" >
        {/* Hide scrollbar */}
        <style>
          {`
            .filter-modal-content::-webkit-scrollbar {
              display: none;
            }
            .filter-modal-content {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          `}
        </style>

        <div className="d-flex justify-content-between align-items-center ">
          <h5 className="filter-title mb-3">Filters</h5>
          <button style={{border:"none",background:"#fff"}} onClick={onClose}>
            <img src={close} alt="Close" />
          </button>
        </div>

        {/* Created Date */}
        <label className="filter-label mb-2">Created Date</label>
        <div className="d-flex gap-2 mb-3">
          <div className="filter-date-field" onClick={(e) => openDatePicker("createdStart", e)}>
            <span>{filters.createdStart || "From"}</span>
            <img src={calendar} alt="calendar" className="calendar-icon" />
          </div>
          <div className="filter-date-field" onClick={(e) => openDatePicker("createdEnd", e)}>
            <span>{filters.createdEnd || "To"}</span>
            <img src={calendar} alt="calendar" className="calendar-icon" />
          </div>
        </div>

    {/* Lead Owner */}
<label className="filter-label mb-2">Lead Owner</label>
<div className="filter-dropdown position-relative">
  <Form.Select
    className={`mb-3 ${filters.leadOwner ? "selected" : ""}`}
    value={filters.leadOwner}
    onChange={(e) => handleChange("leadOwner", e.target.value)}
    onClick={() => toggleDropdown("leadOwner")}
  >
    <option value="">Select Lead Owner</option>
    <option>Owner A</option>
    <option>Owner B</option>
  </Form.Select>

  <img
    src={openDropdown === "leadOwner" ? down : up}
    alt="dropdown"
    className="dropdown-icon"
  />
</div>

{/* Lead Status */}
<label className="filter-label mb-2">Lead Status</label>
<div className="filter-dropdown position-relative">
  <Form.Select
    className={`mb-3 ${filters.leadStatus ? "selected" : ""}`}
    value={filters.leadStatus}
    onChange={(e) => handleChange("leadStatus", e.target.value)}
    onClick={() => toggleDropdown("leadStatus")}
  >
    <option value="">Select Lead Status</option>
    <option>New</option>
    <option>Contacted</option>
  </Form.Select>

  <img
    src={openDropdown === "leadStatus" ? down : up}
    alt="dropdown"
    className="dropdown-icon"
  />
</div>

{/* Lead Source */}
<label className="filter-label mb-2">Lead Source</label>
<div className="filter-dropdown position-relative">
  <Form.Select
    className={`mb-3 ${filters.leadSource ? "selected" : ""}`}
    value={filters.leadSource}
    onChange={(e) => handleChange("leadSource", e.target.value)}
    onClick={() => toggleDropdown("leadSource")}
  >
    <option value="">Select Lead Source</option>
    <option>Magic Bricks</option>
    <option>99acres</option>
  </Form.Select>

  <img
    src={openDropdown === "leadSource" ? down : up}
    alt="dropdown"
    className="dropdown-icon"
  />
</div>


<label className="filter-label mb-2">Attached Project</label>
<div className="filter-dropdown position-relative">
  <Form.Select
    className={`mb-3 ${filters.attachedProject ? "selected" : ""}`}
    value={filters.attachedProject}
    onChange={(e) => handleChange("attachedProject", e.target.value)}
    onClick={() => toggleDropdown("attachedProject")}
  >
    <option value="">Select Attached Project</option>
    <option>Project X</option>
    <option>Project Y</option>
  </Form.Select>

  <img
    src={openDropdown === "attachedProject" ? down : up}
    alt="dropdown"
    className="dropdown-icon"
  />
</div>



        <label className="filter-label mb-2">Site Visits</label>
        <div className="d-flex gap-2 mb-3">
          <div className="filter-date-field" onClick={(e) => openDatePicker("siteVisitStart", e)}>
            <span>{filters.siteVisitStart || "From"}</span>
            <img src={calendar} alt="calendar" className="calendar-icon" />
          </div>
          <div className="filter-date-field" onClick={(e) => openDatePicker("siteVisitEnd", e)}>
            <span>{filters.siteVisitEnd || "To"}</span>
            <img src={calendar} alt="calendar" className="calendar-icon" />
          </div>
        </div>

       <div className="registered-toggle d-flex align-items-center justify-content-between">
  <label className="filter-label mb-2">Registered Leads</label>
  <div className="filter-dropdown">
    <Form.Check
      type="switch"
      id="registeredLeads"
      checked={filters.registeredLeads}
      onChange={(e) => handleChange("registeredLeads", e.target.checked)}
      className="custom-switch"
    />
  </div>
</div>


<label className="filter-label mb-2 mt-4">Registered Project</label>
<div className="filter-dropdown position-relative">
  <Form.Select
    className={`mb-3 ${filters.registeredProject ? "selected" : ""}`}
    value={filters.registeredProject}
    onChange={(e) => handleChange("registeredProject", e.target.value)}
    onClick={() => toggleDropdown("registeredProject")}
  >
    <option value="">Select Registered Project</option>
    <option>Proj 1</option>
    <option>Proj 2</option>
  </Form.Select>

  <img
    src={openDropdown === "registeredProject" ? down : up}
    alt="dropdown"
    className="dropdown-icon"
  />
</div>



<label className="filter-label mb-2">Registered Builder</label>
<div className="filter-dropdown position-relative">
  <Form.Select
    className={`mb-3 ${filters.registeredBuilder ? "selected" : ""}`}
    value={filters.registeredBuilder}
    onChange={(e) => handleChange("registeredBuilder", e.target.value)}
    onClick={() => toggleDropdown("registeredBuilder")}
  >
    <option value="">Select Registered Builder</option>
    <option>Builder A</option>
    <option>Builder B</option>
  </Form.Select>

  <img
    src={openDropdown === "registeredBuilder" ? down : up}
    alt="dropdown"
    className="dropdown-icon"
  />
</div>



 {/* Marked Leads */}
<label className="filter-label mb-2">Marked Leads</label>
<div className="filter-dropdown position-relative">
  <Form.Select
    className={`mb-3 ${filters.markedLeads ? "selected" : ""}`}
    value={filters.markedLeads}
    onChange={(e) => handleChange("markedLeads", e.target.value)}
    onClick={() => toggleDropdown("markedLeads")}
  >
    <option value="">Select Marked Leads</option>
    <option>Active</option>
    <option>Dead</option>
    <option>Booked</option>
  </Form.Select>

  <img
    src={openDropdown === "markedLeads" ? down : up}
    alt="dropdown"
    className="dropdown-icon"
  />
</div>

{/* Invoice Stage */}
<label className="filter-label mb-2">Invoice Stage</label>
<div className="filter-dropdown position-relative">
  <Form.Select
    className={`mb-3 ${filters.invoiceStage ? "selected" : ""}`}
    value={filters.invoiceStage}
    onChange={(e) => handleChange("invoiceStage", e.target.value)}
    onClick={() => toggleDropdown("invoiceStage")}
  >
    <option value="">Select Invoice Stage</option>
    <option>Draft</option>
    <option>Sent</option>
  </Form.Select>

  <img
    src={openDropdown === "invoiceStage" ? down : up}
    alt="dropdown"
    className="dropdown-icon"
  />
</div>

{/* Invoice Status */}
<label className="filter-label mb-2">Invoice Status</label>
<div className="filter-dropdown position-relative">
  <Form.Select
    className={`mb-4 ${filters.invoiceStatus ? "selected" : ""}`}
    value={filters.invoiceStatus}
    onChange={(e) => handleChange("invoiceStatus", e.target.value)}
    onClick={() => toggleDropdown("invoiceStatus")}
  >
    <option value="">Select Invoice Status</option>
    <option>Paid</option>
    <option>Pending</option>
  </Form.Select>

  <img
    src={openDropdown === "invoiceStatus" ? down : up}
    alt="dropdown"
    className="dropdown-icon"
  />
</div>


        {/* Buttons scroll along with content */}
        <div className="d-flex justify-content-end mt-3 gap-2">
          <button className=" download-leads me-2" onClick={handleDownload}>
            <span className="download-leadstext"> Download Leads</span><img src={downloadIcon} alt="download" className="me-2" />
          </button>
          <button className="import-leads " onClick={handleImport}>
            <span className="import-leadstext">Import Leads</span> <img src={importIcon} alt="import" className="me-2" />
          </button>
        </div>
      </div>

      {/* Date Picker */}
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
                    <div key={i} className={`datepicker-item ${i === selectedDayIdx ? "selected" : ""}`}>{d}</div>
                  ))}
                  <div className="datepicker-item spacer"></div>
                </div>

                {/* Month */}
                <div className="datepicker-col" ref={monthRef} onScroll={() => handleScroll(monthRef, setSelectedMonthIdx, months.length)}>
                  <div className="datepicker-item spacer"></div>
                  {months.map((m, i) => (
                    <div key={i} className={`datepicker-item ${i === selectedMonthIdx ? "selected" : ""}`}>{m}</div>
                  ))}
                  <div className="datepicker-item spacer"></div>
                </div>

                {/* Year */}
                <div className="datepicker-col" ref={yearRef} onScroll={() => handleScroll(yearRef, setSelectedYearIdx, years.length)}>
                  <div className="datepicker-item spacer"></div>
                  {years.map((y, i) => (
                    <div key={i} className={`datepicker-item ${i === selectedYearIdx ? "selected" : ""}`}>{y}</div>
                  ))}
                  <div className="datepicker-item spacer"></div>
                </div>

                <div className="datepicker-actions">
                  <button className="cancel-btn" onClick={() => setIsDatePickerVisible(false)}>Cancel</button>
                  <button className="save-btn" onClick={handleSaveDate}>Save</button>
                </div>
              </div>
            </div>
          </>,
          document.body
        )}
    </Modal>
  );
};

export default CRMFilterModal;