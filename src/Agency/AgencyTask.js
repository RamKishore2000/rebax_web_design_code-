import React, { useState } from "react";


import LeftNav from "../Agency/Common/AgencyLeftNav";
import TopNav from "../Agency/Common/AgencyTopNav";
import "../assets/styles/dashboard.css";

import { FaPhone, FaWhatsapp, FaClock } from "react-icons/fa";
import close from "../assets/img/close-square.svg";

import bui from "../assets/lolo.png"
import cal from "../assets/cld.png"
import { Modal, Form, Button } from "react-bootstrap";
import calendarIcon from "../assets/img/calendar.svg"; // optional calendar icon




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

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ChartDataLabels);

const Dashboard = ({ show, onHide }) => {
 const [active, setActive] = useState("All(2)");
  const [hiddenDatasetsSource, setHiddenDatasetsSource] = useState({});
  const [hiddenDatasetsLead, setHiddenDatasetsLead] = useState({});
  const [showFeedback, setShowFeedback] = useState(false);

const [formData, setFormData] = useState({
    lead: "",
    task: "Site Visit",
    date: "",
    status: "",
    feedback: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    console.log("Feedback Data:", formData);
    setShowFeedback(false);
  };
  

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
    tabGroup: { display: "flex",  borderRadius: "30px", padding: "4px", gap: "4px", width: "fit-content", marginBottom: "20px" },
    tabBtn: { flex: 1, padding: "8px 16px", border: "none", borderRadius: "24px", background: "#F5F7F9", cursor: "pointer", color: "#374151", fontWeight: "500", fontSize: "13px", whiteSpace: "nowrap", transition: "all 0.3s" },
    activeTab: { background: "linear-gradient(270deg, #6F70FA 0%, #9292FF 100%)",  color: "#fff" },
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
      height:"146px",
      border: "1px solid #e5e7eb",
      borderRadius: "20px",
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
     
    },
    name: {
      fontFamily: "Manrope",
  fontWeight: 600,
  fontStyle: "normal",
  fontSize: "16px",
  lineHeight: "100%",
  letterSpacing: "1%",
  marginRight: "15px",
  color:"#000E4D"
     
    },
    callBtn: {
      background: "#262626",
      border: "none",
      borderRadius: "15px",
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
    middleRow1: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontSize: "14px",
      color: "#555",
      marginBottom: "8px",
      backgroundColor:"#77C8521A",
      borderRadius:"10px",
      width:"160px",
      justifyContent:"center",
      padding:"2px"
    },
     middleRow2: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontSize: "14px",
      color: "#555",
      marginBottom: "8px",
      backgroundColor:"#E9D6271A",
      borderRadius:"10px",
      width:"160px",
      justifyContent:"center",
      padding:"2px"
    },
     middleRow3: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontSize: "14px",
      color: "#555",
      marginBottom: "8px",
      backgroundColor:"#D8F6FF",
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
      fontWeight: 500,
