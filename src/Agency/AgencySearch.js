import React, { useState } from "react";


import site from "../assets/bu.png";

import clock from '../assets/clock.png'
import LeftNav from "../Agency/Common/AgencyLeftNav";
import TopNav from "../Agency/Common/AgencyTopNav";
import close from "../assets/img/close-square.svg";
import filter1 from "../assets/filter1.svg";
import "../assets/styles/Search.css";


import { FaPhone, FaWhatsapp, FaClock,FaHeart, FaRegHeart } from "react-icons/fa";
import lock from "../assets/lock2.png"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";
import locationIcon from "../assets/lkc.png";
import { useNavigate } from "react-router-dom";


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
  const [active, setActive] = useState("All(2)");
  const [hiddenDatasetsSource, setHiddenDatasetsSource] = useState({});
  const [hiddenDatasetsLead, setHiddenDatasetsLead] = useState({});
  const [showFilters, setShowFilters] = useState(false);
const navigate = useNavigate();
const [liked, setLiked] = useState(false);
const [liked1, setLiked1] = useState(false);
const [liked2, setLiked2] = useState(false);
const [liked3, setLiked3] = useState(false);

  const styles = {
    layout: { display: "flex", height: "100vh", background: "#f9fafb" },
    content: {
      flex: 1,
      padding: "20px",
      display: "flex",
      flexDirection: "column",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px",
    },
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
    tabGroup: {
      display: "flex",
      borderRadius: "30px",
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
      background: "#F5F7F9",
      cursor: "pointer",
      color: "#374151",
      fontWeight: "500",
      fontSize: "13px",
      whiteSpace: "nowrap",
      transition: "all 0.3s",
    },
    activeTab: {
      background: "linear-gradient(270deg, #6F70FA 0%, #9292FF 100%)",
      color: "#fff",
    },
    cardGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "20px",
      marginBottom: "40px",
    },

    chartContainer: {
      background: "#fff",
      padding: "20px",
      borderRadius: "12px",
      border: "1px solid #e5e7eb",
      marginBottom: "20px",
    },
    sidebar: {
      height: "100vh",
      width: "220px",
      background: "#fff",
      borderRight: "1px solid #e5e7eb",
      display: "flex",
      flexDirection: "column",
      padding: "20px",
    },
    logo: { fontSize: "22px", fontWeight: "bold", marginBottom: "30px" },
    menu: { display: "flex", flexDirection: "column", gap: "12px", width: "100%" },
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
      transition: "background 0.2s ease",
    },
    menuItemActive: { background: "#6F70FA", color: "#fff" },
    icon: { width: "20px", height: "20px", objectFit: "contain" },
    iconActive: { filter: "brightness(0) invert(1)" },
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
    name: { fontWeight: "bold", fontSize: "16px" },
    callBtn: {
      background: "#262626",
      border: "none",
      borderRadius: "6px",
      padding: "6px 10px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "6px",
      color: "#EBFBFB",
    },
    middleRow: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontSize: "14px",
      color: "#555",
      marginBottom: "8px",
      backgroundColor: "#FF6B6B1A",
      borderRadius: "10px",
      width: "160px",
      justifyContent: "center",
      padding: "2px",
    },
    divider: { height: "1px", background: "#e5e7eb", margin: "6px 0" },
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
      marginBottom: "10px",
    },
    badge: {
      background: "#ECEFF7",
      color: "#000",
      fontSize: "12px",
      fontWeight: "bold",
      padding: "2px 6px",
      borderRadius: "6px",
      marginLeft: "4px",
    },
  };

  // Charts (kept as you had them)
  const sourceChartData = {
    labels:
      active === "This Year"
        ? [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ]
        : ["Jan"],
    datasets: [
      {
        label: "Dataset 1",
        data:
          active === "This Year"
            ? [180, 137, 180, 137, 180, 137, 180, 137, 180, 137, 180, 137]
            : [180],
        backgroundColor: "#d7e64e",
      },
      {
        label: "Dataset 2",
        data:
          active === "This Year"
            ? [23, 126, 23, 126, 23, 126, 23, 126, 23, 126, 23, 126]
            : [23],
        backgroundColor: "#007bff",
      },
      {
        label: "Dataset 3",
        data:
          active === "This Year"
            ? [107, 83, 107, 83, 107, 83, 107, 83, 107, 83, 107, 83]
            : [107],
        backgroundColor: "#a75c30",
      },
      {
        label: "Dataset 4",
        data: active === "This Year" ? new Array(12).fill(64) : [64],
        backgroundColor: "#c82333",
      },
      {
        label: "Dataset 5",
        data: active === "This Year" ? new Array(12).fill(126) : [126],
        backgroundColor: "#1f77b4",
      },
    ],
  };

  const leadChartData = { ...sourceChartData };

  const toggleDataset = (chart, index) => {
    if (chart === "source")
      setHiddenDatasetsSource((prev) => ({ ...prev, [index]: !prev[index] }));
    else setHiddenDatasetsLead((prev) => ({ ...prev, [index]: !prev[index] }));
  };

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
        {/* Search & Profile */}
        <div className="d-flex justify-content-between align-items-center mb-4">
           <div className="dashboard-text px-3 mb-4">Search</div>
            <div className="d-flex justify-content-center align-items-center">
          
              <button
                className="export-btn me-2" onClick={() => setShowFilters(true)}
                
              >
                <img src={filter1} alt="filter" />
                <span className="export-text">Filters</span>
              </button>
            </div>
          </div>
      

        

        {/* Tabs */}
       

        {/* --- Parkview Card (screenshot-style) --- */}
        {/* Responsive CSS just for this card */}
        <style>{`
          .pv-content { display: flex; gap: 16px; align-items: flex-start; }

          .pv-cta { display: flex; align-items: start; justify-content: end; }
          .pv-img { width: 340px; height: 190px; border-radius: 12px; object-fit: cover; display: block; }
           @media (max-width: 900px) {
           
            .pv-img { width: 100%; height: 220px; }
            
            .pv-cta { justify-content: flex-start; }
          }
            @media (max-width: 950px) {
 .left {
    width: 40%;
  }
        }
        `}</style>

        <div
          style={{
            border: "1px solid #e5e7eb",
            padding: 16,
            marginBottom: 20,
            borderRadius: 16,
            boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
            background: "#fff",
          }}
        >
          <div style={{ filter: "blur(3px)" }} >
          {/* Title + Location */}
          <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700 }}>
            Parkview Residences
          </h3>
          <div
            className="location-row"
          >
             <img
    src={locationIcon}
    alt="Location"
    style={{ width: 16, height: 16, objectFit: "contain", display: "block" }}
  />
            <span >Central park, jubilee hills, Hyderabad</span>
          </div>
 </div>
          {/* Content: Image (left) + Details (right) */}
          <div className="pv-content">
            {/* Left: Image */}
           <div  className="left-col">
  {/* Image wrapper set to 40% of card width */}
  <div style={{ width: "100%" }}>
    <img
      src={site}
      alt="Property"
      style={{
        width: "100%",        // fills wrapper (40% of card)
        height: "220px",      // keep fixed height (or replace with aspectRatio for auto)
        objectFit: "cover",   // crop/scale nicely
        borderRadius: "12px",
        aspectRatio:1/1
      }}
    />
  </div>

  {/* Heart Icon */}
