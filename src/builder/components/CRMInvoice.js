import React, { useState } from "react";
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/CRM.css";
import up from "../assets/img/up.svg";
import down from "../assets/img/down.svg";
import callIcon from "../assets/img/call.svg";
import whatsappIcon from "../assets/img/whatsapp.svg";
import filterIcon from "../assets/img/filter1.svg";
import addLeadIcon from "../assets/img/addlead.svg";
import CRMFilterModal from "../components/CRMFilterModal";
import CRMAddLead from "../components/CRMAddLead";
import CRMFeedback from "../components/CRMFeedback";
import invoice from "../assets/img/invoice.svg"
import { useNavigate } from "react-router-dom";



export default function CRMInvoice() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("Leads");
  const [openCardId, setOpenCardId] = useState(null);
  const [showFilter, setShowFilter] = useState(false);
  const [showAddLead, setShowAddLead] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);


  const leads = [
    { id: 1, name: "Michael Thompson", phone: "+91 9394958677", date: "May 6 2025", status: "Processing" },
    { id: 2, name: "Sarah Johnson", phone: "+91 9876543210", date: "May 7 2025", status: "Paid" },
    { id: 3, name: "David Lee", phone: "+91 8765432190", date: "May 8 2025", status: "Dead" },
    { id: 4, name: "Emma Watson", phone: "+91 7654321980", date: "May 9 2025", status: "Processing" },
    { id: 5, name: "John Carter", phone: "+91 6543219870", date: "May 10 2025", status: "Dead" },
    { id: 6, name: "Sophia Brown", phone: "+91 5432198760", date: "May 11 2025", status: "Paid" },
  ];

  const toggleCard = (id) => {
    setOpenCardId(openCardId === id ? null : id);
  };

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <LeftNav />

      {/* Main Content */}
      <div className="main-content flex-grow-1">
        <TopNav />
        <div className="p-3">
          <div className="crm-container mt-2 p-4">
            {/* Header row: Tabs + Buttons */}
            <h1 className=" crm-head mb-3">CRM</h1>
            <div className="d-flex justify-content-between align-items-center mb-4">
              {/* Tabs */}
              <div className="crm-tabs d-flex align-items-center">
                <button
                  className={`crm-tab ${activeTab === "Leads" ? "active" : ""}`}
                  onClick={() => setActiveTab("Leads")}
                >
                  Leads
                </button>
                <button
                  className={`crm-tab ${activeTab === "Invoices" ? "active" : ""}`}
                  onClick={() => setActiveTab("Invoices")}
                >
                  Invoices
                </button>
              </div>

              {/* Action Buttons */}
              <div className="d-flex gap-2">
                <button
                  className="btn btn-dark d-flex align-items-center gap-2 px-3 rounded-3"
                  onClick={() => setShowAddLead(true)}
                >
                  <img src={addLeadIcon} alt="add" width="18" />
                  Add Lead
                </button>

                <button
                  className="btn btn-outline-secondary d-flex align-items-center gap-2 px-3 rounded-3"
                  onClick={() => setShowFilter(true)}   // ✅ Open modal
                >
                  <img src={filterIcon} alt="filter" width="18" />
                  Filters
                </button>

              </div>
            </div>
            {activeTab === "Leads" && (
              <div className="crm-list">
                {leads.map((lead) => {
                  const isOpen = openCardId === lead.id;
                  return (
                    <div
                      key={lead.id}
                      className={`crm-card p-3 mb-3 ${isOpen ? "open" : ""}`}
                      onClick={() => toggleCard(lead.id)} // 🔹 Whole card clickable
                      style={{ cursor: "pointer" }}
                    >
                      {/* Top row */}
                      <div className="d-flex align-items-center">
                        <div className="flex-grow-1">
                          <div className="crm-lead-name mt-2 mb-2">{lead.name}</div>
                          <div className="crm-lead-phone-number mt-4">
                            <span>{lead.phone}</span>
                            <span className="px-3">Invoice date : {lead.date}</span>
                            <span className="px-4  status-wrapper">
                              <span
                                className={`status-badge   ${lead.status === "Contacted" ? "contacted" : "dead"
                                  }`}
                              >
                                {lead.status}
                              </span>
                            </span>
                          </div>
                        </div>



                        <div className="d-flex gap-2 ms-3 align-items-center">
                          <img
                            src={invoice}
                            alt="call"
                            width="38"

                            height="38"
                            className="clickable me-3"
                            onClick={(e) => e.stopPropagation()} // prevent toggle
                          />
                          <img
                            src={whatsappIcon}
                            alt="whatsapp"
                            width="38"
                            height="38"
                            className="clickable"
                            onClick={(e) => e.stopPropagation()} // prevent toggle
                          />
                          <span className="dropdown-toggle-icon">
                            <img
                              src={isOpen ? up : down}
                              alt={isOpen ? "Collapse" : "Expand"}
                              width="24"
                              height="24"
                            />
                          </span>

                        </div>
                      </div>

                      {/* Expanded content */}
                      {isOpen && (
                        <div className="crm-expanded mt-3 pt-3 border-top">
                          <div className="crm-expandcardtext mb-3">Source : Magic Bricks</div>
                          <div className="crm-expandcardtext mb-3">Projects : Elemental Village +..</div>

                          <div className="d-flex gap-3">
                            <button
                              className="crm-feedback-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowFeedback(true);
                              }}
                            >
                              <span className="crm-feedback-text">Feedback</span>
                            </button>

                           <button
  className="crm-openlead-btn"
  onClick={(e) => {
    e.stopPropagation();
    navigate(`/builder-open-lead/${lead.id}`);
  }}
>
  <span className="crm-openlead-text">Open Lead</span>
</button>

                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            {activeTab === "Invoices" && (
              <div className="text-muted p-4">Invoices data goes here...</div>
            )}
          </div>
        </div>
      </div>
      <CRMFilterModal show={showFilter} onClose={() => setShowFilter(false)} />
      <CRMAddLead show={showAddLead} onClose={() => setShowAddLead(false)} />
      <CRMFeedback show={showFeedback} onClose={() => setShowFeedback(false)} />

    </div>

  );
}
