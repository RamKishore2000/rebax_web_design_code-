// CRMOpenLead.js
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import LeftNav from "../Agency/Common/AgencyLeftNav";
import TopNav from "../Agency/Common/AgencyTopNav";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/CRMOpenLead.css";

import leadleft from "../assets/lead-left.svg";

import pd from '../assets/pd.png'
import p1 from '../assets/1.svg'
import { FaStar, FaMapMarkerAlt, FaPen ,FaChevronRight,} from "react-icons/fa";
import { FaTimes } from "react-icons/fa"; // import this at the top
import { FaChevronDown, FaChevronUp } from "react-icons/fa";





export default function CRMOpenLead() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [show, setShow] = useState(false);
  const [openIndex, setOpenIndex] = useState(0);
   const [expanded, setExpanded] = useState(false);
 
  const [activeTab, setActiveTab] = useState("Leads");
   const [selected, setSelected] = useState("5 Star");
 const ratings = ["5 Star", "4 Star", "3 Star", "2 Star", "1 Star"];

 const [openCard, setOpenCard] = useState(null); // null | 1 | 2 ...
const toggleCard = (id) => {
  setOpenCard((prev) => (prev === id ? null : id));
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
/> BuilderPartnership</h5>
              
            </div>
           
        {/* Header */}
        
    
<div  >
    
      {/* About Me */}
      

      {/* Membership */}
     
       <div
    
    >
      
      {/* Toggle Buttons */}
   

     {/* first card */}
    <div
      style={{
        border: "1px solid #eee",
        borderRadius: "10px",
        
        padding: "20px",
        marginBottom:"10px",
        
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Header (clickable) */}
      <div
        onClick={() => toggleCard(1)}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        {/* Left side: logo + text */}
        <div style={{ display: "flex", alignItems: "center" }}>
           <img
            src={p1}
            alt="Company"
            style={{ width: "43px", height: "43px", marginRight: "10px" }}
          />
          <div>
           <div
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#000000",
    marginBottom:"5px"
  }}
>
  Prestige Group
</div>
           <div
  style={{
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#555555"
  }}
>
  Since Jan 2023
</div>

          </div>
        </div>

        {/* Right side: status + chevron */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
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
            Active
          </span>
          {openCard === 1? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
        </div>
      </div>

      {/* Expanded Section */}
      {openCard === 1 && (
        <div style={{ marginTop: "20px" }}>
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
{/*second card */}
 <div
      style={{
        border: "1px solid #eee",
        borderRadius: "10px",
        
        padding: "20px",
        marginBottom:"10px",
        
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Header (clickable) */}
      <div
        onClick={() => toggleCard(2)}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        {/* Left side: logo + text */}
        <div style={{ display: "flex", alignItems: "center" }}>
           <img
            src={p1}
            alt="Company"
            style={{ width: "43px", height: "43px", marginRight: "10px" }}
          />
          <div>
           <div
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#000000",
    marginBottom:"5px"
  }}
>
  Prestige Group
</div>
           <div
  style={{
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#555555"
  }}
>
  Since Jan 2023
</div>

          </div>
        </div>

        {/* Right side: status + chevron */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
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
            Active
          </span>
          {openCard === 2? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
        </div>
      </div>

      {/* Expanded Section */}
      {openCard === 2 && (
        <div style={{ marginTop: "20px" }}>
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
        border: "1px solid #eee",
        borderRadius: "10px",
        
        padding: "20px",
        marginBottom:"10px",
        
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Header (clickable) */}
      <div
        onClick={() => toggleCard(3)}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        {/* Left side: logo + text */}
        <div style={{ display: "flex", alignItems: "center" }}>
           <img
            src={p1}
            alt="Company"
            style={{ width: "43px", height: "43px", marginRight: "10px" }}
          />
          <div>
           <div
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#000000",
    marginBottom:"5px"
  }}
>
  Prestige Group
</div>
           <div
  style={{
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#555555"
  }}
>
  Since Jan 2023
</div>

          </div>
        </div>

        {/* Right side: status + chevron */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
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
            Active
          </span>
          {openCard === 3? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
        </div>
      </div>

      {/* Expanded Section */}
      {openCard === 3 && (
        <div style={{ marginTop: "20px" }}>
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
        border: "1px solid #eee",
        borderRadius: "10px",
        
        padding: "20px",
        marginBottom:"10px",
        
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Header (clickable) */}
      <div
        onClick={() => toggleCard(4)}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        {/* Left side: logo + text */}
        <div style={{ display: "flex", alignItems: "center" }}>
           <img
            src={p1}
            alt="Company"
            style={{ width: "43px", height: "43px", marginRight: "10px" }}
          />
          <div>
           <div
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#000000",
    marginBottom:"5px"
  }}
>
  Prestige Group
</div>
           <div
  style={{
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "0",
    color:"#555555"
  }}
>
  Since Jan 2023
</div>

          </div>
        </div>

        {/* Right side: status + chevron */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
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
            Active
          </span>
          {openCard === 4? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
        </div>
      </div>

      {/* Expanded Section */}
      {openCard === 4 && (
        <div style={{ marginTop: "20px" }}>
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
   
    </div>
   
    

      



     

     

      
</div>





            

          
          </div>
        </div>
      </div>
    </div>
  );
}