<div
      onClick={() => setLiked(!liked)}
      style={{
        position: "absolute",
        top: 10,
        right: 10,
        background: "white",
        borderRadius: "9999px",
        padding: 8,
        boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
        cursor: "pointer",
        lineHeight: 1,
      }}
      aria-label="favorite"
    >
      {liked ? (
        <FaHeart color="#e63946" size={18} />
      ) : (
        <FaRegHeart color="#e63946" size={18} />
      )}
    </div>
</div>

            {/* Right: 3-column details */}
           <div className="pv-grid"   style={{
    display: "flex",
    justifyContent: "space-evenly", // pushes left & right apart
    gap: "24px",                     // adds spacing in middle
    width: "100%",
    marginTop:"-20px"

  }}
 >
              {/* Column 1 */}
              <div style={{ fontSize: 14 }}>
                <div style={{ filter: "blur(3px)" }} >
                <LabelValue label="Budget Range" value="₹45 - 50 lakhs" />
                <LabelValue label="Community" value="Parkview Heights" />

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "8px 0 0",
                    display: "grid",
                    gap: 8,
                  }}
                >
                  <DistanceItem
                    title="Customer office"
                    distance="15 km"
                    time="40 min"
                  />
                  <DistanceItem
                    title="Kid 1 school"
                    distance="05 km"
                    time="14 min"
                  />
                </ul>

                <div style={{ marginTop: 10 }}>
                  <div style={{ color: "#6b7280" }}>Agent Commission</div>
                  <a
                    href="#"
                    style={{
                      color: "#6366f1",
                      textDecoration: "none",
                      fontWeight: 500,

                      whiteSpace: "nowrap",
                    }}
                  >
                    2.75% after 20% Payment
                  </a>
                </div>
              </div>