fontStyle: "normal",
  fontSize: "20px",
  lineHeight: "18px",
  letterSpacing: "0",
  padding: "2px 10px",
      borderRadius: "15px",
      marginLeft: "4px",
      marginBottom:"10px"

      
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
      <div className="dashboard "  style={{border: "1px solid #E2E4E9",borderRadius:"10px" }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
           <div className="dashboard-text px-3 ">Task</div>
           
          </div>

        {/* Search bar and profile section */}
        {/* Search bar and profile section */}
       


      

        {/* Tabs */}
        <div style={styles.tabGroup}>
          {["All(2)", "calls(3)", "SiteVisits(2)"].map((btn) => (
            <button key={btn} onClick={() => setActive(btn)} style={{ ...styles.tabBtn, ...(active === btn ? styles.activeTab : {}) }}>
              {btn}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div style={{  border: "1px solid #e5e7eb",padding:"10px",marginBottom:"20px",borderRadius:"8px"}}>
            <div style={styles.row}>
      
      <span style={{
  color: "#000",
  fontWeight: 500,
  fontStyle: "normal",
  fontSize: "20px",
  lineHeight: "18px",
  letterSpacing: "0",
  marginBottom:"10px"


}}>
        Missed <span style={styles.badge}>3</span>
      </span>
    </div>
    {active === "All(2)" && (
      <>
         <div style={styles.card}>
      {/* Left Red Strip */}
      <div style={styles.leftStrip}>
        <FaPhone  style={{marginBottom:"5px"}}/>
        <span style={{marginBottom:"5px"}}>26</span>
        <span style={{marginBottom:"5px"}}>Sep</span>
      </div>

      {/* Right Content */}
      <div style={styles.rightContent}>
        {/* Top Row */}
        <div style={styles.topRow}>
          <div style={{display:"flex"}}>
          <span style={styles.name}>John Doe</span>
          <div style={styles.middleRow}>
          <FaClock style={{color:"#FE6C71"}}/> <span style={{color:"#FE6C71"}}>10:30 (missed call)</span>
        </div>
          
         
        
          </div>
          <button style={styles.callBtn}
           onClick={() => setShowFeedback(true)}>
            Call  <img src={cal} width="16px" height="16px"/>
            
          </button>
           <Modal
      
      show={showFeedback} onHide={() => setShowFeedback(false)}
      centered
     >
      <div
       
      >
        {/* Header */}
        <div
          className="d-flex justify-content-between align-items-center mb-3"
        >
          <h5 style={{ margin: 0, fontWeight: "600", color: "#111827" }}>
            Feedback
          </h5>
          <button
            onClick={() => setShowFeedback(false)}
            style={{
              border: "none",
             background:"#fff",
              fontSize: "18px",
              cursor: "pointer",
              color: "#6b7280",
            }}
          >
        <img src={close} alt="close" />
          </button>
        </div>

        {/* Form Fields */}
        <Form>
          {/* Lead */}
          <Form.Group className="mb-3">
            <Form.Label style={{ fontSize: "14px", color: "#374151" }}>
              Lead
            </Form.Label>
            <Form.Select
              name="lead"
              value={formData.lead}
              onChange={handleChange}
              style={{
                border: "1px solid #E5E7EB",
                borderRadius: "8px",
                fontSize: "14px",
                padding: "10px",
                color: "#6B7280",
              }}
            >
              <option value="">Select lead</option>
              <option value="Lead 1">Lead 1</option>
              <option value="Lead 2">Lead 2</option>
            </Form.Select>
          </Form.Group>

          {/* Task */}
          <Form.Group className="mb-3">
            <Form.Label style={{ fontSize: "14px", color: "#374151" }}>
              Task
            </Form.Label>
            <Form.Select
              name="task"
              value={formData.task}
              onChange={handleChange}
              style={{
                border: "1px solid #E5E7EB",
                borderRadius: "8px",
                fontSize: "14px",
                padding: "10px",
                color: "#6B7280",
              }}
            >
              <option value="Site Visit">Site Visit</option>
              <option value="Follow Up">Follow Up</option>
              <option value="Call">Call</option>
            </Form.Select>
          </Form.Group>

          {/* Site Visit Date & Time */}
         <Form.Group className="mb-3">
  <Form.Label style={{ fontSize: "14px", color: "#374151" }}>
    Site Visit Date & Time
  </Form.Label>
  <div style={{ position: "relative" }}>
    <Form.Control
      type="date"
      name="date"
      value={formData.date}
      onChange={handleChange}
      style={{
        border: "1px solid #E5E7EB",
        borderRadius: "8px",
        fontSize: "14px",
        padding: "10px",
        color: "#6B7280",
        appearance: "none",             // ✅ hides native calendar icon (Chrome, Edge, etc.)
        WebkitAppearance: "none",       // ✅ for Safari
        MozAppearance: "textfield",     // ✅ for Firefox
        backgroundImage: "none",        // ✅ ensures no icon background
      }}
    />
    {calendarIcon && (
      <img
        src={calendarIcon}
        alt="calendar"
        style={{
          position: "absolute",
          right: "12px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "18px",
          height: "18px",
          opacity: "0.6",
          pointerEvents: "none", // ✅ ensures it doesn't block input clicks
        }}
      />
    )}
  </div>
</Form.Group>


          {/* Status Selection */}
          <Form.Group className="mb-3">
            <Form.Label style={{ fontSize: "14px", color: "#374151" }}>
              Status Selection
            </Form.Label>
            <Form.Select
              name="status"
              value={formData.status}
              onChange={handleChange}
              style={{
                border: "1px solid #E5E7EB",
                borderRadius: "8px",
                fontSize: "14px",
                padding: "10px",
                color: "#6B7280",
              }}
            >
              <option value="">Select</option>
              <option value="Interested">Interested</option>
              <option value="Not Interested">Not Interested</option>
              <option value="Pending">Pending</option>
            </Form.Select>
          </Form.Group>

          {/* Feedback Textarea */}
          <Form.Group className="mb-3">
            <Form.Label style={{ fontSize: "14px", color: "#374151" }}>
              Feedback
            </Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="feedback"
              placeholder="Enter feedback here"
              value={formData.feedback}
              onChange={handleChange}
              style={{
                border: "1px solid #E5E7EB",
                borderRadius: "8px",
                fontSize: "14px",
                padding: "10px",
                color: "#6B7280",
              }}
            />
          </Form.Group>

          {/* Save Button */}
          <div className="d-flex justify-content-end mt-4">
            <Button
              onClick={handleSave}
              style={{
                background: "#6D5DFB",
                border: "none",
                width: "100%",
                padding: "12px",
                fontSize: "15px",
                fontWeight: "500",
                borderRadius: "8px",
              }}
            >
              Save
            </Button>
          </div>
        </Form>
      </div>
    </Modal>
        </div>

        {/* Middle Row */}
         
        <span
  style={{
    marginBottom: "10px",
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#525252",
  }}
>
  Lead Owner: Priya Sharma
</span>

        

        {/* Divider */}
        <div style={styles.divider}></div>

        {/* Bottom Row */}
        <div style={styles.bottomRow}>
         <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    textAlign: "center",
    color:"#3D3D3D"
  }}
>
  Green Estate
</span>

          <span style={{ color: "green", display: "flex", alignItems: "center", gap: "4px" }}>
            <FaWhatsapp /> WhatsApp
          </span>
        </div>
      </div>
    </div>
    <div style={styles.card}>
      {/* Left Red Strip */}
      <div style={styles.leftStrip}>
        <FaPhone  style={{marginBottom:"5px"}}/>
        <span style={{marginBottom:"5px"}}>26</span>
        <span style={{marginBottom:"5px"}}>Sep</span>
      </div>

      {/* Right Content */}
      <div style={styles.rightContent}>
        {/* Top Row */}
        <div style={styles.topRow}>
          <div style={{display:"flex"}}>
          <span style={styles.name}>John Doe</span>
          <div style={styles.middleRow}>
          <FaClock style={{color:"#FE6C71"}}/> <span style={{color:"#FE6C71"}}>10:30 (missed call)</span>
        </div>
          
         
        
          </div>
          <button style={styles.callBtn}>
            Call  <img src={cal} width="16px" height="16px"/>
            
          </button>
        </div>

        {/* Middle Row */}
         
          <span
  style={{
    marginBottom: "10px",
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#525252",
  }}
>
  Lead Owner: Priya Sharma
</span>
        

        {/* Divider */}
        <div style={styles.divider}></div>

        {/* Bottom Row */}
        <div style={styles.bottomRow}>
         <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    textAlign: "center",
    color:"#3D3D3D"
  }}
>
  Green Estate
</span>
          <span style={{ color: "green", display: "flex", alignItems: "center", gap: "4px" }}>
            <FaWhatsapp /> WhatsApp
          </span>
        </div>
      </div>
    </div>
     <div style={styles.card}>
      {/* Left Red Strip */}
      <div style={styles.leftStrip}>
      <img src={bui} width="20px" height="20px" style={{marginBottom:"5px"}}/>
        <span style={{marginBottom:"5px"}}>26</span>
        <span style={{marginBottom:"5px"}}>Sep</span>
      </div>

      {/* Right Content */}
      <div style={styles.rightContent}>
        {/* Top Row */}
        <div style={styles.topRow}>
          <div style={{display:"flex"}}>
          <span style={styles.name}>John Doe</span>
          <div style={styles.middleRow}>
          <FaClock style={{color:"#FE6C71"}}/> <span style={{color:"#FE6C71"}}>10:30 (missed call)</span>
        </div>
          
         
        
          </div>
          <button style={styles.callBtn}>
            Call  <img src={cal} width="16px" height="16px"/>
            
          </button>
        </div>

        {/* Middle Row */}
         
          <span
  style={{
    marginBottom: "10px",
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#525252",
  }}
>
  Lead Owner: Priya Sharma
</span>
        

        {/* Divider */}
        <div style={styles.divider}></div>

        {/* Bottom Row */}
        <div style={styles.bottomRow}>
          <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    textAlign: "center",
    color:"#3D3D3D"
  }}
