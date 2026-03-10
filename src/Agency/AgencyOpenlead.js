// CRMOpenLead.js
import React, { useState,useRef ,useEffect} from "react";
import { useParams, useNavigate } from "react-router-dom";
import LeftNav from "../Agency/Common/AgencyLeftNav";
import TopNav from "../Agency/Common/AgencyTopNav";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/CRMOpenLead.css";
import callIcon from "../assets/img/call.svg";
import whatsappIcon from "../assets/img/whatsapp.svg";
import builderLogo from "../assets/img/builder.svg"; // dummy
import projectImg from "../assets/img/productimg.svg";
import bluecircle from "../assets/img/blue-circle.svg";
import leadleft from "../assets/img/lead-left.svg";
import leadlocation from "../assets/img/lead-location.svg";
import leadcalendar from "../assets/img/lead-calendar.svg";
import leaddown from "../assets/img/lead-down.svg";
import invoice from "../assets/img/invoice.svg";
import leadcircle from "../assets/img/lead-circle.svg";
import leadup from "../assets/img/up.svg";
import CRMAddTask from "./CrmAddTask"
import addtask from "../assets/img/addtask.svg"
import info from "../assets/img/info-circle.svg"
import { Modal, Form, Button } from "react-bootstrap";
import { FaChevronDown,FaChevronUp } from "react-icons/fa";
import { FaStar, FaRegStar } from "react-icons/fa";
import editIcon from "../assets/img/pencil.svg"; // your edit icon
import addcircle from "../assets/img/add-circle.svg";
import close from "../assets/img/close-square.svg";
 




export default function CRMOpenLead() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Feedback");
  const [openIndex, setOpenIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(true);
  const [isExpanded1, setIsExpanded1] = useState(true);
const [isExpanded2, setIsExpanded2] = useState(true);
const [isExpanded3, setIsExpanded3] = useState(true);
const [isExpanded4, setIsExpanded4] = useState(true);
const [isExpanded5, setIsExpanded5] = useState(true);
const [isExpanded6, setIsExpanded6] = useState(true);
const [isExpanded7, setIsExpanded7] = useState(true);
 
  const [showOptions, setShowOptions] = useState(false);
  const dropdownRef = useRef(null);
  const selectRef = useRef(null);
   const [dropdownWidth, setDropdownWidth] = useState(0);
   const [showEditModal, setShowEditModal] = useState(false);
  const [editValue, setEditValue] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newStatus, setNewStatus] = useState("");

  const handleAddStatus = () => {
    console.log("New Status Added:", newStatus);
    setShowAddModal(false);
    setNewStatus("");
  };

  const statuses = [
    "site visite",
    "Booked",
    "Follow-Up",
    "Interested",
    "Not Interested",
    "Closed",
  ];
  const [selectedStatus, setSelectedStatus] = useState(
 
);
 useEffect(() => {
    if (selectRef.current) {
      setDropdownWidth(selectRef.current.offsetWidth);
    }
  }, [selectRef.current]);
useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowOptions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleInvoice = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };
  const [showAddTask, setShowAddTask] = useState(false);
