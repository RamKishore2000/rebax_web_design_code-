import React, { useState, useRef, useEffect, useMemo } from "react";

import taskIcon from "../assets/tot.png";
import taskIcon1 from "../assets/act.png";
import taskIcon2 from "../assets/pro.png";
import taskIcon3 from "../assets/boo.png";
import taskIcon4 from "../assets/inv.png";
import taskIcon5 from "../assets/sti.png";
import export1 from "../assets/export.svg";
import filter1 from "../assets/filter1.svg";

import LeftNav from "../Agency/Common/AgencyLeftNav";
import TopNav from "../Agency/Common/AgencyTopNav";
import "../assets/styles/dashboard.css";
import "../assets/styles/CRMFilterModal.css";
import close from "../assets/img/close-square.svg";
import { createPortal } from "react-dom";


import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { Modal, Form, Button } from "react-bootstrap";
import calendar from "../assets/img/calendar.svg";
import up from "../assets/img/up.svg";
import down from "../assets/img/down.svg"
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartDataLabels
);

const Dashboard = () => {
  const [active, setActive] = useState("This Year");
  const [hiddenDatasetsSource, setHiddenDatasetsSource] = useState({});
  const [hiddenDatasetsLead, setHiddenDatasetsLead] = useState({});
  const [showAllLeads, setShowAllLeads] = useState(true);
  const [showAllSources, setShowAllSources] = useState(true);


 
 const [selectedTab, setSelectedTab] = useState("This Year");
  const [showFilterModal, setShowFilterModal] = useState(false);
const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0, width: 0 });

 
  // 📅 Custom Date Picker States
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [currentDateType, setCurrentDateType] = useState("");
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(0);
  const [selectedYearIdx, setSelectedYearIdx] = useState(0);
    const [openDropdown, setOpenDropdown] = useState(null);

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
const toggleDataset = (chart, index) => {
  if (chart === "source") {
    setHiddenDatasetsSource((prev) => {
      const newHidden = { ...prev };
      newHidden[index] = !newHidden[index]; // toggle only that one
      setShowAllSources(false); // disable "Select All"
      return newHidden;
    });
  } else {
    setHiddenDatasetsLead((prev) => {
      const newHidden = { ...prev };
      newHidden[index] = !newHidden[index]; // toggle only that one
      setShowAllLeads(false); // disable "Select All"
      return newHidden;
    });
  }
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
const handleToggleAllLeads = () => {
  setShowAllLeads((prev) => {
    const newState = !prev;
    const newHidden = {};
    leadChartData.datasets.forEach((_, i) => {
      newHidden[i] = !newState; // show all if ON, hide all if OFF
    });
    setHiddenDatasetsLead(newHidden);
    return newState;
  });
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
  const handleApplyFilters = () => {
    console.log("Applied Filters:", filters);
    setShowFilterModal(false);
  };
  const stats = {
    "This Month": {
      total: 80,
      active: 70,
      prospect: 45,
      booked: 30,
      invoice: 25,
      siteVisit: 40,
    },
    "Previous Month": {
      total: 120,
      active: 100,
      prospect: 65,
      booked: 50,
      invoice: 48,
      siteVisit: 70,
    },
    "This Year": {
      total: 186,
      active: 173,
      prospect: 126,
      booked: 112,
      invoice: 121,
      siteVisit: 146,
    },
  };

  const styles = {
    tabGroup: {
      display: "flex",
      background: "#F6F8FA",
      borderRadius: "30px",
       border:"1px solid #EFEFEF",
      padding: "4px",
      gap: "4px",
      width: "fit-content",
      marginBottom: "20px",
    },
    tabBtn: {
     flex: 1,
  padding: "8px 16px",
  border: "none",
  borderRadius: "24px",
  background: "transparent",
  cursor: "pointer",
  color: "#7A7A7A",
  fontWeight: 400,
  fontSize: "14px",
  whiteSpace: "nowrap",
  transition: "all 0.3s",
  fontFamily: "Poppins",
  fontStyle: "normal",
  lineHeight: "100%",
  letterSpacing: "0%",
    },
    activeTab: { background: "#1E1E2D", color: "#fff" },
    cardGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "20px",
      marginBottom: "40px",
    },
    card: {
      background: "#fff",
      border: "1px solid #e5e7eb",
      borderRadius: "12px",
      padding: "15px",
      display: "flex",
      flexDirection: "column",
      gap: "5px",
      height: "131px",
    },
   cardTitle: {
  fontFamily: "Poppins",
  fontWeight: 500,
  fontStyle: "normal",
  fontSize: "14px",
  lineHeight: "100%",
  letterSpacing: "0",
  verticalAlign: "middle",
  color:"#4D4D4D"
},

  cardNumber: {
  fontFamily: "Poppins",
  fontWeight: 600,
  fontStyle: "normal",
  fontSize: "32px",
  lineHeight: "100%",
  letterSpacing: "0",
  verticalAlign: "middle",
  color:"#000000",
  marginBottom:"10px"
},

    cardNote: {
  fontFamily: "Poppins",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize: "12px",
  lineHeight: "100%",
  letterSpacing: "0",
  verticalAlign: "middle",
  color:"#7B7B7B"
},
    chartContainer: {
      background: "#fff",
      padding: "20px",
      borderRadius: "12px",
      border: "1px solid #e5e7eb",
      marginBottom: "20px",
    },
  };

  // ✅ Lead Analytics Data
  // ✅ Lead Analytics Data
const leadChartData = {
  labels:
    active === "This Year"
      ? ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
      : ["Jan"],
  datasets: [
    
    {
      label: "Active Leads",
      data: active === "This Year" ? [70,90,85,95,100,80,110,120,105,95,100,110] : [70],
      backgroundColor: "#22c55e",
      barThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined,
      maxBarThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined
    },
    {
      label: "Prospect Leads",
      data: active === "This Year" ? [40,50,45,60,70,55,65,80,75,60,70,65] : [40],
      backgroundColor: "#6366f1",
      barThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined,
      maxBarThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined
    },
    {
      label: "Booked Leads",
      data: active === "This Year" ? [30,40,35,50,55,45,60,70,65,55,60,50] : [30],
      backgroundColor: "#3b82f6",
      barThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined,
      maxBarThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined
    },
    {
      label: "Invoices sent",
      data: active === "This Year" ? [20,25,30,28,35,30,40,45,42,38,40,50] : [20],
      backgroundColor: "#ec4899",
      barThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined,
      maxBarThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined
    },
    {
      label: "Site Visits",
      data: active === "This Year" ? [50,55,60,65,70,68,75,80,85,78,82,90] : [50],
      backgroundColor: "#f59e0b",
      barThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined,
      maxBarThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined
    },
  ],
};


  // ✅ Source Analytics Data
  const sourceChartData = {
    labels:
      active === "This Year"
        ? ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
        : ["Jan"],
    datasets: [
      {
        label: "99 Acres",
        data: active === "This Year" ? [120,100,90,110,130,115,125,140,135,120,125,130] : [120],
        backgroundColor: "#d7e64e",
        barThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined,
        maxBarThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined
      },
      {
        label: "Magic Bricks",
        data: active === "This Year" ? [80,95,85,90,100,92,110,120,115,105,110,118] : [80],
        backgroundColor: "#007bff",
        barThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined,
        maxBarThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined
      },
      {
        label: "Google",
        data: active === "This Year" ? [40,50,55,60,70,65,75,85,80,78,82,90] : [40],
        backgroundColor: "#a75c30",
        barThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined,
        maxBarThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined
      },
      {
        label: "Facebook",
        data: active === "This Year" ? [30,35,40,42,48,45,50,55,53,50,52,60] : [30],
        backgroundColor: "#c82333",
        barThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined,
        maxBarThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined
      },
      {
        label: "Housing",
        data: active === "This Year" ? [20,25,30,28,35,32,38,40,42,38,40,45] : [20],
        backgroundColor: "#1f77b4",
        barThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined,
        maxBarThickness: (active === "This Month" || active === "Previous Month") ? 120 : undefined
      },
    ],
  };

  // ✅ Toggle functions


  const getDisplayData = (chart) => {
    const hidden = chart === "source" ? hiddenDatasetsSource : hiddenDatasetsLead;
    const baseData = chart === "source" ? sourceChartData : leadChartData;
    return {
      ...baseData,
      datasets: baseData.datasets.map((ds, i) => ({
        ...ds,
        hidden: hidden[i] || false,
      })),
    };
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: false },
      datalabels: {
        color: "white",
        anchor: "center",
        align: "center",
        font: { weight: "bold" },
      },
    },
    scales: {
      x: {
        stacked: true,
        ticks: { display: active === "This Year" },
        grid: { drawTicks: false, drawBorder: false, drawOnChartArea: false },
        barPercentage: (active === "This Month" || active === "Previous Month") ? 0.3 : 0.7,
        categoryPercentage: active === "This Year" ? 0.5 : 0.8,
      },
      y: {
        stacked: true,
        ticks: { display: false },
        grid: { drawTicks: false, drawBorder: false, drawOnChartArea: false },
      },
    },
  };

  return (
    <div style={{marginTop:"72px" }}>
      <LeftNav />
      <div className="main-content" style={{ marginLeft: "250px"  }}>
        <TopNav />
            <div className="p-4">
        <div className="dashboard " style={{border: "1px solid #E2E4E9",borderRadius:"10px"  }}>
          {/* Tabs */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="dashboard-text px-3 mb-4">Dashboard</div>
            <div className="d-flex justify-content-center align-items-center">
              <button className="export-btn me-2">
                <img src={export1} alt="export" />
                <span className="export-text">Export</span>
              </button>
              <button className="export-btn me-2"
               onClick={() => setShowFilterModal(true)}>
                <img src={filter1} alt="filter" />
                <span className="export-text">Filters</span>
              </button>
            </div>
          </div>

          <div style={styles.tabGroup}>
            {["This Month", "Previous Month", "This Year"].map((btn) => (
              <button
                key={btn}
                onClick={() => setActive(btn)}
                style={{
                  ...styles.tabBtn,
                  ...(active === btn ? styles.activeTab : {}),
                }}
              >
                {btn}
              </button>
            ))}
          </div>

          {/* Cards */}
          <div style={styles.cardGrid}>
            {[
              { title: "Total Leads", icon: taskIcon, value: stats[active].total },
              { title: "Active Leads", icon: taskIcon1, value: stats[active].active },
              { title: "Prospect Leads", icon: taskIcon2, value: stats[active].prospect },
              { title: "Booked Leads", icon: taskIcon3, value: stats[active].booked },
              { title: "Invoice Sent", icon: taskIcon4, value: stats[active].invoice },
              { title: "Site Visit Done", icon: taskIcon5, value: stats[active].siteVisit },
            ].map((card, i) => (
              <div style={styles.card} key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={styles.cardTitle}>{card.title}</span>
                  <img src={card.icon} alt={card.title} style={{ width: "35px", height: "35px" }} />
                </div>
                <span style={styles.cardNumber}>{card.value}</span>
                <span style={styles.cardNote}>vs previous month</span>
              </div>
            ))}
          </div>

          {/* Lead Analytics */}
          <div style={{ alignItems: "center", marginBottom: "8px" }}>
           <h3
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "24px",
    lineHeight: "18px",
    letterSpacing: "0",
    color:"#1E1E2D"
  }}
