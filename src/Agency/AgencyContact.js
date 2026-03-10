import React, { useState } from "react";

import phone from '../assets/blue.png'



import { FaChevronDown,FaChevronUp } from "react-icons/fa";
import { FaPhone, FaWhatsapp, FaClock } from "react-icons/fa";
import LeftNav from "../Agency/Common/AgencyLeftNav";
import TopNav from "../Agency/Common/AgencyTopNav";
import "../assets/styles/dashboard.css";

import pd from '../assets/pd.png'

import cal from "../assets/cld.png"
import { useParams, useNavigate } from "react-router-dom";



import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { FaUserPlus } from "react-icons/fa";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ChartDataLabels);

const Dashboard = () => {
 const [active, setActive] = useState("Contact");
  const [hiddenDatasetsSource, setHiddenDatasetsSource] = useState({});
  const [hiddenDatasetsLead, setHiddenDatasetsLead] = useState({});
  const [addLeadOpen, setAddLeadOpen] = useState(false);

const [open, setOpen] = React.useState(false);
const [filtersOpen, setFiltersOpen] = useState(false);
const [registeredOnly, setRegisteredOnly] = useState(true);
const [status, setStatus] = useState("Active");
const navigate = useNavigate();
  const [comments, setComments] = useState("");
const toggleCard = (id) => {
  setOpen((prev) => (prev === id ? null : id));
};
// static options
const LEAD_STATUS = ["New", "Contacted", "Qualified", "Won", "Lost"];
const LEAD_SOURCE = ["Magic Bricks", "99acres", "NoBroker", "Website", "Walk-in", "Referral"];
const ATTACHED_PROJECTS = ["Elemental Village", "Skyline Greens", "Sunrise Residency", "Ocean View"];
const REGISTERED_PROJECTS = ["Reg-Project A", "Reg-Project B", "Reg-Project C"];
const REGISTERED_BUILDERS = ["Builder One", "Builder Two", "Builder Three"];
const MARKED_LEADS = ["Hot", "Warm", "Cold"];
const INVOICE_STAGES = ["Draft", "Sent", "Partially Paid", "Paid", "Overdue"];
const INVOICE_STATUS = ["Pending", "Processing", "Completed", "Cancelled"];

  

  const styles = {
    layout: { display: "flex", height: "100vh", background: "#f9fafb" },
    content: { flex: 1, padding: "20px", display: "flex", flexDirection: "column" },
    header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" },
    title: { fontSize: "20px", fontWeight: "bold" },
    filters: { display: "flex", gap: "10px" },
    
    actionBtn: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      padding: "8px 14px",
      border: "1px solid #d1d5db",
      borderRadius: "6px",
      background: "#fff",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "500",
      color: "#111827",
    },
    actionBtn1:{
 display: "flex",
      alignItems: "center",
      gap: "6px",
      padding: "8px 14px",
    
      borderRadius: "6px",
      background: "#fff",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "500",
      color: "#fff",
      backgroundColor:"#262626"
    },
    
        tabGroup: { display: "flex", background: "#e5e7eb", borderRadius: "30px", padding: "4px", gap: "4px", width: "30%", marginBottom: "20px" },
    tabBtn: { flex: 1, padding: "8px 16px", border: "none", borderRadius: "24px", background: "transparent", cursor: "pointer", color: "#374151", fontWeight: "500", fontSize: "13px", whiteSpace: "nowrap", transition: "all 0.3s" },
    activeTab: { background: "#1E1E2D",  color: "#fff" },
    cardGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginBottom: "40px" },
  
    chartContainer: { background: "#fff", padding: "20px", borderRadius: "12px", border: "1px solid #e5e7eb", marginBottom: "20px" },
    sidebar: {
      height: "100vh",
      width: "220px",
      background: "#fff",
      borderRight: "1px solid #e5e7eb",
      display: "flex",
      flexDirection: "column",
      padding: "20px"
    },
    logo: {
      fontSize: "22px",
      fontWeight: "bold",
      marginBottom: "30px"
    },
    menu: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      width: "100%"
    },
    menuItem: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "10px",
      borderRadius: "8px",
      color: "#374151",
      textDecoration: "none",
      fontSize: "15px",
      fontWeight: "500",
      transition: "background 0.2s ease"
    },
    menuItemActive: {
      background: "#6F70FA",
      color: "#fff"
    },
    icon: {
      width: "20px",
      height: "20px",
      objectFit: "contain"
    },
    iconActive: {
      filter: "brightness(0) invert(1)"
    },
     card: {
      display: "flex",
      width: "100%",
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      overflow: "hidden",
      fontFamily: "sans-serif",
      marginBottom: "20px",
    },
    leftStrip: {
      width: "48px",
      background: "#FE6C71",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "10px 0",
    },
     leftStrip1: {
      width: "48px",
      background: "#678DFF",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "10px 0",
    },
    leftStrip2: {
      width: "48px",
      background: "    #6CBECD",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "10px 0",
    },

    rightContent: {
      width: "90%",
      padding: "10px 15px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    },
    topRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "8px",
    },
    name: {
      fontWeight: "bold",
      fontSize: "16px",
    },
    callBtn: {
      background: "#4F92FF",
      border: "none",
      borderRadius: "6px",
      padding: "6px 10px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "6px",
      color:"#EBFBFB"
    },
    callBtn1: {
      background: "#10B981",
      border: "none",
      borderRadius: "6px",
      padding: "6px 10px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "6px",
      color:"#EBFBFB"
    },
    middleRow: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontSize: "14px",
      color: "#555",
      marginBottom: "8px",
      backgroundColor:"#FF6B6B1A",
      borderRadius:"10px",
      width:"160px",
      justifyContent:"center",
      padding:"2px"
    },
    divider: {
      height: "1px",
      background: "#e5e7eb",
      margin: "6px 0",
    },
    bottomRow: {
      display: "flex",
      justifyContent: "space-between",
      fontSize: "14px",
      color: "#333",
    },
       row: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontSize: "14px",
      color: "#555",
      marginBottom:"10px"
    },
    badge: {
      background: "#ECEFF7", // 🔴 red background (you can change later)
      color: "#000",
      fontSize: "12px",
      fontWeight: "bold",
      padding: "2px 6px",
      borderRadius: "6px",
      marginLeft: "4px",
    },
    // --- Modal styles (add inside styles) ---
modalBackdrop: {
  position: "fixed",
  inset: 0,
  background: "rgba(17,24,39,0.45)",
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "center",
  padding: 16,
  zIndex: 50,
},
modalSheet: {
  width: "100%",
  maxWidth: 640,
  background: "#fff",
  borderRadius: 12,
  boxShadow: "0 20px 40px rgba(0,0,0,.2)",
  overflow: "hidden",
  marginTop: 24,
},
modalSelectControl: {
  width: "100%",
  height: 44,
  borderRadius: 10,
  border: "1px solid #e5e7eb",
  background: "#f9fafb",
  padding: "0 12px",
  color: "#111827",
  fontSize: 14,
  outline: "none",
},

