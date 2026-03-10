import React, { useState, useEffect } from "react";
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
import invoicegen from "../assets/img/invoice.svg";

import CRMFilterModal from "../components/CRMFilterModal";
import CRMAddLead from "../components/CRMAddLead";
import CRMFeedback from "../components/CRMFeedback";

import { useNavigate } from "react-router-dom";

export default function CRM() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("Leads");
  const [openCardId, setOpenCardId] = useState(null);
  const [showFilter, setShowFilter] = useState(false);
  const [showAddLead, setShowAddLead] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [leads, setLeads] = useState([]);
  const [invoice, setInvoice] = useState([]);

  // === Simulated API Fetch (Dummy Data) ===
  useEffect(() => {
    const dummyLeads = [
      {
        id: 1,
        name: "Michael Thompson",
        phone: "+91 9394958677",
        date: "May 6 2025",
        status: "Contacted",
      },
      {
        id: 2,
        name: "Sarah Johnson",
        phone: "+91 9876543210",
        date: "May 7 2025",
        status: "Contacted",
      },
      {
        id: 3,
        name: "David Lee",
        phone: "+91 8765432190",
        date: "May 8 2025",
        status: "Dead",
      },
      {
        id: 4,
        name: "Emma Watson",
        phone: "+91 7654321980",
        date: "May 9 2025",
        status: "Contacted",
      },
      {
        id: 5,
        name: "John Carter",
        phone: "+91 6543219870",
        date: "May 10 2025",
        status: "Dead",
      },
      {
        id: 6,
        name: "Sophia Brown",
        phone: "+91 5432198760",
        date: "May 11 2025",
        status: "Contacted",
      },
      {
        id: 7,
        name: "Arjun Mehta",
        phone: "+91 9988776655",
        date: "May 12 2025",
        status: "Contacted",
      },
      {
        id: 8,
        name: "Lisa Parker",
        phone: "+91 8877665544",
        date: "May 13 2025",
        status: "Dead",
      },
    ];

    const dummyInvoices = [
      {
        id: 1,
        name: "Michael Thompson",
        phone: "+91 9394958677",
        date: "May 6 2025",
        status: "Paid",
      },
      {
        id: 2,
        name: "Sarah Johnson",
        phone: "+91 9876543210",
        date: "May 7 2025",
        status: "Paid",
      },
      {
        id: 3,
        name: "David Lee",
        phone: "+91 8765432190",
        date: "May 8 2025",
        status: "Unpaid",
      },
      {
        id: 4,
        name: "Emma Watson",
        phone: "+91 7654321980",
        date: "May 9 2025",
        status: "Paid",
      },
      {
        id: 5,
        name: "John Carter",
        phone: "+91 6543219870",
        date: "May 10 2025",
        status: "Unpaid",
      },
      {
        id: 6,
        name: "Sophia Brown",
        phone: "+91 5432198760",
        date: "May 11 2025",
        status: "Paid",
      },
      {
        id: 7,
        name: "Arjun Mehta",
        phone: "+91 9988776655",
        date: "May 12 2025",
        status: "Paid",
      },
      {
        id: 8,
        name: "Lisa Parker",
        phone: "+91 8877665544",
        date: "May 13 2025",
        status: "Unpaid",
      },
    ];

    setLeads(dummyLeads);
    setInvoice(dummyInvoices);
  }, []);

  // === Toggle expand/collapse ===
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
          <div className="crm-container  p-4">
            <h1 className="crm-head mb-3">CRM</h1>

            {/* Tabs + Filter Row */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="crm-tabs d-flex align-items-center">
                <button
                  className={`crm-tab ${
                    activeTab === "Leads" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("Leads")}
                >
                  Leads
                </button>
                <button
                  className={`crm-tab ${
                    activeTab === "Invoices" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("Invoices")}
                >
                  Invoices
                </button>
              </div>

           <div className="d-flex justify-content-end align-items-center">
              <div className="d-flex gap-4 align-items-center">
                <div className="total-leads-crm">
                  Total Leads : <span className="total-leads-crm-value"> {activeTab === "Leads" ? leads.length : invoice.length}</span>
                </div>

                <button
                  className="filter-btn-crm d-flex align-items-center gap-2 px-3 rounded-3"
                  onClick={() => setShowFilter(true)}
                >
                  <img src={filterIcon} alt="filter" width="18" />
                  <span className="crm-filter-btn">Filters</span>
                </button>
              </div>
            </div>




            </div>

            {/* Leads Tab */}
            {activeTab === "Leads" && (
              <div className="crm-list">
                {leads.map((lead) => {
                  const isOpen = openCardId === lead.id;
                  return (
                    <div
                      key={lead.id}
                      className={`crm-card p-3 mb-3 ${isOpen ? "open" : ""}`}
                      onClick={() => toggleCard(lead.id)}
                      style={{ cursor: "pointer" }}
                    >
                      <div className="d-flex align-items-center">
                        <div className="flex-grow-1">
<div className="d-flex align-items-center mb-2" style={{ gap: "10px" }}>
  <div className="crm-lead-name" style={{ width: "210px" }}>
    {lead.name}
  </div>

  <div className="d-flex justify-content-center" style={{ width: "110px" }}>
    <span
      className={`status-badge ${
        lead.status === "Contacted" ? "contacted" : "dead"
      }`}
    >
      {lead.status}
    </span>
  </div>
</div>



                          <div style={{ marginBottom: "2px" }}>
                            <span className="lead-datalabel" style={{ display: "block" }}>
                              {lead.phone}
                            </span>
                            <span className="lead-datalabel" style={{ display: "block" }}>
                              Created date : {lead.date}
                            </span>
                            <span className="lead-datalabel" style={{ display: "block" }}>
                              Lead Owner : Priya Sharma
                            </span>
                          </div>
                        </div>

                        <div className="d-flex gap-2 ms-3 align-items-center">
                          <img
                            src={callIcon}
                            alt="call"
                            width="38"
                            height="38"
                            className="clickable me-3"
                            onClick={(e) => e.stopPropagation()}
                          />
                          <img
                            src={whatsappIcon}
                            alt="whatsapp"
                            width="38"
                            height="38"
                            className="clickable"
                            onClick={(e) => e.stopPropagation()}
                          />
                          <span className="dropdown-toggle-icon">
                            <img
                              src={isOpen ? down : up}
                              alt={isOpen ? "Collapse" : "Expand"}
                              width="24"
                              height="24"
                            />
                          </span>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="crm-expanded mt-3 pt-3 border-top">
                          <div className="crm-expandcardtext mb-3">
                            Source : Magic Bricks
                          </div>
                          <div className="crm-expandcardtext mb-3">
                            Projects : Elemental Village +..
                          </div>
                          <div className="crm-expandcardtext mb-3">
                            Agent : Sarah Wilson
                          </div>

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

            {/* Invoice Tab */}
            {activeTab === "Invoices" && (
              <div className="crm-list">
                {invoice.map((inv) => {
                  const isOpen = openCardId === inv.id;
                  return (
                    <div
                      key={inv.id}
                      className={`crm-card p-3 mb-3 ${isOpen ? "open" : ""}`}
                      onClick={() => toggleCard(inv.id)}
                      style={{ cursor: "pointer" }}
                    >
                      <div className="d-flex align-items-center">
                        <div className="flex-grow-1">
                          <div className="crm-lead-name mt-2 mb-2">
                            {inv.name}
                          </div>
                          <div className="crm-lead-phone-number mt-4">
                            <span>{inv.phone}</span>
                            <span className="px-3">Invoice Date: {inv.date}</span>
                            <span className="px-4 status-wrapper">
                              <span
                                className={`status-badge ${
                                  inv.status === "Paid" ? "contacted" : "dead"
                                }`}
                              >
                                {inv.status}
                              </span>
                            </span>
                          </div>
                        </div>

                        <div className="d-flex gap-2 ms-3 align-items-center">
                          <img
                            src={invoicegen}
                            alt="invoice"
                            width="28"
                            height="28"
                            className="clickable me-3"
                            onClick={(e) => e.stopPropagation()}
                          />
                          <span className="dropdown-toggle-icon">
                            <img
                              src={isOpen ? down : up}
                              alt={isOpen ? "Collapse" : "Expand"}
                              width="24"
                              height="24"
                            />
                          </span>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="crm-expanded mt-3 pt-3 border-top">
                          <div className="crm-expandcardtext mb-3">
                            Builder : Element Realty
                          </div>
                          <div className="crm-expandcardtext mb-3">
                            Invoice Stage : Accepted
                          </div>
                          <div className="crm-expandcardtext mb-3">
                            Commission Amount: ₹1,17,000
                          </div>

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
                              navigate(`/builder-open-lead/${invoice.id}`);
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

            {activeTab === "Leads" && (
              <button
                className="add-lead-sticky-btn btn btn-dark d-flex align-items-center gap-2 px-3 rounded-3"
                onClick={() => setShowAddLead(true)}
              >
                <img src={addLeadIcon} alt="add" width="18" />
                Add Lead
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      <CRMFilterModal show={showFilter} onClose={() => setShowFilter(false)} />
      <CRMAddLead show={showAddLead} onClose={() => setShowAddLead(false)} />
      <CRMFeedback show={showFeedback} onClose={() => setShowFeedback(false)} />
    </div>
  );
}
