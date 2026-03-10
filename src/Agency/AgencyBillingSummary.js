// CRMOpenLead.js
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import LeftNav from "../Agency/Common/AgencyLeftNav";
import TopNav from "../Agency/Common/AgencyTopNav";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/CRMOpenLead.css";

import leadleft from "../assets/lead-left.svg";

import filter from '../assets/lll.png'
import ff from '../assets/ff.png'
import { FaStar, FaMapMarkerAlt, FaPen ,FaChevronRight} from "react-icons/fa";





export default function CRMOpenLead() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [show, setShow] = useState(false);
  const [openIndex, setOpenIndex] = useState(0);
  const [selected, setSelected] = useState("thisYear");
  const [activeTab, setActiveTab] = useState("Leads");

  const toggleInvoice = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };


  // Dummy lead data (replace with API later)
 
  return (
    <div style={{marginTop:"72px" }}>
      <LeftNav />
      <div className="main-content" style={{ marginLeft: "250px"  }}>
        <TopNav />
        <div className="p-4">
          <div className="crm-openlead-container p-4">

            {/* Lead ID + actions */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 style={{fontSize:"18px",fontWeight:"500px"}}><img 
  src={leadleft} 
  className="me-2" 
  alt="back"  
  style={{ cursor: "pointer" }} 
  onClick={() => navigate(-1)} 
/> Billing Summary</h5>
              
            </div>
           
        {/* Header */}
        
    
<div  >
    
      {/* About Me */}
      

      {/* Membership */}
      <div >
        <h5 style={{ fontWeight: "600", marginBottom: "15px" }}>MemberShip</h5>
        <div
          style={{
            background: "#f0faf7",
            borderRadius: "10px",
            padding: "15px"
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "10px"
            }}
          >
            <span style={{ fontWeight: "600" }}>Premium Plan</span>
            <span
              style={{
                background: "#d4f5dd",
                color: "#198754",
                fontSize: "12px",
                fontWeight: "600",
                padding: "4px 10px",
                borderRadius: "20px"
              }}
            >
              Active
            </span>
          </div>
          <p style={{ color: "#555", fontSize: "13px", marginBottom: "6px" }}>
            Days Remaining
          </p>
          {/* Progress Bar */}
          <div
            style={{
              background: "#eaeaea",
              borderRadius: "5px",
              height: "6px",
              overflow: "hidden",
              marginBottom: "10px"
            }}
          >
            <div
              style={{
                width: "65%",
                background: "#28a745",
                height: "6px",
                borderRadius: "5px"
              }}
            ></div>
          </div>
          <p style={{ color: "#555", fontSize: "13px", margin: "0" }}>
            Renewal on <strong>June 10, 2025</strong>
          </p>
        </div>
      </div>

      {/* Upgrade Button */}
      <div
        style={{
          padding: "20px",
          borderTop: "1px solid #eee",
          display: "flex",
          justifyContent: "flex-end"
        }}
      >
        <button
          style={{
            background: "linear-gradient(90deg, #6f70fa 0%, #7367f0 100%)",
            border: "none",
            color: "#fff",
            fontWeight: "600",
            padding: "10px 20px",
            borderRadius: "10px",
            cursor: "pointer",
            width:"290px",
            height:"52px"
          }}
        >
          Upgrade Package
        </button>
      </div>
       <div
      style={{
        
        borderRadius: "12px",
        border: "1px solid #E2E4E9", // ✅ Correct way
        padding: "20px",
        fontFamily: "Arial, sans-serif",
       
      }}
    >
     <h4
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "18px",
    lineHeight: "18px",
    letterSpacing: "0",
    marginBottom: "18px",
  }}
>
  Invoices
</h4>

      {/* Toggle Buttons */}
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
                    
                      <img src={ff} alt="add" width="40px"  height="40px"/>
                      
                   
    
                    
                      <img src={filter} alt="filter" width="40px"  height="40px"/>
                      
                    
    
                  </div>
                </div>

      {/* Invoice List */}
      <div className="mt-4">
        {[
          { id: "Inv-Dec25", date: "Feb 01, 2025", amount: "₹ 4,999", status: "Free" },
          { id: "Inv-Nov25", date: "Feb 01, 2025", amount: "₹ 4,999", status: "Paid" },
          { id: "Inv-Oct25", date: "Feb 01, 2025", amount: "₹ 4,999", status: "Paid" },
          { id: "Inv-Sep25", date: "Feb 01, 2025", amount: "₹ 4,999", status: "Paid" },
          { id: "Inv-Aug25", date: "Feb 01, 2025", amount: "₹ 4,999", status: "Paid" },
        ].map((invoice, index) => (
         <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    border: "1px solid #eee",
    borderRadius: "10px",
    marginBottom: "12px",
    background: "#fff",
    alignItems: "center", // vertical center for main row
  }}
>
  {/* Left: Invoice ID and Date + Amount */}
  <div style={{ display: "flex", flexDirection: "column" }}>
    {/* Top row: Invoice ID */}
   <div
  style={{
    fontFamily: "Manrope",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "16px",
    lineHeight: "100%",
    letterSpacing: "0",
    marginBottom:"5px"
  }}
>
  {invoice.id}
</div>


    {/* Bottom row: Invoice Date + Amount, aligned horizontally */}
    <div
      style={{
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "center",
        gap: "20px",
        fontSize: "13px",
        color: "#777",
        marginTop: "4px",
      }}
    >
      <span style={{marginRight:"40px"}}>{invoice.date}</span>
     <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 700,
    fontStyle: "normal",
    fontSize: "16px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#000",
    marginTop: "-20px",
  }}
>
  {invoice.amount}
</span>
    </div>
  </div>

  {/* Right: Status vertically centered */}
  <div style={{ alignSelf: "center" }}>
    <span
      style={{
        fontSize: "13px",
        fontWeight: "600",
        padding: "4px 10px",
        borderRadius: "6px",
        background:
          invoice.status === "Paid"
            ? "rgba(25, 135, 84, 0.1)"
            : "rgba(111, 112, 250, 0.1)",
        color: invoice.status === "Paid" ? "#198754" : "#6f70fa",
      }}
    >
      {invoice.status}
    </span>
  </div>
</div>


        ))}
      </div>
    </div>
   
    

      



     

     

      
</div>





            

          
          </div>
        </div>
      </div>
    </div>
  );
}