modalHeader: {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "14px 16px",
  borderBottom: "1px solid #f3f4f6",
},
modalTitle: { margin: 0, fontWeight: 600, color: "#111827", fontSize: 18 },
modalCloseBtn: {
  width: 28, height: 28, borderRadius: 8,
  background: "#F3F4F6", border: "1px solid #E5E7EB", cursor: "pointer",
},
modalContent: { padding: "12px 16px", maxHeight: "70vh", overflowY: "auto" },
modalRow: {
  display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14,
},
modalLabel: { display: "block", fontSize: 13, color: "#6B7280", marginBottom: 8 },
modalInputWrap: { position: "relative",width:"85%" },
modalInputWrap1: { position: "relative",width:"85%" },
modalInput: {
  width: "100%", height: 40, borderRadius: 10, border: "1px solid #e5e7eb",
  background: "#fff", padding: "0 38px 0 12px", outline: "none", color: "#111827",
},
modalInputIcon: {
  position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)",
  fontSize: 14, color: "#9CA3AF", pointerEvents: "none",
},
modalSelect: {
  height: 44, borderRadius: 10, border: "1px solid #e5e7eb", background: "#f9fafb",
  padding: "0 12px", display: "flex", alignItems: "center", justifyContent: "space-between",
},
modalFooter: {
  display: "flex", justifyContent: "flex-end", gap: 12,
  padding: "12px 16px", borderTop: "1px solid #f3f4f6",
},
modalSecondaryBtn: {
  padding: "10px 14px", borderRadius: 10, border: "1px solid #e5e7eb",
  background: "#fff", color: "#111827", cursor: "pointer", fontSize: 14,
},
modalPrimaryBtn: {
  padding: "10px 14px", borderRadius: 10, border: "none",
  background: "#111827", color: "#fff", cursor: "pointer", fontSize: 14,
},
addModalBackdrop: {
  position: "fixed",
  inset: 0,
  background: "rgba(17,24,39,0.45)",
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "center",
  padding: 16,
  zIndex: 50,
},
addModalSheet: {
  width: "100%",
  maxWidth: 640,
  background: "#fff",
  borderRadius: 12,
  boxShadow: "0 20px 40px rgba(0,0,0,.2)",
  overflow: "hidden",
  marginTop: 24,
},
addModalHeader: {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "14px 16px",
  borderBottom: "1px solid #f3f4f6",
},
addModalTitle: { margin: 0, fontWeight: 600, color: "#111827", fontSize: 18 },
addModalCloseBtn: {
  width: 28, height: 28, borderRadius: 8,
  background: "#F3F4F6", border: "1px solid #E5E7EB", cursor: "pointer",
},
addModalContent: {
  padding: "16px",
  display: "flex",
  flexDirection: "column",
  gap: "14px",
  maxHeight: "60vh",      // limits height
  overflowY: "auto",      // enables scrolling
},
addModalInput: {
  width: "95%", height: 44,
  borderRadius: 10, border: "1px solid #e5e7eb",
  padding: "0 12px",
  fontSize: 14,
  outline: "none",
},
addModalSelect: {
  width: "100%", height: 44,
  borderRadius: 10, border: "1px solid #e5e7eb",
  background: "#f9fafb", padding: "0 12px",
  fontSize: 14, color: "#111827",
},
addModalFooter: {
  display: "flex",
  justifyContent: "flex-end",
  padding: "12px 16px",
  borderTop: "1px solid #f3f4f6",
},
addModalPrimaryBtn: {
  padding: "10px 20px",
  borderRadius: 8,
  border: "none",
  background: "#6F70FA",
  color: "#fff",
  fontWeight: "600",
  cursor: "pointer",
},



  };

  // Data for Source Analytics chart
  const sourceChartData = {
    labels: active === "This Year" ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] : ['Jan'],
    datasets: [
      { label: 'Dataset 1', data: active === "This Year" ? [180, 137, 180, 137, 180, 137, 180, 137, 180, 137, 180, 137] : [180], backgroundColor: '#d7e64e' },
      { label: 'Dataset 2', data: active === "This Year" ? [23, 126, 23, 126, 23, 126, 23, 126, 23, 126, 23, 126] : [23], backgroundColor: '#007bff' },
      { label: 'Dataset 3', data: active === "This Year" ? [107, 83, 107, 83, 107, 83, 107, 83, 107, 83, 107, 83] : [107], backgroundColor: '#a75c30' },
      { label: 'Dataset 4', data: active === "This Year" ? [64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64] : [64], backgroundColor: '#c82333' },
      { label: 'Dataset 5', data: active === "This Year" ? [126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126] : [126], backgroundColor: '#1f77b4' },
    ]
  };

  // Data for Lead Analytics chart (same structure as source)
  const leadChartData = { ...sourceChartData };

  const toggleDataset = (chart, index) => {
    if (chart === 'source') setHiddenDatasetsSource(prev => ({ ...prev, [index]: !prev[index] }));
    else setHiddenDatasetsLead(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const getDisplayData = (chart) => {
    const hidden = chart === 'source' ? hiddenDatasetsSource : hiddenDatasetsLead;
    const baseData = chart === 'source' ? sourceChartData : leadChartData;
    return {
      ...baseData,
      datasets: baseData.datasets.map((ds, i) => ({ ...ds, hidden: hidden[i] || false }))
    };
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: false },
      datalabels: { color: 'white', anchor: 'center', align: 'center', font: { weight: 'bold' } }
    },
    scales: {
      x: {
        stacked: true,
        ticks: {
          display: active === "This Year" // show labels only for yearly view
        },
        grid: { drawTicks: false, drawBorder: false, drawOnChartArea: false }
      },
      y: {
        stacked: true,
        ticks: { display: false },
        grid: { drawTicks: false, drawBorder: false, drawOnChartArea: false }
      }
    }
  };


  return (
   <div style={{marginTop:"72px" }}>
             <LeftNav />
             <div className="main-content" style={{ marginLeft: "250px"  }}>
               <TopNav />
      

 <div className="p-4">
        <div className="dashboard " style={{border: "1px solid #E2E4E9",borderRadius:"10px"  }}>
        {/* Search bar and profile section */}
        {/* Search bar and profile section */}
        <div className="d-flex justify-content-between align-items-center mb-4">
           <div className="dashboard-text px-3 mb-4">Builder Contact</div>
       
              <div style={{display:"flex", alignItems: "center",justifyContent:"center", gap: "5px",}}>
                <span
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "100%",
    letterSpacing: "0%",
    color:"#656565"
    
  }}