>
  Green Estate
</span>
          <span style={{ color: "green", display: "flex", alignItems: "center", gap: "4px" }}>
            <FaWhatsapp /> WhatsApp
          </span>
        </div>
      </div>
    </div>
    </>
    )}
    {active === "calls(3)" && (
    <div style={styles.card}>
      {/* Left Red Strip */}
      <div style={styles.leftStrip}>
        <FaPhone  style={{marginBottom:"5px"}}/>
        <span style={{marginBottom:"5px"}}>26</span>
        <span style={{marginBottom:"5px"}}>Sep</span>
      </div>

      {/* Right Content */}
      <div style={styles.rightContent}>
        {/* Top Row */}
        <div style={styles.topRow}>
          <div style={{display:"flex"}}>
          <span style={styles.name}>John Doe</span>
          <div style={styles.middleRow}>
          <FaClock style={{color:"#FE6C71"}}/> <span style={{color:"#FE6C71"}}>10:30 (missed call)</span>
        </div>
          
         
        
          </div>
          <button style={styles.callBtn}>
            Call  <img src={cal} width="16px" height="16px"/>
            
          </button>
        </div>

        {/* Middle Row */}
         
           <span
  style={{
    marginBottom: "10px",
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#525252",
  }}
>
  Lead Owner: Priya Sharma
</span>
        

        {/* Divider */}
        <div style={styles.divider}></div>

        {/* Bottom Row */}
        <div style={styles.bottomRow}>
          <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    textAlign: "center",
    color:"#3D3D3D"
  }}