</div>
              {/* Column 2 */}
              <div style={{ fontSize: 14 }}>
                                <div  style={{ filter: "blur(3px)" }}>
                <LabelValue label="Property Type" value="Luxury Apartments" />
                <LabelValue label="Area Range" value="1,200 - 3,500 sqft" />

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    
                    display: "grid",
                    gap: 8,
                    whiteSpace: "nowrap",
                  }}
                >
                  <DistanceItem
                    title="Spouse office"
                    distance="12 km"
                    time="35 min"
                  />
                  <DistanceItem
                    title="Kid 2 school"
                    distance="08 km"
                    time="20 min"
                  />
                </ul>
               </div>
                <button
                  style={{
                    background: "#6366f1",
                    color: "#fff",
                    border: "none",
                    borderRadius: 10,
                    padding: "10px 16px",
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: "pointer",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                    whiteSpace: "nowrap",
                   
                    width:"100%"
                  }}
                   onClick={() => navigate("/AgencyPropertyDetails")}
                >
                  View Details
                </button>
              
                 
              </div>

              {/* Column 3: CTA */}
              {/* 🔒 Overlay Subscribe Card */}

            
            </div>
           
          </div>
           <div
    style={{
          position: "absolute",
     
      left: "79%", // centers across col1 + col2 (adjust if needed)
      transform: "translate(-50%, -50%)",
       background:
    "linear-gradient(280.09deg, #27A376 64.38%, #16C787 75.43%, #27A376 86.46%)",
      border: "1px solid #2CA67A",
      padding: "8px 14px",
      borderRadius: 12,
      boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
      zIndex: 5,
      display: "flex",
      alignItems: "center",
      justifyContent:"center",
      marginTop:"-130px",
      gap: 6,
      fontWeight: 600,
      color: "#fff",
      fontSize: 16,
      whiteSpace: "nowrap",
      width:"235px",
      height:"53px"
    }}
  >
    <img src={lock} width="30px" height="30px"></img> Subscribe To Unlock
  </div>
        </div>
        <div
          style={{
            border: "1px solid #e5e7eb",
            padding: 16,
            marginBottom: 20,
            borderRadius: 16,
            boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
            background: "#fff",
          }}
        >
          <div style={{ filter: "blur(3px)" }} >
          {/* Title + Location */}
          <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700 }}>
            Parkview Residences
          </h3>
          <div
            className="location-row"
          >
             <img
    src={locationIcon}
    alt="Location"
    style={{ width: 16, height: 16, objectFit: "contain", display: "block" }}
  />
            <span>Central park, jubilee hills, Hyderabad</span>
          </div>
 </div>
          {/* Content: Image (left) + Details (right) */}
          <div className="pv-content">
            {/* Left: Image */}
           <div  className="left-col">
  {/* Image wrapper set to 40% of card width */}
  <div style={{ width: "100%" }}>
    <img
      src={site}
      alt="Property"
      style={{
        width: "100%",        // fills wrapper (40% of card)
        height: "220px",      // keep fixed height (or replace with aspectRatio for auto)
        objectFit: "cover",   // crop/scale nicely
        borderRadius: "12px",
      }}
    />
  </div>

  {/* Heart Icon */}
  <div
      onClick={() => setLiked1(!liked1)}
      style={{
        position: "absolute",
        top: 10,
        right: 10,
        background: "white",
        borderRadius: "9999px",
        padding: 8,
        boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
        cursor: "pointer",
        lineHeight: 1,
      }}
      aria-label="favorite"
    >
      {liked1 ? (
        <FaHeart color="#e63946" size={18} />
      ) : (
        <FaRegHeart color="#e63946" size={18} />
      )}
    </div>
</div>

            {/* Right: 3-column details */}
           <div className="pv-grid"   style={{
    display: "flex",
    justifyContent: "space-evenly", // pushes left & right apart
    gap: "24px",                     // adds spacing in middle
    width: "100%",
    marginTop:"-20px"

  }}
 >
              {/* Column 1 */}
              <div style={{ fontSize: 14 }}>
                <div style={{ filter: "blur(3px)" }}>
                <LabelValue label="Budget Range" value="₹45 - 50 lakhs" />
                <LabelValue label="Community" value="Parkview Heights" />

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "8px 0 0",
                    display: "grid",
                    gap: 8,
                  }}
                >
                  <DistanceItem
                    title="Customer office"
                    distance="15 km"
                    time="40 min"
                  />
                  <DistanceItem
                    title="Kid 1 school"
                    distance="05 km"
                    time="14 min"
                  />
                </ul>

                <div style={{ marginTop: 10 }}>
                  <div style={{ color: "#6b7280" }}>Agent Commission</div>
                  <a
                    href="#"
                    style={{
                      color: "#6366f1",
                      textDecoration: "none",
                      fontWeight: 500,

                      whiteSpace: "nowrap",
                    }}
                  >
                    2.75% after 20% Payment
                  </a>
                </div>
              </div>
