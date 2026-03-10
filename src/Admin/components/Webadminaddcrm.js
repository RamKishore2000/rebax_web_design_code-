import React, { useState, useRef, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";
import "../assets/styles/Webadminaddcrm.css";


// Sample user avatar images

import user1 from "../assets/img/user1.jpg";
import user2 from "../assets/img/user2.jpg";
import user3 from "../assets/img/user3.jpg";
import user4 from "../assets/img/user4.jpg";
import callcrm from "../assets/img/callcrm.svg";
import filterscrm from "../assets/img/filterscrm.svg";
import ladyaddcrm from "../assets/img/ladyaddcrm.svg";
import editcrm from "../assets/img/editcrm.svg";
import deletecrm from "../assets/img/deletecrm.svg"
import close from "../assets/img/close-square.svg";

export default function Webadminaddcrm() {
  const navigate = useNavigate();
  const [expandedCard, setExpandedCard] = useState(null);
  const [selectedTab, setSelectedTab] = useState("City Managers");
  const [selectedMonths, setSelectedMonths] = useState(15);
  const [credits, setCredits] = useState("1000");
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [registerAs, setRegisterAs] = useState("");
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);

  // 📅 Custom Date Picker States
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [currentDateType, setCurrentDateType] = useState("");
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(0);
  const [selectedYearIdx, setSelectedYearIdx] = useState(0);
  const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0, width: 0 });
  const [filterDates, setFilterDates] = useState({
    fromDate: "",
    toDate: "",
  });
    const [confirmOpen, setConfirmOpen] = useState(false);
        function handleDeleteConfirmed() {
      setConfirmOpen(false);
    }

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

  const dayRef = useRef(null);
  const monthRef = useRef(null);
  const yearRef = useRef(null);

  const ITEM_HEIGHT = 40;
  let scrollTimeout = null;

  // Function to calculate days in month with leap year
  const getDaysInMonth = (monthIdx, year) => {
    return new Date(year, monthIdx + 1, 0).getDate();
  };

  // Memoized days array based on selected month + year
  const days = useMemo(() => {
    const y = parseInt(years[selectedYearIdx] || new Date().getFullYear());
    const m = selectedMonthIdx >= 0 ? selectedMonthIdx : new Date().getMonth();
    const totalDays = getDaysInMonth(m, y);

    if (selectedDayIdx >= totalDays) {
      setSelectedDayIdx(totalDays - 1);
    }

    return Array.from({ length: totalDays }, (_, i) =>
      (i + 1).toString().padStart(2, "0")
    );
  }, [selectedMonthIdx, selectedYearIdx, years, selectedDayIdx]);

  // Open date picker function
  const openDatePicker = (type, e) => {
    setCurrentDateType(type);

    const rect = e.currentTarget.getBoundingClientRect();
    setPickerPosition({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
      width: rect.width
    });

    const savedDate = filterDates[type];
    let dayIdx, monthIdx, yearIdx;

    if (savedDate) {
      const [d, m, y] = savedDate.split(" ");
      dayIdx = parseInt(d, 10) - 1;
      monthIdx = months.indexOf(m);
      yearIdx = years.indexOf(y);
    } else {
      const today = new Date();
      dayIdx = today.getDate() - 1;
      monthIdx = today.getMonth();
      yearIdx = years.indexOf(today.getFullYear().toString());
    }

    setSelectedDayIdx(dayIdx >= 0 ? dayIdx : 0);
    setSelectedMonthIdx(monthIdx >= 0 ? monthIdx : 0);
    setSelectedYearIdx(yearIdx >= 0 ? yearIdx : 0);

    setIsDatePickerVisible(true);
  };

  // Scroll to selected index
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

  // Save date function
  const handleSaveDate = () => {
    const day = days[selectedDayIdx] ?? days[0];
    const month = months[selectedMonthIdx] ?? months[0];
    const year = years[selectedYearIdx] ?? years[0];
    const picked = `${day} ${month} ${year}`;
    setFilterDates((prev) => ({ ...prev, [currentDateType]: picked }));
    setIsDatePickerVisible(false);
  };

  // Handle scroll function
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

  const crmData = [
    {
      id: 1,
      name: "Horizon Realty Group",
      joinedDate: "May 12, 2025",
      status: "Subscribed",
      statusType: "success",
      userSource: "James Wilson (Referral)",
      type: "Builder",
      category: "Builder",
      premiumPackage: {
        startDate: "May 01, 2025",
        endDate: "Nov 01, 2025",
        isActive: true,
      },
      managers: [
        { id: 1, name: "Priya Desai", location: "Mumbai Region", avatar: ladyaddcrm },
        { id: 2, name: "Amit Patel", location: "Mumbai Region", avatar: ladyaddcrm },
        { id: 3, name: "Vikram Singh", location: "Mumbai Region", avatar: ladyaddcrm},
        { id: 4, name: "Vikram Singh", location: "Mumbai Region", avatar: ladyaddcrm },
      ],
    },
    {
      id: 2,
      name: "Parkview Developers ltd",
      joinedDate: "May 12, 2025",
      status: "Subscribed",
      statusType: "success",
      userSource: "James Wilson (Referral)",
      type: "Agency",
      category: "Builder",
      premiumPackage: {
        startDate: "May 01, 2025",
        endDate: "Nov 01, 2025",
        isActive: true,
      },
      managers: [
        { id: 1, name: "Priya Desai", location: "Mumbai Region", avatar: ladyaddcrm },
        { id: 2, name: "Amit Patel", location: "Mumbai Region", avatar: ladyaddcrm },
        { id: 3, name: "Vikram Singh", location: "Mumbai Region", avatar:ladyaddcrm},
        { id: 4, name: "Vikram Singh", location: "Mumbai Region", avatar: ladyaddcrm },
      ],
    },
    {
      id: 3,
      name: "Horizon Realty Group",
      joinedDate: "May 12, 2025",
      status: "Unsubscribed",
      statusType: "danger",
      userSource: "James Wilson (Referral)",
      type: "Agent",
      category: "Builder",
      premiumPackage: {
        startDate: "May 01, 2025",
        endDate: "Nov 01, 2025",
        isActive: false,
      },
      managers: [
        { id: 1, name: "Priya Desai", location: "Mumbai Region", avatar: ladyaddcrm },
        { id: 2, name: "Amit Patel", location: "Mumbai Region", avatar: ladyaddcrm },
      ],
    },
    {
      id: 4,
      name: "Westwoods",
      joinedDate: "May 12, 2025",
      status: "Free",
      statusType: "info",
      userSource: "James Wilson (Referral)",
      type: "Builder",
      category: "Builder",
      premiumPackage: {
        startDate: "May 01, 2025",
        endDate: "Nov 01, 2025",
        isActive: false,
      },
      managers: [
        { id: 1, name: "Priya Desai", location: "Mumbai Region", avatar: ladyaddcrm },
      ],
    },
    {
      id: 5,
      name: "Parkview Developers ltd",
      joinedDate: "May 12, 2025",
      status: "Free",
      statusType: "info",
      userSource: "James Wilson (Referral)",
      type: "Agency",
      category: "Builder",
      premiumPackage: {
        startDate: "May 01, 2025",
        endDate: "Nov 01, 2025",
        isActive: false,
      },
      managers: [
        { id: 1, name: "Priya Desai", location: "Mumbai Region", avatar: ladyaddcrm },
        { id: 2, name: "Amit Patel", location: "Mumbai Region", avatar: ladyaddcrm },
      ],
    },
    {
      id: 6,
      name: "Horizon Realty Group",
      joinedDate: "May 12, 2025",
      status: "Unsubscribed",
      statusType: "danger",
      userSource: "James Wilson (Referral)",
      type: "Agent",
      category: "Builder",
      premiumPackage: {
        startDate: "May 01, 2025",
        endDate: "Nov 01, 2025",
        isActive: false,
      },
      managers: [
        { id: 1, name: "Priya Desai", location: "Mumbai Region", avatar: ladyaddcrm},
      ],
    },
  ];

  const toggleCard = (cardId) => {
    const isCurrentlyExpanded = expandedCard === cardId;
    setExpandedCard(isCurrentlyExpanded ? null : cardId);

    // Scroll to the card after a small delay to allow the expansion animation
    if (!isCurrentlyExpanded) {
      setTimeout(() => {
        const cardElement = document.getElementById(`card-${cardId}`);
        if (cardElement) {
          cardElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 100);
    }
  };

  const handleMonthsChange = (increment) => {
    setSelectedMonths((prev) => Math.max(0, prev + increment));
  };

 const handleUserProfileClick = (type) => {
  switch (type) {
    case "Builder":
      navigate("/BuilderProfileforAdminview");   // page2
      break;
    case "Agency":
      navigate("/AgencyProfileforAdminview");     // page1
      break;
    case "Agent":
      navigate("/AgentProfileforAdminview");      // page
      break;
    default:
      console.warn("Unknown user type:", type);
  }
};

  const handleCrmAccessClick = () => {
    setPassword("");
    setShowPasswordModal(true);
  };

  const handlePasswordSubmit = () => {
    if (password.trim() === "") {
      alert("Please enter your password");
      return;
    }
    // Here you would typically validate the password
    // For now, we'll just proceed to OTP
    setShowPasswordModal(false);
    setOtp(["", "", "", ""]);
    setShowOtpModal(true);
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) {
      value = value.slice(0, 1);
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) {
        nextInput.focus();
      }
    }
  };

  const handleOtpKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      if (prevInput) {
        prevInput.focus();
      }
    }
  };

  const handleOtpSubmit = () => {
    const otpValue = otp.join('');
    if (otpValue.length !== 4) {
      alert("Please enter a valid 4-digit OTP");
      return;
    }
    // Here you would typically verify the OTP
    // For now, we'll just show success modal
    setShowOtpModal(false);
    setShowSuccessModal(true);
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    setPassword("");
    setOtp(["", "", "", ""]);
  };

  return (
    <div className="d-flex">
      <LeftNav />
      <div className="main-content flex-grow-1">
        <TopNav />
        <div className="p-4">
        <div style={{border:"1px solid #E2E4E9",borderRadius:"10px"}} className="p-4">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="crm-addpage-main-title">CRM</div>
            <div className="d-flex align-items-center gap-3">
              <div className="crm-addpage-total-users">Total Users : 25</div>
             <button
  className="crm-addpage-filter-button d-flex align-items-center gap-2"
  onClick={() => setShowFilterModal(true)}
>
  <img src={filterscrm} alt="Filter Icon" width="20" height="20" />
  <span>Filters</span>
</button>
            </div>
          </div>

          {/* CRM Cards */}
          <div className="crm-addpage-cards-list">
            {crmData.map((item) => (
              <div key={item.id} id={`card-${item.id}`} className="crm-addpage-single-card">
                {/* Card Header */}
                <div className="crm-addpage-card-top" onClick={() => toggleCard(item.id)} style={{cursor: "pointer"}}>
                  <div className="crm-addpage-company-details">
                    <div className="crm-addpage-name-badge-row">
                     <div
  className="crm-addpage-company-title"
  style={{  cursor: "pointer",  }}
  onClick={(e) => {
    e.stopPropagation(); // prevents triggering card expand
    handleUserProfileClick(item.type);
  }}
>
  {item.name}
</div>
                      <span className={`crm-addpage-badge crm-addpage-badge-${item.statusType}`}>
                        {item.status}
                      </span>
                    </div>
                    <div className="crm-addpage-join-date">Joined: {item.joinedDate}</div>
                  </div>
                  <div className="crm-addpage-actions-row">
                    <button className="crm-addpage-call-button" onClick={(e) => e.stopPropagation()}>
                       Call
                      {/* <svg width="20" height="20" viewBox="0 0 24 24" fill="white"> */}
                  <img src={callcrm}></img>
                      {/* </svg> */}

                    </button>
                    <button className="crm-addpage-dropdown-icon">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        style={{
                          transform: expandedCard === item.id ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "transform 0.3s ease",
                        }}
                      >
                        <path
                          d="M19 9L12 16L5 9"
                          stroke="#666"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Expandable Content */}
                {expandedCard === item.id && (
                  <div className="crm-addpage-expand-content">
                    {/* User Details */}
                    <div className="crm-addpage-user-info-box">
                      <div className="crm-addpage-info-line">
                        <span className="crm-addpage-info-key">User Source :</span>
                        <span className="crm-addpage-info-val">{item.userSource}</span>
                      </div>
                      <div className="crm-addpage-info-line">
                        <span className="crm-addpage-info-key">Type :</span>
                        <span className="crm-addpage-info-val">{item.type}</span>
                      </div>
                    </div>

                    {/* Premium Package */}
                    <div className="crm-border-1">
                    <div className="crm-addpage-premium-box">
                      <div className="crm-addpage-premium-top">
                        <span className="crm-addpage-premium-label">Premium Package</span>
                        <span className={`crm-addpage-premium-status ${item.premiumPackage.isActive ? "crm-addpage-status-on" : "crm-addpage-status-off"}`}>
                          {item.premiumPackage.isActive ? " ● Active" : "Inactive"}
                        </span>
                      </div>
                      <div className="crm-addpage-premium-duration">
                        {item.premiumPackage.startDate} - Nov {item.premiumPackage.endDate}
                      </div>
                    </div>

                    {/* Extend Package */}
                    <div className="crm-addpage-extend-area">
                      <div className="crm-addpage-extend-select">
                        <select className="crm-addpage-select-field">
                          <option>Extend Package</option>
                          <option>1 Month</option>
                          <option>3 Months</option>
                          <option>6 Months</option>
                          <option>12 Months</option>
                        </select>
                      </div>

                      {/* Select Months */}
                      <div className="crm-addpage-months-text">Select No of Months</div>
                      <div className="crm-addpage-months-controls">
                        <button
                          className="crm-addpage-month-decrease"
                          onClick={() => handleMonthsChange(-1)}
                        >
                          -
                        </button>
                        <span className="crm-addpage-month-display">{selectedMonths}</span>
                        <button
                          className="crm-addpage-month-increase"
                          onClick={() => handleMonthsChange(1)}
                        >
                          +
                        </button>
                        <button className="crm-addpage-apply-button-1">Apply</button>
                      </div>
                    </div>
                    </div>

                    {/* Add Credits - Only show for Builder type */}
                    {item.type === "Builder" && (
                      <>
                      <div className="crm-addpage-credits-area">
                        <div className="crm-addpage-credits-heading">Add Credits</div>
                        <div className="crm-addpage-credits-controls">
                          <input
                            type="text"
                            className="crm-addpage-credits-field"
                            value={credits}
                            onChange={(e) => setCredits(e.target.value)}
                          />
                          <button className="crm-addpage-apply-button">Apply</button>
                        </div>
                      </div>
                      <div className="crm-addpage-final-buttons">
                          <button className="crm-addpage-profile-button" onClick={() => navigate("/AdminBuilderpopup")}>User Details</button>
                          <button className="crm-addpage-access-button" onClick={handleCrmAccessClick}>CRM Access</button>
                        </div>
                        </>

                    )}

                    {/* Manage Users - Only show for Agent and Agency types */}
                    {(item.type === "Agent" || item.type === "Agency") && (
                      <div className="crm-addpage-manage-section">
                        <div className="crm-addpage-manage-heading">Manage Users</div>

                        {/* Tabs */}
                        {/* <div className="crm-addpage-manage-tabs-border"> */}
                        <div className="crm-addpage-manage-tabs">
                          <button
                            className={`crm-addpage-manage-tab ${selectedTab === "City Managers" ? "crm-addpage-tab-selected" : ""}`}
                            onClick={() => setSelectedTab("City Managers")}
                          >
                            City Managers
                          </button>
                          <button
                            className={`crm-addpage-manage-tab ${selectedTab === "Managers" ? "crm-addpage-tab-selected" : ""}`}
                            onClick={() => setSelectedTab("Managers")}
                          >
                            Managers
                          </button>
                          <button
                            className={`crm-addpage-manage-tab ${selectedTab === "Sub Users" ? "crm-addpage-tab-selected" : ""}`}
                            onClick={() => setSelectedTab("Sub Users")}
                          >
                            Sub Users
                          </button>
                        {/* </div> */}
                        </div>

                        {/* Add City Manager */}
                          {selectedTab === "City Managers" && (
                            <>
                        <button className="crm-addpage-add-manager-link">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="9" stroke="#6366F1" strokeWidth="2"/>
                            <path d="M12 8V16M8 12H16" stroke="#6366F1" strokeWidth="2" strokeLinecap="round"/>
                          </svg>
                          Add City Manager
                        </button>
                          <div className="crm-addpage-no-users-warning">3 city managers remaining</div>
                          </>
                          )}
                           {selectedTab === "Managers" && (
                            <>
                        <button className="crm-addpage-add-manager-link">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="9" stroke="#6366F1" strokeWidth="2"/>
                            <path d="M12 8V16M8 12H16" stroke="#6366F1" strokeWidth="2" strokeLinecap="round"/>
                          </svg>
                          Add Manager
                        </button>
                          <div className="crm-addpage-no-users-warning">2 managers remaining</div>
                          </>
                          )}
                           {selectedTab === "Sub Users" && (
                            <>
                        <button className="crm-addpage-add-manager-link">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="9" stroke="#6366F1" strokeWidth="2"/>
                            <path d="M12 8V16M8 12H16" stroke="#6366F1" strokeWidth="2" strokeLinecap="round"/>
                          </svg>
                          Add sub user
                        </button>
                          <div className="crm-addpage-no-users-warning">5 sub users remaining</div>
                          </>
                          )}

                        {/* Users List */}
                        <div className="crm-addpage-managers-list">

                          {item.managers.map((manager) => (
                            <div key={manager.id} className="crm-addpage-manager-row">
                              <div className="crm-addpage-manager-profile">
                                <img
                                  src={manager.avatar}
                                  alt={manager.name}
                                  className="crm-addpage-manager-pic"
                                />
                                <div className="crm-addpage-manager-info">
                                  <div className="crm-addpage-manager-name">{manager.name}</div>
                                  <div className="crm-addpage-manager-place">{manager.location}</div>
                                </div>
                              </div>
                              <div className="crm-addpage-manager-actions">
                                <button className="crm-addpage-edit-button">
                                  <img src={editcrm}></img>
                                  Edit
                                </button>
                                <button className="crm-addpage-delete-button" onClick={() => setConfirmOpen(true)}>
                                 <img src={deletecrm}></img>
                                  Delete
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
 {confirmOpen && (
        <div className="mu-modal-overlay" onClick={() => setConfirmOpen(false)}>
          <div className="mu-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="mu-confirm-icon">!</div>
            <h4 className="mu-confirm-title">Are you sure?</h4>
            <p className="mu-confirm-body">Are you sure you want to delete this user? This action cannot be undone.</p>

            <div className="mu-confirm-actions">
              <button className="btn btn-light mu-confirm-cancel" onClick={() => setConfirmOpen(false)}>Cancel</button>
              <button className="btn btn-danger mu-confirm-delete" onClick={handleDeleteConfirmed}>Delete</button>
            </div>
          </div>
        </div>
      )}
                        {/* Bottom Buttons */}
                        <div className="crm-addpage-final-buttons">
                          <button className="crm-addpage-profile-button" onClick={() => navigate("/Adminagentandagency")}>User Details</button>
                          <button className="crm-addpage-access-button" onClick={handleCrmAccessClick}>CRM Access</button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Add User Button */}
          <button className="crm-addpage-floating-add" onClick={() => setShowAddUserModal(true)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" fill="white"/>
              <path d="M12 14.5C6.99 14.5 2.91 17.86 2.91 22C2.91 22.28 3.13 22.5 3.41 22.5H20.59C20.87 22.5 21.09 22.28 21.09 22C21.09 17.86 17.01 14.5 12 14.5Z" fill="white"/>
            </svg>
            Add User
          </button>

          {/* Filter Modal */}
          {showFilterModal && (
            <div className="modal-overlay" onClick={() => setShowFilterModal(false)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h3 className="modal-title">Filters</h3>
                  <button style={{border:"none",backgroundColor:"#fff"}} onClick={() => setShowFilterModal(false)}> <img src={close} alt="Close" /></button>
                </div>
                <div className="modal-body">
                  <div className="form-group">
                    <label className="form-label">Select Date</label>
                    <div className="date-range-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="From"
                        value={filterDates.fromDate}
                        onClick={(e) => openDatePicker("fromDate", e)}
                        readOnly
                        style={{ cursor: "pointer" }}
                      />
                      <input
                        type="text"
                        className="form-control"
                        placeholder="TO"
                        value={filterDates.toDate}
                        onClick={(e) => openDatePicker("toDate", e)}
                        readOnly
                        style={{ cursor: "pointer" }}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">User type</label>
                    <select className="form-control">
                      <option>Select User type</option>
                      <option>Premium</option>
                      <option>Free</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Registered as</label>
                    <select className="form-control">
                      <option>Select Category</option>
                      <option>Agent</option>
                      <option>Agency</option>
                      <option>Builder</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Package</label>
                    <select className="form-control">
                      <option>Select Package</option>
                      <option>Basic</option>
                      <option>Premium</option>
                      <option>Enterprise</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Referral</label>
                    <select className="form-control">
                      <option>Select Referral</option>
                      <option>Direct</option>
                      <option>Referral</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <div className="toggle-group">
                      <label className="form-label">Inactive Users (3+ Months)</label>
                      <label className="toggle-switch">
                        <input type="checkbox" />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button className="btn-secondary" onClick={() => setShowFilterModal(false)}>Clear Filters</button>
                  <button className="btn-primary">Apply</button>
                </div>
              </div>
            </div>
          )}

          {/* Add User Modal */}
          {showAddUserModal && (
            <div className="modal-overlay" onClick={() => setShowAddUserModal(false)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h3 className="modal-title">Add User</h3>
                  <button  style={{border:"none",backgroundColor:"#fff"}} onClick={() => setShowAddUserModal(false)}> <img src={close} alt="Close" /></button>
                </div>
                <div className="modal-body">
                  <div className="form-group">
                    <label className="form-label">Register As</label>
                    <select className="form-control" value={registerAs} onChange={(e) => setRegisterAs(e.target.value)}>
                      <option value="">Select</option>
                      <option value="Agent">Agent</option>
                      <option value="Agency">Agency</option>
                      <option value="Builder">Builder</option>
                    </select>
                  </div>

                  {registerAs === "Agent" && (
                    <>
                      <div className="form-row">
                        <div className="form-group">
                          <label className="form-label">First Name</label>
                          <input type="text" className="form-control" placeholder="Enter First Name" />
                        </div>
                        <div className="form-group">
                          <label className="form-label">First Name</label>
                          <input type="text" className="form-control" placeholder="Enter Last Name" />
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email ID</label>
                        <div className="input-with-button">
                          <input type="email" className="form-control" placeholder="Agent54@gmail.com" />
                          <button className="btn-otp">Send OTP</button>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">OTP</label>
                        <div className="input-with-button">
                          <input type="text" className="form-control" placeholder="565478" />
                          <button className="btn-verify">Verify</button>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone No</label>
                        <div className="input-with-button">
                          <input type="tel" className="form-control" placeholder="Enter Phone No" />
                          <button className="btn-otp">Send OTP</button>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">RERA ID</label>
                        <input type="text" className="form-control" placeholder="Enter RERA ID" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Pan No</label>
                        <input type="text" className="form-control" placeholder="Enter Pan No" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Address</label>
                        <input type="text" className="form-control" placeholder="Enter Address" />
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label className="form-label">City</label>
                          <select className="form-control">
                            <option>Select City</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label">State</label>
                          <select className="form-control">
                            <option>Select State</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label className="form-label">GST No</label>
                          <input type="text" className="form-control" placeholder="Enter GST No" />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Pin Code</label>
                          <input type="text" className="form-control" placeholder="Enter Pin Code" />
                        </div>
                      </div>
                    </>
                  )}

                  {registerAs === "Agency" && (
                    <>
                      <div className="form-group">
                        <label className="form-label">Company Name</label>
                        <input type="text" className="form-control" placeholder="Enter Company Name" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Representative Name</label>
                        <input type="text" className="form-control" placeholder="Enter Representative Name" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email ID</label>
                        <div className="input-with-button">
                          <input type="email" className="form-control" placeholder="Agent54@gmail.com" />
                          <button className="btn-otp">Send OTP</button>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">OTP</label>
                        <div className="input-with-button">
                          <input type="text" className="form-control" placeholder="565478" />
                          <button className="btn-verify">Verify</button>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone No</label>
                        <div className="input-with-button">
                          <input type="tel" className="form-control" placeholder="Enter Phone No" />
                          <button className="btn-otp">Send OTP</button>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">RERA ID</label>
                        <input type="text" className="form-control" placeholder="Enter RERA ID" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Pan No</label>
                        <input type="text" className="form-control" placeholder="Enter Pan No" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Address</label>
                        <input type="text" className="form-control" placeholder="Enter Address" />
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label className="form-label">City</label>
                          <select className="form-control">
                            <option>Select City</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label">City</label>
                          <select className="form-control">
                            <option>Select State</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label className="form-label">GST No</label>
                          <input type="text" className="form-control" placeholder="Enter GST No" />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Pin Code</label>
                          <input type="text" className="form-control" placeholder="Enter Pin Code" />
                        </div>
                      </div>
                    </>
                  )}

                  {registerAs === "Builder" && (
                    <>
                      <div className="form-group">
                        <label className="form-label">Company Name</label>
                        <input type="text" className="form-control" placeholder="Enter Company Name" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Representative Name</label>
                        <input type="text" className="form-control" placeholder="Enter Representative Name" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email ID</label>
                        <div className="input-with-button">
                          <input type="email" className="form-control" placeholder="Agent54@gmail.com" />
                          <button className="btn-otp">Send OTP</button>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">OTP</label>
                        <div className="input-with-button">
                          <input type="text" className="form-control" placeholder="565478" />
                          <button className="btn-verify">Verify</button>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone No</label>
                        <div className="input-with-button">
                          <input type="tel" className="form-control" placeholder="Enter Phone No" />
                          <button className="btn-otp">Send OTP</button>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">RERA ID</label>
                        <input type="text" className="form-control" placeholder="Enter RERA ID" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Pan No</label>
                        <input type="text" className="form-control" placeholder="Enter Pan No" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Tan No</label>
                        <input type="text" className="form-control" placeholder="Enter Tan No" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Address</label>
                        <input type="text" className="form-control" placeholder="Enter Address" />
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label className="form-label">City</label>
                          <select className="form-control">
                            <option>Select City</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label">City</label>
                          <select className="form-control">
                            <option>Select State</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label className="form-label">GST No</label>
                          <input type="text" className="form-control" placeholder="Enter GST No" />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Pin Code</label>
                          <input type="text" className="form-control" placeholder="Enter Pin Code" />
                        </div>
                      </div>
                    </>
                  )}

                  {!registerAs && (
                    <>
                      <div className="form-group">
                        <label className="form-label">Email ID</label>
                        <div className="input-with-button">
                          <input type="email" className="form-control" placeholder="Enter Email ID" />
                          <button className="btn-otp">Send OTP</button>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone No</label>
                        <div className="input-with-button">
                          <input type="tel" className="form-control" placeholder="Enter Phone No" />
                          <button className="btn-otp">Send OTP</button>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Pan No</label>
                        <input type="text" className="form-control" placeholder="Enter Pan No" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">GST No</label>
                        <input type="text" className="form-control" placeholder="Enter GST No" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Address</label>
                        <input type="text" className="form-control" placeholder="Enter Address" />
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label className="form-label">City</label>
                          <select className="form-control">
                            <option>Select City</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label">State</label>
                          <select className="form-control">
                            <option>Select State</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Pincode</label>
                        <input type="text" className="form-control" placeholder="Enter Pincode" />
                      </div>
                    </>
                  )}
                </div>
                <div className="modal-footer">
                  <button className="btn-secondary" onClick={() => setShowAddUserModal(false)}>Cancel</button>
                  <button className="btn-primary">Apply</button>
                </div>
              </div>
            </div>
          )}
        </div>
        </div>
      </div>

      {/* Custom Date Picker Modal */}
      {isDatePickerVisible &&
        createPortal(
          <>
            {/* Full-page transparent dark background */}
            <div
              className="crm-datepicker-fullscreen"
              onClick={() => setIsDatePickerVisible(false)}
            ></div>

            {/* Date picker */}
            <div
              className="crm-datepicker-overlay"
              style={{
                top: pickerPosition.top + 10,
                left: pickerPosition.left,
                width: pickerPosition.width,
              }}
            >
              <div className="crm-datepicker-box">
                <div className="crm-selection-line"></div>

                {/* Day */}
                <div
                  className="crm-datepicker-col"
                  ref={dayRef}
                  onScroll={() =>
                    handleScroll(dayRef, setSelectedDayIdx, days.length)
                  }
                >
                  <div className="crm-datepicker-item crm-spacer"></div>
                  {days.map((d, i) => (
                    <div
                      key={i}
                      className={`crm-datepicker-item ${
                        i === selectedDayIdx ? "crm-selected" : ""
                      }`}
                    >
                      {d}
                    </div>
                  ))}
                  <div className="crm-datepicker-item crm-spacer"></div>
                </div>

                {/* Month */}
                <div
                  className="crm-datepicker-col"
                  ref={monthRef}
                  onScroll={() =>
                    handleScroll(monthRef, setSelectedMonthIdx, months.length)
                  }
                >
                  <div className="crm-datepicker-item crm-spacer"></div>
                  {months.map((m, i) => (
                    <div
                      key={i}
                      className={`crm-datepicker-item ${
                        i === selectedMonthIdx ? "crm-selected" : ""
                      }`}
                    >
                      {m}
                    </div>
                  ))}
                  <div className="crm-datepicker-item crm-spacer"></div>
                </div>

                {/* Year */}
                <div
                  className="crm-datepicker-col"
                  ref={yearRef}
                  onScroll={() =>
                    handleScroll(yearRef, setSelectedYearIdx, years.length)
                  }
                >
                  <div className="crm-datepicker-item crm-spacer"></div>
                  {years.map((y, i) => (
                    <div
                      key={i}
                      className={`crm-datepicker-item ${
                        i === selectedYearIdx ? "crm-selected" : ""
                      }`}
                    >
                      {y}
                    </div>
                  ))}
                  <div className="crm-datepicker-item crm-spacer"></div>
                </div>

                <div className="crm-datepicker-actions">
                  <button
                    className="crm-cancel-btn"
                    onClick={() => setIsDatePickerVisible(false)}
                  >
                    Cancel
                  </button>
                  <button className="crm-save-btn" onClick={handleSaveDate}>
                    Save
                  </button>
                </div>
              </div>
            </div>
          </>,
          document.body
        )}

      {/* Password Modal */}
      {showPasswordModal && (
        <div className="modal-overlay" onClick={() => setShowPasswordModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Enter Your Password</h3>
              <button className="modal-close" onClick={() => setShowPasswordModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handlePasswordSubmit();
                    }
                  }}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowPasswordModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handlePasswordSubmit}>OK</button>
            </div>
          </div>
        </div>
      )}

      {/* OTP Modal */}
      {showOtpModal && (
        <div className="modal-overlay" onClick={() => setShowOtpModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Enter OTP</h3>
              <button className="modal-close" onClick={() => setShowOtpModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label" style={{marginBottom: "20px"}}>OTP (4 digits)</label>
                <div style={{display: "flex", gap: "10px", justifyContent: "center"}}>
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-input-${index}`}
                      type="text"
                      className="form-control"
                      value={digit}
                      maxLength="1"
                      onChange={(e) => {
                        const value = e.target.value.replace(/[^0-9]/g, '');
                        handleOtpChange(index, value);
                      }}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      style={{
                        width: "50px",
                        height: "50px",
                        textAlign: "center",
                        fontSize: "24px",
                        fontWeight: "bold"
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowOtpModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleOtpSubmit}>Verify</button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="modal-overlay" onClick={handleSuccessClose}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{maxWidth: "400px"}}>
            <div className="modal-header" style={{borderBottom: "none", paddingBottom: "0"}}>
              <button className="modal-close" onClick={handleSuccessClose}>×</button>
            </div>
            <div className="modal-body" style={{textAlign: "center", padding: "30px 20px"}}>
              <div style={{fontSize: "60px", color: "#28a745", marginBottom: "20px"}}>✓</div>
              <h3 style={{color: "#333", marginBottom: "10px"}}>CRM Access Granted!</h3>
              <p style={{color: "#666", fontSize: "14px"}}>You now have access to the CRM system</p>
            </div>
            <div className="modal-footer" style={{borderTop: "none", justifyContent: "center"}}>
              <button className="btn-primary" onClick={handleSuccessClose} style={{minWidth: "120px"}}>OK</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