>
  Lead Analytics
</h3>

            <span style={{ fontSize: "14px", color: "#6b7280" }}>
              {active === "This Year" ? "Jan - Dec" : "Jan"}
            </span>
          </div>
          <div style={styles.chartContainer}>
            <Bar data={getDisplayData("lead")} options={chartOptions} />
          </div>
        

         <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(3, auto)",
    justifyContent: "center",
    gap: "20px 40px",
    marginTop: "15px",
    marginBottom: "20px",
  }}
>
    <div
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    position: "relative",
  }}
>
  <div style={{ position: "relative", display: "inline-block" }}>
    <input
      type="checkbox"
      checked={showAllLeads}
      onChange={handleToggleAllLeads}
      style={{
        appearance: "none",
        width: "18px",
        height: "18px",
        borderRadius: "3px",
        border: "2px solid #111827",
        backgroundColor: showAllLeads ? "#111827" : "#fff",
        cursor: "pointer",
      }}
    />
    {/* ✅ Tick mark visible only when checked */}
    {showAllLeads && (
      <span
        style={{
          position: "absolute",
          top: "-2px",
          left: "4px",
          fontSize: "13px",
          color: "#fff",
          fontWeight: "bold",
          pointerEvents: "none",
        }}
      >
        ✓
      </span>
    )}
  </div>

  <span style={{ fontWeight: 600, fontSize: "15px" }}>Select all</span>