</div>
              {/* Column 2 */}
              <div style={{ fontSize: 14 }}>
                                <div style={{ filter: "blur(3px)" }}>
                <LabelValue label="Property Type" value="Luxury Apartments" />
                <LabelValue label="Area Range" value="1,200 - 3,500 sqft" />

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                   
                    display: "grid",
                    gap: 8,
                    whiteSpace: "nowrap",
                  }}
                >
                  <DistanceItem
                    title="Spouse office"
                    distance="12 km"
                    time="35 min"
                  />
                  <DistanceItem
                    title="Kid 2 school"
                    distance="08 km"
                    time="20 min"
                  />
                </ul>
               </div>
                <button
                  style={{
                    background: "#6366f1",
                    color: "#fff",
                    border: "none",
                    borderRadius: 10,
                    padding: "10px 16px",
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: "pointer",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                    whiteSpace: "nowrap",
                   
                    width:"100%"
                  }}
                   onClick={() => navigate("/AgencyPropertyDetails")}
                >
                  View Details
                </button>
              
                 
              </div>

              {/* Column 3: CTA */}
              {/* 🔒 Overlay Subscribe Card */}

            
            </div>
           
          </div>
           <div
    style={{
          position: "absolute",
     
      left: "79%", // centers across col1 + col2 (adjust if needed)
      transform: "translate(-50%, -50%)",
       background:
    "linear-gradient(280.09deg, #27A376 64.38%, #16C787 75.43%, #27A376 86.46%)",
      border: "1px solid #2CA67A",
      padding: "8px 14px",
      borderRadius: 12,
      boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
      zIndex: 5,
      display: "flex",
      alignItems: "center",
      justifyContent:"center",
      marginTop:"-130px",
      gap: 6,
      fontWeight: 600,
      color: "#fff",
      fontSize: 16,
      whiteSpace: "nowrap",
      width:"235px",
      height:"53px"
    }}
  >
    <img src={lock} width="30px" height="30px"></img> Subscribe To Unlock
  </div>
        </div>
        <div
          style={{
            border: "1px solid #e5e7eb",
            padding: 16,
            marginBottom: 20,
            borderRadius: 16,
            boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
            background: "#fff",
          }}
        >
          <div style={{ filter: "blur(3px)" }} >
          {/* Title + Location */}
          <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700 }}>
            Parkview Residences
          </h3>
          <div
            className="location-row"
          >
             <img
    src={locationIcon}
    alt="Location"
    style={{ width: 16, height: 16, objectFit: "contain", display: "block" }}
  />
            <span>Central park, jubilee hills, Hyderabad</span>
          </div>
 </div>
          {/* Content: Image (left) + Details (right) */}
          <div className="pv-content">
            {/* Left: Image */}
           <div  className="left-col">
  {/* Image wrapper set to 40% of card width */}
  <div style={{ width: "100%" }}>
    <img
      src={site}
      alt="Property"
      style={{
        width: "100%",        // fills wrapper (40% of card)
        height: "220px",      // keep fixed height (or replace with aspectRatio for auto)
        objectFit: "cover",   // crop/scale nicely
        borderRadius: "12px",
      }}
    />
  </div>

  {/* Heart Icon */}
  <div
      onClick={() => setLiked2(!liked2)}
      style={{
        position: "absolute",
        top: 10,
        right: 10,
        background: "white",
        borderRadius: "9999px",
        padding: 8,
        boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
        cursor: "pointer",
        lineHeight: 1,
      }}
      aria-label="favorite"
    >
      {liked2 ? (
        <FaHeart color="#e63946" size={18} />
      ) : (
        <FaRegHeart color="#e63946" size={18} />
      )}
    </div>
</div>

            {/* Right: 3-column details */}
           <div className="pv-grid"   style={{
    display: "flex",
    justifyContent: "space-evenly", // pushes left & right apart
    gap: "24px",                     // adds spacing in middle
    width: "100%",
    marginTop:"-20px"

  }}
 >
              {/* Column 1 */}
              <div style={{ fontSize: 14 }}>
                <div style={{ filter: "blur(3px)" }}>
                <LabelValue label="Budget Range" value="₹45 - 50 lakhs" />
                <LabelValue label="Community" value="Parkview Heights" />

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "8px 0 0",
                    display: "grid",
                    gap: 8,
                  }}
                >
                  <DistanceItem
                    title="Customer office"
                    distance="15 km"
                    time="40 min"
                  />
                  <DistanceItem
                    title="Kid 1 school"
                    distance="05 km"
                    time="14 min"
                  />
                </ul>

                <div style={{ marginTop: 10 }}>
                  <div style={{ color: "#6b7280" }}>Agent Commission</div>
                  <a
                    href="#"
                    style={{
                      color: "#6366f1",
                      textDecoration: "none",
                      fontWeight: 500,

                      whiteSpace: "nowrap",
                    }}
                  >
                    2.75% after 20% Payment
                  </a>
                </div>
              </div>