>
  Green Estate
</span>
          <span style={{ color: "green", display: "flex", alignItems: "center", gap: "4px" }}>
            <FaWhatsapp /> WhatsApp
          </span>
        </div>
      </div>
    </div>
    )}
    {active === "SiteVisits(2)" && (
     <div style={styles.card}>
      {/* Left Red Strip */}
      <div style={styles.leftStrip}>
      <img src={bui} width="20px" height="20px" style={{marginBottom:"5px"}}/>
        <span style={{marginBottom:"5px"}}>26</span>
        <span style={{marginBottom:"5px"}}>Sep</span>
      </div>

      {/* Right Content */}
      <div style={styles.rightContent}>
        {/* Top Row */}
        <div style={styles.topRow}>
          <div style={{display:"flex"}}>
          <span style={styles.name}>John Doe</span>
          <div style={styles.middleRow}>
          <FaClock style={{color:"#FE6C71"}}/> <span style={{color:"#FE6C71"}}>10:30 (missed call)</span>
        </div>
          
         
        
          </div>
          <button style={styles.callBtn}>
            Call  <img src={cal} width="16px" height="16px"/>
            
          </button>
        </div>

        {/* Middle Row */}
         
          <span
  style={{
    marginBottom: "10px",
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#525252",
  }}
>
  Lead Owner: Priya Sharma
</span>
        

        {/* Divider */}
        <div style={styles.divider}></div>

        {/* Bottom Row */}
        <div style={styles.bottomRow}>
          <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    textAlign: "center",
    color:"#3D3D3D"
  }}
>
  Green Estate
