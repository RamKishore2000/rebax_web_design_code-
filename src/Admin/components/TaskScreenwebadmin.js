import React, { useState, useRef, useEffect, useMemo } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/TaskScreenwebadmin.css"; // <-- your CSS path
import { createPortal } from "react-dom";
import close from "../assets/img/close-square.svg";



// Keep your LeftNav / TopNav components (don't change)
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";

// Assets - adjust filenames/paths if needed
import calladm from "../assets/img/call-callingadmin.svg";
import IconFilter from "../assets/img/webadminfilter.svg";
import IconAdd from "../assets/img/webadduser.svg";
import adminclock from "../assets/img/adminclock.svg";
import calendar from "../assets/img/calendar.svg";



export default function TasksPage() {
  const [activeTab, setActiveTab] = useState("available");
  const [filterOpen, setFilterOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [openPicker, setOpenPicker] = useState(null); // "filterStart" | "filterEnd" | "task"

  // Modal states for verification and issue details
  const [agentModalOpen, setAgentModalOpen] = useState(false);
  const [builderModalOpen, setBuilderModalOpen] = useState(false);
  const [issueModalOpen, setIssueModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  // NEW: temporary picker state (only for Add Task modal date/time UI)
  const [pickerTmpDate, setPickerTmpDate] = useState({ day: "02", month: "Feb", year: "2021" });
  const [pickerTmpTime, setPickerTmpTime] = useState({ hour: "04", minute: "30", period: "PM" });

  // 📅 Custom Date Picker States
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [currentDateType, setCurrentDateType] = useState("");
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(0);
  const [selectedYearIdx, setSelectedYearIdx] = useState(0);
  const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0, width: 0 });

  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  const startYear = 1950;
  const endYear = 2050;
  const years = Array.from(
    { length: endYear - startYear + 1 },
    (_, i) => (startYear + i).toString()
  );

  // Create fixed 31 days for simple loop
  const allDays = Array.from({ length: 31 }, (_, i) =>
    (i + 1).toString().padStart(2, "0")
  );

  // ✅ Function to calculate days in month with leap year
  const getDaysInMonth = (monthIdx, year) => {
    return new Date(year, monthIdx + 1, 0).getDate();
  };

  // Use fixed 31 days for all months to enable smooth looping
  const days = allDays;

  const dayRef = useRef(null);
  const monthRef = useRef(null);
  const yearRef = useRef(null);

  const ITEM_HEIGHT = 40; // must match your CSS
  let scrollTimeout = null;

  // Groups and tasks (kept inline so layout is predictable)
  const groups = [
    {
      id: "new-registrations",
      title: "New Registrations",
      count: 2,
      showCall: true,
      items: [
        {
          id: 1,
          title: "Agent Verification",
          subtitle: "Michael Thompson",
          assigned: "John Smith",
          timeAgo: "2 hours ago",
          status: "New",
          colorClass: "tk-accent-left-blue",
        },
        {
          id: 2,
          title: "Builder Verification",
          subtitle: "Skyline Developers Ltd.",
          assigned: "John Smith",
          timeAgo: "16 hours ago",
          status: "Pending",
          colorClass: "tk-accent-left-green",
        },
      ],
    },
    {
      id: "support-tickets",
      title: "Support Tickets",
      count: 2,
      showCall: true,
      items: [
        {
          id: 3,
          title: "Account Access Issue",
          subtitle: "Skyline Developers Ltd",
          assigned: "John Smith",
          timeAgo: "30 mins ago",
          status: "In Progress",
            colorClass: "tk-accent-left-blue",
        },
        {
          id: 4,
          title: "Payment Processing Error",
          subtitle: "Agent : Johnson Wilson",
          assigned: "John Smith",
          timeAgo: "1 hour ago",

          status: "Backlog",
          colorClass: "tk-accent-left-red",
        },
      ],
    },
    {
      id: "welcome-calls",
      title: "Welcome Calls",
      count: 2,
      showCall: true, // show call icon for cards in this group
      items: [
        {
          id: 5,
          title: "New Subscriber Welcome",
          subtitle: "Agent : Johnson Wilson - Premium Plan",
          assigned: "John Smith",
          timeAgo: "1 hours ago",
          status: "In Progress",
          colorClass: "tk-accent-left-blue",
        },
        {
          id: 6,
          title: "New Subscriber Welcome",
          subtitle: "Skyline Developers Ltd",
          assigned: "John Smith",
          timeAgo: "1 hours ago",
          status: "In Progress",
          colorClass: "tk-accent-left-blue",
        },
      ],
    },
    {
      id: "project-verification",
      title: "Project Verification",
      count: 2,
      showCall: true, // show call icon for cards in this group
      items: [
        {
          id: 7,
          title: "New Project Verification",
          subtitle: "Horizon Residences",
          assigned: "John Smith",
          timeAgo: "1 hours ago",
          status: "In Progress",
          colorClass: "tk-accent-left-blue",
        },

      ],
    },
  ];

  // Add task modal form state (simple)
  const [taskForm, setTaskForm] = useState({
    user: "",
    type: "",
    name: "",
    description: "",
    priority: "",
    date: "",
    status: "",
  });

  const [filterDates, setFilterDates] = useState({
    startDate: "",
    endDate: "",
  });

  const [taskDate, setTaskDate] = useState("");

  // 📅 Open date picker
  const openDatePicker = (type, e) => {
    setCurrentDateType(type);

    // save position of clicked element
    const rect = e.currentTarget.getBoundingClientRect();

    // For taskDate, position above the field; for filter dates (startDate/endDate), position on top of the field
    const datePickerHeight = 220; // height of date picker box
    let topPosition;

    if (type === "taskDate") {
      // Position above the field
      topPosition = rect.top + window.scrollY - datePickerHeight - 10;
    } else if (type === "startDate" || type === "endDate") {
      // Position on top of the field (overlay)
      topPosition = rect.top + window.scrollY;
    } else {
      // Default: position below
      topPosition = rect.bottom + window.scrollY + 10;
    }

    setPickerPosition({
      top: topPosition,
      left: rect.left + window.scrollX,
      width: rect.width
    });

    let savedDate;
    if (type === "taskDate") {
      savedDate = taskDate;
    } else {
      savedDate = filterDates[type];
    }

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
      // Center the selected item in the middle row by scrolling it to center position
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

    if (currentDateType === "taskDate") {
      setTaskDate(picked);
      setTaskForm((s) => ({ ...s, date: picked }));
    } else {
      setFilterDates((prev) => ({ ...prev, [currentDateType]: picked }));
    }

    setIsDatePickerVisible(false);
  };

  const handleScroll = (ref, setIndex, itemCount) => {
    if (!ref.current) return;

    if (scrollTimeout) clearTimeout(scrollTimeout);

    scrollTimeout = setTimeout(() => {
      if (!ref.current) return;
      const { scrollTop } = ref.current;
      const currentIndex = Math.round(scrollTop / ITEM_HEIGHT);

      // Calculate actual index in the original array
      const actualIndex = currentIndex % itemCount;

      setIndex(actualIndex);

      // Only snap if not already at the correct position (avoid auto-scroll)
      const targetScrollTop = currentIndex * ITEM_HEIGHT;
      const diff = Math.abs(scrollTop - targetScrollTop);

      if (diff > 5) {
        ref.current.scrollTo({
          top: targetScrollTop,
          behavior: "smooth",
        });
      }
    }, 150);
  };

  // ScrollDatePicker component (same as Dashboard)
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

  function openAddTask() {
    setTaskForm({
      user: "",
      type: "",
      name: "",
      description: "",
      priority: "",
      date: "",
      status: "",
    });
    // reset picker temp to defaults
    setPickerTmpDate({ day: "02", month: "Feb", year: "2021" });
    setPickerTmpTime({ hour: "04", minute: "30", period: "PM" });
    setAddOpen(true);
  }

  function handleDatePick(dateStr) {
    setTaskForm((s) => ({ ...s, date: dateStr }));
    setDatePickerOpen(false);
  }

  function handleSaveTask() {
    // stub: close dialog; hooking to real data store is up to you
    setAddOpen(false);
  }

  // helper to apply temporary date/time into taskForm (from picker)
  function applyPickerToForm() {
    const dateValue = `${pickerTmpDate.day} ${pickerTmpDate.month} ${pickerTmpDate.year}`;
    const timeValue = `${pickerTmpTime.hour}:${pickerTmpTime.minute} ${pickerTmpTime.period}`;
    setTaskForm((s) => ({ ...s, date: `${dateValue} ${timeValue}` }));
    setDatePickerOpen(false);
  }

  return (
    <div className="tk-page d-flex">
      <LeftNav />

      <div className="tk-content-wrap flex-grow-1">
        <TopNav />

        <div className="p-4">
          <div className="card tk-container-card ">
            <div className="card-body">
              {/* Main header */}
              <div className="d-flex align-items-center justify-content-between tk-header-row">
                <div className="d-flex align-items-center gap-3">
                  
                  <h2 className="tk-title mb-0">Tasks</h2>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <button
                    className="btn btn-outline-secondary tk-filters-btn"
                    onClick={() => setFilterOpen(true)}
                    title="Filters"
                  >
                    {IconFilter && <img src={IconFilter} alt="filters" className="tk-icon-sm" />}
                    <span className="ms-2">Filters</span>
                  </button>
                </div>
              </div>

              {/* Tabs row directly below header */}
              <div className="d-flex align-items-center justify-content-start gap-3 mt-3 tk-tabs-row">
                <button
                  className={`btn ${activeTab === "available" ? "tk-tab-active" : "tk-tab"}`}
                  onClick={() => setActiveTab("available")}
                >
                  Available Tasks <span className="tk-pill muted">18</span>
                </button>

                <button
                  className={` ${activeTab === "backlog" ? "tk-tab-active" : "tk-tab"}`}
                  onClick={() => setActiveTab("backlog")}
                >
                  Backlog Tasks <span className="tk-pill muted">5</span>
                </button>

                <button
                  className={` ${activeTab === "completed" ? "tk-tab-active" : "tk-tab"}`}
                  onClick={() => setActiveTab("completed")}
                >
                  Completed Tasks <span className="tk-pill muted">12</span>
                </button>
              </div>

              {/* Inner sections container: everything (all groups) inside one white rounded section */}
              <div className="tk-sections-card card mt-4">
                <div className="card-body">

                  {/* render all groups inside this single card */}
                  {groups.map((g) => (
                    <div className="tk-group mb-4" key={g.id}>
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <h6 className="tk-group-title mb-0">{g.title} <span className="tk-group-count">{g.count}</span></h6>

                        {/* Add Task floating inside the sections card for quick access (non-fixed) */}
                        <div className="d-flex align-items-center gap-2">
                          {/* If you want Add Task on right of first group only, add condition — here it is not shown */}
                        </div>
                      </div>

                      {/* each group's tasks */}
                      {g.items.map((t) => (
                        <div className="tk-task-card card" key={t.id} onClick={() => {
                          setSelectedTask(t);
                          if (t.title === "Agent Verification") {
                            setAgentModalOpen(true);
                          } else if (t.title === "Builder Verification") {
                            setBuilderModalOpen(true);
                          } else if (t.title === "Account Access Issue") {
                            setIssueModalOpen(true);
                          }
                        }} style={{ cursor: t.title === "New Project Verification" ? "default" : "pointer" }}>
                          <div className="card-body d-flex align-items-start justify-content-between" style={{gap: "16px"}}>
                            <div className="d-flex align-items-center gap-3" style={{flex: "1 1 auto", minWidth: 0, overflow: "hidden"}}>
                              {/* absolute accent (no extra width in flow) */}
                              <div className={`tk-left-accent ${t.colorClass}`} />

                              <div className="tk-task-info" style={{flex: "1 1 auto", minWidth: 0}}>
                                <div className="d-flex align-items-center justify-content-between">
  <div className="tk-task-title">{t.title}</div>
  <button
    className="btn tk-call-btn"
    title="Call"
    style={{ flexShrink: 0, whiteSpace: "nowrap" }}
    onClick={(e) => e.stopPropagation()}
  >
    <span className="ms-1 tk-call-text">Call</span>
    {calladm && <img src={calladm} alt="call" className="tk-call-icon" />}
  </button>
</div>


                                <div className="tk-task-sub">
                                  {t.subtitle}
                                </div>

                                {t.assigned && (
                                  <div className="tk-assigned-text" style={{ fontSize: "13px", color: "#6c757d", marginTop: "4px" }}>
                                    Assigned to: {t.assigned}
                                  </div>
                                )}



                                <div className="tk-head-border">
                                  <div className="tk-borderr"></div>
                                </div>
                                <div className="tk-time-small">

                                 <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
  <img
    src={adminclock}
    alt="time"
    style={{ width: "16px", height: "16px" }}
  />
  {t.timeAgo}
  {/* <img
    src={adminclock}
    alt="time"
    style={{ width: "16px", height: "16px" }}
  /> */}
</div>

                                  <div className={`tk-status-pill ${t.status === "New" ? "tk-status-new" : ""} ${t.status === "Pending" ? "tk-status-pending" : ""} ${t.status === "In Progress" ? "tk-status-progress" : ""} ${t.status === "Backlog" ? "tk-status-backlog" : ""}`} style={{flexShrink: 0, whiteSpace: "nowrap"}}>
                                {t.status}
                              </div>
                                </div>

                              </div>

                            </div>

                            
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}

                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Fixed Add Task button (edge) */}
      <button className="btn btn-dark tk-fixed-add" onClick={openAddTask} title="Add Task" type="button">
        {IconAdd && <img src={IconAdd} alt="add" className="tk-icon-sm invert" />}
        <span className="ms-2">Add Task</span>
      </button>

      {/* FILTER MODAL */}
      {filterOpen && (
        <div className="tk-overlay" onClick={() => setFilterOpen(false)}>
          <div className="tk-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tk-modal-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Filters</h5>
              <button style={{border:'none',backgroundColor:"#fff"}} onClick={() => setFilterOpen(false)} ><img src={close} alt="Close" /></button>
            </div>
            <div className="tk-modal-body">
              <label className="form-label tk-label">Select Dates</label>
              <div className="d-flex gap-2 mb-3">
                <div
                  className="tk-filter-date-field"
                  onClick={(e) => openDatePicker("startDate", e)}
                  style={{ cursor: "pointer" }}
                >
                  <span>{filterDates.startDate || "Select Start Date"}</span>
                  <img src={calendar} alt="calendar" className="tk-calendar-icon" />
                </div>
                <div
                  className="tk-filter-date-field"
                  onClick={(e) => openDatePicker("endDate", e)}
                  style={{ cursor: "pointer" }}
                >
                  <span>{filterDates.endDate || "Select End Date"}</span>
                  <img src={calendar} alt="calendar" className="tk-calendar-icon" />
                </div>
              </div>
              <label className="form-label tk-label">Task Owner</label>
              <select className="form-select mb-3"><option>Select Task Owner</option></select>
              <label className="form-label tk-label">Status</label>
              <select className="form-select"><option>Select Status</option></select>
            </div>
            <div className="tk-modal-actions d-flex justify-content-between align-items-center">
              <button className="btn btn-outline-primary tk-btn-reset">Reset</button>
              <button className="btn btn-primary tk-btn-apply" onClick={() => setFilterOpen(false)}>Apply</button>
            </div>
          </div>
        </div>
      )}

      {/* ADD TASK MODAL */}
      {addOpen && (
        <div className="tk-overlay" onClick={() => setAddOpen(false)}>
          <div className="tk-modal wide" onClick={(e) => e.stopPropagation()}>
            <div className="tk-modal-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Add Task</h5>
              <button style={{border:'none',backgroundColor:"#fff"}} onClick={() => setAddOpen(false)} > <img src={close} alt="Close" /></button>
            </div>

            {/* ===== UPDATED ADD TASK BODY: improved layout + date/time picker trigger ===== */}
            <div className="tk-modal-body">
              <div className="mb-3">
                <label className="form-label tk-label">User</label>
                <select className="form-select" value={taskForm.user} onChange={(e) => setTaskForm({ ...taskForm, user: e.target.value })}>
                  <option value="">Select User</option>
                  <option>John Smith</option>
                  <option>Jane Doe</option>
                  <option>Priya Kumar</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label tk-label">Task Type</label>
                <select className="form-select" value={taskForm.type} onChange={(e) => setTaskForm({ ...taskForm, type: e.target.value })}>
                  <option value="">Select Task Type</option>
                  <option>Site Visit</option>
                  <option>Document Verification</option>
                  <option>Client Call</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label tk-label">Task Name</label>
                <input className="form-control" value={taskForm.name} onChange={(e) => setTaskForm({ ...taskForm, name: e.target.value })} />
              </div>

              <div className="mb-3">
                <label className="form-label tk-label">Description</label>
                <textarea className="form-control" rows="3" value={taskForm.description} onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })} />
              </div>

              <div className="mb-3">
                <label className="form-label tk-label">Priority</label>
                <select className="form-select" value={taskForm.priority} onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}>
                  <option value="">Select Priority</option>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label tk-label">Task Date</label>
                <input
                  className="form-control"
                  value={taskDate}
                  placeholder="Select Date"
                  readOnly
                  onClick={(e) => openDatePicker("taskDate", e)}
                  style={{ cursor: "pointer" }}
                />
              </div>

              <div className="mb-3">
                <label className="form-label tk-label">Task Status</label>
                <select className="form-select" value={taskForm.status} onChange={(e) => setTaskForm({ ...taskForm, status: e.target.value })}>
                  <option value="">Select Task Status</option>
                  <option value="inprogress">In Progress</option>
                  <option value="backlog">Backlog</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="tk-modal-actions d-flex justify-content-end align-items-center">
              <button className=" tk-btn-apply" onClick={handleSaveTask}>ADD</button>
            </div>
          </div>
        </div>
      )}

      {/* DATE PICKER MINI-MODAL (UPDATED: visual pill style + time selection) */}
      {datePickerOpen && (
        <div className="tk-overlay" onClick={() => setDatePickerOpen(false)}>
          <div className="tk-modal small" onClick={(e) => e.stopPropagation()}>
            <div className="tk-modal-header d-flex justify-content-between align-items-center">
              <h6 className="mb-0">Select visit date</h6>
              <button className="btn-close" onClick={() => setDatePickerOpen(false)} />
            </div>

            <div className="tk-modal-body">
              <div className="mb-3">
                <div className="tk-picker-title">Select visit date</div>
                <div className="d-flex gap-2 mt-2 flex-wrap">
                  <button
                    className={`btn tk-date-pill ${pickerTmpDate.day === "01" ? "active" : ""}`}
                    onClick={() => setPickerTmpDate({ day: "01", month: "Jan", year: "2020" })}
                  >
                    01
                  </button>
                  <button
                    className={`btn tk-date-pill ${pickerTmpDate.day === "02" ? "active" : ""}`}
                    onClick={() => setPickerTmpDate({ day: "02", month: "Feb", year: "2021" })}
                  >
                    02
                  </button>
                  <button
                    className={`btn tk-date-pill ${pickerTmpDate.day === "03" ? "active" : ""}`}
                    onClick={() => setPickerTmpDate({ day: "03", month: "Mar", year: "2022" })}
                  >
                    03
                  </button>
                  <button
                    className={`btn tk-date-pill ${pickerTmpDate.day === "04" ? "active" : ""}`}
                    onClick={() => setPickerTmpDate({ day: "04", month: "Apr", year: "2022" })}
                  >
                    04
                  </button>
                </div>
              </div>

              <div className="mb-2">
                <div className="tk-picker-title">Select visit time</div>
                <div className="d-flex gap-2 mt-2 flex-wrap">
                  <button
                    className={`btn tk-time-pill ${pickerTmpTime.hour === "03" ? "active" : ""}`}
                    onClick={() => setPickerTmpTime({ hour: "03", minute: "00", period: "AM" })}
                  >
                    3
                  </button>
                  <button
                    className={`btn tk-time-pill ${pickerTmpTime.hour === "04" ? "active" : ""}`}
                    onClick={() => setPickerTmpTime({ hour: "04", minute: "30", period: "PM" })}
                  >
                    4
                  </button>
                  <button
                    className={`btn tk-time-pill ${pickerTmpTime.hour === "05" ? "active" : ""}`}
                    onClick={() => setPickerTmpTime({ hour: "05", minute: "00", period: "PM" })}
                  >
                    5
                  </button>
                </div>
              </div>
            </div>

            <div className="tk-modal-actions">
              <button className="btn btn-outline-secondary tk-btn-cancel" onClick={() => setDatePickerOpen(false)}>Cancel</button>
              <button
                className="btn btn-primary tk-btn-save"
                onClick={() => { applyPickerToForm(); setDatePickerOpen(false); }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Scroll Date Picker */}
      {openPicker && (
        <ScrollDatePicker
          onCancel={() => setOpenPicker(null)}
          onSave={(val) => {
            const formatted = `${val.day}-${val.month}-${val.year}`;
            if (openPicker === "task") {
              setTaskForm({ ...taskForm, date: formatted });
            } else if (openPicker === "filterStart") {
              setFilterDates({ ...filterDates, startDate: formatted });
            } else if (openPicker === "filterEnd") {
              setFilterDates({ ...filterDates, endDate: formatted });
            }
            setOpenPicker(null);
          }}
        />
      )}

      {/* Custom Date Picker Modal */}
      {isDatePickerVisible &&
        createPortal(
          <>
            {/* 🔹 Full-page transparent dark background */}
            <div
              className="tk-datepicker-fullscreen"
              onClick={() => setIsDatePickerVisible(false)}
            ></div>

            {/* 🔹 Date picker */}
            <div className="tk-datepicker-overlay-centered">
              <div className="tk-datepicker-box">
                <div className="tk-selection-line"></div>

                {/* Day */}
                <div
                  className="tk-datepicker-col"
                  ref={dayRef}
                  onScroll={() =>
                    handleScroll(dayRef, setSelectedDayIdx, days.length)
                  }
                >
                  <div className="tk-datepicker-item tk-spacer"></div>
                  {/* Repeat days 3 times for infinite loop */}
                  {[...days, ...days, ...days].map((d, i) => (
                    <div
                      key={i}
                      className={`tk-datepicker-item ${
                        i % days.length === selectedDayIdx ? "tk-selected" : ""
                      }`}
                    >
                      {d}
                    </div>
                  ))}
                  <div className="tk-datepicker-item tk-spacer"></div>
                </div>

                {/* Month */}
                <div
                  className="tk-datepicker-col"
                  ref={monthRef}
                  onScroll={() =>
                    handleScroll(monthRef, setSelectedMonthIdx, months.length)
                  }
                >
                  <div className="tk-datepicker-item tk-spacer"></div>
                  {/* Repeat months 3 times for infinite loop */}
                  {[...months, ...months, ...months].map((m, i) => (
                    <div
                      key={i}
                      className={`tk-datepicker-item ${
                        i % months.length === selectedMonthIdx ? "tk-selected" : ""
                      }`}
                    >
                      {m}
                    </div>
                  ))}
                  <div className="tk-datepicker-item tk-spacer"></div>
                </div>

                {/* Year */}
                <div
                  className="tk-datepicker-col"
                  ref={yearRef}
                  onScroll={() =>
                    handleScroll(yearRef, setSelectedYearIdx, years.length)
                  }
                >
                  <div className="tk-datepicker-item tk-spacer"></div>
                  {years.map((y, i) => (
                    <div
                      key={i}
                      className={`tk-datepicker-item ${
                        i === selectedYearIdx ? "tk-selected" : ""
                      }`}
                    >
                      {y}
                    </div>
                  ))}
                  <div className="tk-datepicker-item tk-spacer"></div>
                </div>

                <div className="tk-datepicker-actions">
                  <button
                    className="tk-cancel-btn"
                    onClick={() => setIsDatePickerVisible(false)}
                  >
                    Cancel
                  </button>
                  <button className="tk-save-btn" onClick={handleSaveDate}>
                    Save
                  </button>
                </div>
              </div>
            </div>
          </>,
          document.body // ✅ renders outside modal container
        )}

      {/* AGENT VERIFICATION MODAL */}
      {agentModalOpen && selectedTask && (
        <div className="tk-overlay" onClick={() => setAgentModalOpen(false)}>
          <div className="tk-modal small" onClick={(e) => e.stopPropagation()}>
            <div className="tk-modal-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Verification Details</h5>
              <button style={{border:'none',backgroundColor:"#fff"}} onClick={() => setAgentModalOpen(false)} ><img src={close} alt="Close" /></button>
            </div>
            <div className="tk-modal-body">
              <div className="mb-2">
                <strong>Name :</strong> {selectedTask.subtitle}
                <span className="tk-status-pill tk-status-new ms-2">New</span>
              </div>
              <div className="mb-2" style={{fontSize: "13px", color: "#6c757d"}}>
                Location : Hyderabad, Telangana
              </div>
              <div className="tk-borderr" style={{marginBottom: "12px"}}></div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>Verification Type :</strong> Agent
              </div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>Registered</strong>
              </div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>Email :</strong> <span style={{color: "#5b6cf9"}}>michael82@gmail.com</span>
              </div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>Phone no :</strong> 9392854005
              </div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>RERA ID :</strong> RERA2024MH001234
              </div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>Aadhar ID :</strong> 4567 8901 2345
              </div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>PAN ID :</strong> ABCDE1234F
              </div>
              <div className="mb-3">
                <label className="form-label tk-label" style={{fontSize: "13px", fontWeight: "bold"}}>Feedback</label>
                <textarea className="form-control" rows="3" placeholder="Enter your feedback"></textarea>
              </div>
            </div>
            <div className="tk-modal-actions d-flex justify-content-between align-items-center">
              <button className="btn btn-outline-danger" style={{flex: 1, marginRight: "8px", borderRadius: "8px"}} onClick={() => setAgentModalOpen(false)}>Reject</button>
              <button className="btn" style={{flex: 1, background: "linear-gradient(90deg, #9292FF 0%, #6F70FA 100%)", color: "white", borderRadius: "8px"}} onClick={() => setAgentModalOpen(false)}>Accept</button>
            </div>
          </div>
        </div>
      )}

      {/* BUILDER VERIFICATION MODAL */}
      {builderModalOpen && selectedTask && (
        <div className="tk-overlay" onClick={() => setBuilderModalOpen(false)}>
          <div className="tk-modal small" onClick={(e) => e.stopPropagation()}>
            <div className="tk-modal-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Verification Details</h5>
              <button style={{border:'none',backgroundColor:"#fff"}} onClick={() => setBuilderModalOpen(false)} ><img src={close} alt="Close" /></button>
            </div>
            <div className="tk-modal-body">
              <div className="mb-2">
                <strong>Name :</strong> {selectedTask.subtitle.replace("Builder : ", "")}
                <span className="tk-status-pill tk-status-pending ms-2">Pending</span>
              </div>
              <div className="mb-2" style={{fontSize: "13px", color: "#6c757d"}}>
                Location : Hyderabad, Telangana
              </div>
              <div className="tk-borderr" style={{marginBottom: "12px"}}></div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>Verification Type :</strong> Builder
              </div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>Registered</strong>
              </div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>Email :</strong> <span style={{color: "#5b6cf9"}}>Skyline12@gmail.com</span>
              </div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>Phone no :</strong> 9393893305
              </div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>Tan no :</strong> 7890 1234 5678
              </div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>PAN ID :</strong> FGHIJ5678K
              </div>
              <div className="mb-3">
                <label className="form-label tk-label" style={{fontSize: "13px", fontWeight: "bold"}}>Feedback</label>
                <textarea className="form-control" rows="3" placeholder="Enter your feedback"></textarea>
              </div>
            </div>
            <div className="tk-modal-actions d-flex justify-content-between align-items-center">
              <button className="btn btn-outline-danger" style={{flex: 1, marginRight: "8px", borderRadius: "8px"}} onClick={() => setBuilderModalOpen(false)}>Reject</button>
              <button className="btn" style={{flex: 1, background: "linear-gradient(90deg, #9292FF 0%, #6F70FA 100%)", color: "white", borderRadius: "8px"}} onClick={() => setBuilderModalOpen(false)}>Accept</button>
            </div>
          </div>
        </div>
      )}

      {/* ACCOUNT ACCESS ISSUE MODAL */}
      {issueModalOpen && selectedTask && (
        <div className="tk-overlay" onClick={() => setIssueModalOpen(false)}>
          <div className="tk-modal small" onClick={(e) => e.stopPropagation()}>
            <div className="tk-modal-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Account Access Issue</h5>
              <button style={{border:'none',backgroundColor:"#fff"}} onClick={() => setIssueModalOpen(false)} ><img src={close} alt="Close" /></button>
            </div>
            <div className="tk-modal-body">
              <div className="mb-2" style={{fontSize:"12px",fontWeight:"500"}}>
                <strong>Reported By :</strong> {selectedTask.subtitle}
                <span className="tk-status-pill tk-status-progress ms-2">In Progress</span>
              </div>
              <div className="mb-2" style={{fontSize: "13px", color: "#6c757d"}}>
                Location : Hyderabad, Telangana
              </div>
              <div className="tk-borderr" style={{marginBottom: "12px"}}></div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>Reported Time :</strong> 30 minutes ago
              </div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>Issue :</strong> The builder is unable to log into their account due to repeated credential mismatch errors.
              </div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>Email :</strong> <span style={{color: "#5b6cf9"}}>Skyline12@gmail.com</span>
              </div>
              <div className="mb-2" style={{fontSize: "13px"}}>
                <strong>Phone no :</strong> 9393893305
              </div>
              <div className="mb-3">
                <label className="form-label tk-label" style={{fontSize: "13px", fontWeight: "bold"}}>Feedback</label>
                <textarea className="form-control" rows="3" placeholder="Enter your feedback"></textarea>
              </div>
            </div>
            <div className="tk-modal-actions d-flex justify-content-between align-items-center">
              <button className="btn btn-outline-danger" style={{flex: 1, marginRight: "8px", borderRadius: "8px"}} onClick={() => setIssueModalOpen(false)}>Backlog</button>
              <button className="btn" style={{flex: 1, background: "linear-gradient(90deg, #9292FF 0%, #6F70FA 100%)", color: "white", borderRadius: "8px"}} onClick={() => setIssueModalOpen(false)}>Resolve</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