>
  Total Leads :
</span>

                   <span style={{color:"blue", fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "100%",
    letterSpacing: "0%",}}> 25</span>
                </div>
               
          </div>


       

        {/* Tabs */}
        <div style={styles.tabGroup}>
          {["Contact", "Dialed" ].map((btn) => (
            <button key={btn} onClick={() => setActive(btn)} style={{ ...styles.tabBtn, ...(active === btn ? styles.activeTab : {}) }}>
              {btn}
            </button>
          ))}
        </div>

        {/* Cards */}
      {active === "Contact" && (
         <>
 <div
      style={{
        border: "1px solid #e5e7eb",
        marginBottom: "20px",
        borderRadius: "8px",
        background: "#fff",
      }}
    >
      {/* Collapsed Header */}
      <div
        onClick={() => toggleCard(1)}
        style={{
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
        }}
      >
        {/* Left side (Name, phone, date, status) */}
    <div style={{ flex: 1, minWidth: 0 }}>
  {/* Row: avatar + name + status pill */}
<div style={{ display: "flex", alignItems: "center", gap: 12 }}>
  {/* Avatar (your SH image / company logo) */}
  <img
    src={phone} // <-- replace with your image
    alt="Profile"
    style={{
      width: 40,
      height: 40,
      borderRadius: "50%",
      objectFit: "cover",
    }}
  />

  {/* Texts (stacked vertically) */}
  <div style={{ display: "flex", flexDirection: "column" }}>
    {/* Row 1: Name + status pill */}
    <div style={{ display: "flex", alignItems: "center", gap: 8 ,marginBottom:"5px"}}>
      <span  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginRight: "20px",
  }}>Skyline Homes</span>
      <span
        style={{
          background: "#EAF7EE",
          color: "#16A34A",
          fontSize: 12,
          padding: "2px 8px",
          borderRadius: 9999,
          fontWeight: 600,
         
        }}
      >
        Active
      </span>
    </div>

    {/* Row 2: Since line */}
    <span style={{ fontSize: 13, color: "#6B7280" }}>
      Since Feb 10, 2025
    </span>
  </div>
</div>

  {/* Since line */}
  
</div>


        {/* Right side (icons) */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Phone Icon */}
          <button style={styles.callBtn}>
                     Call  <img src={cal} width="16px" height="16px"/>
                   </button>
        

          {/* Chevron (rotates on open) */}
          <div
           
            style={{
              width: "30px",
              height: "30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "transform 200ms ease",
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
            }}
          >
            {open === 1? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
          </div>
        </div>
      </div>

      {/* Expanded section */}
     {open === 1 && (
        <div
          style={{
            borderTop: "1px solid #e5e7eb",
            padding: "12px 16px 16px",
          }}
        >
          {/* Partnership Agreements */}
          <div style={{ marginBottom: "15px" }}>
           <div
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737"
  }}
>
  Partnership Agreements
</div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px",
                border: "1px solid #eee",
                borderRadius: "8px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center" }}>
               <div
  style={{
    background: "#ffdddd",
    borderRadius: "50%",
    padding: "6px",
    marginRight: "10px",
    width: "40px",
    height: "40px",
    display: "flex",            // ✅ make flexbox
    alignItems: "center",       // ✅ vertical center
    justifyContent: "center",   // ✅ horizontal center
  }}
>
  <img src={pd} width="20px" height="20px" alt="PDF" />