</span>
          <span style={{ color: "green", display: "flex", alignItems: "center", gap: "4px" }}>
            <FaWhatsapp /> WhatsApp
          </span>
        </div>
      </div>
    </div>
    )}
    </div>
       
        {/* Source Analytics */}
         <div style={{  border: "1px solid #e5e7eb",padding:"10px",marginBottom:"20px",borderRadius:"8px"}}>
            <div style={styles.row}>
      
      <span style={{
  color: "#000",
  fontWeight: 500,
  fontStyle: "normal",
  fontSize: "20px",
  lineHeight: "18px",
  letterSpacing: "0",
  marginBottom:"10px"


}}>
       Today Task <span style={styles.badge}>3</span>
      </span>
    </div>
     {active === "All(2)" && (
      <>
         <div style={styles.card}>
      {/* Left Red Strip */}
      <div style={styles.leftStrip1}>
        <FaPhone  style={{marginBottom:"5px"}}/>
        <span style={{marginBottom:"5px"}}>26</span>
        <span style={{marginBottom:"5px"}}>Sep</span>
      </div>

      {/* Right Content */}
      <div style={styles.rightContent}>
        {/* Top Row */}
        <div style={styles.topRow}>
          <div style={{display:"flex"}}>
          <span style={styles.name}>John Doe</span>
          <div style={styles.middleRow1}>
          <FaClock style={{color:"#71C04D"}}/> <span style={{color:"#71C04D"}}>10:30 (missed call)</span>
        </div>
</div>
          <button style={styles.callBtn}>
            Call  <img src={cal} width="16px" height="16px"/>
          </button>
        </div>

        {/* Middle Row */}
         <span
  style={{
    marginBottom: "10px",
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#525252",
  }}
>
  Lead Owner: Priya Sharma
</span>

        {/* Divider */}
        <div style={styles.divider}></div>

        {/* Bottom Row */}
        <div style={styles.bottomRow}>
          <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    textAlign: "center",
    color:"#3D3D3D"
  }}
>
  Green Estate
</span>
          <span style={{ color: "green", display: "flex", alignItems: "center", gap: "4px" }}>
            <FaWhatsapp /> WhatsApp
          </span>
        </div>
      </div>
    </div>
    <div style={styles.card}>
      {/* Left Red Strip */}
      <div style={styles.leftStrip2}>
       
        <img src={bui} width="20px" height="20px" style={{marginBottom:"5px"}}/>
        <span style={{marginBottom:"5px"}}>26</span>
        <span style={{marginBottom:"5px"}}>Sep</span>
      </div>

      {/* Right Content */}
      <div style={styles.rightContent}>
        {/* Top Row */}
        <div style={styles.topRow}>
          <div style={{display:"flex"}}>
          <span style={styles.name}>John Doe</span>
          <div style={styles.middleRow2}>
          <FaClock style={{color:"#CFBA00"}}/> <span style={{color:"#CFBA00"}}>10:30 (missed call)</span>
        </div>
        </div>
          <button style={styles.callBtn}>
            Call <img src={cal} width="16px" height="16px"/>
          </button>
        </div>

        {/* Middle Row */}
        
  <span
  style={{
    marginBottom: "10px",
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#525252",
  }}
>
  Lead Owner: Priya Sharma
</span>
        {/* Divider */}
        <div style={styles.divider}></div>

        {/* Bottom Row */}
        <div style={styles.bottomRow}>
         <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    textAlign: "center",
    color:"#3D3D3D"
  }}
>
  Green Estate