</div>
              {/* Column 2 */}
              <div style={{ fontSize: 14 }}>
                                <div style={{ filter: "blur(3px)" }}>
                <LabelValue label="Property Type" value="Luxury Apartments" />
                <LabelValue label="Area Range" value="1,200 - 3,500 sqft" />

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                   
                    display: "grid",
                    gap: 8,
                    whiteSpace: "nowrap",
                  }}
                >
                  <DistanceItem
                    title="Spouse office"
                    distance="12 km"
                    time="35 min"
                  />
                  <DistanceItem
                    title="Kid 2 school"
                    distance="08 km"
                    time="20 min"
                  />
                </ul>
               </div>
                <button
                  style={{
                    background: "#6366f1",
                    color: "#fff",
                    border: "none",
                    borderRadius: 10,
                    padding: "10px 16px",
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: "pointer",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                    whiteSpace: "nowrap",
                    
                    width:"100%"
                  }}
                   onClick={() => navigate("/AgencyPropertyDetails")}
                >
                  View Details
                </button>
              
                 
              </div>

              {/* Column 3: CTA */}
              {/* 🔒 Overlay Subscribe Card */}

            
            </div>
           
          </div>
           <div
    style={{
          position: "absolute",
     
      left: "79%", // centers across col1 + col2 (adjust if needed)
      transform: "translate(-50%, -50%)",
       background:
    "linear-gradient(280.09deg, #27A376 64.38%, #16C787 75.43%, #27A376 86.46%)",
      border: "1px solid #2CA67A",
      padding: "8px 14px",
      borderRadius: 12,
      boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
      zIndex: 5,
      display: "flex",
      alignItems: "center",
      justifyContent:"center",
      marginTop:"-130px",
      gap: 6,
      fontWeight: 600,
      color: "#fff",
      fontSize: 16,
      whiteSpace: "nowrap",
      width:"235px",
      height:"53px"
    }}
  >
    <img src={lock} width="30px" height="30px"></img> Subscribe To Unlock
  </div>
        </div>
        <div
          style={{
            border: "1px solid #e5e7eb",
            padding: 16,
            marginBottom: 20,
            borderRadius: 16,
            boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
            background: "#fff",
          }}
        >
          <div style={{ filter: "blur(3px)" }} >
          {/* Title + Location */}
          <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700 }}>
            Parkview Residences
          </h3>
          <div
            className="location-row"
          >
             <img
    src={locationIcon}
    alt="Location"
    style={{ width: 16, height: 16, objectFit: "contain", display: "block" }}
  />
            <span>Central park, jubilee hills, Hyderabad</span>
          </div>
 </div>
          {/* Content: Image (left) + Details (right) */}
          <div className="pv-content">
            {/* Left: Image */}
           <div  className="left-col">
  {/* Image wrapper set to 40% of card width */}
  <div style={{ width: "100%" }}>
    <img
      src={site}
      alt="Property"
      style={{
        width: "100%",        // fills wrapper (40% of card)
        height: "220px",      // keep fixed height (or replace with aspectRatio for auto)
        objectFit: "cover",   // crop/scale nicely
        borderRadius: "12px",
      }}
    />
  </div>

  {/* Heart Icon */}
  <div
      onClick={() => setLiked3(!liked3)}
      style={{
        position: "absolute",
        top: 10,
        right: 10,
        background: "white",
        borderRadius: "9999px",
        padding: 8,
        boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
        cursor: "pointer",
        lineHeight: 1,
      }}
      aria-label="favorite"
    >
      {liked3 ? (
        <FaHeart color="#e63946" size={18} />
      ) : (
        <FaRegHeart color="#e63946" size={18} />
      )}
    </div>
</div>

            {/* Right: 3-column details */}
           <div className="pv-grid"   style={{
    display: "flex",
    justifyContent: "space-evenly", // pushes left & right apart
    gap: "24px",                     // adds spacing in middle
    width: "100%",
    marginTop:"-20px"

  }}
 >
              {/* Column 1 */}
              <div style={{ fontSize: 14 }}>
                <div style={{ filter: "blur(3px)" }}>
                <LabelValue label="Budget Range" value="₹45 - 50 lakhs" />
                <LabelValue label="Community" value="Parkview Heights" />

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "8px 0 0",
                    display: "grid",
                    gap: 8,
                  }}
                >
                  <DistanceItem
                    title="Customer office"
                    distance="15 km"
                    time="40 min"
                  />
                  <DistanceItem
                    title="Kid 1 school"
                    distance="05 km"
                    time="14 min"
                  />
                </ul>

                <div style={{ marginTop: 10 }}>
                  <div style={{ color: "#6b7280" }}>Agent Commission</div>
                  <a
                    href="#"
                    style={{
                      color: "#6366f1",
                      textDecoration: "none",
                      fontWeight: 500,

                      whiteSpace: "nowrap",
                    }}
                  >
                    2.75% after 20% Payment
                  </a>
                </div>
              </div>