</div>

                <div>
                  <div  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737"
  }}>Partnership Agreements</div>
                  <div style={{ fontSize: "13px", color: "#777" }}>
                    Signed on May 10, 2025
                  </div>
                </div>
              </div>
              <a
                href="#"
                style={{ color: "#6f70fa", fontWeight: "600", fontSize: "14px" }}
              >
                View
              </a>
            </div>
          </div>

          {/* Status Management */}
          <div style={{ marginBottom: "20px" }}>
            <div  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#434343"
  }} >
              Status Management
            </div>
            <select
              defaultValue="Active"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "6px",
                marginBottom: "10px",
              }}
            >
              <option>Active</option>
              <option>Inactive</option>
              <option>Pending</option>
            </select>
            <input
              type="text"
              placeholder="Add Comments about status change ..."
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "6px",
                marginBottom: "12px",
              }}
            />
            <button
              style={{
                background: "linear-gradient(90deg, #6f70fa 0%, #7367f0 100%)",
                border: "none",
                color: "#fff",
                fontWeight: "600",
                padding: "10px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                float: "right",
                width:"291px"
              }}
            >
              Update Status
            </button>
          </div>

          {/* Registration History */}
     <div style={{ marginBottom: "20px" }}>
  <div  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737"
  }} >
    Registration History
  </div>

  <div style={{ position: "relative", paddingLeft: "20px" }}>
    {/* First item */}
    <div style={{ position: "relative", marginBottom: "20px" }}>
      {/* Dot */}
      <div
        style={{
          width: "10px",
          height: "10px",
          background: "#6f70fa",
          borderRadius: "50%",
          position: "absolute",
          left: "0",
          top: "6px",
          zIndex: 1,
        }}
      ></div>

      {/* Connector to next dot */}
      <div
        style={{
          position: "absolute",
          left: "4px", // aligns with center of dot
          top: "16px", // start below the first dot
          bottom: "0", // go until bottom of this item box
          width: "2px",
          background: "#d3d3f9",
          zIndex: 0,
        }}
      ></div>

      {/* Content */}
      <div style={{ marginLeft: "20px" }}>
        <div style={{ fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737" }}>Registration Activated</div>
        <div style={{ fontSize: "13px", color: "#777" }}>
          Registered: May 10, 2025
        </div>
      </div>
    </div>

    {/* Second item (last one – no line) */}
    <div style={{ position: "relative" }}>
      <div
        style={{
          width: "10px",
          height: "10px",
          background: "#6f70fa",
          borderRadius: "50%",
          position: "absolute",
          left: "0",
          top: "6px",
        }}
      ></div>

      <div style={{ marginLeft: "20px" }}>
        <div style={{  fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737" }}>Last Activity</div>
        <div style={{ fontSize: "13px", color: "#777" }}>
          May 24, 2025 • 02:30 PM
        </div>
      </div>
    </div>
  </div>
</div>



          {/* Registered Leads */}
          <div>
            <div style={{  fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737"}}>
              Registered Leads
            </div>

            {[1, 2].map((lead, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  border: "1px solid #eee",
                  borderRadius: "8px",
                  padding: "12px",
                  marginBottom: "10px",
                }}
              >
                {/* Left Info */}
                <div>
                  <div  style={{
    fontFamily: "Manrope",
    fontWeight: 700,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom:"10px"
  }}>
                    John Smith{" "}
                    <span style={{ fontSize: "10px", color: "#393939",fontWeight:500 }}>
                      May 5, 2025
                    </span>
                  </div>
                 <div
  style={{
    fontFamily: "Manrope",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#7A7A7A",
     marginBottom:"10px"
   
  }}
>
  +91 9876543210
</div>

                  <div style={{  fontFamily: "Manrope",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#7A7A7A",
     marginBottom:"10px" }}>
                    Project : Urban Heights
                  </div>
                  <div style={{  fontFamily: "Manrope",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#7A7A7A",}}>
                    Builder : Metro Developers
                  </div>
                </div>

                {/* Status */}
                <span
                  style={{
                    background: "rgba(25, 135, 84, 0.1)",
                    color: "#198754",
                    fontSize: "12px",
                    fontWeight: "600",
                    padding: "4px 10px",
                    borderRadius: "12px",
                    height: "fit-content",
                  }}
                >
                  Contacted
                </span>
              </div>
            ))}

            {/* View All Leads Button */}
            <div style={{ textAlign: "right", marginTop: "15px" }}>
              <button
                style={{
                  background: "linear-gradient(90deg, #6f70fa 0%, #7367f0 100%)",
                  border: "none",
                  color: "#fff",
                  fontWeight: "600",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  width:"291px"
                }}
              >
                View All leads
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
     <div
      style={{
        border: "1px solid #e5e7eb",
        marginBottom: "20px",
        borderRadius: "8px",
        background: "#fff",
      }}
    >
      {/* Collapsed Header */}
      <div
        onClick={() => toggleCard(2)}
        style={{
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
        }}
      >
        {/* Left side (Name, phone, date, status) */}
    <div style={{ flex: 1, minWidth: 0 }}>
  {/* Row: avatar + name + status pill */}
<div style={{ display: "flex", alignItems: "center", gap: 12 }}>
  {/* Avatar (your SH image / company logo) */}
  <img
    src={phone} // <-- replace with your image
    alt="Profile"
    style={{
      width: 40,
      height: 40,
      borderRadius: "50%",
      objectFit: "cover",
    }}
  />

  {/* Texts (stacked vertically) */}
  <div style={{ display: "flex", flexDirection: "column" }}>
    {/* Row 1: Name + status pill */}
    <div style={{ display: "flex", alignItems: "center", gap: 8 ,marginBottom:"5px"}}>
     <span
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginRight: "20px",
  }}
>
  Skyline Homes
</span>

      <span
        style={{
          background: "#EAF7EE",
          color: "#16A34A",
          fontSize: 12,
          padding: "2px 8px",
          borderRadius: 9999,
          fontWeight: 600,
         
        }}
      >
        Active
      </span>
    </div>

    {/* Row 2: Since line */}
    <span style={{ fontSize: 13, color: "#6B7280" }}>
      Since Feb 10, 2025
    </span>
  </div>
</div>

  {/* Since line */}
  
</div>


        {/* Right side (icons) */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Phone Icon */}
          <button style={styles.callBtn}>
                     Call  <img src={cal} width="16px" height="16px"/>
                   </button>
        

          {/* Chevron (rotates on open) */}
          <div
           
            style={{
              width: "30px",
              height: "30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "transform 200ms ease",
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
            }}
          >
            {open === 2? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
          </div>
        </div>
      </div>

      {/* Expanded section */}
     {open === 2 && (
        <div
          style={{
            borderTop: "1px solid #e5e7eb",
            padding: "12px 16px 16px",
          }}
        >
          {/* Partnership Agreements */}
          <div style={{ marginBottom: "15px" }}>
           <div
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737"
  }}
>
  Partnership Agreements
</div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px",
                border: "1px solid #eee",
                borderRadius: "8px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center" }}>
               <div
  style={{
    background: "#ffdddd",
    borderRadius: "50%",
    padding: "6px",
    marginRight: "10px",
    width: "40px",
    height: "40px",
    display: "flex",            // ✅ make flexbox
    alignItems: "center",       // ✅ vertical center
    justifyContent: "center",   // ✅ horizontal center
  }}
>
  <img src={pd} width="20px" height="20px" alt="PDF" />
</div>

                <div>
                  <div  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737"
  }}>Partnership Agreements</div>
                  <div style={{ fontSize: "13px", color: "#777" }}>
                    Signed on May 10, 2025
                  </div>
                </div>
              </div>
              <a
                href="#"
                style={{ color: "#6f70fa", fontWeight: "600", fontSize: "14px" }}
              >
                View
              </a>
            </div>
          </div>

          {/* Status Management */}
          <div style={{ marginBottom: "20px" }}>
            <div  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#434343"
  }} >
              Status Management
            </div>
            <select
              defaultValue="Active"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "6px",
                marginBottom: "10px",
              }}
            >
              <option>Active</option>
              <option>Inactive</option>
              <option>Pending</option>
            </select>
            <input
              type="text"
              placeholder="Add Comments about status change ..."
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "6px",
                marginBottom: "12px",
              }}
            />
            <button
              style={{
                background: "linear-gradient(90deg, #6f70fa 0%, #7367f0 100%)",
                border: "none",
                color: "#fff",
                fontWeight: "600",
                padding: "10px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                float: "right",
                width:"291px"
              }}
            >
              Update Status
            </button>
          </div>

          {/* Registration History */}
     <div style={{ marginBottom: "20px" }}>
  <div  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737"
  }} >
    Registration History
  </div>

  <div style={{ position: "relative", paddingLeft: "20px" }}>
    {/* First item */}
    <div style={{ position: "relative", marginBottom: "20px" }}>
      {/* Dot */}
      <div
        style={{
          width: "10px",
          height: "10px",
          background: "#6f70fa",
          borderRadius: "50%",
          position: "absolute",
          left: "0",
          top: "6px",
          zIndex: 1,
        }}
      ></div>

      {/* Connector to next dot */}
      <div
        style={{
          position: "absolute",
          left: "4px", // aligns with center of dot
          top: "16px", // start below the first dot
          bottom: "0", // go until bottom of this item box
          width: "2px",
          background: "#d3d3f9",
          zIndex: 0,
        }}
      ></div>

      {/* Content */}
      <div style={{ marginLeft: "20px" }}>
        <div style={{ fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737" }}>Registration Activated</div>
        <div style={{ fontSize: "13px", color: "#777" }}>
          Registered: May 10, 2025
        </div>
      </div>
    </div>

    {/* Second item (last one – no line) */}
    <div style={{ position: "relative" }}>
      <div
        style={{
          width: "10px",
          height: "10px",
          background: "#6f70fa",
          borderRadius: "50%",
          position: "absolute",
          left: "0",
          top: "6px",
        }}
      ></div>

      <div style={{ marginLeft: "20px" }}>
        <div style={{  fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737" }}>Last Activity</div>
        <div style={{ fontSize: "13px", color: "#777" }}>
          May 24, 2025 • 02:30 PM
        </div>
      </div>
    </div>
  </div>
</div>



          {/* Registered Leads */}
          <div>
            <div style={{  fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737"}}>
              Registered Leads
            </div>

            {[1, 2].map((lead, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  border: "1px solid #eee",
                  borderRadius: "8px",
                  padding: "12px",
                  marginBottom: "10px",
                }}
              >
                {/* Left Info */}
                <div>
                  <div  style={{
    fontFamily: "Manrope",
    fontWeight: 700,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom:"10px"
  }}>
                    John Smith{" "}
                    <span style={{ fontSize: "10px", color: "#393939",fontWeight:500 }}>
                      May 5, 2025
                    </span>
                  </div>
                 <div
  style={{
    fontFamily: "Manrope",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#7A7A7A",
     marginBottom:"10px"
   
  }}
>
  +91 9876543210
</div>

                  <div style={{  fontFamily: "Manrope",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#7A7A7A",
     marginBottom:"10px" }}>
                    Project : Urban Heights
                  </div>
                  <div style={{  fontFamily: "Manrope",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#7A7A7A",}}>
                    Builder : Metro Developers
                  </div>
                </div>

                {/* Status */}
                <span
                  style={{
                    background: "rgba(25, 135, 84, 0.1)",
                    color: "#198754",
                    fontSize: "12px",
                    fontWeight: "600",
                    padding: "4px 10px",
                    borderRadius: "12px",
                    height: "fit-content",
                  }}
                >
                  Contacted
                </span>
              </div>
            ))}

            {/* View All Leads Button */}
            <div style={{ textAlign: "right", marginTop: "15px" }}>
              <button
                style={{
                  background: "linear-gradient(90deg, #6f70fa 0%, #7367f0 100%)",
                  border: "none",
                  color: "#fff",
                  fontWeight: "600",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  width:"291px"
                }}
              >
                View All leads
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
     <div
      style={{
        border: "1px solid #e5e7eb",
        marginBottom: "20px",
        borderRadius: "8px",
        background: "#fff",
      }}
    >
      {/* Collapsed Header */}
      <div
        onClick={() => toggleCard(3)}
        style={{
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
        }}
      >
        {/* Left side (Name, phone, date, status) */}
    <div style={{ flex: 1, minWidth: 0 }}>
  {/* Row: avatar + name + status pill */}
<div style={{ display: "flex", alignItems: "center", gap: 12 }}>
  {/* Avatar (your SH image / company logo) */}
  <img
    src={phone} // <-- replace with your image
    alt="Profile"
    style={{
      width: 40,
      height: 40,
      borderRadius: "50%",
      objectFit: "cover",
    }}
  />

  {/* Texts (stacked vertically) */}
  <div style={{ display: "flex", flexDirection: "column" }}>
    {/* Row 1: Name + status pill */}
    <div style={{ display: "flex", alignItems: "center", gap: 8 ,marginBottom:"5px"}}>
      <span  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginRight: "20px",
  }}>Skyline Homes</span>
      <span
        style={{
          background: "#EAF7EE",
          color: "#16A34A",
          fontSize: 12,
          padding: "2px 8px",
          borderRadius: 9999,
          fontWeight: 600,
         
        }}
      >
        Active
      </span>
    </div>

    {/* Row 2: Since line */}
    <span style={{ fontSize: 13, color: "#6B7280" }}>
      Since Feb 10, 2025
    </span>
  </div>
</div>

  {/* Since line */}
  
</div>


        {/* Right side (icons) */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Phone Icon */}
          <button style={styles.callBtn}>
                     Call  <img src={cal} width="16px" height="16px"/>
                   </button>
        

          {/* Chevron (rotates on open) */}
          <div
           
            style={{
              width: "30px",
              height: "30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "transform 200ms ease",
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
            }}
          >
            {open === 3? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
          </div>
        </div>
      </div>

      {/* Expanded section */}
     {open === 3 && (
        <div
          style={{
            borderTop: "1px solid #e5e7eb",
            padding: "12px 16px 16px",
          }}
        >
          {/* Partnership Agreements */}
          <div style={{ marginBottom: "15px" }}>
           <div
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737"
  }}
>
  Partnership Agreements
</div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px",
                border: "1px solid #eee",
                borderRadius: "8px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center" }}>
               <div
  style={{
    background: "#ffdddd",
    borderRadius: "50%",
    padding: "6px",
    marginRight: "10px",
    width: "40px",
    height: "40px",
    display: "flex",            // ✅ make flexbox
    alignItems: "center",       // ✅ vertical center
    justifyContent: "center",   // ✅ horizontal center
  }}
>
  <img src={pd} width="20px" height="20px" alt="PDF" />
</div>

                <div>
                  <div  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737"
  }}>Partnership Agreements</div>
                  <div style={{ fontSize: "13px", color: "#777" }}>
                    Signed on May 10, 2025
                  </div>
                </div>
              </div>
              <a
                href="#"
                style={{ color: "#6f70fa", fontWeight: "600", fontSize: "14px" }}
              >
                View
              </a>
            </div>
          </div>

          {/* Status Management */}
          <div style={{ marginBottom: "20px" }}>
            <div  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#434343"
  }} >
              Status Management
            </div>
            <select
              defaultValue="Active"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "6px",
                marginBottom: "10px",
              }}
            >
              <option>Active</option>
              <option>Inactive</option>
              <option>Pending</option>
            </select>
            <input
              type="text"
              placeholder="Add Comments about status change ..."
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "6px",
                marginBottom: "12px",
              }}
            />
            <button
              style={{
                background: "linear-gradient(90deg, #6f70fa 0%, #7367f0 100%)",
                border: "none",
                color: "#fff",
                fontWeight: "600",
                padding: "10px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                float: "right",
                width:"291px"
              }}
            >
              Update Status
            </button>
          </div>

          {/* Registration History */}
     <div style={{ marginBottom: "20px" }}>
  <div  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737"
  }} >
    Registration History
  </div>

  <div style={{ position: "relative", paddingLeft: "20px" }}>
    {/* First item */}
    <div style={{ position: "relative", marginBottom: "20px" }}>
      {/* Dot */}
      <div
        style={{
          width: "10px",
          height: "10px",
          background: "#6f70fa",
          borderRadius: "50%",
          position: "absolute",
          left: "0",
          top: "6px",
          zIndex: 1,
        }}
      ></div>

      {/* Connector to next dot */}
      <div
        style={{
          position: "absolute",
          left: "4px", // aligns with center of dot
          top: "16px", // start below the first dot
          bottom: "0", // go until bottom of this item box
          width: "2px",
          background: "#d3d3f9",
          zIndex: 0,
        }}
      ></div>

      {/* Content */}
      <div style={{ marginLeft: "20px" }}>
        <div style={{ fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737" }}>Registration Activated</div>
        <div style={{ fontSize: "13px", color: "#777" }}>
          Registered: May 10, 2025
        </div>
      </div>
    </div>

    {/* Second item (last one – no line) */}
    <div style={{ position: "relative" }}>
      <div
        style={{
          width: "10px",
          height: "10px",
          background: "#6f70fa",
          borderRadius: "50%",
          position: "absolute",
          left: "0",
          top: "6px",
        }}
      ></div>

      <div style={{ marginLeft: "20px" }}>
        <div style={{  fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737" }}>Last Activity</div>
        <div style={{ fontSize: "13px", color: "#777" }}>
          May 24, 2025 • 02:30 PM
        </div>
      </div>
    </div>
  </div>
</div>



          {/* Registered Leads */}
          <div>
            <div style={{  fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom: "8px",
    color:"#373737"}}>
              Registered Leads
            </div>

            {[1, 2].map((lead, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  border: "1px solid #eee",
                  borderRadius: "8px",
                  padding: "12px",
                  marginBottom: "10px",
                }}
              >
                {/* Left Info */}
                <div>
                  <div  style={{
    fontFamily: "Manrope",
    fontWeight: 700,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom:"10px"
  }}>
                    John Smith{" "}
                    <span style={{ fontSize: "10px", color: "#393939",fontWeight:500 }}>
                      May 5, 2025
                    </span>
                  </div>
                 <div
  style={{
    fontFamily: "Manrope",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#7A7A7A",
     marginBottom:"10px"
   
  }}
>
  +91 9876543210
</div>

                  <div style={{  fontFamily: "Manrope",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#7A7A7A",
     marginBottom:"10px" }}>
                    Project : Urban Heights
                  </div>
                  <div style={{  fontFamily: "Manrope",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#7A7A7A",}}>
                    Builder : Metro Developers
                  </div>
                </div>

                {/* Status */}
                <span
                  style={{
                    background: "rgba(25, 135, 84, 0.1)",
                    color: "#198754",
                    fontSize: "12px",
                    fontWeight: "600",
                    padding: "4px 10px",
                    borderRadius: "12px",
                    height: "fit-content",
                  }}
                >
                  Contacted
                </span>
              </div>
            ))}

            {/* View All Leads Button */}
            <div style={{ textAlign: "right", marginTop: "15px" }}>
              <button
                style={{
                  background: "linear-gradient(90deg, #6f70fa 0%, #7367f0 100%)",
                  border: "none",
                  color: "#fff",
                  fontWeight: "600",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  width:"291px"
                }}
              >
                View All leads
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    
    
    </>
    )}
     {active === "Dialed" && (
         <>
 <div
      style={{
        border: "1px solid #e5e7eb",
        marginBottom: "20px",
        borderRadius: "8px",
        background: "#fff",
      }}
    >
      {/* Collapsed Header */}
      <div
        onClick={() => toggleCard(4)}
        style={{
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
        }}
      >
        {/* Left side (Name, phone, date, status) */}
    <div style={{ flex: 1, minWidth: 0 }}>
  {/* Row: avatar + name + status pill */}
<div style={{ display: "flex", alignItems: "center", gap: 12 }}>
  {/* Avatar (your SH image / company logo) */}
  <img
    src={phone} // <-- replace with your image
    alt="Profile"
    style={{
      width: 40,
      height: 40,
      borderRadius: "50%",
      objectFit: "cover",
    }}
  />

  {/* Texts (stacked vertically) */}
  <div style={{ display: "flex", flexDirection: "column" }}>
    {/* Row 1: Name + status pill */}
    <div style={{ display: "flex", alignItems: "center", gap: 8 ,marginBottom:"5px"}}>
      <span  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginRight: "20px",
    marginBottom:"5px"
  }}>Skyline Homes</span>
     
    </div>

    {/* Row 2: Since line */}
    <span
  style={{
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "12px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#555555",
  }}
>
  LastCall: May 6 2025 at 10:00 pm
</span>

  </div>
</div>

  {/* Since line */}
  
</div>


        {/* Right side (icons) */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Phone Icon */}
          <button style={styles.callBtn1}>
                     Call  <img src={cal} width="16px" height="16px"/>
                   </button>
        

          {/* Chevron (rotates on open) */}
          <div
            
            style={{
              width: "30px",
              height: "30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "transform 200ms ease",
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
            }}
          >
               {open === 4? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
          </div>
        </div>
      </div>

      {/* Expanded section */}
      {open==4 && (
        <div
          style={{
            borderTop: "1px solid #e5e7eb",
            padding: "12px 16px 16px",
          }}
        >
    <div
  style={{
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    padding: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  }}
>
  {/* Title + audio row */}
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 12,
      justifyContent: "space-between",
      flexWrap: "wrap",
    }}
  >
    {/* Left: title + meta */}
    <div style={{ minWidth: 240 }}>
     <div
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#434343",
    marginBottom:"10px"
  }}
>
  Call with&nbsp;James Wilson <span style={{ cursor: "pointer" }}>✎</span>
</div>
      <div style={{  fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "12px",
    lineHeight: "100%",
    letterSpacing: "0", color: "#7D7D7D", marginTop: 2 }}>
        May 10, 2025 at 10:23 AM (3:24)
      </div>
    </div>

    {/* Right: audio */}
    
  </div>

  {/* Details */}
  <div style={{ fontSize: 14 }}>
    <div style={{ marginBottom: 6 }}>
      <span style={{  fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#4A4A4A"}}>City Manager :</span>{" "}
      <span style={{ fontWeight: 500 }}>Emily Johnson</span>
    </div>
    <div>
      <span style={{fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#4A4A4A"}}>Topics :</span>{" "}
      <span>Project updates, new listings</span>
    </div>
  </div>
</div>
        

         
          
        </div>
      )}
   


    </div>
   
  <div
      style={{
        border: "1px solid #e5e7eb",
        marginBottom: "20px",
        borderRadius: "8px",
        background: "#fff",
      }}
    >
      {/* Collapsed Header */}
      <div
        onClick={() => toggleCard(5)}
        style={{
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
        }}
      >
        {/* Left side (Name, phone, date, status) */}
    <div style={{ flex: 1, minWidth: 0 }}>
  {/* Row: avatar + name + status pill */}
<div style={{ display: "flex", alignItems: "center", gap: 12 }}>
  {/* Avatar (your SH image / company logo) */}
  <img
    src={phone} // <-- replace with your image
    alt="Profile"
    style={{
      width: 40,
      height: 40,
      borderRadius: "50%",
      objectFit: "cover",
    }}
  />

  {/* Texts (stacked vertically) */}
  <div style={{ display: "flex", flexDirection: "column" }}>
    {/* Row 1: Name + status pill */}
    <div style={{ display: "flex", alignItems: "center", gap: 8 ,marginBottom:"5px"}}>
      <span  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginRight: "20px",
    marginBottom:"5px"
  }}>Skyline Homes</span>
     
    </div>

    {/* Row 2: Since line */}
    <span
  style={{
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "12px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#555555",
  }}
>
  LastCall: May 6 2025 at 10:00 pm
</span>

  </div>
</div>

  {/* Since line */}
  
</div>


        {/* Right side (icons) */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Phone Icon */}
          <button style={styles.callBtn1}>
                     Call  <img src={cal} width="16px" height="16px"/>
                   </button>
        

          {/* Chevron (rotates on open) */}
          <div
            
            style={{
              width: "30px",
              height: "30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "transform 200ms ease",
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
            }}
          >
               {open === 5? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
          </div>
        </div>
      </div>

      {/* Expanded section */}
      {open==5 && (
        <div
          style={{
            borderTop: "1px solid #e5e7eb",
            padding: "12px 16px 16px",
          }}
        >
    <div
  style={{
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    padding: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  }}
>
  {/* Title + audio row */}
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 12,
      justifyContent: "space-between",
      flexWrap: "wrap",
    }}
  >
    {/* Left: title + meta */}
    <div style={{ minWidth: 240 }}>
     <div
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#434343",
    marginBottom:"10px"
  }}