</span>
          <span style={{ color: "green", display: "flex", alignItems: "center", gap: "4px" }}>
            <FaWhatsapp /> WhatsApp
          </span>
        </div>
      </div>
    </div>
    </>
     )}
     {active === "calls(3)" && (
   
         <div style={styles.card}>
      {/* Left Red Strip */}
      <div style={styles.leftStrip1}>
        <FaPhone  style={{marginBottom:"5px"}}/>
        <span style={{marginBottom:"5px"}}>26</span>
        <span style={{marginBottom:"5px"}}>Sep</span>
      </div>

      {/* Right Content */}
      <div style={styles.rightContent}>
        {/* Top Row */}
        <div style={styles.topRow}>
          <div style={{display:"flex"}}>
          <span style={styles.name}>John Doe</span>
          <div style={styles.middleRow1}>
          <FaClock style={{color:"#71C04D"}}/> <span style={{color:"#71C04D"}}>10:30 (missed call)</span>
        </div>
</div>
          <button style={styles.callBtn}>
            Call  <img src={cal} width="16px" height="16px"/>
          </button>
        </div>

        {/* Middle Row */}
         <span
  style={{
    marginBottom: "10px",
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#525252",
  }}
>
  Lead Owner: Priya Sharma
</span>

        {/* Divider */}
        <div style={styles.divider}></div>

        {/* Bottom Row */}
        <div style={styles.bottomRow}>
          <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    textAlign: "center",
    color:"#3D3D3D"
  }}
>
  Green Estate
</span>
          <span style={{ color: "green", display: "flex", alignItems: "center", gap: "4px" }}>
            <FaWhatsapp /> WhatsApp
          </span>
        </div>
      </div>
    </div>
    )}
    {active === "SiteVisits(2)" && (
     
        <div style={styles.card}>
      {/* Left Red Strip */}
      <div style={styles.leftStrip2}>
       
        <img src={bui} width="20px" height="20px" style={{marginBottom:"5px"}}/>
        <span style={{marginBottom:"5px"}}>26</span>
        <span style={{marginBottom:"5px"}}>Sep</span>
      </div>

      {/* Right Content */}
      <div style={styles.rightContent}>
        {/* Top Row */}
        <div style={styles.topRow}>
          <div style={{display:"flex"}}>
          <span style={styles.name}>John Doe</span>
          <div style={styles.middleRow2}>
          <FaClock style={{color:"#CFBA00"}}/> <span style={{color:"#CFBA00"}}>10:30 (missed call)</span>
        </div>
        </div>
          <button style={styles.callBtn}>
            Call <img src={cal} width="16px" height="16px"/>
          </button>
        </div>

        {/* Middle Row */}
        
  <span
  style={{
    marginBottom: "10px",
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#525252",
  }}
>
  Lead Owner: Priya Sharma
</span>
        {/* Divider */}
        <div style={styles.divider}></div>

        {/* Bottom Row */}
        <div style={styles.bottomRow}>
          <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    textAlign: "center",
    color:"#3D3D3D"
  }}
>
  Green Estate
</span>
          <span style={{ color: "green", display: "flex", alignItems: "center", gap: "4px" }}>
            <FaWhatsapp /> WhatsApp
          </span>
        </div>
      </div>
    </div>
    )}
    </div>
      <div style={{  border: "1px solid #e5e7eb",padding:"10px",marginBottom:"20px",borderRadius:"8px"}}>
            <div style={styles.row}>
      
      <span style={{
  color: "#000",
  fontWeight: 500,
  fontStyle: "normal",
  fontSize: "20px",
  lineHeight: "18px",
  letterSpacing: "0",
  marginBottom:"10px"

}}>
      Upcoming Task <span style={styles.badge}>3</span>
      </span>
    </div>
     {active === "All(2)" && (
      <>
         <div style={styles.card}>
      {/* Left Red Strip */}
      <div style={styles.leftStrip1}>
        <FaPhone  style={{marginBottom:"5px"}}/>
        <span style={{marginBottom:"5px"}}>26</span>
        <span style={{marginBottom:"5px"}}>Sep</span>
      </div>

      {/* Right Content */}
      <div style={styles.rightContent}>
        {/* Top Row */}
        <div style={styles.topRow}>
          <div style={{display:"flex"}}>
          <span style={styles.name}>John Doe</span>
            <div style={styles.middleRow3}>
          <FaClock style={{color:"#00AEE5"}}/> <span style={{color:"#00AEE5"}}>10:30 (missed call)</span>
        </div>
</div>
          <button style={styles.callBtn}>
            Call   <img src={cal} width="16px" height="16px"/>
          </button>
        </div>

        {/* Middle Row */}
      <span
  style={{
    marginBottom: "10px",
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#525252",
  }}
>
  Lead Owner: Priya Sharma
</span>

        {/* Divider */}
        <div style={styles.divider}></div>

        {/* Bottom Row */}
        <div style={styles.bottomRow}>
          <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    textAlign: "center",
    color:"#3D3D3D"
  }}
