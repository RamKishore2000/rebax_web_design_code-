import React, { useState, useRef, useMemo, useEffect } from "react";
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";
import { FaPhone, FaWhatsapp, FaClock } from "react-icons/fa";
import taskcall from "../assets/img/taskcall.svg";
import sitelogo from "../assets/img/sitelogo.svg";
import close from "../assets/img/close-square.svg";
import calendar from "../assets/img/calendar.svg";
import up from "../assets/img/up.svg";
import down from "../assets/img/down.svg";
import "../assets/styles/TaskManager.css";
import { Modal, Form, Button } from "react-bootstrap";
import { createPortal } from "react-dom";

const TaskManager = () => {
  const [active, setActive] = useState("All");
  const [showModal, setShowModal] = useState(false);

  // === MODAL FIELDS ===
  const [lead, setLead] = useState("");
  const [task, setTask] = useState("");
  const [status, setStatus] = useState("");
  const [feedback, setFeedback] = useState("");
  const [filters, setFilters] = useState({ siteVisitDate: "" });
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  // === DATE PICKER ===
  const [isPickerVisible, setIsPickerVisible] = useState(false);
  const [currentField, setCurrentField] = useState("");
  const ITEM_HEIGHT = 40;

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const startYear = 2015;
  const endYear = new Date().getFullYear() + 20;
  const years = Array.from({ length: endYear - startYear + 1 }, (_, i) =>
    (startYear + i).toString()
  );
  const hours = Array.from({ length: 12 }, (_, i) => (i + 1).toString());
  const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, "0"));
  const ampm = ["AM", "PM"];

  const getDaysInMonth = (m, y) => new Date(y, m + 1, 0).getDate();
  const now = new Date();

  const [selectedDayIdx, setSelectedDayIdx] = useState(now.getDate() - 1);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(now.getMonth());
  const [selectedYearIdx, setSelectedYearIdx] = useState(
    years.indexOf(now.getFullYear().toString())
  );
  const [selectedHourIdx, setSelectedHourIdx] = useState(((now.getHours() % 12) || 12) - 1);
  const [selectedMinuteIdx, setSelectedMinuteIdx] = useState(now.getMinutes());
  const [selectedAmPmIdx, setSelectedAmPmIdx] = useState(now.getHours() >= 12 ? 1 : 0);

  const dayRef = useRef(null);
  const monthRef = useRef(null);
  const yearRef = useRef(null);
  const hourRef = useRef(null);
  const minuteRef = useRef(null);
  const ampmRef = useRef(null);

  const days = useMemo(() => {
    const y = parseInt(years[selectedYearIdx] || new Date().getFullYear());
    const m = selectedMonthIdx >= 0 ? selectedMonthIdx : new Date().getMonth();
    const totalDays = getDaysInMonth(m, y);
    if (selectedDayIdx >= totalDays) setSelectedDayIdx(totalDays - 1);
    return Array.from({ length: totalDays }, (_, i) => (i + 1).toString().padStart(2, "0"));
  }, [selectedMonthIdx, selectedYearIdx, years]);

  const openPicker = (field) => {
    setCurrentField(field);
    setTimeout(() => setIsPickerVisible(true), 50);
  };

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

  const handleScroll = (ref, setIndex, length) => {
    if (!ref.current) return;
    const index = Math.round(ref.current.scrollTop / ITEM_HEIGHT);
    setIndex(Math.max(0, Math.min(index, length - 1)));
  };

  const handleSavePicker = () => {
    const value = `${days[selectedDayIdx]} ${months[selectedMonthIdx]} ${years[selectedYearIdx]} ${hours[selectedHourIdx]}:${minutes[selectedMinuteIdx]} ${ampm[selectedAmPmIdx]}`;
    setFilters((prev) => ({ ...prev, [currentField]: value }));
    setIsPickerVisible(false);
  };

  const tasks = [
    // MISSED
    { id: 1, name: "Michael Wilson", type: "call", date: "19", month: "Jun", status: "missed", time: "10:30 AM", project: "Green Field Estates", owner: "Priya Sharma" },
    { id: 2, name: "Rajesh Kumar", type: "siteVisit", date: "20", month: "Jun", status: "missed", time: "11:30 AM", project: "Sunrise Villas", owner: "Amit Patel" },

    // TODAY
    { id: 3, name: "Sarah Lee", type: "call", date: "21", month: "Jun", status: "today", time: "2:00 PM", project: "Skyline Heights", owner: "Priya Sharma" },
    { id: 4, name: "Rohan Singh", type: "siteVisit", date: "21", month: "Jun", status: "today", time: "3:30 PM", project: "Lakeview Residency", owner: "Anjali Mehta" },

    // UPCOMING
    { id: 5, name: "Vikram Das", type: "call", date: "23", month: "Jun", status: "upcoming", time: "10:30 AM", project: "Elite Greens", owner: "Priya Sharma" },
    { id: 6, name: "Arjun Patel", type: "siteVisit", date: "24", month: "Jun", status: "upcoming", time: "11:00 AM", project: "Hilltop Enclave", owner: "Ravi Rao" },
  ];

  // === COUNTS ===
  const allCount = tasks.length;
  const callsCount = tasks.filter((t) => t.type === "call").length;
  const siteVisitCount = tasks.filter((t) => t.type === "siteVisit").length;


  const filteredTasks =
    active === "All"
      ? tasks
      : tasks.filter((t) =>
        active === "Calls" ? t.type === "call" : t.type === "siteVisit"
      );


  const missedTasks = filteredTasks.filter((t) => t.status === "missed");
  const todayTasks = filteredTasks.filter((t) => t.status === "today");
  const upcomingTasks = filteredTasks.filter((t) => t.status === "upcoming");


  const renderTaskCard = (task) => (
    <div className="task-card" key={task.id}>
      <div
        className={`left-strip ${task.status === "missed"
            ? "red"
            : task.type === "siteVisit"
              ? "teal"
              : "blue"
          }`}
      >
        {task.type === "call" ? (
          <FaPhone />
        ) : (
          <img src={sitelogo} width="20" height="20" alt="site visit" />
        )}
        <span className="mt-2">{task.date}</span>
        <span className="mt-2">{task.month}</span>
      </div>

      <div className="right-content">
        <div className="top-row">
          <div className="name-group">
            <span className="task-name">{task.name}</span>
            <div
              className={`status-box ${task.status === "missed"
                  ? "missed"
                  : task.status === "today"
                    ? "green"
                    : "sky"
                }`}
            >
              <FaClock />
              <span>
                {task.time} ({task.status})
              </span>
            </div>
          </div>
          <button className="call-btn" onClick={() => setShowModal(true)}>
            {task.type === "call" ? "Call" : "Visit"}{" "}
            <img src={taskcall} width="16" height="16" alt="cal" />
          </button>
        </div>

        <span className="lead-owner">Lead Owner: {task.owner}</span>
        <div className="divider"></div>
        <div className="bottom-row">
          <span className="task-project-name">{task.project}</span>
          <span className="whatsapp">
            <FaWhatsapp /> WhatsApp
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="d-flex">
      <LeftNav />
      <div className="main-content flex-grow-1">
        <TopNav />
        <div className="p-3">
          <div className="pages-card">
            <div className="dashboard mt-2 p-3">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="dashboard-text px-3">Tasks</div>
              </div>

              {/* Tabs */}
              <div className="tab-group1">
                {[{ name: "All", count: allCount },
                { name: "Calls", count: callsCount },
                { name: "SiteVisits", count: siteVisitCount }].map((tab) => (
                  <button
                    key={tab.name}
                    onClick={() => setActive(tab.name)}
                    className={`tab-btn1 ${active === tab.name ? "active" : ""}`}
                  >
                    {tab.name} ({tab.count})
                  </button>
                ))}
              </div>

              {/* Grouped Tasks */}
              <div className="task-section mt-4 ">
                {/* Missed */}

                <div className="task-group p-3">
                  <div className=" mb-3" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span className="task-title">Missed</span>
                    <span className="count-badge-task">
                      <span className="count-badge-count">{missedTasks.length}</span>
                    </span>
                  </div>
                  {missedTasks.length > 0 ? missedTasks.map(renderTaskCard) : <p className="no-task">No missed tasks</p>}
                </div>
                <div className="task-group p-3">
                  <div className="mb-3" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span className="task-title">Today</span>
                    <span className="count-badge-task">
                      <span lassName="count-badge-count">{todayTasks.length}</span>
                    </span>
                  </div>
                  {todayTasks.length > 0 ? todayTasks.map(renderTaskCard) : <p className="no-task">No today tasks</p>}
                </div>

                {/* Upcoming */}
                <div className="task-group p-3">
                  <div className="mb-3" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span className="task-title">Upcoming</span>
                    <span className="count-badge-task">
                      <span lassName="count-badge-count">
                        {upcomingTasks.length}</span>
                    </span>
                  </div>
                  {upcomingTasks.length > 0 ? upcomingTasks.map(renderTaskCard) : <p className="no-task">No upcoming tasks</p>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* === FEEDBACK MODAL === */}
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
        dialogClassName="custom-addtask-modal"
      >
        <div className="custom-modal-wrapper">
          <div className="custom-header1 d-flex justify-content-between mb-4">
            <h5 className="modal-title">Feedback</h5>
            <button className="btn-custom-close" onClick={() => setShowModal(false)}>
              <img src={close} alt="Close" />
            </button>
          </div>

          <div className="custom-body">
            <Form>
              {/* Lead */}
              <Form.Group className="mb-3">
                <Form.Label>Lead</Form.Label>
                <Form.Select
                  className="form-control-input"
                  value={lead}
                  onChange={(e) => setLead(e.target.value)}
                  onClick={() => toggleDropdown("lead")}
                >
                  <option value="">Select Lead</option>
                  <option value="lead1">Lead 1</option>
                  <option value="lead2">Lead 2</option>
                </Form.Select>
                <img
                  src={openDropdown === "lead" ? down : up}
                  alt="dropdown"
                  className="dropdown-icon"
                />
              </Form.Group>

              {/* Task */}
              <Form.Group className="mb-3">
                <Form.Label>Task</Form.Label>
                <Form.Select
                  className="form-control-input"
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                  onClick={() => toggleDropdown("task")}
                >
                  <option value="">Select Task</option>
                  <option>Site Visit</option>
                  <option>Follow Up</option>
                  <option>Call</option>
                </Form.Select>
                <img
                  src={openDropdown === "task" ? down : up}
                  alt="dropdown"
                  className="dropdown-icon"
                />
              </Form.Group>

              {/* Date Time Picker */}
              <Form.Group className="mb-3">
                <Form.Label>Site Visit Date & Time</Form.Label>
                <div
                  className="addtask-date-field form-control-input"
                  onClick={() => openPicker("siteVisitDate")}
                >
                  <span>{filters.siteVisitDate || "Select Date & Time"}</span>
                  <img src={calendar} alt="calendar" className="calendar-icon1" />
                </div>
              </Form.Group>

              {/* Status */}
              <Form.Group className="mb-3">
                <Form.Label>Status Selection</Form.Label>
                <Form.Select
                  className="form-control-input"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  onClick={() => toggleDropdown("status")}
                >
                  <option value="">Select Status</option>
                  <option>Interested</option>
                  <option>Not Interested</option>
                  <option>Pending</option>
                </Form.Select>
                <img
                  src={openDropdown === "status" ? down : up}
                  alt="dropdown"
                  className="dropdown-icon"
                />
              </Form.Group>

              {/* Feedback */}
              <Form.Group className="mb-3">
                <Form.Label>Feedback</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Enter feedback here"
                  className="form-control-input"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                />
              </Form.Group>
            </Form>
          </div>

          <div className="custom-footer text-end">
            <Button variant="primary" className="btn-apply2" onClick={() => setShowModal(false)}>
              Save
            </Button>
          </div>
        </div>

        {/* === DATE PICKER OVERLAY === */}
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
                      ))
                    }
                  </div>


                  <div className="addtask-actions">
                    <button
                      className="addtask-btn-cancel"
                      onClick={() => setIsPickerVisible(false)}
                    >
                      Cancel
                    </button>
                    <button className="addtask-btn-save" onClick={handleSavePicker}>
                      Save
                    </button>
                  </div>


                </div>
              </div>
            </>,
            document.body
          )}
      </Modal>
    </div>
  );
};

export default TaskManager;