>
  Call with&nbsp;James Wilson <span style={{ cursor: "pointer" }}>✎</span>
</div>
      <div style={{  fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "12px",
    lineHeight: "100%",
    letterSpacing: "0", color: "#7D7D7D", marginTop: 2 }}>
        May 10, 2025 at 10:23 AM (3:24)
      </div>
    </div>

    {/* Right: audio */}
    
  </div>

  {/* Details */}
  <div style={{ fontSize: 14 }}>
    <div style={{ marginBottom: 6 }}>
      <span style={{  fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#4A4A4A"}}>City Manager :</span>{" "}
      <span style={{ fontWeight: 500 }}>Emily Johnson</span>
    </div>
    <div>
      <span style={{fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#4A4A4A"}}>Topics :</span>{" "}
      <span>Project updates, new listings</span>
    </div>
  </div>
</div>
        

         
          
        </div>
      )}
   


    </div>
    <div
      style={{
        border: "1px solid #e5e7eb",
        marginBottom: "20px",
        borderRadius: "8px",
        background: "#fff",
      }}
    >
      {/* Collapsed Header */}
      <div
        onClick={() => toggleCard(6)}
        style={{
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
        }}
      >
        {/* Left side (Name, phone, date, status) */}
    <div style={{ flex: 1, minWidth: 0 }}>
  {/* Row: avatar + name + status pill */}
<div style={{ display: "flex", alignItems: "center", gap: 12 }}>
  {/* Avatar (your SH image / company logo) */}
  <img
    src={phone} // <-- replace with your image
    alt="Profile"
    style={{
      width: 40,
      height: 40,
      borderRadius: "50%",
      objectFit: "cover",
    }}
  />

  {/* Texts (stacked vertically) */}
  <div style={{ display: "flex", flexDirection: "column" }}>
    {/* Row 1: Name + status pill */}
    <div style={{ display: "flex", alignItems: "center", gap: 8 ,marginBottom:"5px"}}>
      <span  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginRight: "20px",
    marginBottom:"5px"
  }}>Skyline Homes</span>
     
    </div>

    {/* Row 2: Since line */}
    <span
  style={{
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "12px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#555555",
  }}