>
  Green Estate
</span>
          <span style={{ color: "green", display: "flex", alignItems: "center", gap: "4px" }}>
            <FaWhatsapp /> WhatsApp
          </span>
        </div>
      </div>
    </div>
       <div style={styles.card}>
      {/* Left Red Strip */}
      <div style={styles.leftStrip1}>
        <FaPhone  style={{marginBottom:"5px"}}/>
        <span style={{marginBottom:"5px"}}>26</span>
        <span style={{marginBottom:"5px"}}>Sep</span>
      </div>

      {/* Right Content */}
      <div style={styles.rightContent}>
        {/* Top Row */}
        <div style={styles.topRow}>
          <div style={{display:"flex"}}>
          <span style={styles.name}>John Doe</span>
            <div style={styles.middleRow3}>
          <FaClock style={{color:"#00AEE5"}}/> <span style={{color:"#00AEE5"}}>10:30 (missed call)</span>
        </div>
</div>
          <button style={styles.callBtn}>
            Call   <img src={cal} width="16px" height="16px"/>
          </button>
        </div>

        {/* Middle Row */}
      <span
  style={{
    marginBottom: "10px",
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#525252",
  }}
>
  Lead Owner: Priya Sharma
</span>

        {/* Divider */}
        <div style={styles.divider}></div>

        {/* Bottom Row */}
        <div style={styles.bottomRow}>
         <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    textAlign: "center",
    color:"#3D3D3D"
  }}
>
  Green Estate
</span>
          <span style={{ color: "green", display: "flex", alignItems: "center", gap: "4px" }}>
            <FaWhatsapp /> WhatsApp
          </span>
        </div>
      </div>
    </div>
    
     <div style={styles.card}>
      {/* Left Red Strip */}
      <div style={styles.leftStrip2}>
       
        <img src={bui} width="20px" height="20px" style={{marginBottom:"5px"}}/>
        <span style={{marginBottom:"5px"}}>26</span>
        <span style={{marginBottom:"5px"}}>Sep</span>
      </div>

      {/* Right Content */}
      <div style={styles.rightContent}>
        {/* Top Row */}
        <div style={styles.topRow}>
           <div style={{display:"flex"}}>
          <span style={styles.name}>John Doe</span>
            <div style={styles.middleRow3}>
          <FaClock style={{color:"#00AEE5"}}/> <span style={{color:"#00AEE5"}}>10:30 (missed call)</span>
        </div>
</div>
          <button style={styles.callBtn}>
            Call <img src={cal} width="16px" height="16px"/>
          </button>
        </div>

        {/* Middle Row */}
        
  <span
  style={{
    marginBottom: "10px",
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#525252",
  }}
>
  Lead Owner: Priya Sharma
</span>
        {/* Divider */}
        <div style={styles.divider}></div>

        {/* Bottom Row */}
        <div style={styles.bottomRow}>
          <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    textAlign: "center",
    color:"#3D3D3D"
  }}
>
  Green Estate
</span>
          <span style={{ color: "green", display: "flex", alignItems: "center", gap: "4px" }}>
            <FaWhatsapp /> WhatsApp
          </span>
        </div>
      </div>
    </div>
     <div style={styles.card}>
      {/* Left Red Strip */}
      <div style={styles.leftStrip2}>
       
        <img src={bui} width="20px" height="20px" style={{marginBottom:"5px"}}/>
        <span style={{marginBottom:"5px"}}>26</span>
        <span style={{marginBottom:"5px"}}>Sep</span>
      </div>

      {/* Right Content */}
      <div style={styles.rightContent}>
        {/* Top Row */}
        <div style={styles.topRow}>
           <div style={{display:"flex"}}>
          <span style={styles.name}>John Doe</span>
            <div style={styles.middleRow3}>
          <FaClock style={{color:"#00AEE5"}}/> <span style={{color:"#00AEE5"}}>10:30 (missed call)</span>
        </div>
