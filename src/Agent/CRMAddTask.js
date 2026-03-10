import React, { useState, useRef, useMemo, useEffect } from "react";
import { Modal, Form, Button } from "react-bootstrap";
import close from "../assets/img/close-square.svg";
import calendar from "../assets/img/calendar.svg";
import { createPortal } from "react-dom";
import "../assets/styles/CRMAddTask.css";
import up from "../assets/img/up.svg";
import down from "../assets/img/down.svg"

function CRMAddTask({ show, onClose }) {
  const [task, setTask] = useState("");
  const [filters, setFilters] = useState({
    callReminder: "",
    siteVisit: "",
  });

  const [isPickerVisible, setIsPickerVisible] = useState(false);
  const [currentField, setCurrentField] = useState("");

  const ITEM_HEIGHT = 40;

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
  const hours = Array.from({ length: 12 }, (_, i) => (i + 1).toString());
  const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, "0"));
  const ampm = ["AM", "PM"];

  // 📅 Helper to get total days in a month
  const getDaysInMonth = (m, y) => new Date(y, m + 1, 0).getDate();

  // ⏱ Default selections (current date/time)
  const now = new Date();
  const [selectedDayIdx, setSelectedDayIdx] = useState(now.getDate() - 1);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(now.getMonth());
  const [selectedYearIdx, setSelectedYearIdx] = useState(
    years.indexOf(now.getFullYear().toString())
  );
  const [selectedHourIdx, setSelectedHourIdx] = useState(((now.getHours() % 12) || 12) - 1);
  const [selectedMinuteIdx, setSelectedMinuteIdx] = useState(now.getMinutes());
  const [selectedAmPmIdx, setSelectedAmPmIdx] = useState(now.getHours() >= 12 ? 1 : 0);
   const [openDropdown, setOpenDropdown] = useState(null);
    
      const toggleDropdown = (name) => {
        setOpenDropdown(openDropdown === name ? null : name);
      };
    

  // 🧠 Recompute days whenever month/year changes
  const days = useMemo(() => {
    const y = parseInt(years[selectedYearIdx] || new Date().getFullYear());
    const m = selectedMonthIdx >= 0 ? selectedMonthIdx : new Date().getMonth();
    const totalDays = getDaysInMonth(m, y);
    if (selectedDayIdx >= totalDays) setSelectedDayIdx(totalDays - 1);
    return Array.from(
      { length: totalDays },
      (_, i) => (i + 1).toString().padStart(2, "0")
    );
  }, [selectedMonthIdx, selectedYearIdx, years]);

  // 🪟 Refs for scroll sync
  const dayRef = useRef(null);
  const monthRef = useRef(null);
  const yearRef = useRef(null);
  const hourRef = useRef(null);
  const minuteRef = useRef(null);
  const ampmRef = useRef(null);

  // 🟣 Open Picker
  const openPicker = (field) => {
    setCurrentField(field);

    const savedValue = filters[field];
    let baseDate = new Date();

    // ✅ Parse saved value if present
    if (savedValue) {
      try {
        const [day, mon, year, time, meridian] = savedValue.split(" ");
        const [hourStr, minuteStr] = time.split(":");
        const parsedMonth = months.indexOf(mon);
        let hour = parseInt(hourStr);
        const minute = parseInt(minuteStr);
        if (meridian === "PM" && hour !== 12) hour += 12;
        if (meridian === "AM" && hour === 12) hour = 0;
        baseDate = new Date(year, parsedMonth, parseInt(day), hour, minute);
      } catch {
        baseDate = new Date();
      }
    }

    const currentDayIdx = baseDate.getDate() - 1;
    const currentMonthIdx = baseDate.getMonth();
    let currentYearIdx = years.indexOf(baseDate.getFullYear().toString());
    if (currentYearIdx === -1)
      currentYearIdx = years.indexOf(new Date().getFullYear().toString());
    const currentHourIdx = hours.indexOf(((baseDate.getHours() % 12) || 12).toString());
    const currentMinuteIdx = baseDate.getMinutes();
    const currentAmPmIdx = baseDate.getHours() >= 12 ? 1 : 0;

    setSelectedDayIdx(currentDayIdx);
    setSelectedMonthIdx(currentMonthIdx);
    setSelectedYearIdx(currentYearIdx);
    setSelectedHourIdx(currentHourIdx);
    setSelectedMinuteIdx(currentMinuteIdx);
    setSelectedAmPmIdx(currentAmPmIdx);

    setTimeout(() => setIsPickerVisible(true), 50);
  };

  // 🔄 Scroll to correct positions whenever picker opens
  useEffect(() => {
    if (!isPickerVisible) return;
    const scrollToIndex = (ref, index) => {
      if (!ref.current) return;
      ref.current.scrollTop = index * ITEM_HEIGHT;
    };
    requestAnimationFrame(() => {
      scrollToIndex(dayRef, selectedDayIdx);
      scrollToIndex(monthRef, selectedMonthIdx);
      scrollToIndex(yearRef, selectedYearIdx);
      scrollToIndex(hourRef, selectedHourIdx);
      scrollToIndex(minuteRef, selectedMinuteIdx);
      scrollToIndex(ampmRef, selectedAmPmIdx);
    });
  }, [isPickerVisible]);

  // 🧭 Handle Scroll Sync
  const handleScroll = (ref, setIndex, length) => {
    if (!ref.current) return;
    const index = Math.round(ref.current.scrollTop / ITEM_HEIGHT);
    setIndex(Math.max(0, Math.min(index, length - 1)));
  };

  // 💾 Save Selected Date/Time
  const handleSave = () => {
    const value = `${days[selectedDayIdx]} ${months[selectedMonthIdx]} ${years[selectedYearIdx]} ${hours[selectedHourIdx]}:${minutes[selectedMinuteIdx]} ${ampm[selectedAmPmIdx]}`;
    setFilters((prev) => ({ ...prev, [currentField]: value }));
    setIsPickerVisible(false);
  };

  return (
    <Modal
      show={show}
      onHide={onClose}
      centered
      dialogClassName="custom-addtask-modal"
    >
      <div className="custom-modal-wrapper">
        {/* Header (div-based, not Modal.Header) */}
        <div className="custom-header1 d-flex justify-content-between mb-4">
          <h5 className="modal-title">Add Task</h5>
          <button style={{border:"none",background:"#fff"}}  onClick={onClose}>
            <img src={close} alt="Close" />
          </button>
        </div>

        {/* Body */}
        <div className="custom-body">
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Lead Name</Form.Label>
              <Form.Control type="text" placeholder="Enter Lead Name" className="form-control-input" />
            </Form.Group>

            <Form.Group className="mb-3">
  <Form.Label className="filter-label mb-3">Task</Form.Label>
  <div className="filter-dropdown position-relative">
    <Form.Select
      className={`form-control-input ${task ? "selected" : ""}`}
      value={task}
      onChange={(e) => setTask(e.target.value)}
      onClick={() => toggleDropdown("task")}
    >
      <option value="">Select Task</option>
      <option>Follow Up</option>
      <option>Call</option>
      <option>Meeting</option>
    </Form.Select>

    <img
      src={openDropdown === "task" ? down : up}
      alt="dropdown"
      className="dropdown-icon"
    />
  </div>
</Form.Group>
{/* 🆕 Task Name */}
<Form.Group className="mb-3">
  <Form.Label>Task Name</Form.Label>
  <Form.Control
    type="text"
    placeholder="Enter Task Name"
    className="form-control-input"
  />
</Form.Group>

{/* 🆕 Task Description */}
<Form.Group className="mb-3">
  <Form.Label>Task Description</Form.Label>
  <Form.Control
    as="textarea"
    rows={3}
    placeholder="Enter Task Description"
    className="form-control-input"
  />
</Form.Group>

{/* 🆕 Priority */}
<Form.Group className="mb-3">
  <Form.Label className="filter-label mb-3">Priority</Form.Label>
  <div className="filter-dropdown position-relative">
    <Form.Select
      className="form-control-input"
      defaultValue=""
      onClick={() => toggleDropdown("priority")}
    >
      <option value="">Select Priority</option>
      <option value="High">High</option>
      <option value="Medium">Medium</option>
      <option value="Low">Low</option>
    </Form.Select>

    <img
      src={openDropdown === "priority" ? down : up}
      alt="dropdown"
      className="dropdown-icon"
    />
  </div>
</Form.Group>



            <Form.Group className="mb-3">
              <Form.Label>Call Reminder</Form.Label>
              <div
                className="addtask-date-field form-control-input"
                onClick={() => openPicker("callReminder")}
              >
                <span>{filters.callReminder || "Select Date & Time"}</span>
                <img src={calendar} alt="calendar" className="calendar-icon1" />
              </div>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Site Visit</Form.Label>
              <div
                className="addtask-date-field form-control-input"
                onClick={() => openPicker("siteVisit")}
              >
                <span>{filters.siteVisit || "Select Date & Time"}</span>
                <img src={calendar} alt="calendar" className="calendar-icon1" />
              </div>
            </Form.Group>
          </Form>
        </div>


        {/* Footer (div-based, not Modal.Footer) */}
        <div className="custom-footer text-end">
          <Button variant="primary" className="btn-apply2">
            ADD
          </Button>
        </div>
        
      </div>

      {/* 📅 Date-Time Picker */}
      {isPickerVisible &&
        createPortal(
          <>
            <div
              className="datepicker-fullscreen"
              onClick={() => setIsPickerVisible(false)}
            ></div>
            <div className="addtask-picker-wrapper">
              <div className="addtask-picker-box">
                <div className="addtask-selection-line m-3 date-line"></div>
                <div className="addtask-selection-line m-3 time-line"></div>

                <label className="addtask-label">Select visit date</label>
                <div className="addtask-row">
                  {[{ ref: dayRef, list: days, set: setSelectedDayIdx, selected: selectedDayIdx },
                    { ref: monthRef, list: months, set: setSelectedMonthIdx, selected: selectedMonthIdx },
                    { ref: yearRef, list: years, set: setSelectedYearIdx, selected: selectedYearIdx }].map(
                    ({ ref, list, set, selected }, idx) => (
                      <div
                        key={idx}
                        className="addtask-col"
                        ref={ref}
                        onScroll={() => handleScroll(ref, set, list.length)}
                      >
                        <div className="addtask-item empty"></div>
                        {list.map((item, i) => (
                          <div
                            key={i}
                            className={`addtask-item ${i === selected ? "selected" : ""}`}
                          >
                            {item}
                          </div>
                        ))}
                        <div className="addtask-item empty"></div>
                      </div>
                    )
                  )}
                </div>

                <label className="addtask-label">Select visit time</label>
                <div className="addtask-row">
                  {[{ ref: hourRef, list: hours, set: setSelectedHourIdx, selected: selectedHourIdx },
                    { ref: minuteRef, list: minutes, set: setSelectedMinuteIdx, selected: selectedMinuteIdx },
                    { ref: ampmRef, list: ampm, set: setSelectedAmPmIdx, selected: selectedAmPmIdx }].map(
                    ({ ref, list, set, selected }, idx) => (
                      <div
                        key={idx}
                        className="addtask-col"
                        ref={ref}
                        onScroll={() => handleScroll(ref, set, list.length)}
                      >
                        <div className="addtask-item empty"></div>
                        {list.map((item, i) => (
                          <div
                            key={i}
                            className={`addtask-item ${i === selected ? "selected" : ""}`}
                          >
                            {item}
                          </div>
                        ))}
                        <div className="addtask-item empty"></div>
                      </div>
                    )
                  )}
                </div>

                <div className="addtask-actions">
                  <button
                    className="addtask-btn-cancel"
                    onClick={() => setIsPickerVisible(false)}
                  >
                    Cancel
                  </button>
                  <button className="addtask-btn-save" onClick={handleSave}>
                    Save
                  </button>
                </div>
              </div>
            </div>
          </>,
          document.body
        )}
    </Modal>
  );
}

export default CRMAddTask;
