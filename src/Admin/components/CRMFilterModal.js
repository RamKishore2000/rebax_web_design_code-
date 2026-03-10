import React, { useState, useRef } from "react";
import "../assets/styles/CRMFilterModal.css";
import { Modal, Form } from "react-bootstrap";

const CRMFilterModal = ({ show, onClose }) => {
  // Date picker states
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [currentDateType, setCurrentDateType] = useState(""); // which field is open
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

  // Date picker data
  const [selectedDayIdx, setSelectedDayIdx] = useState(1);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(1);
  const [selectedYearIdx, setSelectedYearIdx] = useState(1);

  const days = Array.from({ length: 31 }, (_, i) =>
    (i + 1).toString().padStart(2, "0")
  );
  const months = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec",
  ];
  const years = Array.from({ length: 10 }, (_, i) => (2020 + i).toString());

  const dayScrollRef = useRef(null);
  const monthScrollRef = useRef(null);
  const yearScrollRef = useRef(null);

  const openDatePicker = (type) => {
    setCurrentDateType(type);
    setIsDatePickerVisible(true);
  };

  const handleSaveDate = () => {
    const picked = `${days[selectedDayIdx]} ${months[selectedMonthIdx]} ${years[selectedYearIdx]}`;
    setFilters((prev) => ({ ...prev, [currentDateType]: picked }));
    setIsDatePickerVisible(false);
  };

  const handleChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const clearAll = () => {
    setFilters({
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
  };

  const applyFilters = () => {
    console.log("Applied Filters:", filters);
    onClose();
  };

  return (
    <Modal show={show} onHide={onClose} size="lg" centered className="filter-modal">
      <div className="filter-header d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Filters</h5>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>

      <div className="filter-body">
        {/* Created Date */}
        <label className="filter-label">Created Date</label>
        <div className="d-flex gap-2 mb-3">
          <div className="date-field" onClick={() => openDatePicker("createdStart")}>
            {filters.createdStart || "From Date"}
          </div>
          <div className="date-field" onClick={() => openDatePicker("createdEnd")}>
            {filters.createdEnd || "To Date"}
          </div>
        </div>

        {/* Lead Status */}
        <label className="filter-label">Lead Status</label>
        <Form.Select
          className="mb-3"
          value={filters.leadStatus}
          onChange={(e) => handleChange("leadStatus", e.target.value)}
        >
          <option value="">Select Lead Status</option>
          <option>New</option>
          <option>Contacted</option>
          <option>Qualified</option>
        </Form.Select>

        {/* Lead Source */}
        <label className="filter-label">Lead Source</label>
        <Form.Select
          className="mb-3"
          value={filters.leadSource}
          onChange={(e) => handleChange("leadSource", e.target.value)}
        >
          <option value="">Select Lead Source</option>
          <option>Magic Bricks</option>
          <option>99acres</option>
          <option>NoBroker</option>
        </Form.Select>

        {/* Lead Owner */}
        <label className="filter-label">Lead Owner</label>
        <Form.Select
          className="mb-3"
          value={filters.leadOwner}
          onChange={(e) => handleChange("leadOwner", e.target.value)}
        >
          <option value="">Select Lead Owner</option>
          <option>John Doe</option>
          <option>Jane Smith</option>
          <option>Mike Johnson</option>
          <option>Sarah Wilson</option>
        </Form.Select>

        {/* Attached Project */}
        <label className="filter-label">Attached Project</label>
        <Form.Select
          className="mb-3"
          value={filters.attachedProject}
          onChange={(e) => handleChange("attachedProject", e.target.value)}
        >
          <option value="">Select Attached Project</option>
          <option>Elemental Village</option>
          <option>Green Estates</option>
          <option>Skyline Towers</option>
        </Form.Select>

        {/* Site Visits */}
        <label className="filter-label">Site Visits</label>
        <div className="d-flex gap-2 mb-3">
          <div className="date-field" onClick={() => openDatePicker("siteVisitStart")}>
            {filters.siteVisitStart || "From Date"}
          </div>
          <div className="date-field" onClick={() => openDatePicker("siteVisitEnd")}>
            {filters.siteVisitEnd || "To Date"}
          </div>
        </div>

        {/* Registered Leads Switch */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <label className="filter-label mb-0">Registered Leads</label>
          <Form.Check
            type="switch"
            checked={filters.registeredLeads}
            onChange={(e) => handleChange("registeredLeads", e.target.checked)}
          />
        </div>

        {/* Registered Project */}
        <label className="filter-label">Registered Project</label>
        <Form.Select
          className="mb-3"
          value={filters.registeredProject}
          onChange={(e) => handleChange("registeredProject", e.target.value)}
        >
          <option value="">Select Registered Project</option>
          <option>Project A</option>
          <option>Project B</option>
          <option>Project C</option>
        </Form.Select>

        {/* Registered Builder */}
        <label className="filter-label">Registered Builder</label>
        <Form.Select
          className="mb-3"
          value={filters.registeredBuilder}
          onChange={(e) => handleChange("registeredBuilder", e.target.value)}
        >
          <option value="">Select Registered Builder</option>
          <option>Builder X</option>
          <option>Builder Y</option>
          <option>Builder Z</option>
        </Form.Select>

        {/* Marked Leads */}
        <label className="filter-label">Marked Leads</label>
        <Form.Select
          className="mb-3"
          value={filters.markedLeads}
          onChange={(e) => handleChange("markedLeads", e.target.value)}
        >
          <option value="">Select Marked Leads</option>
          <option>High Priority</option>
          <option>Medium Priority</option>
          <option>Low Priority</option>
        </Form.Select>

        {/* Invoice Stage */}
        <label className="filter-label">Invoice Stage</label>
        <Form.Select
          className="mb-3"
          value={filters.invoiceStage}
          onChange={(e) => handleChange("invoiceStage", e.target.value)}
        >
          <option value="">Select Invoice Stage</option>
          <option>Draft</option>
          <option>Sent</option>
          <option>Accepted</option>
        </Form.Select>

        {/* Invoice Status */}
        <label className="filter-label">Invoice Status</label>
        <Form.Select
          className="mb-3"
          value={filters.invoiceStatus}
          onChange={(e) => handleChange("invoiceStatus", e.target.value)}
        >
          <option value="">Select Invoice Status</option>
          <option>Processing</option>
          <option>Paid</option>
          <option>Pending</option>
          <option>Dead</option>
        </Form.Select>
      </div>

      {/* Footer */}
      <div className="filter-footer d-flex justify-content-between">
        <button className="btn btn-outline-primary w-50 me-2" onClick={clearAll}>
          Clear Filters
        </button>
        <button className="btn btn-primary w-50" onClick={applyFilters}>
          Apply
        </button>
      </div>

      {/* Custom Calendar Modal */}
      {isDatePickerVisible && (
        <div className="datepicker-overlay">
          <div className="datepicker-container">
            <div className="highlight-overlay" />
            {/* Day */}
            <div className="datepicker-col">
              {days.map((d, i) => (
                <div
                  key={i}
                  className={`datepicker-item ${i === selectedDayIdx ? "active" : ""}`}
                  onClick={() => setSelectedDayIdx(i)}
                >
                  {d}
                </div>
              ))}
            </div>
            {/* Month */}
            <div className="datepicker-col">
              {months.map((m, i) => (
                <div
                  key={i}
                  className={`datepicker-item ${i === selectedMonthIdx ? "active" : ""}`}
                  onClick={() => setSelectedMonthIdx(i)}
                >
                  {m}
                </div>
              ))}
            </div>
            {/* Year */}
            <div className="datepicker-col">
              {years.map((y, i) => (
                <div
                  key={i}
                  className={`datepicker-item ${i === selectedYearIdx ? "active" : ""}`}
                  onClick={() => setSelectedYearIdx(i)}
                >
                  {y}
                </div>
              ))}
            </div>
          </div>
          <div className="datepicker-actions">
            <button className="btn btn-outline-primary" onClick={() => setIsDatePickerVisible(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSaveDate}>Save</button>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default CRMFilterModal;