</div>
              {/* Column 2 */}
              <div style={{ fontSize: 14 }}>
                                <div style={{ filter: "blur(3px)" }}>
                <LabelValue label="Property Type" value="Luxury Apartments" />
                <LabelValue label="Area Range" value="1,200 - 3,500 sqft" />

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                   
                    display: "grid",
                    gap: 8,
                    whiteSpace: "nowrap",
                  }}
                >
                  <DistanceItem
                    title="Spouse office"
                    distance="12 km"
                    time="35 min"
                  />
                  <DistanceItem
                    title="Kid 2 school"
                    distance="08 km"
                    time="20 min"
                  />
                </ul>
               </div>
                <button
                  style={{
                    background: "#6366f1",
                    color: "#fff",
                    border: "none",
                    borderRadius: 10,
                    padding: "10px 16px",
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: "pointer",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                    whiteSpace: "nowrap",
                   
                    width:"100%"
                  }}
                   onClick={() => navigate("/AgencyPropertyDetails")}
                >
                  View Details
                </button>
              
                 
              </div>

              {/* Column 3: CTA */}
              {/* 🔒 Overlay Subscribe Card */}

            
            </div>
           
          </div>
           <div
    style={{
          position: "absolute",
     
      left: "79%", // centers across col1 + col2 (adjust if needed)
      transform: "translate(-50%, -50%)",
       background:
    "linear-gradient(280.09deg, #27A376 64.38%, #16C787 75.43%, #27A376 86.46%)",
      border: "1px solid #2CA67A",
      padding: "8px 14px",
      borderRadius: 12,
      boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
      zIndex: 5,
      display: "flex",
      alignItems: "center",
      justifyContent:"center",
      marginTop:"-130px",
      gap: 6,
      fontWeight: 600,
      color: "#fff",
      fontSize: 16,
      whiteSpace: "nowrap",
      width:"235px",
      height:"53px"
    }}
  >
    <img src={lock} width="30px" height="30px"></img> Subscribe To Unlock
  </div>
        </div>
       
        
         
         
       
        
        

        {/* You can continue with charts/other sections below */}
        {/* Example:
        <div style={styles.chartContainer}>
          <Bar data={getDisplayData('source')} options={chartOptions} />
        </div>
        */}
       

 
 
        {showFilters && <FilterModal onClose={() => setShowFilters(false)} />}

      </div>
      </div>
    </div>
    </div>
  );
};

export default Dashboard;

/* ------- Helpers ------- */
function LabelValue({ label, value }) {
  return (
    <div style={{ marginBottom:"10px" }}>
      <div  style={{ color: "#6b7280", fontSize:"12px",fontWeight:"500"}}>{label}</div>
      <div  className="labeltitle" style={{
  marginTop: 2,
  fontSize: "14px",
  fontWeight: 600,
  fontFamily: "Manrope, sans-serif",
}}>{value}</div>
    </div>
  );
}