</div>

{leadChartData.datasets.map((ds, i) => (
  <label
    key={i}
    style={{
      display: "flex",
      alignItems: "center",
      gap: "6px",
      cursor: "pointer",
      position: "relative",
    }}
  >
    <div style={{ position: "relative", display: "inline-block" }}>
      <input
        type="checkbox"
        checked={!hiddenDatasetsLead[i]}
        onChange={() => toggleDataset("lead", i)}
        style={{
          appearance: "none",
          width: "18px",
          height: "18px",
          borderRadius: "3px",
          border: `1px solid ${ds.backgroundColor}`,
          backgroundColor: hiddenDatasetsLead[i]
            ? "#fff"
            : ds.backgroundColor,
          cursor: "pointer",
        }}
      />
      {/* ✅ Tick mark overlay when checked */}
      {!hiddenDatasetsLead[i] && (
        <span
          style={{
            position: "absolute",
            top: "-2px",
            left: "4px",
            color: "#fff",
            fontSize: "13px",
            fontWeight: "bold",
            pointerEvents: "none",
          }}
        >
          ✓
        </span>
      )}
    </div>
    <span style={{ fontSize: "15px" }}>{ds.label}</span>
  </label>
))}

</div>

          {/* Source Analytics */}
          <div style={{ alignItems: "center", marginBottom: "8px" }}>
            <h3 style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "24px",
    lineHeight: "18px",
    letterSpacing: "0",
    color:"#1E1E2D"
  }}