const [show, setShow] = useState(false);
const [show1, setShow1] = useState(false);
const [show2, setShow2] = useState(false);


  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
   const handleClose1 = () => setShow1(false);
  const handleShow1 = () => setShow1(true);
   const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);
  
 const [distanceKm, setDistanceKm] = useState(10);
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
  // Dummy lead data (replace with API later)
  const leadData = {
    id: id || "20250513",
    customer: {
      fullName: "Alexander Mitchell",
      email: "alexander.mitchell@gmail.com",
      phone: "+91 98765 43210",
      altPhone: "",
      address: "13th Street, New York, NY 10011, USA",
    },
    property: {
      type: "Apartment",
      bhk: "2 BHK",
      community: "Green Estates Residences",
      facing: "North",
      location: "Downtown, Financial District",
      area: [800, 4500],
      budget: [20, 400],
    },
    transport: ["Metro", "Bus Stop", "Highway"],
    leadMgmt: {
      status: "Yet to Contact",
      source: "Website",
      owner: "Assign To",
      projects: ["Sunset Villas", "Lakeside Residences"],
      created: "May 13, 2025 at 10:35 AM",
      modified: "May 15, 2025 at 12:35 PM",
    },
    builders: [
      { name: "ABC Builders", date: "May 6, 2025" },
      { name: "Surya Developers", date: "Apr 8, 2025" },
    ],
    projects: [
      { name: "Parkview Residences", location: "Jubilee Hills, Hyderabad", date: "May 6, 2025", img: projectImg },
      { name: "Parkview Residences", location: "Jubilee Hills, Hyderabad", date: "May 6, 2025", img: projectImg },
      { name: "Parkview Residences", location: "Jubilee Hills, Hyderabad", date: "May 6, 2025", img: projectImg },
    ],
    siteVisits: [
      {
        project: "Parkview Residences",
        builder: "Surya Developers",
        visited: "May 6, 2025, 10:35 AM",
      },
    ],
    tasks: [
      {
        title: "Follow-up Call",
        date: "May 20, 2025 at 2:30 PM",
        notes: "Discuss Lakeside Residences options and pricing",
      },
    ],
    invoices: [
      {
        customer: "Michael Thompson",
        phone: "+91 98765 43210",
        date: "May 6, 2025",
        builder: "Elemental Realty",
        stage: "Processing",
        status: "Accepted",
        commission: "1,17,000",
      },
    ],
    feedback: [
      {
        date: "May 13, 2025 at 10:35 AM",
        text: "Lead Created via website inquiry. Customer is looking for a 2 BHK apartment in Lakeside Residences with a budget of 4,50,000.",
      },
      {
        date: "May 15, 2025 at 10:35 AM",
        text: "Lead Updated via follow-up call.",
      },
    ],
    history: [
      { date: "May 13, 2025", text: "Lead Created" },
      { date: "May 15, 2025", text: "Status changed to Prospect, Added project." },
    ],
  };
   const handleEditClick = (status) => {
    setEditValue(status);
    setShowEditModal(true);
  };


  // Sliders state
  const [areaMin, setAreaMin] = useState(1200);
  const [areaMax, setAreaMax] = useState(2500);
  const [budgetMin, setBudgetMin] = useState(40);   // Lakhs
  const [budgetMax, setBudgetMax] = useState(120);  // Lakhs

  return (
    <div style={{marginTop:"72px" }}>
      <LeftNav />
      <div className="main-content" style={{ marginLeft: "250px"  }}>
        <TopNav />
        <div className="p-4">
          <div className="crm-openlead-container p-4">

            {/* Lead ID + actions */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="lead-head"><img src={leadleft} className="me-2" alt="back" style={{cursor:"pointer"}} onClick={()=>{
                navigate(-1)
              }} /> Lead ID : LD-{leadData.id}</h5>
              <div className="d-flex gap-3">
                <img src={callIcon} alt="call" width="36" height="36" />
                <img src={whatsappIcon} alt="whatsapp" width="36" height="36" />
              </div>
            </div>



            {/* CUSTOMER INFO */}
         <div
      className="crm-card mb-4 p-4"
     
    >
      {/* Header Section */}
      <div
        className="d-flex justify-content-between align-items-center mb-3"
        style={{ cursor: "pointer" }}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h6 className="crm-section-title mb-0">Customer Information</h6>
        {isExpanded ? (
          <FaChevronUp size={18} color="#333" />
        ) : (
          <FaChevronDown size={18} color="#333" />
        )}
      </div>

      {/* Expandable Section */}
      {isExpanded && (
        <div style={{ animation: "fadeIn 0.3s ease" }}>
          <div className="row">
            <div className="col mb-3">
              <label className="form-label lead-label">Full Name</label>
              <input
                className="form-control lead-input"
                value={leadData.customer.fullName}
                readOnly
              />
            </div>
          </div>

          <div className="row">
            <div className="col mb-3">
              <label className="form-label lead-label">Email</label>
              <input
                className="form-control lead-input"
                value={leadData.customer.email}
                readOnly
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label lead-label">Phone</label>
              <input
                className="form-control lead-input"
                value={leadData.customer.phone}
                readOnly
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label lead-label">Alternate Phone</label>
              <input
                className="form-control lead-input"
                value={leadData.customer.altPhone}
                placeholder="Enter number"
                readOnly
              />
            </div>
          </div>

          <div>
            <label className="form-label lead-label">Address</label>
            <input
              className="form-control lead-input"
              value={leadData.customer.address}
              readOnly
            />
          </div>
        </div>
      )}
    </div>

            {/* PROPERTY REQUIREMENTS */}
            <div className="crm-card mb-4 p-4">
              <div
        className="d-flex justify-content-between align-items-center mb-3"
        style={{ cursor: "pointer" }}
        onClick={() => setIsExpanded1(!isExpanded1)}
      >
              <h6 className="crm-section-title mb-3">Property Requirements</h6>
 {isExpanded1 ? (
          <FaChevronUp size={18} color="#333" />
        ) : (
          <FaChevronDown size={18} color="#333" />
        )}
        </div>
              {/* Property Type & BHK */}
             {isExpanded1 && (
              <>
              <div className="row mb-3">
  {/* Property Type */}
  <div className="col-md-6" style={{ position: "relative", marginBottom: "15px" }}>
    <label
      className="form-label"
      style={{ display: "block", fontWeight: "500", marginBottom: "6px" }}
    >
      Property Type
    </label>
    <select
      value={leadData.property.type}
      style={{
        width: "100%",
        padding: "8px 35px 8px 10px",
        borderRadius: "6px",
        border: "1px solid #ced4da",
        appearance: "none",
        WebkitAppearance: "none",
        MozAppearance: "none",
        backgroundColor: "#fff",
        fontSize: "14px",
      }}
    >
      <option>{leadData.property.type}</option>
    </select>
    <FaChevronDown
      style={{
        position: "absolute",
        right: "20px",
        top: "68%",
        transform: "translateY(-50%)",
        fontSize: "14px",
        color: "#666",
        pointerEvents: "none",
      }}
    />
  </div>

  {/* BHK */}
  <div className="col-md-6" style={{ position: "relative", marginBottom: "15px" }}>
    <label
      className="form-label"
      style={{ display: "block", fontWeight: "500", marginBottom: "6px" }}
    >
      BHK
    </label>
    <select
      value={leadData.property.bhk}
      style={{
        width: "100%",
        padding: "8px 35px 8px 10px",
        borderRadius: "6px",
        border: "1px solid #ced4da",
        appearance: "none",
        WebkitAppearance: "none",
        MozAppearance: "none",
        backgroundColor: "#fff",
        fontSize: "14px",
      }}
    >
      <option>{leadData.property.bhk}</option>
    </select>
    <FaChevronDown
      style={{
        position: "absolute",
        right: "20px",
        top: "68%",
        transform: "translateY(-50%)",
        fontSize: "14px",
        color: "#666",
        pointerEvents: "none",
      }}
    />
  </div>
</div>
            

              {/* Community */}
              <div className="mb-3">
                <label className="form-label lead-label">Community/Project</label>
                <input className="form-control lead-input" value={leadData.property.community} readOnly />
              </div>

              {/* Facing */}
              <div className="mb-3" style={{ position: "relative", marginBottom: "15px" }}>
  <label
    className="form-label lead-label"
    style={{ display: "block", fontWeight: "500", marginBottom: "6px" }}
  >
    Facing
  </label>
  <select
    value={leadData.property.facing}
    style={{
      width: "100%",
      padding: "12px 35px 8px 10px",
      borderRadius: "6px",
      border: "1px solid #ced4da",
      appearance: "none",
      WebkitAppearance: "none",
      MozAppearance: "none",
      backgroundColor: "#fff",
      fontSize: "14px",
    }}
  >
    <option>{leadData.property.facing}</option>
  </select>
  <FaChevronDown
    style={{
      position: "absolute",
      right: "12px",
      top: "68%",
      transform: "translateY(-50%)",
      fontSize: "14px",
      color: "#666",
      pointerEvents: "none",
    }}
  />
</div>

              {/* Area Slider */}
              {/* Area Slider */}
              <div className="mb-4">
                <label className="form-label">Area (SFT)</label>
                <div className="slider-wrapper">
                  {/* Inputs */}
                  <input
                    type="range"
                    min="500"
                    max="10000"
                    step="500"
                    value={areaMin}
                    onChange={(e) =>
                      setAreaMin(Math.min(Number(e.target.value), areaMax - 500))
                    }
                    className="thumb"
                  />
                  <input
                    type="range"
                    min="500"
                    max="10000"
                    step="500"
                    value={areaMax}
                    onChange={(e) =>
                      setAreaMax(Math.max(Number(e.target.value), areaMin + 500))
                    }
                    className="thumb"
                  />

                  {/* Track + Range */}
                  <div className="slider">
                    <div className="track"></div>
                    <div
                      className="range purple"
                      style={{
                        left: `${((areaMin - 500) / (10000 - 500)) * 100}%`,
                        right: `${100 - ((areaMax - 500) / (10000 - 500)) * 100}%`,
                      }}
                    ></div>
                  </div>

                  {/* Labels */}
                  <div
                    className="thumb-label"
                    style={{ left: `${((areaMin - 500) / (10000 - 500)) * 100}%` }}
                  >
                    {areaMin}
                  </div>
                  <div
                    className="thumb-label"
                    style={{ left: `${((areaMax - 500) / (10000 - 500)) * 100}%` }}
                  >
                    {areaMax}
                  </div>

                  {/* Tick marks */}
                  <div className="ticks">
                    {Array.from({ length: 20 }).map((_, i) => (
                      <span key={i}></span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Budget Slider */}
              <div className="mb-4">
                <label className="form-label">Budget</label>
                <div className="slider-wrapper">
                  <input
                    type="range"
                    min="10"
                    max="500"
                    step="10"
                    value={budgetMin}
                    onChange={(e) =>
                      setBudgetMin(Math.min(Number(e.target.value), budgetMax - 10))
                    }
                    className="thumb"
                  />
                  <input
                    type="range"
                    min="10"
                    max="500"
                    step="10"
                    value={budgetMax}
                    onChange={(e) =>
                      setBudgetMax(Math.max(Number(e.target.value), budgetMin + 10))
                    }
                    className="thumb"
                  />

                  {/* Track + Range */}
                  <div className="slider">
                    <div className="track"></div>
                    <div
                      className="range green"
                      style={{
                        left: `${((budgetMin - 10) / (500 - 10)) * 100}%`,
                        right: `${100 - ((budgetMax - 10) / (500 - 10)) * 100}%`,
                      }}
                    ></div>
                  </div>

                  {/* Labels */}
                  <div
                    className="thumb-label"
                    style={{ left: `${((budgetMin - 10) / (500 - 10)) * 100}%` }}
                  >
                    {budgetMin < 100 ? budgetMin + "L" : (budgetMin / 100).toFixed(2) + "Cr"}
                  </div>
                  <div
                    className="thumb-label"
                    style={{ left: `${((budgetMax - 10) / (500 - 10)) * 100}%` }}
                  >
                    {budgetMax < 100 ? budgetMax + "L" : (budgetMax / 100).toFixed(2) + "Cr"}
                  </div>

                  {/* Tick marks */}
                  <div className="ticks">
                    {Array.from({ length: 50 }).map((_, i) => (
                      <span key={i}></span>
                    ))}
                  </div>
                </div>
              </div>




              {/* Location */}
              <div>
                <label className="form-label lead-label">Location</label>
                <input className="form-control lead-input" value={leadData.property.location} readOnly />
              </div>
              </>
             )}
            </div>
             
             <div className="crm-card mb-4 p-4">
                
              <div
        className="d-flex justify-content-between align-items-center mb-3"
        style={{ cursor: "pointer" }}
        onClick={() => setIsExpanded2(!isExpanded2)}
      >
              <h6 className="crm-section-title mb-3">Advance transportation Preference</h6>
              {isExpanded2 ? (
          <FaChevronUp size={18} color="#333" />
        ) : (
          <FaChevronDown size={18} color="#333" />
        )}
              </div>
              {isExpanded2 && (
                <>
              <div className="row">
                <div className="mb-3">
                  <label className="form-label lead-label">Office Location</label>
                  <input className="form-control lead-input"  />
                </div>
                
              </div>

              <div className="mb-3">
                <label className="form-label lead-label">School/Collage Location</label>
                <input className="form-control lead-input"   />
              </div>
<a
  href="#"
  style={{
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
 
    color: "#6366f1",
    fontWeight: 600,
    textDecoration: "none",
    marginBottom: "10px",
  }}
>
   <img
      src={addcircle}
      alt="circle"
      width={20}
      height={20}
      className="me-2"
    />
  Add location
</a>



             <div className="mb-3" style={{ position: "relative", marginBottom: "15px" }}>
  <label
    className="form-label lead-label"
    style={{ display: "block", fontWeight: "500", marginBottom: "10px" }}
  >
    Preferred Travel Time
  </label>
  <select
    style={{
      width: "100%",
      padding: "8px 35px 8px 10px",
      borderRadius: "6px",
      border: "1px solid #ced4da",
      appearance: "none",
      WebkitAppearance: "none",
      MozAppearance: "none",
      backgroundColor: "#fff",
      fontSize: "14px",
    }}
  >
    <option value="">Select Time</option>
    <option value="5-10">5–10 mins</option>
    <option value="10-20">10–20 mins</option>
    <option value="20-30">20–30 mins</option>
    <option value="30+">30+ mins</option>
  </select>
  <FaChevronDown
    style={{
      position: "absolute",
      right: "12px",
      top: "68%",
      transform: "translateY(-50%)",
      fontSize: "14px",
      color: "#666",
      pointerEvents: "none",
    }}
  />
</div>
              <div style={{marginTop:16}}>
              <div style={S.label}>Distance Range {distanceKm} km</div>
              <input type="range" min={1} max={50} value={distanceKm} onChange={e=>setDistanceKm(+e.target.value)} style={{width:"100%"}}/>
            </div>
            </>
              )}
            </div>
 <div className="text-end  mt-3 mb-3">
              <button className="property"  onClick={() => navigate("/AgencyPropertySearch")}>
                <span className="generate-invoicetext d-flex  justify-content-center">Property Search</span>
              </button>
              

            </div>
            <div className="crm-card mb-4 p-4">
                 <div
        className="d-flex justify-content-between align-items-center mb-3"
        style={{ cursor: "pointer" }}
        onClick={() => setIsExpanded3(!isExpanded3)}
      >
              <h6 className="crm-section-title mb-3">Lead Management</h6>
               {isExpanded3 ? (
          <FaChevronUp size={18} color="#333" />
        ) : (
          <FaChevronDown size={18} color="#333" />
        )}
              </div>
              {isExpanded3 && (
                <>
              <div className="row">
               <div className="col-md-6 mb-3" style={{ position: "relative" }}>
      <label className="form-label lead-label">Lead Status</label>

      {/* Simulated select field */}
      <div
        ref={selectRef}
        className="form-control lead-input d-flex justify-content-between align-items-center"
        style={{ cursor: "pointer" }}
        onClick={() => setShowOptions(!showOptions)}
      >
        <span>{selectedStatus}</span>
        <span style={{ fontSize: "12px", color: "#6b7280" }}>▼</span>
      </div>

      {/* Dropdown box */}
      {showOptions && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 12,
            width: dropdownWidth, // ✅ same width as select
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
            marginTop: "6px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            zIndex: 10,
          }}
        >
          {/* Header */}
      <div
  style={{
    padding: "8px 12px",
    borderBottom: "1px solid #f3f4f6",
    fontWeight: "600",
    fontSize: "14px",
    color: "#111827",
    textAlign: "right",
  }}
  onClick={(e) => {
          e.preventDefault();
          setShowAddModal(true);
        }}
>
  <a
    href="#"
    style={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      
      color: "#6366f1",
      fontWeight: 600,
      textDecoration: "none",
    }}
  >
    <img
      src={addcircle}
      alt="circle"
      width={20}
      height={20}
      className="me-2"
    />
    Add Status
  </a>
</div>




          {/* Options */}
          {statuses.map((status, i) => (
            <div
              key={i}
              onClick={() => {
                setSelectedStatus(status);
                setShowOptions(false);
              }}
              className="d-flex justify-content-between align-items-center"
              style={{
                padding: "8px 12px",
                cursor: "pointer",
                background:
                  selectedStatus === status ? "#f3f4f6" : "transparent",
                borderBottom:
                  i === statuses.length - 1
                    ? "none"
                    : "1px solid #f9fafb",
              }}
            >
              <span style={{ fontSize: "14px", color: "#374151" }}>
                {status}
              </span>
            
      <img
        src={editIcon}
        alt="edit"
        width={16}
        height={16}
       style={{ opacity: 0.7, cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation(); // prevent dropdown close
                    handleEditClick(status);
                  }}
      />
    
            </div>
          ))}
        </div>
      )}
      {showEditModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "8px",
              width: "350px",
              padding: "20px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            }}
          >
            <h6
              style={{
                fontWeight: 600,
                marginBottom: "12px",
                fontSize: "16px",
              }}
            >
              Edit Status
            </h6>

            <input
              type="text"
              className="form-control"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              style={{
                marginBottom: "15px",
                padding: "8px 10px",
                fontSize: "14px",
              }}
            />

            <div className="d-flex justify-content-end gap-2">
              <button
                className="btn btn-secondary"
                onClick={() => setShowEditModal(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
               
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
      {showAddModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "8px",
              width: "350px",
              padding: "20px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            }}
          >
            <h6
              style={{
                fontWeight: 600,
                marginBottom: "12px",
                fontSize: "16px",
              }}
            >
              Add Status
            </h6>

            <input
              type="text"
              className="form-control"
              placeholder="Enter new status"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              style={{
                marginBottom: "15px",
                padding: "8px 10px",
                fontSize: "14px",
              }}
            />

            <div className="d-flex justify-content-end gap-2">
              <button
                className="btn btn-secondary"
                onClick={() => setShowAddModal(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={handleAddStatus}
                disabled={!newStatus.trim()}
              >
               ADD
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
                
                <div className="col-md-6 mb-3">
                  <label className="form-label lead-label">Lead Source</label>
                  <input className="form-control lead-input" value={leadData.leadMgmt.source} readOnly />
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label lead-label">Lead Owner</label>
                <input className="form-control lead-input" value={leadData.leadMgmt.owner} readOnly />
              </div>
              <div className="mb-3">
                <label className="form-label lead-label">Interested Projects</label>
                <input className="form-control lead-input" value={leadData.leadMgmt.owner} readOnly />
                <div className="d-flex gap-2 mt-3 flex-wrap ">
                  {leadData.leadMgmt.projects.map((p, i) => (
                    <span key={i} className="badge interesested-badge " 
>
                      <span className="interesested-badgetext" onClick={() => navigate("/AgencyProperty")}>{p} </span> <img src={bluecircle} alt="close" onClick={handleShow1}/></span>
                  ))}
                </div>
              </div>
              <small className="lead-label">Created: {leadData.leadMgmt.created}</small><br />
              <small className="lead-label mt-2">Last Modified: {leadData.leadMgmt.modified}</small>
              </>
              )}
            </div>
<Modal
        show={show1}
        onHide={handleClose1}
        centered
        style={{
          fontFamily: "Manrope, sans-serif",
        }}
      >
        <Modal.Body
          style={{
            textAlign: "center",
            padding: "30px 20px",
          }}
        >
          {/* Alert Icon */}
          <div
            style={{
              backgroundColor: "rgba(255, 223, 128, 0.2)",
              borderRadius: "50%",
              width: "50px",
              height: "50px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              margin: "0 auto 16px",
            }}
          >
            <img src={info} alt="alert" width="24" height="24" />
          </div>

          {/* Title */}
          <h5 style={{ fontWeight: 700, marginBottom: "12px" }}>
            Are you sure?
          </h5>

          {/* Message */}
          <p
            style={{
              fontSize: "15px",
              color: "#555",
              marginBottom: "24px",
            }}
          >
            You’re about to remove this project from interests section.
          </p>

          {/* Buttons */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "16px",
            }}
          >
            <Button
              onClick={handleClose1}
              style={{
                border: "1px solid #7C4DFF",
                color: "#7C4DFF",
                backgroundColor: "transparent",
                borderRadius: "8px",
                width: "100px",
                fontWeight: 600,
              }}
            >
              No
            </Button>
            <Button
              style={{
                backgroundColor: "#FFE5E5",
                color: "red",
                border: "none",
                borderRadius: "8px",
                width: "100px",
                fontWeight: 600,
              }}
            >
              Remove
            </Button>
          </div>
        </Modal.Body>
      </Modal>
            <div className="crm-card mb-4 p-4">
                <div
        className="d-flex justify-content-between align-items-center mb-3"
        style={{ cursor: "pointer" }}
        onClick={() => setIsExpanded4(!isExpanded4)}
      >
              <h6 className="crm-section-title mb-3 px-2">Upcoming Tasks</h6>
               {isExpanded4 ? (
          <FaChevronUp size={18} color="#333" />
        ) : (
          <FaChevronDown size={18} color="#333" />
        )}
        </div>
        {isExpanded4 && (
          <>
              {leadData.tasks.map((t, i) => (
                <div key={i} className="upcoming-task-crm mb-2 px-3 py-1 ">
                  <div className="upcoming-task-title mt-2">{t.title}</div>
                  <div className="upcoming-task-text mt-3">{t.date}</div>
                  <div className="upcoming-task-text mt-3">{t.notes}</div>
                </div>
              ))}
               </>
            )}
           
            </div>
            {/* BUILDERS */}
            <div className="crm-card mb-4 p-4">
              <div
        className="d-flex justify-content-between align-items-center mb-3"
        style={{ cursor: "pointer" }}
        onClick={() => setIsExpanded5(!isExpanded5)}
      >
              <h6 className="crm-section-title mb-3">Registered Builders</h6>
                {isExpanded5 ? (
          <FaChevronUp size={18} color="#333" />
        ) : (
          <FaChevronDown size={18} color="#333" />
        )}
              </div>
              {isExpanded5 && (
                <>
              {leadData.builders.map((b, i) => (
                <div key={i} className="d-flex justify-content-between align-items-center mt-2 py-2">
                  <div className="d-flex align-items-center gap-2">
                    <img src={builderLogo} alt="builder" width="48" height="48" />
                    <span className="crm-register-name">{b.name}</span>
                  </div>
                  <small className="crm-register-date">{b.date}</small>
                </div>
              ))}
              </>
            )}
            </div>

            {/* PROJECTS */}
            <div className="crm-card mb-4 p-3">
               <div
        className="d-flex justify-content-between align-items-center mb-3"
        style={{ cursor: "pointer" }}
        onClick={() => setIsExpanded6(!isExpanded6)}
      >
              <h6 className="crm-section-title mb-4">Registered Projects</h6>
               {isExpanded6 ? (
          <FaChevronUp size={18} color="#333" />
        ) : (
          <FaChevronDown size={18} color="#333" />
        )}
              </div> 
              {isExpanded6 && (
              <div className="row custom-gap">
                {leadData.projects.map((p, i) => (
                  <div key={i} className="col-md-4">
                    <div className="card h-100 project-card">
                      <img src={p.img} className="card-img-top project-img" alt={p.name} />
                      <div className="card-body text-start">
                        <div className="lead-project-name">{p.name}</div>
                        <div className="lead-project-date mt-2 d-flex align-items-center">
                          <img src={leadlocation} alt="locate" width={14} height={14} className="me-1" />
                          <span>{p.location}</span>
                        </div>

                        <div className="lead-project-location mt-3">{p.date}</div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
              )}
            </div>


            {/* SITE VISITS */}
            <div className="crm-card mb-4 p-4">
                      <div
        className="d-flex justify-content-between align-items-center mb-3"
        style={{ cursor: "pointer" }}
        onClick={() => setIsExpanded7(!isExpanded7)}
      >
              <h6 className="crm-section-title">Site Visit Logs</h6>
               {isExpanded7 ? (
          <FaChevronUp size={18} color="#333" />
        ) : (
          <FaChevronDown size={18} color="#333" />
        )}
              </div>
              {isExpanded7 && (
                <>
              {leadData.siteVisits.map((v, i) => (
                <div key={i} className="mb-2 mt-2">
                  <div className="site-project mt-4">Project: {v.project}</div>
                  <div className="site-project mt-3">Builder: {v.builder}</div>
                  <div className="site-project mt-3">Visited Date: {v.visited}</div>
                </div>
              ))}
              </>
            )}
            </div>
            <div className="text-end  mt-3 mb-3">
              <button className="generate-invoicebtn" onClick={handleShow}>
                <span className="generate-invoicetext d-flex  justify-content-center">Generate Invoice</span>
              </button>
              <Modal show={show} onHide={handleClose} size="lg" centered>
         <Modal.Header
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  }}
>
  <Modal.Title>Invoice</Modal.Title>
  <img
    src={close}
    alt="close"
   
    style={{ cursor: "pointer" }}
    onClick={handleClose} // optional: close modal on click
  />
</Modal.Header>

        <Modal.Body>
          <Form className="invoice-modal">
  <Form.Group>
    <Form.Control placeholder="Agent / Agency Name (Auto)" />
  </Form.Group>
  <Form.Group>
    <Form.Control placeholder="Mobile Number" />
  </Form.Group>
  <Form.Group>
    <Form.Control placeholder="Email" />
  </Form.Group>
  <Form.Group>
    <Form.Control placeholder="Address" />
  </Form.Group>
  <Form.Group>
    <Form.Control placeholder="PAN" />
  </Form.Group>
  <Form.Group>
    <Form.Control placeholder="GSTIN" />
  </Form.Group>
  <Form.Group>
    <Form.Control placeholder="Selected Lead (Auto)" />
  </Form.Group>

  {/* Select with default option */}
   <Form.Group>
    <Form.Select defaultValue="BuilderName">
      <option>Ravi</option>
      <option>Skyline Builders</option>
      <option>Sunrise Constructions</option>
    </Form.Select>
  </Form.Group>
  <Form.Group>
    <Form.Select defaultValue="Green Estates">
      <option>Green Estates</option>
      <option>Skyline Builders</option>
      <option>Sunrise Constructions</option>
    </Form.Select>
  </Form.Group>

  <Form.Group>
    <Form.Control placeholder="Bank Name" />
  </Form.Group>
  <Form.Group>
    <Form.Control placeholder="Account Number" />
  </Form.Group>
  <Form.Group>
    <Form.Control placeholder="Account Holder Name" />
  </Form.Group>
  <Form.Group>
    <Form.Control placeholder="IFSC Code" />
  </Form.Group>

  {/* Inline fields with gap */}
  <div className="d-flex gap-2">
    <Form.Control placeholder="Booked Unit" />
    <Form.Control placeholder="SFT/SQYD" />
  </div>

  <Form.Group>
    <Form.Control placeholder="Enter Commission Amount" />
  </Form.Group>
</Form>

        </Modal.Body>
     <Modal.Footer className="d-flex gap-2 w-100 p-0 mb-2 px-4 mt-4">
  
  <Button 
    variant="secondary" 
    onClick={handleClose} 
    className="flex-fill m-0"
  >
    Save Details
  </Button>
  <Button 
    variant="primary" 
    className="flex-fill m-0"
  >
    Send Invoice
  </Button>
  
</Modal.Footer>


      </Modal>

            </div>

            {/* TASKS */}


            {/* INVOICES */}
            <div className="crm-card mb-4 px-4  p-2">


              {leadData.invoices.map((inv, i) => (
                <div key={i} >
                  {/* Top Row */}
                  <div className="d-flex justify-content-between align-items-center mt-2">
                    <div>
                      <div className="invoice-name">{inv.customer}</div>
                      <div className="invoice-label text-start mt-2">{inv.phone}</div>
                      <div className="invoice-label mt-2">Invoice Date: {inv.date}</div>

                    </div>

                    <div className="d-flex align-items-center">
                      {/* Download button */}
                      <button className="btn btn-link text-pink me-2">
                        <img src={invoice} size={20} />
                      </button>

                      {/* Toggle expand/collapse */}
                      <button
                        className="btn btn-link"
                        onClick={() => toggleInvoice(i)}
                      >
                        {openIndex === i ? (
                          <img src={leadup} size={16} />
                        ) : (
                          <img src={leaddown} size={16} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Divider */}
                  {openIndex === i && <hr />}
                  {openIndex === i && (
                    <div>
                      <div>
                        <span className="builder-text">Builder:</span> <span className="builder-label">{inv.builder}</span>
                      </div>
                      <div>
                        <span className="builder-text">Invoice Stage:</span> <span className="builder-label">{inv.stage}</span>
                      </div>
                      <div>
                        <span className="builder-text" >Commission Amount:</span> <span className="builder-label"> {inv.commission}</span>
                      </div>

                    </div>
                  )}
                </div>
              ))}

            </div>

            {/* EXTRA FIELD (before Feedback & History) */}
<div className="mb-4 px-4">

  <div className="row">
    <div className="col-md-6 mb-3">
      <label className="form-label lead-label">Invoice Status</label>
      <input
        className="form-control lead-input"
        value={leadData.invoices[0].status}
        readOnly
      />
    </div>
    <div className="col-md-6 mb-3">
      <label className="form-label lead-label">Invoice Stage</label>
      <input
        className="form-control lead-input"
        value={leadData.invoices[0].stage}
        readOnly
      />
    </div>
  </div>
</div>


           {/* FEEDBACK & HISTORY */}
<div className="crm-card mb-4 p-4">
  <h6 className="crm-section-title">Feedback & History</h6>

  {/* Textarea + Button inline */}
  <div className="lead-feedbacktext mt-4 mb-2">Add Feedback</div>
  <div className="d-flex gap-3 align-items-start mb-3">
    <textarea
      className="form-control"
      rows="3"
      placeholder="Enter feedback here"
      style={{ flex: 1 }}
    ></textarea>
   
  </div>
  <div className="text-end mb-3 ">
   <button className="submit-feedback">
   <span className="submit-feedbacktext"> Submit Feedback</span>
    </button>
   </div>

  {/* Tabs */}
  <div className="mt-4">
 <div className="d-flex justify-content-center gap-3 mb-4 mt-4 ">
  <button
    className={`feedback-tab ${activeTab === "Feedback" ? "active" : ""}`}
    onClick={() => setActiveTab("Feedback")}
  >
    <span className="feedback-tabtext">Feedback</span>
  </button>

  <button
    className={`feedback-tab ${activeTab === "History" ? "active" : ""}`}
    onClick={() => setActiveTab("History")}
  >
    <span className="feedback-tabtext">Lead History</span>
  </button>
</div>
</div>


 {/* Entries */}
{activeTab === "Feedback"
  ? leadData.feedback.map((f, i) => (
      <div key={i} className="feedback-entry mb-3 p-3 ">
        <div className="feedback-date-crm">{f.date}</div>
        <div className="feedback-text-crm mt-2">{f.text}</div>
      </div>
    ))
  : leadData.history.map((h, i) => (
      <div key={i} className="feedback-entry mb-3 p-3">
        <div className="feedback-date-crm">{h.date}</div>
        <div className="feedback-text-crm">{h.text}</div>
      </div>
    ))}

</div>


            {/* ACTION BUTTONS */}
            <div className="text-end  mt-3 mb-3">
              <button className="delete" onClick={handleShow2} >
                <span className="deletetext d-flex  justify-content-center">Delete</span>
              </button>
             <Modal
        show={show2}
        onHide={handleClose2}
        centered
        style={{ fontFamily: "Manrope, sans-serif" }}
      >
        <Modal.Body
          style={{
            textAlign: "center",
            padding: "32px 20px 28px",
            borderRadius: "12px",
          }}
        >
          {/* Heading */}
          <h5
            style={{
              fontWeight: 700,
              fontSize: "18px",
              marginBottom: "12px",
            }}
          >
            Delete Lead ?
          </h5>

          {/* Description */}
          <p
            style={{
              color: "#555",
              fontSize: "15px",
              marginBottom: "28px",
              lineHeight: "1.5",
            }}
          >
            Are you sure you want to delete this Lead?<br />
            Once deleted, all associated data will be permanently lost.
          </p>

          {/* Buttons */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "16px",
            }}
          >
            <Button
              onClick={handleClose2}
              style={{
                border: "1px solid #000",
                backgroundColor: "transparent",
                color: "#000",
                borderRadius: "8px",
                width: "100px",
                fontWeight: 600,
              }}
            >
              Cancel
            </Button>

            <Button
              style={{
                backgroundColor: "#FEE2E2",
                color: "red",
                border: "none",
                borderRadius: "8px",
                width: "100px",
                fontWeight: 600,
              }}
            >
              Delete
            </Button>
          </div>
        </Modal.Body>
      </Modal>

            </div>

          </div>
        </div>
         <button
    className="btn btn-dark d-flex align-items-center gap-2 px-3 rounded-3 add-lead-fixed"
    onClick={() => setShowAddTask(true)}
  >
    <img src={addtask} alt="add" width="18" />
    Add Task
  </button>

<CRMAddTask show={showAddTask} onClose={() => setShowAddTask(false)} />

      </div>
    </div>
  );
}
