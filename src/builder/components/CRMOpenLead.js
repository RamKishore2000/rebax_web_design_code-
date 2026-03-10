// CRMOpenLead.js
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/CRMOpenLead.css";
import callIcon from "../assets/img/call.svg";
import whatsappIcon from "../assets/img/whatsapp.svg";
import removelead from "../assets/img/lead-remove.svg"
import builderLogo from "../assets/img/builder.svg"; // dummy
import projectImg from "../assets/img/productimg.svg";
import bluecircle from "../assets/img/blue-circle.svg";
import leadleft from "../assets/img/lead-left.svg";
import leadlocation from "../assets/img/lead-location.svg";
import leadcalendar from "../assets/img/lead-calendar.svg";
import leaddown from "../assets/img/lead-down.svg";
import invoice from "../assets/img/invoice.svg";
import CRMInvoiceModal from "./CRMInvoiceModal";
import leadcircle from "../assets/img/lead-circle.svg";
import leadup from "../assets/img/up.svg";
import CRMAddTask from "./CRMAddTask";
import addtask from "../assets/img/addtask.svg";
import openleadsearch from "../assets/img/open-lead-search.svg";
import openleadcalendar from "../assets/img/openlead-calendar.svg";
import openleaddown from "../assets/img/openlead-down.svg";
import up from "../assets/img/up.svg";
import down from "../assets/img/down.svg"
export default function CRMOpenLead() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Feedback");
  const [openIndex, setOpenIndex] = useState(0);
  const [showPropertyDropdown, setShowPropertyDropdown] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [markedAs, setMarkedAs] = useState("Prospect");
  const [showMarkedAsDropdown, setShowMarkedAsDropdown] = useState(false);



  const toggleInvoice = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };
  const [showAddTask, setShowAddTask] = useState(false);
  const [showInvoice, setShowInvoice] = useState(false);
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);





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
  const [propertyType, setPropertyType] = useState(leadData.property.type || "");
  const [bhkValue, setBhkValue] = useState(leadData.property.bhk || "");
  const [showBhkDropdown, setShowBhkDropdown] = useState(false);
  const [communityType, setCommunityType] = useState(leadData.property.community || "");
  const [showCommunityDropdown, setShowCommunityDropdown] = useState(false);
  const [facingValue, setFacingValue] = useState(leadData.property.facing || "");
  const [showFacingDropdown, setShowFacingDropdown] = useState(false);
  const [leadStatus, setLeadStatus] = useState(leadData.leadMgmt.status || "");
  const [showLeadStatusDropdown, setShowLeadStatusDropdown] = useState(false);
  const [leadOwner, setLeadOwner] = useState(leadData.leadMgmt.owner || "");
  const [showLeadOwnerDropdown, setShowLeadOwnerDropdown] = useState(false);
  const [invoiceStatus, setInvoiceStatus] = useState(leadData.invoices[0].status || "");
  const [invoiceStage, setInvoiceStage] = useState(leadData.invoices[0].stage || "");
  const [showInvoiceStatusDropdown, setShowInvoiceStatusDropdown] = useState(false);
  const [showInvoiceStageDropdown, setShowInvoiceStageDropdown] = useState(false);

  const [areaMin, setAreaMin] = useState(1200);
  const [areaMax, setAreaMax] = useState(2500);
  const [budgetMin, setBudgetMin] = useState(40);
  const [budgetMax, setBudgetMax] = useState(120);
  const [openSections, setOpenSections] = useState({
    customer: true,
    property: true,
    leadMgmt: true,
    builders: true,
    projects: true,
    siteVisits: true,
    feedback: true,
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };


  return (
    <div className="d-flex">
      <LeftNav />
      <div className="main-content flex-grow-1">
        <TopNav />
        <div className="p-3">
          <div className="crm-openlead-container p-4">

            {/* Lead ID + actions */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="lead-head"><img src={leadleft} className="me-2" alt="back" style={{ cursor: "pointer" }} onClick={() => {
                navigate(-1)
              }} /> Lead ID : LD-{leadData.id}</h5>
              <div className="d-flex gap-3">
                <img src={callIcon} alt="call" width="36" height="36" />
                <img src={whatsappIcon} alt="whatsapp" width="36" height="36" />
              </div>
            </div>



            {/* CUSTOMER INFO */}
            <div
              className={`crm-card mb-4 p-4 ${openSections.customer ? "open" : "closed"}`}
              onClick={() => {
                if (!openSections.customer) toggleSection("customer");
              }}
            >
              {/* Header */}
              <div
                className="crm-section-header d-flex justify-content-between align-items-center"
                onClick={(e) => {
                  e.stopPropagation(); // prevent parent click toggle
                  toggleSection("customer");
                }}
              >
                <h6 className="crm-section-title mb-0">Customer Information</h6>
                <img
                  src={openleaddown}
                  alt="toggle"
                  className={`toggle-icon ${openSections.customer ? "rotated" : ""}`}
                />
              </div>

              {/* Content */}
              {openSections.customer && (
                <div className="crm-section-content mt-4">
                  <div className="row">
                    <div className="col mb-3">
                      <label className="form-label lead-label mt-4">Full Name</label>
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



            <div
              className={`crm-card mb-4 p-4 ${openSections.property ? "open" : "closed"}`}
              onClick={() => {
                if (!openSections.property) toggleSection("property");
              }}
            >
              {/* Header */}
              <div
                className="crm-section-header d-flex justify-content-between align-items-center"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent double toggle from parent
                  toggleSection("property");
                }}
              >
                <h6 className="crm-section-title mb-0">Property Requirements</h6>
                <img
                  src={openleaddown}
                  alt="toggle"
                  className={`toggle-icon ${openSections.property ? "rotated" : ""}`}
                />
              </div>

              {/* Collapsible Content */}
              {openSections.property && (
                <div className="crm-section-content mt-4">
                  {/* Property Type & BHK */}
                  <div className="row mb-3">
                    {/* Property Type with Dropdown */}
                    <div className="col-md-6 position-relative">
                      <label className="form-label lead-label">Property Type</label>
                      <div className="dropdown-input position-relative">
                        <input
                          type="text"
                          className="form-control lead-input pe-5"
                          value={propertyType}
                          style={{ cursor: "pointer" }}

                          onClick={(e) => {
                            e.stopPropagation();
                            setShowPropertyDropdown(!showPropertyDropdown);
                          }}
                        />
                        <img
                          src={showPropertyDropdown ? down : up}
                          alt="dropdown"
                          className="dropdown-icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowPropertyDropdown(!showPropertyDropdown);
                          }}
                        />

                        {showPropertyDropdown && (
                          <div
                            className="dropdown-menu-list shadow-sm"
                            style={{
                              position: "absolute",
                              top: "100%",
                              right: "0",
                              width: "100%",
                              background: "#fff",
                              zIndex: 10,
                              borderRadius: "8px",
                              border: "1px solid #ddd",
                              overflow: "hidden",
                            }}
                          >
                            {["Villas", "Flats", "Apartments", "Plots", "Commercial"].map(
                              (item, i) => (
                                <div
                                  key={i}
                                  className="dropdown-item-custom"
                                  onClick={() => {
                                    setPropertyType(item); // ✅ Update state properly
                                    setShowPropertyDropdown(false);
                                  }}
                                  style={{
                                    padding: "8px 12px",
                                    cursor: "pointer",
                                    transition: "0.2s",
                                  }}
                                  onMouseEnter={(e) =>
                                    (e.currentTarget.style.background = "#f7f7f7")
                                  }
                                  onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
                                >
                                  {item}
                                </div>
                              )
                            )}
                          </div>
                        )}
                      </div>
                    </div>



                    <div className="col-md-6 position-relative">
                      <label className="form-label lead-label">BHK</label>
                      <div className="dropdown-input position-relative">
                        <input
                          type="text"
                          className="form-control lead-input pe-5"
                          value={bhkValue}

                          style={{ cursor: "pointer" }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowBhkDropdown(!showBhkDropdown);
                          }}
                        />
                        <img
                          src={showBhkDropdown ? down : up}
                          alt="dropdown"
                          className="dropdown-icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowBhkDropdown(!showBhkDropdown);
                          }}
                        />

                        {showBhkDropdown && (
                          <div
                            className="dropdown-menu-list shadow-sm"
                            style={{
                              position: "absolute",
                              top: "100%",
                              right: "0",
                              width: "100%",
                              background: "#fff",
                              zIndex: 10,
                              borderRadius: "8px",
                              border: "1px solid #ddd",
                              overflow: "hidden",
                            }}
                          >
                            {["1 BHK", "2 BHK", "3 BHK"].map((item, i) => (
                              <div
                                key={i}
                                className="dropdown-item-custom"
                                onClick={() => {
                                  setBhkValue(item); // ✅ updates local state
                                  setShowBhkDropdown(false);
                                }}
                                style={{
                                  padding: "8px 12px",
                                  cursor: "pointer",
                                  transition: "0.2s",
                                }}
                                onMouseEnter={(e) =>
                                  (e.currentTarget.style.background = "#f7f7f7")
                                }
                                onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
                              >
                                {item}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                  <div className="mb-3 position-relative">
                    <label className="form-label lead-label">Community</label>
                    <div className="dropdown-input position-relative">
                      <input
                        type="text"
                        className="form-control lead-input pe-5"
                        value={communityType}

                        style={{ cursor: "pointer" }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowCommunityDropdown(!showCommunityDropdown);
                        }}
                      />
                      <img
                        src={showCommunityDropdown ? down : up}
                        alt="dropdown"
                        className="dropdown-icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowCommunityDropdown(!showCommunityDropdown);
                        }}
                      />

                      {showCommunityDropdown && (
                        <div
                          className="dropdown-menu-list shadow-sm"
                          style={{
                            position: "absolute",
                            top: "100%",
                            right: "0",
                            width: "100%",
                            background: "#fff",
                            zIndex: 10,
                            borderRadius: "8px",
                            border: "1px solid #ddd",
                            overflow: "hidden",
                          }}
                        >
                          {["Gated", "Semi-Gated", "Standalone"].map((item, i) => (
                            <div
                              key={i}
                              className="dropdown-item-custom"
                              onClick={() => {
                                setCommunityType(item); // ✅ update state
                                setShowCommunityDropdown(false);
                              }}
                              style={{
                                padding: "8px 12px",
                                cursor: "pointer",
                                transition: "0.2s",
                              }}
                              onMouseEnter={(e) =>
                                (e.currentTarget.style.background = "#f7f7f7")
                              }
                              onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
                            >
                              {item}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>


                  {/* Facing */}
                  <div className="mb-3 position-relative">
                    <label className="form-label lead-label">Facing</label>
                    <div className="dropdown-input position-relative">
                      <input
                        type="text"
                        className="form-control lead-input pe-5"
                        value={facingValue}

                        style={{ cursor: "pointer" }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowFacingDropdown(!showFacingDropdown);
                        }}
                      />
                      <img
                        src={showFacingDropdown ? down : up}
                        alt="dropdown"
                        className="dropdown-icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowFacingDropdown(!showFacingDropdown);
                        }}
                      />

                      {showFacingDropdown && (
                        <div
                          className="dropdown-menu-list shadow-sm"
                          style={{
                            position: "absolute",
                            top: "100%",
                            right: "0",
                            width: "100%",
                            background: "#fff",
                            zIndex: 10,
                            borderRadius: "8px",
                            border: "1px solid #ddd",
                            overflow: "hidden",
                          }}
                        >
                          {["North", "East", "West", "South","North - East","North - West","South - East","South - West"].map((item, i) => (
                            <div
                              key={i}
                              className="dropdown-item-custom"
                              onClick={() => {
                                setFacingValue(item); // ✅ update state
                                setShowFacingDropdown(false);
                              }}
                              style={{
                                padding: "8px 12px",
                                cursor: "pointer",
                                transition: "0.2s",
                              }}
                              onMouseEnter={(e) =>
                                (e.currentTarget.style.background = "#f7f7f7")
                              }
                              onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
                            >
                              {item}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>


                  {/* Area Slider */}
                  <div className="mb-4">
                    <label className="form-label">Area (SFT)</label>
                    <div className="slider-wrapper">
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

                      <div
                        className="thumb-label"
                        style={{ left: `${((budgetMin - 10) / (500 - 10)) * 100}%` }}
                      >
                        {budgetMin < 100
                          ? budgetMin + "L"
                          : (budgetMin / 100).toFixed(2) + "Cr"}
                      </div>
                      <div
                        className="thumb-label"
                        style={{ left: `${((budgetMax - 10) / (500 - 10)) * 100}%` }}
                      >
                        {budgetMax < 100
                          ? budgetMax + "L"
                          : (budgetMax / 100).toFixed(2) + "Cr"}
                      </div>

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
                    <input
                      className="form-control lead-input"
                      value={leadData.property.location}
                      readOnly
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="crm-card mb-4 p-4">
              {/* ========= HEADER ========= */}
              <div
                className="crm-section-header d-flex justify-content-between align-items-center"
                onClick={() => toggleSection("leadMgmt")} // ✅ only header toggles
                style={{ cursor: "pointer" }}
              >
                <h6 className="crm-section-title mb-0">Lead Management</h6>
                <img
                  src={openleaddown}
                  alt="toggle"
                  className={`toggle-icon ${openSections.leadMgmt ? "rotated" : ""}`}
                />
              </div>

              {/* ========= COLLAPSIBLE BODY ========= */}
              {openSections.leadMgmt && (
                <>
                  <div className="row mt-4">
                    {/* ========= LEAD STATUS DROPDOWN ========= */}
                    <div className="col-md-6 mb-3 position-relative">
                      <label className="form-label lead-label">Lead Status</label>
                      <div className="dropdown-input position-relative">
                        <input
                          type="text"
                          className="form-control lead-input pe-5"
                          value={leadStatus}
                          readOnly
                          style={{ cursor: "pointer" }}
                          onClick={(e) => {
                            e.stopPropagation(); // ✅ prevents closing
                            setShowLeadStatusDropdown((prev) => !prev);
                          }}
                        />
                        <img
                          src={showLeadStatusDropdown ? down : up}
                          alt="dropdown"
                          className="dropdown-icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowLeadStatusDropdown((prev) => !prev);
                          }}
                        />

                        {showLeadStatusDropdown && (
                          <div
                            className="dropdown-menu-list shadow-sm"
                            style={{
                              position: "absolute",
                              top: "100%",
                              right: "0",
                              width: "100%",
                              background: "#fff",
                              zIndex: 10,
                              borderRadius: "8px",
                              border: "1px solid #ddd",
                              overflow: "hidden",
                            }}
                            onClick={(e) => e.stopPropagation()} // ✅ safe inside
                          >
                            {[
                              "Yet to Contact",
                              "New",
                              "In Progress",
                              "Converted",
                              "Not Interested",
                            ].map((item, i) => (
                              <div
                                key={i}
                                className="dropdown-item-custom"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setLeadStatus(item);
                                  setShowLeadStatusDropdown(false);
                                }}
                                style={{
                                  padding: "8px 12px",
                                  cursor: "pointer",
                                  transition: "0.2s",
                                }}
                                onMouseEnter={(e) =>
                                  (e.currentTarget.style.background = "#f7f7f7")
                                }
                                onMouseLeave={(e) =>
                                  (e.currentTarget.style.background = "white")
                                }
                              >
                                {item}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* ========= LEAD SOURCE ========= */}
                    <div className="col-md-6 mb-3 position-relative">
                      <label className="form-label lead-label">Lead Source</label>

                      <div className="position-relative">
                        <input
                          type="text"
                          className="form-control lead-input pe-5"
                          value={leadData.leadMgmt.source}
                          readOnly
                          style={{ cursor: "pointer" }}
                        />

                        {/* 🔍 openleadsearch icon inside input */}
                        <img
                          src={openleadsearch}
                          alt="search"
                          className="input-right-icon"
                          style={{
                            position: "absolute",
                            right: "12px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            width: "20px",
                            height: "20px",
                            cursor: "pointer",
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            // 👉 Add your logic to open modal or dropdown
                            console.log("Lead Source search clicked");
                          }}
                        />
                      </div>
                    </div>

                  </div>

                  {/* ========= MARKED AS ========= */}
                  <div className="mb-3 position-relative">
                    <label className="form-label lead-label">Marked As</label>
                    <div className="dropdown-input position-relative">
                      <input
                        type="text"
                        className="form-control lead-input pe-5"
                        value={markedAs}
                        readOnly
                        style={{ cursor: "pointer" }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowMarkedAsDropdown(!showMarkedAsDropdown);
                        }}
                      />
                      <img
                        src={showMarkedAsDropdown ? down : up}
                        alt="dropdown"
                        className="dropdown-icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowMarkedAsDropdown(!showMarkedAsDropdown);
                        }}
                      />

                      {showMarkedAsDropdown && (
                        <div
                          className="dropdown-menu-list shadow-sm"
                          style={{
                            position: "absolute",
                            top: "100%",
                            right: "0",
                            width: "100%",
                            background: "#fff",
                            zIndex: 10,
                            borderRadius: "8px",
                            border: "1px solid #ddd",
                            overflow: "hidden",
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {["Prospect", "Dead", "Booked"].map((item, i) => (
                            <div
                              key={i}
                              className="dropdown-item-custom"
                              onClick={() => {
                                setMarkedAs(item);
                                setShowMarkedAsDropdown(false);
                              }}
                              style={{
                                padding: "8px 12px",
                                cursor: "pointer",
                                transition: "0.2s",
                              }}
                              onMouseEnter={(e) =>
                                (e.currentTarget.style.background = "#f7f7f7")
                              }
                              onMouseLeave={(e) =>
                                (e.currentTarget.style.background = "white")
                              }
                            >
                              {item}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* ========= LEAD OWNER ========= */}
                  <div className="mb-3 position-relative">
                    <label className="form-label lead-label">Lead Owner</label>
                    <div className="dropdown-input position-relative">
                      <input
                        type="text"
                        className="form-control lead-input pe-5"
                        value={leadOwner}
                        readOnly
                        style={{ cursor: "pointer" }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowLeadOwnerDropdown(!showLeadOwnerDropdown);
                        }}
                      />
                      <img
                        src={showLeadOwnerDropdown ? down : up}
                        alt="dropdown"
                        className="dropdown-icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowLeadOwnerDropdown(!showLeadOwnerDropdown);
                        }}
                      />

                      {/* Dropdown structure (empty for now) */}
                      {showLeadOwnerDropdown && (
                        <div
                          className="dropdown-menu-list shadow-sm"
                          style={{
                            position: "absolute",
                            top: "100%",
                            right: "0",
                            width: "100%",
                            background: "#fff",
                            zIndex: 10,
                            borderRadius: "8px",
                            border: "1px solid #ddd",
                            overflow: "hidden",
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {/* dropdown items will be added here later */}
                        </div>
                      )}
                    </div>
                  </div>


                  {/* ========= INTERESTED PROJECTS ========= */}
                  <div className="mb-3">
                    <label className="form-label lead-label">Interested Projects</label>
                    <input
                      className="form-control lead-input"
                      value={leadData.leadMgmt.owner}
                      readOnly
                    />
                    <div className="d-flex gap-2 mt-3 flex-wrap">
                      {leadData.leadMgmt.projects.map((p, i) => (
                        <span key={i} className="badge interesested-badge">
                          <span className="interesested-badgetext" onClick={()=>{
                            navigate('/builder-projectdetails')
                          }} >{p}</span>
                          <img
                            src={bluecircle}
                            alt="remove"
                            className="remove-icon"
                            onClick={() => {
                              setSelectedProject(p);
                              setShowRemoveModal(true);
                            }}
                          />
                        </span>
                      ))}
                    </div>

                  </div>

                  <small className="lead-label">Created: {leadData.leadMgmt.created}</small>
                  <br />
                  <small className="lead-label mt-2">
                    Last Modified: {leadData.leadMgmt.modified}
                  </small>
                </>
              )}
            </div>



            <div
              className="crm-card mb-4 p-4"
              onClick={() => toggleSection("tasks")}
              style={{ cursor: "pointer" }}
            >
              <div className="crm-section-header d-flex justify-content-between align-items-center">
                <h6 className="crm-section-title mb-0 px-2">Upcoming Tasks</h6>
                <img
                  src={openleaddown}
                  alt="toggle"
                  className={`toggle-icon ${openSections.tasks ? "rotated" : ""}`}
                />
              </div>

              {openSections.tasks && (
                <div className="mt-3">
                  {leadData.tasks.map((t, i) => (
                    <div key={i} className="upcoming-task-crm mb-2 px-3 py-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="upcoming-task-title mt-2">{t.title}</div>

                        {/* 📅 Calendar icon on right side of title */}
                        <img
                          src={openleadcalendar}
                          alt="calendar"
                          style={{
                            width: "20px",
                            height: "20px",
                            cursor: "pointer",
                          }}
                          onClick={(e) => {
                            e.stopPropagation(); // prevent section collapse
                            console.log("Calendar clicked for:", t.title);
                            // you can later open a date picker or modal here
                          }}
                        />
                      </div>

                      <div className="upcoming-task-text mt-3">{t.date}</div>
                      <div className="upcoming-task-text mt-2">{t.notes}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>



            {/* PROJECTS */}
           <div
  className="crm-card mb-4 p-3"
  onClick={() => toggleSection("projects")}
  style={{ cursor: "pointer" }}
>
  <div className="crm-section-header d-flex justify-content-between align-items-center">
    <h6 className="crm-section-title mb-0">Registered Projects</h6>
    <img
      src={openleaddown}
      alt="toggle"
      className={`toggle-icon ${openSections.projects ? "rotated" : ""}`}
    />
  </div>

  {openSections.projects && (
    <div className="row custom-gap mt-3">
      {leadData.projects.map((p, i) => (
        <div key={i} className="col-md-4">
          <div className="card h-100 project-card">
            <img
              src={p.img}
              className="card-img-top project-img"
              alt={p.name}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation(); // Prevent the parent toggle from firing
                navigate("/builder-projectdetails");
              }}
            />
            <div className="card-body text-start">
              <div className="lead-project-name">{p.name}</div>
              <div className="lead-project-date mt-2 d-flex align-items-center">
                <img
                  src={leadlocation}
                  alt="locate"
                  width={14}
                  height={14}
                  className="me-1"
                />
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
            <div
              className="crm-card mb-4 p-4"
              onClick={() => toggleSection("siteVisits")}
              style={{ cursor: "pointer" }}
            >
              <div className="crm-section-header d-flex justify-content-between align-items-center">
                <h6 className="crm-section-title mb-0">Site Visit Logs</h6>
                <img
                  src={openleaddown}
                  alt="toggle"
                  className={`toggle-icon ${openSections.siteVisits ? "rotated" : ""}`}
                />
              </div>

              {openSections.siteVisits && (
                <div className="mt-3">
                  {leadData.siteVisits.map((v, i) => (
                    <div key={i} className="mb-3 mt-2">
                      <div className="site-project mt-3 mb-3">Project: {v.project}</div>
                      <div className="site-project mt-2 mb-3">Builder: {v.builder}</div>
                      <div className="site-project mt-2 mb-3">Visited Date: {v.visited}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>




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

            <div className="mb-4 px-4">
              <div className="row">
                {/* Invoice Status Dropdown */}
                <div className="col-md-6 mb-3 position-relative">
                  <label className="form-label lead-label">Invoice Status</label>
                  <div className="dropdown-input position-relative">
                    <input
                      type="text"
                      className="form-control lead-input pe-5"
                      value={invoiceStatus}
                    
                      style={{ cursor: "pointer" }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowInvoiceStatusDropdown(!showInvoiceStatusDropdown);
                      }}
                    />
                    <img
                      src={showInvoiceStatusDropdown ? down : up}
                      alt="dropdown"
                      className="dropdown-icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowInvoiceStatusDropdown(!showInvoiceStatusDropdown);
                      }}
                    />

                    {showInvoiceStatusDropdown && (
                      <div
                        className="dropdown-menu-list shadow-sm"
                        style={{
                          position: "absolute",
                          top: "100%",
                          right: "0",
                          width: "100%",
                          background: "#fff",
                          zIndex: 10,
                          borderRadius: "8px",
                          border: "1px solid #ddd",
                          overflow: "hidden",
                        }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {["Received", "Accepted", "Rejected"].map((item, i) => (
                          <div
                            key={i}
                            className="dropdown-item-custom"
                            onClick={() => {
                              setInvoiceStatus(item);
                              setShowInvoiceStatusDropdown(false);
                            }}
                            style={{
                              padding: "8px 12px",
                              cursor: "pointer",
                              transition: "0.2s",
                            }}
                            onMouseEnter={(e) =>
                              (e.currentTarget.style.background = "#f7f7f7")
                            }
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.background = "white")
                            }
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Invoice Stage Dropdown */}
                <div className="col-md-6 mb-3 position-relative">
                  <label className="form-label lead-label">Invoice Stage</label>
                  <div className="dropdown-input position-relative">
                    <input
                      type="text"
                      className="form-control lead-input pe-5"
                      value={invoiceStage}
                      readOnly
                      style={{ cursor: "pointer" }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowInvoiceStageDropdown(!showInvoiceStageDropdown);
                      }}
                    />
                    <img
                      src={showInvoiceStageDropdown ? down : up}
                      alt="dropdown"
                      className="dropdown-icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowInvoiceStageDropdown(!showInvoiceStageDropdown);
                      }}
                    />

                    {showInvoiceStageDropdown && (
                      <div
                        className="dropdown-menu-list shadow-sm"
                        style={{
                          position: "absolute",
                          top: "100%",
                          right: "0",
                          width: "100%",
                          background: "#fff",
                          zIndex: 10,
                          borderRadius: "8px",
                          border: "1px solid #ddd",
                          overflow: "hidden",
                        }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {["Rejected", "Processing", "Paid"].map((item, i) => (
                          <div
                            key={i}
                            className="dropdown-item-custom"
                            onClick={() => {
                              setInvoiceStage(item);
                              setShowInvoiceStageDropdown(false);
                            }}
                            style={{
                              padding: "8px 12px",
                              cursor: "pointer",
                              transition: "0.2s",
                            }}
                            onMouseEnter={(e) =>
                              (e.currentTarget.style.background = "#f7f7f7")
                            }
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.background = "white")
                            }
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>



            {/* FEEDBACK & HISTORY */}
            <div
              className="crm-card mb-4 p-4"
              onClick={() => toggleSection("feedback")}
              style={{ cursor: "pointer" }}
            >
              <div className="crm-section-header d-flex justify-content-between align-items-center">
                <h6 className="crm-section-title mb-0">Feedback & History</h6>
                <img
                  src={openleaddown}
                  alt="toggle"
                  className={`toggle-icon ${openSections.feedback ? "rotated" : ""}`}
                />
              </div>

              {openSections.feedback && (
                <>
                  {/* Feedback Input */}
                  <div className="lead-feedbacktext mt-4 mb-2">Add Feedback</div>
                  <div className="d-flex gap-3 align-items-start mb-3">
                    <textarea
                      className="form-control"
                      rows="3"
                      placeholder="Enter feedback here"
                      style={{ flex: 1 }}
                    ></textarea>
                  </div>

                  <div className="text-end mb-3">
                    <button className="submit-feedback">
                      <span className="submit-feedbacktext">Submit Feedback</span>
                    </button>
                  </div>

                  {/* Tabs */}
                  <div className="mt-4">
                    <div className="d-flex justify-content-center gap-3 mb-4 mt-4">
                      <button
                        className={`feedback-tab ${activeTab === "Feedback" ? "active" : ""
                          }`}
                        onClick={(e) => {
                          e.stopPropagation(); // Prevent collapse when clicking tab
                          setActiveTab("Feedback");
                        }}
                      >
                        <span className="feedback-tabtext">Feedback</span>
                      </button>

                      <button
                        className={`feedback-tab ${activeTab === "History" ? "active" : ""
                          }`}
                        onClick={(e) => {
                          e.stopPropagation(); // Prevent collapse when clicking tab
                          setActiveTab("History");
                        }}
                      >
                        <span className="feedback-tabtext">Lead History</span>
                      </button>
                    </div>
                  </div>

                  {/* Entries */}
                  {activeTab === "Feedback"
                    ? leadData.feedback.map((f, i) => (
                      <div key={i} className="feedback-entry mb-3 p-3">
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
                </>
              )}
            </div>



            {/* ACTION BUTTONS */}
            <div className="d-flex justify-content-end gap-2">
              <button className="openlead-delete" onClick={() => setShowDeleteModal(true)}>
                <span className="openlead-deletetext">Delete</span>
              </button>


            </div>

          </div>
        </div>
<button
  className="add-task-btn1 d-flex justify-content-center align-items-center"
  onClick={() => setShowAddTask(true)}
>
  <img
    src={addtask}
    alt="task"
    width={24}
    height={24}
    className="me-2"
  />
  Add Task
</button>



        <CRMAddTask show={showAddTask} onClose={() => setShowAddTask(false)} />
        <CRMInvoiceModal show={showInvoice} onClose={() => setShowInvoice(false)} />
        {showDeleteModal && (
          <div className="modal-backdrop1">
            <div className="modal-box">
              <h3 className="delete-lead-label">Delete Lead ?</h3>
              <p className="delete-label-text mt-3 mb-3">
                Are you sure you want to delete this Lead?<br />
                Once deleted, all associated data will be permanently lost.
              </p>
              <div className="modal-actions">
                <button
                  className="modal-cancel"
                  onClick={() => setShowDeleteModal(false)}
                >
                  <span className="modal-cancel-text">Cancel</span>
                </button>
                <button
                  className="modal-delete"
                  onClick={() => {
                    // 🔥 Place your delete API call or logic here
                    console.log("Lead deleted");
                    setShowDeleteModal(false);
                  }}
                >
                  <span className="modal-delete-text">Delete</span>
                </button>
              </div>
            </div>
          </div>
        )}
        {showRemoveModal && (
          <div className="modal-backdrop1">
            <div className="modal-box remove-modal">
              <img src={removelead} width={54} height={54} />
              <h4 className="modal-title-text mt-2">Are you sure?</h4>
              <p className="modal-desc">
                You’re about to remove this project from interests section
              </p>

              <div className="modal-actions">
                <button
                  className=" No-cancel"
                  onClick={() => setShowRemoveModal(false)}
                >
                  <span className="no-btn">No</span>
                </button>
                <button
                  className="modal-delete"
                  onClick={() => {
                    console.log("Lead deleted");
                    setShowRemoveModal(false);
                  }}
                >
                  <span className="modal-delete-text">Remove</span>
                </button>
              </div>
            </div>
          </div>
        )}



      </div>
    </div>
  );
}