>
              Source Analytics
            </h3>
            <span style={{ fontSize: "14px", color: "#6b7280" }}>
              {active === "This Year" ? "Jan - Dec" : "Jan"}
            </span>
          </div>
          <div style={styles.chartContainer}>
            <Bar data={getDisplayData("source")} options={chartOptions} />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, auto)",
              justifyContent: "center",
              gap: "20px 40px",
              marginTop: "15px",
              marginBottom: "20px",
            }}
          >
           <div
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    position: "relative",
  }}
>
  <div style={{ position: "relative", display: "inline-block" }}>
    <input
      type="checkbox"
      checked={showAllSources}
      onChange={() => {
        setShowAllSources((prev) => {
          const newState = !prev;
          const newHidden = {};

          // ✅ ON → show all
          // ❌ OFF → hide all
          sourceChartData.datasets.forEach((_, i) => {
            newHidden[i] = !newState;
          });

          setHiddenDatasetsSource(newHidden);
          return newState;
        });
      }}
      style={{
        appearance: "none",
        width: "18px",
        height: "18px",
        borderRadius: "3px",
        border: "2px solid #111827",
        backgroundColor: showAllSources ? "#111827" : "#fff",
        cursor: "pointer",
      }}
    />

    {/* ✅ Tick mark visible when checked */}
    {showAllSources && (
      <span
        style={{
          position: "absolute",
          top: "-2px",
          left: "4px",
          fontSize: "13px",
          color: "#fff",
          fontWeight: "bold",
          pointerEvents: "none",
        }}
      >
        ✓
      </span>
    )}
  </div>

  <span style={{ fontWeight: 600, fontSize: "15px" }}>Select All</span>
</div>


            {sourceChartData.datasets.map((ds, i) => (
  <label
    key={i}
    style={{
      display: "flex",
      alignItems: "center",
      gap: "6px",
      cursor: "pointer",
      position: "relative",
    }}
  >
    <div style={{ position: "relative", display: "inline-block" }}>
      <input
        type="checkbox"
        checked={!hiddenDatasetsSource[i]}
        onChange={() => toggleDataset("source", i)}
        style={{
          appearance: "none",
          width: "18px",
          height: "18px",
          borderRadius: "3px",
          border: `1px solid ${ds.backgroundColor}`,
          backgroundColor: hiddenDatasetsSource[i]
            ? "#fff"
            : ds.backgroundColor,
          cursor: "pointer",
        }}
      />
      {/* ✅ Tick mark overlay when checked */}
      {!hiddenDatasetsSource[i] && (
        <span
          style={{
            position: "absolute",
            top: "-2px",
            left: "4px",
            color: "#fff",
            fontSize: "13px",
            fontWeight: "bold",
            pointerEvents: "none",
          }}
        >
          ✓
        </span>
      )}
    </div>
    <span style={{ fontSize: "15px" }}>{ds.label}</span>
  </label>
))}

          </div>
        </div>
        </div>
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
  );
};

export default Dashboard;