function DistanceItem({ title, distance, time }) {
  return (
    <li style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
      {/* Row 1: Icon + Title */}
      <div  className="Distance1" >
        <img
          src={locationIcon}
          alt="Location"
          style={{ width: 16, height: 16, objectFit: "contain" }}
        />
        <span  className="titledistance" style={{ color: "#111827", fontSize: 12,fontWeigh:"600" }}>{title}</span>
      </div>

      {/* Row 2: Icon + Distance */}
      <div   className="Distance1" >
        <img
          src={clock}
          alt="Location"
          style={{ width: 14, height: 14, objectFit: "contain" }}
        />
        <span className="titledistance" style={{ fontSize: 12,fontWeight:"600", color: "#059669" }}>
          Distance - {distance} ({time})
        </span>
      </div>
    </li>
  );
}
function FilterModal({ onClose }) {
  const [areaMin, setAreaMin] = useState(800);
  const [areaMax, setAreaMax] = useState(4500);
  const [budMin, setBudMin]   = useState(20);   // in Lakhs
  const [budMax, setBudMax]   = useState(400);  // in Lakhs
  const [distanceKm, setDistanceKm] = useState(10);

  const AREA_MIN = 300, AREA_MAX = 6000;
  const BUD_MIN  = 20,  BUD_MAX  = 400;

  const pct = (v, min, max) => ((v - min) / (max - min)) * 100;

  const areaMinPct = pct(areaMin, AREA_MIN, AREA_MAX);
  const areaMaxPct = pct(areaMax, AREA_MIN, AREA_MAX);
  const budMinPct  = pct(budMin,  BUD_MIN,  BUD_MAX);
  const budMaxPct  = pct(budMax,  BUD_MIN,  BUD_MAX);

  const S = {
    overlay:{position:"fixed",inset:0,background:"rgba(17,24,39,0.45)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:9999,padding:20},
    modal:{width:"min(720px,92vw)",maxHeight:"90vh",background:"#fff",borderRadius:16,border:"1px solid #e5e7eb",boxShadow:"0 10px 30px rgba(0,0,0,0.15)",display:"flex",flexDirection:"column",overflow:"hidden"},
    header:{padding:"16px 20px",borderBottom:"1px solid #e5e7eb",display:"flex",justifyContent:"space-between",alignItems:"center"},
    title:{fontSize:18,fontWeight:600},
    body:{padding:20,overflowY:"auto",display:"grid",gap:16},
    section:{border:"1px solid #e5e7eb",borderRadius:12,padding:16},
    row:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12},
    label:{color:"#6b7280",fontSize:13,marginBottom:6},
    pill:{border:"1px solid #e5e7eb",borderRadius:10,padding:"10px 12px",display:"flex",justifyContent:"space-between",alignItems:"center"},
    input:{width:"100%",border:"1px solid #e5e7eb",borderRadius:8,padding:"10px 12px",fontSize:14},

    // Slider fixes
    sliderWrap:{position:"relative", height:48, marginTop:8},
    trackBase:{position:"absolute", left:0, right:0, height:6, background:"#e5e7eb", borderRadius:999, top:"50%", transform:"translateY(-50%)", zIndex:1},
    trackFill:(leftPct,rightPct,color)=>({
      position:"absolute",
      left:`${leftPct}%`,
      width:`${rightPct-leftPct}%`,
      height:6,
      background:color,
      borderRadius:999,
      top:"50%",
      transform:"translateY(-50%)",
      zIndex:2
    }),
    bubbleRow:{position:"absolute", left:0, right:0, top:-28, height:24, zIndex:4},
    bubble:(leftPct)=>({
      position:"absolute",
      left:`${leftPct}%`,
      transform:"translateX(-50%)",
      background:"#f9fafb",
      color:"#111827",
      padding:"2px 6px",
      borderRadius:6,
      fontSize:12,
      border:"1px solid #d1d5db",
      whiteSpace:"nowrap"
    }),
    rangeInput:{
      WebkitAppearance:"none",
      appearance:"none",
      position:"absolute",
      left:0,
      right:0,
      top:"50%",
      transform:"translateY(-50%)",
      height:"6px",
      background:"transparent",
      outline:"none",
      zIndex:3
    },

    footer:{padding:16,borderTop:"1px solid #e5e7eb",display:"flex",gap:12,justifyContent:"space-between"},
    btnGhost:{flex:1,padding:"12px 16px",borderRadius:12,border:"1px solid #e5e7eb",background:"#fff",fontWeight:600,cursor:"pointer"},
    btnPrimary:{flex:1,padding:"12px 16px",borderRadius:12,border:"none",background:"#6366f1",color:"#fff",fontWeight:600,cursor:"pointer"},
  };

  const toBudgetLabel = (lakh)=> lakh>=100 ? `${(lakh/100).toFixed(lakh%100===0?0:1)}Cr` : `${lakh}L`;

  return (
    <div style={S.overlay} onClick={onClose}>
      <style>
        {`
          input[type=range]::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            background: #4f46e5; /* Area */
            border: 2px solid #fff;
            box-shadow: 0 0 2px rgba(0,0,0,0.4);
            cursor: pointer;
            margin-top: -5px; /* ✅ center on 6px track */
          }
          input[type=range].budget::-webkit-slider-thumb {
            background: #059669; /* Budget */
          }
          input[type=range]::-moz-range-thumb {
            width: 16px;
            height: 16px;
            border-radius: 50%;
            background: #4f46e5;
            border: 2px solid #fff;
            box-shadow: 0 0 2px rgba(0,0,0,0.4);
            cursor: pointer;
          }
          input[type=range].budget::-moz-range-thumb {
            background: #059669;
          }
          input[type=range]::-moz-range-track { background: transparent; }
        `}
      </style>

      <div style={S.modal} onClick={(e)=>e.stopPropagation()}>
        <div style={S.header}>
          <div style={S.title}>Filters</div>
          <button onClick={onClose} style={{border:"none",background:"transparent",fontSize:20,cursor:"pointer"}}>
              <img src={close} alt="close" />
          </button>
          
        </div>

        <div style={S.body}>
          <div style={S.section}>
            <div style={{fontWeight:600,marginBottom:8}}>Property Requirements</div>
            <div style={S.row}>
              <div>
                <div style={S.label}>Property Type</div>
                <div style={S.pill}><span>Apartment</span><span>▾</span></div>
              </div>
              <div>
                <div style={S.label}>BHK</div>
                <div style={S.pill}><span>2 BHK</span><span>▾</span></div>
              </div>
            </div>

            <div style={{ marginBottom: "16px" }}>
              <div style={S.label}>Facing</div>
              <input type="text" placeholder="Enter facing direction" style={S.input}/>
            </div>
            <div style={{ marginBottom: "16px" }}>
              <div style={S.label}>Facing</div>
              <select style={S.input}>
                <option value="">Select Facing</option>
                <option value="east">East</option>
                <option value="west">West</option>
                <option value="north">North</option>
                <option value="south">South</option>
              </select>
            </div>

            {/* ✅ Area (SFT) */}
            <div style={{marginTop:14}}>
              <div style={S.label}>Area (SFT)</div>
              <div style={S.sliderWrap}>
                <div style={S.trackBase}/>
                <div style={S.trackFill(areaMinPct, areaMaxPct, "#3b82f6")}/>
                <div style={S.bubbleRow}>
                  <div style={S.bubble(areaMinPct)}>{areaMin}</div>
                  <div style={S.bubble(areaMaxPct)}>{areaMax}</div>
                </div>
                <input type="range" min={AREA_MIN} max={AREA_MAX} value={areaMin}
                  onChange={e=>setAreaMin(Math.min(+e.target.value, areaMax-100))}
                  style={S.rangeInput}/>
                <input type="range" min={AREA_MIN} max={AREA_MAX} value={areaMax}
                  onChange={e=>setAreaMax(Math.max(+e.target.value, areaMin+100))}
                  style={S.rangeInput}/>
              </div>
            </div>

            {/* ✅ Budget */}
            <div style={{marginTop:16}}>
              <div style={S.label}>Budget</div>
              <div style={S.sliderWrap}>
                <div style={S.trackBase}/>
                <div style={S.trackFill(budMinPct, budMaxPct, "#10b981")}/>
                <div style={S.bubbleRow}>
                  <div style={S.bubble(budMinPct)}>{toBudgetLabel(budMin)}</div>
                  <div style={S.bubble(budMaxPct)}>{toBudgetLabel(budMax)}</div>
                </div>
                <input type="range" min={BUD_MIN} max={BUD_MAX} value={budMin}
                  onChange={e=>setBudMin(Math.min(+e.target.value, budMax-5))}
                  style={S.rangeInput}
                  className="budget"/>
                <input type="range" min={BUD_MIN} max={BUD_MAX} value={budMax}
                  onChange={e=>setBudMax(Math.max(+e.target.value, budMin+5))}
                  style={S.rangeInput}
                  className="budget"/>
              </div>
            </div>

            {/* Location */}
            <div style={{marginTop:14}}>
              <div style={S.label}>Location</div>
              <input style={S.input} defaultValue="Downtown, Financial District"/>
            </div>
          </div>

          {/* Advanced Transportation Preferences */}
          <div style={S.section}>
            <div style={{fontWeight:600,marginBottom:8}}>Advance Transportation Preferences</div>
            <div style={{marginTop:10}}>
              <div style={S.label}>Office Location</div>
              <input style={S.input} defaultValue="350 Mission St, San Francisco" />
            </div>
            <div style={{marginTop:10}}>
              <div style={S.label}>School/College Location</div>
              <input style={S.input} defaultValue="Pacific Heights Elementary School" />
            </div>
            <a href="#" style={{display:"inline-flex",alignItems:"center",gap:8,color:"#6366f1",fontWeight:600,textDecoration:"none",marginTop:8}}>＋ Add location</a>
            <div style={{marginTop:14}}>
              <div style={S.label}>Preferred Travel Time</div>
              <div style={S.pill}><span>Under 30 minutes</span><span>▾</span></div>
            </div>
            <div style={{marginTop:16}}>
              <div style={S.label}>Distance Range {distanceKm} km</div>
              <input type="range" min={1} max={50} value={distanceKm} onChange={e=>setDistanceKm(+e.target.value)} style={{width:"100%"}}/>
            </div>
          </div>
        </div>

        <div style={S.footer}>
          <button style={S.btnGhost}
            onClick={() => { setAreaMin(800); setAreaMax(4500); setBudMin(20); setBudMax(400); setDistanceKm(10); }}>
            Clear Filters
          </button>
          <button style={S.btnPrimary} onClick={onClose}>Apply</button>
        </div>
      </div>
    </div>
  );
}