>
  LastCall: May 6 2025 at 10:00 pm
</span>

  </div>
</div>

  {/* Since line */}
  
</div>


        {/* Right side (icons) */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Phone Icon */}
          <button style={styles.callBtn1}>
                     Call  <img src={cal} width="16px" height="16px"/>
                   </button>
        

          {/* Chevron (rotates on open) */}
          <div
            
            style={{
              width: "30px",
              height: "30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "transform 200ms ease",
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
            }}
          >
               {open === 6? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
          </div>
        </div>
      </div>

      {/* Expanded section */}
      {open==6 && (
        <div
          style={{
            borderTop: "1px solid #e5e7eb",
            padding: "12px 16px 16px",
          }}
        >
    <div
  style={{
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    padding: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  }}
>
  {/* Title + audio row */}
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 12,
      justifyContent: "space-between",
      flexWrap: "wrap",
    }}
  >
    {/* Left: title + meta */}
    <div style={{ minWidth: 240 }}>
     <div
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#434343",
    marginBottom:"10px"
  }}
>
  Call with&nbsp;James Wilson <span style={{ cursor: "pointer" }}>✎</span>
</div>
      <div style={{  fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "12px",
    lineHeight: "100%",
    letterSpacing: "0", color: "#7D7D7D", marginTop: 2 }}>
        May 10, 2025 at 10:23 AM (3:24)
      </div>
    </div>

    {/* Right: audio */}
    
  </div>

  {/* Details */}
  <div style={{ fontSize: 14 }}>
    <div style={{ marginBottom: 6 }}>
      <span style={{  fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#4A4A4A"}}>City Manager :</span>{" "}
      <span style={{ fontWeight: 500 }}>Emily Johnson</span>
    </div>
    <div>
      <span style={{fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#4A4A4A"}}>Topics :</span>{" "}
      <span>Project updates, new listings</span>
    </div>
  </div>
</div>
        

         
          
        </div>
      )}
   


    </div>
   

     
    </>
    )}

       
        {/* Source Analytics */}
       
     
       
      </div>
      </div>

      {/* Filters Modal */}
{filtersOpen && (
  <div style={styles.modalBackdrop} onClick={() => setFiltersOpen(false)}>
    <div style={styles.modalSheet} onClick={(e) => e.stopPropagation()}>
      {/* Header */}
      <div style={styles.modalHeader}>
        <h3 style={styles.modalTitle}>Filters</h3>
        <button type="button" aria-label="Close" onClick={() => setFiltersOpen(false)} style={styles.modalCloseBtn}>
          ✕
        </button>
      </div>

      {/* Content */}
      <div style={styles.modalContent}>
        {/* Created Date */}
        <label style={styles.modalLabel}>Created Date</label>
        <div style={styles.modalRow}>
          <div style={styles.modalInputWrap}>
            <input placeholder="From" style={styles.modalInput} />
            <span style={styles.modalInputIcon}>📅</span>
          </div>
          <div style={styles.modalInputWrap1}>
            <input placeholder="TO" style={styles.modalInput} />
            <span style={styles.modalInputIcon}>📅</span>
          </div>
        </div>

        {/* Select fields */}
      <div style={{ marginBottom: 14 }}>
  <label style={styles.modalLabel}>Lead Status</label>
  <select defaultValue="" style={styles.modalSelectControl}>
    <option value="" disabled>Select Lead Status</option>
    {LEAD_STATUS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
  </select>
</div>


        <div style={{ marginBottom: 14 }}>
  <label style={styles.modalLabel}>Lead Source</label>
  <select defaultValue="" style={styles.modalSelectControl}>
    <option value="" disabled>Select Lead Source</option>
    {LEAD_SOURCE.map(opt => <option key={opt} value={opt}>{opt}</option>)}
  </select>
</div>

        <div style={{ marginBottom: 14 }}>
  <label style={styles.modalLabel}>Attached Project</label>
  <select defaultValue="" style={styles.modalSelectControl}>
    <option value="" disabled>Select Attached Project</option>
    {ATTACHED_PROJECTS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
  </select>
</div>


        {/* Site Visits */}
        <label style={styles.modalLabel}>Site Visits</label>
        <div style={styles.modalRow}>
          <div style={styles.modalInputWrap}>
            <input placeholder="From" style={styles.modalInput} />
            <span style={styles.modalInputIcon}>📅</span>
          </div>
          <div style={styles.modalInputWrap}>
            <input placeholder="TO" style={styles.modalInput} />
            <span style={styles.modalInputIcon}>📅</span>
          </div>
        </div>

        {/* Registered Leads toggle */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
          <label style={{ ...styles.modalLabel, marginBottom: 0, flex: 1 }}>Registered Leads</label>
          <button
            type="button"
            onClick={() => setRegisteredOnly(!registeredOnly)}
            style={{
              width: 46, height: 26, borderRadius: 16, border: "1px solid #e5e7eb",
              background: registeredOnly ? "#6366F1" : "#E5E7EB",
              position: "relative", transition: "all .2s",
            }}
          >
            <span
              style={{
                position: "absolute", top: 3, left: registeredOnly ? 24 : 3,
                width: 20, height: 20, borderRadius: "50%", background: "#fff",
                boxShadow: "0 1px 2px rgba(0,0,0,0.15)", transition: "left .2s",
              }}
            />
          </button>
        </div>

        {/* More selects */}
        <div style={{ marginBottom: 14 }}>
  <label style={styles.modalLabel}>Registered Project</label>
  <select defaultValue="" style={styles.modalSelectControl}>
    <option value="" disabled>Select Registered Project</option>
    {REGISTERED_PROJECTS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
  </select>
</div>
<div style={{ marginBottom: 14 }}>
  <label style={styles.modalLabel}>Registered Builder</label>
  <select defaultValue="" style={styles.modalSelectControl}>
    <option value="" disabled>Select Registered Builder</option>
    {REGISTERED_BUILDERS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
  </select>
</div>
<div style={{ marginBottom: 14 }}>
  <label style={styles.modalLabel}>Marked Leads</label>
  <select defaultValue="" style={styles.modalSelectControl}>
    <option value="" disabled>Select Marked Leads</option>
    {MARKED_LEADS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
  </select>
</div>
<div style={{ marginBottom: 14 }}>
  <label style={styles.modalLabel}>Invoice Stage</label>
  <select defaultValue="" style={styles.modalSelectControl}>
    <option value="" disabled>Select Invoice Stage</option>
    {INVOICE_STAGES.map(opt => <option key={opt} value={opt}>{opt}</option>)}
  </select>
</div>
<div style={{ marginBottom: 14 }}>
  <label style={styles.modalLabel}>Invoice Status</label>
  <select defaultValue="" style={styles.modalSelectControl}>
    <option value="" disabled>Select Invoice Status</option>
    {INVOICE_STATUS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
  </select>
</div>

       
      </div>

      {/* Footer */}
      <div style={styles.modalFooter}>
        <button type="button" style={styles.modalSecondaryBtn} onClick={() => { /* TODO: clear filters */ }}>
          Clear
        </button>
        <button type="button" style={styles.modalPrimaryBtn} onClick={() => setFiltersOpen(false)}>
          Apply
        </button>
      </div>
    </div>
  </div>
)}
{/* Add Lead Modal */}
{addLeadOpen && (
  <div style={styles.addModalBackdrop} onClick={() => setAddLeadOpen(false)}>
    <div style={styles.addModalSheet} onClick={(e) => e.stopPropagation()}>
      {/* Header */}
      <div style={styles.addModalHeader}>
        <h3 style={styles.addModalTitle}>Add Lead</h3>
        <button
          type="button"
          aria-label="Close"
          onClick={() => setAddLeadOpen(false)}
          style={styles.addModalCloseBtn}
        >
          ✕
        </button>
      </div>

      {/* Content */}
      {/* Content */}
<div style={styles.addModalContent}>
  <div>
    <label htmlFor="firstName" style={styles.modalLabel}>First Name</label>
    <input id="firstName" placeholder="First Name" style={styles.addModalInput} />
  </div>

  <div>
    <label htmlFor="lastName" style={styles.modalLabel}>Last Name</label>
    <input id="lastName" placeholder="Last Name" style={styles.addModalInput} />
  </div>

  <div>
    <label htmlFor="email" style={styles.modalLabel}>Email ID</label>
    <input id="email" placeholder="Email ID" style={styles.addModalInput} />
  </div>

  <div>
    <label htmlFor="phone" style={styles.modalLabel}>Phone No</label>
    <input id="phone" placeholder="Phone No" style={styles.addModalInput} />
  </div>

  <div>
    <label htmlFor="source" style={styles.modalLabel}>Source</label>
    <select id="source" defaultValue="" style={styles.addModalSelect}>
      <option value="" disabled>Select Source</option>
      <option value="Magic Bricks">Magic Bricks</option>
      <option value="99acres">99acres</option>
      <option value="Referral">Referral</option>
      <option value="Website">Website</option>
      <option value="Walk-in">Walk-in</option>
    </select>
  </div>

  <div>
    <label htmlFor="status" style={styles.modalLabel}>Status</label>
    <select id="status" defaultValue="" style={styles.addModalSelect}>
      <option value="" disabled>Select Status</option>
      <option value="New">New</option>
      <option value="Contacted">Contacted</option>
      <option value="Qualified">Qualified</option>
      <option value="Won">Won</option>
      <option value="Lost">Lost</option>
    </select>
  </div>
</div>

      {/* Footer */}
      <div style={styles.addModalFooter}>
        <button type="button" style={styles.addModalPrimaryBtn}>
          ADD
        </button>
      </div>
    </div>
  </div>
)}

</div>
    </div>
  );
};

export default Dashboard;