</div>
          <button style={styles.callBtn}>
            Call <img src={cal} width="16px" height="16px"/>
          </button>
        </div>

        {/* Middle Row */}
        
 <span
  style={{
    marginBottom: "10px",
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#525252",
  }}
>
  Lead Owner: Priya Sharma
</span>
        {/* Divider */}
        <div style={styles.divider}></div>

        {/* Bottom Row */}
        <div style={styles.bottomRow}>
         <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    textAlign: "center",
    color:"#3D3D3D"
  }}
>
  Green Estate
</span>
          <span style={{ color: "green", display: "flex", alignItems: "center", gap: "4px" }}>
            <FaWhatsapp /> WhatsApp
          </span>
        </div>
      </div>
    </div>
    </>
     )}
      {active === "calls(3)" && (
      
         <div style={styles.card}>
      {/* Left Red Strip */}
      <div style={styles.leftStrip1}>
        <FaPhone  style={{marginBottom:"5px"}}/>
        <span style={{marginBottom:"5px"}}>26</span>
        <span style={{marginBottom:"5px"}}>Sep</span>
      </div>

      {/* Right Content */}
      <div style={styles.rightContent}>
        {/* Top Row */}
        <div style={styles.topRow}>
          <div style={{display:"flex"}}>
          <span style={styles.name}>John Doe</span>
            <div style={styles.middleRow3}>
          <FaClock style={{color:"#00AEE5"}}/> <span style={{color:"#00AEE5"}}>10:30 (missed call)</span>
        </div>
</div>
          <button style={styles.callBtn}>
            Call   <img src={cal} width="16px" height="16px"/>
          </button>
        </div>

        {/* Middle Row */}
       <span
  style={{
    marginBottom: "10px",
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#525252",
  }}
>
  Lead Owner: Priya Sharma
</span>

        {/* Divider */}
        <div style={styles.divider}></div>

        {/* Bottom Row */}
        <div style={styles.bottomRow}>
         <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    textAlign: "center",
    color:"#3D3D3D"
  }}
>
  Green Estate
</span>
          <span style={{ color: "green", display: "flex", alignItems: "center", gap: "4px" }}>
            <FaWhatsapp /> WhatsApp
          </span>
        </div>
      </div>
    </div>
    )}
    {active === "SiteVisits(2)" && (
     <div style={styles.card}>
      {/* Left Red Strip */}
      <div style={styles.leftStrip2}>
       
        <img src={bui} width="20px" height="20px" style={{marginBottom:"5px"}}/>
        <span style={{marginBottom:"5px"}}>26</span>
        <span style={{marginBottom:"5px"}}>Sep</span>
      </div>

      {/* Right Content */}
      <div style={styles.rightContent}>
        {/* Top Row */}
        <div style={styles.topRow}>
           <div style={{display:"flex"}}>
          <span style={styles.name}>John Doe</span>
            <div style={styles.middleRow3}>
          <FaClock style={{color:"#00AEE5"}}/> <span style={{color:"#00AEE5"}}>10:30 (missed call)</span>
        </div>
</div>
          <button style={styles.callBtn}>
            Call <img src={cal} width="16px" height="16px"/>
          </button>
        </div>

        {/* Middle Row */}
        
  <span
  style={{
    marginBottom: "10px",
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#525252",
  }}
>
  Lead Owner: Priya Sharma
</span>
        {/* Divider */}
        <div style={styles.divider}></div>

        {/* Bottom Row */}
        <div style={styles.bottomRow}>
        <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    textAlign: "center",
    color:"#3D3D3D"
  }}
>
  Green Estate
</span>
          <span style={{ color: "green", display: "flex", alignItems: "center", gap: "4px" }}>
            <FaWhatsapp /> WhatsApp
          </span>
        </div>
      </div>
    </div>
    )}
    </div>
       
      </div>
      </div>
    </div>
    </div>
  );
};

export default Dashboard;
