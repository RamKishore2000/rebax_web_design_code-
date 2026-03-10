// CRMOpenLead.js
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import LeftNav from "../Agency/Common/AgencyLeftNav";
import TopNav from "../Agency/Common/AgencyTopNav";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/CRMOpenLead.css";
import close from "../assets/img/close-square.svg";
import leadleft from "../assets/lead-left.svg";

import filter1 from '../assets/filter1.png'
import { FaStar, FaMapMarkerAlt, FaPen ,FaChevronRight,} from "react-icons/fa";
import { FaTimes } from "react-icons/fa"; // import this at the top





export default function CRMOpenLead() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [show, setShow] = useState(false);
  const [openIndex, setOpenIndex] = useState(0);
 
  const [activeTab, setActiveTab] = useState("Leads");
   const [selected, setSelected] = useState("5 Star");
 const ratings = ["5 Star", "4 Star", "3 Star", "2 Star", "1 Star"];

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
/> Ratings&Reviews</h5>
              
            </div>
           
        {/* Header */}
        
    
<div  >
    
      {/* About Me */}
      

      {/* Membership */}
     
       <div
    
    >
      
      {/* Toggle Buttons */}
     <div className="d-flex justify-content-between align-items-center mb-4">
                  {/* Tabs */}
                  <div className=" d-flex align-items-center">
                   Total Reviews 1,302
                  </div>
    
                  {/* Action Buttons */}
                  <div className="d-flex gap-2">
                     <button
                  className="btn btn-outline-secondary d-flex align-items-center gap-2 px-3 rounded-3"
                  onClick={() => setShow(true)}
                >
                 
                  Ratings
                   <img src={filter1} alt="filter" width="18" />
                </button>
                     
              {show && (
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
              borderRadius: "12px",
              width: "320px",
              maxWidth: "95%",
              boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
              position: "relative",
              padding: "20px",
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "15px",
                fontWeight: "600",
                fontSize: "16px",
              }}
            >
              Filter by Ratings
             <button
  onClick={() => setShow(false)}
  style={{
    background: "#fff",
    border: "none",     // 👈 light gray border
    
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    
           // round shape
  }}
>
  <img
    src={close}
    alt="close"
   
  />
</button>

            </div>

            {/* Ratings List */}
            <div>
              {ratings.map((rating, index) => (
                <div
                  key={index}
                  onClick={() => setSelected(rating)}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    marginBottom: "8px",
                    background:
                      selected === rating ? "rgba(111,112,250,0.15)" : "transparent",
                    color: "#000",
                  }}
                >
                  <span>{rating}</span>
                  <input
                    type="checkbox"
                    checked={selected === rating}
                    readOnly
                    style={{
                      width: "18px",
                      height: "18px",
                      accentColor: "#6f70fa",
                      cursor: "pointer",
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Footer Buttons */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "20px",
              }}
            >
              <button
                onClick={() => setSelected("")}
                style={{
                  border: "1px solid #6f70fa",
                  color: "#6f70fa",
                  background: "transparent",
                  fontWeight: "600",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Clear Filters
              </button>
              <button
                onClick={() => setShow(false)}
                style={{
                  background: "linear-gradient(90deg, #6f70fa 0%, #7367f0 100%)",
                  border: "none",
                  color: "#fff",
                  fontWeight: "600",
                  padding: "8px 20px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}        
                   
    
                    
                      
                      
                    
    
                  </div>
                </div>

      {/* Invoice List */}
      <div
      style={{
        border: "1px solid #eee",
        borderRadius: "10px",

       padding:"10px",
        fontFamily: "Arial, sans-serif",
          marginBottom:"10px"
      }}
    >
      {/* Header: Avatar + Name + Rating */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        {/* Avatar + Name */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src="https://randomuser.me/api/portraits/women/45.jpg" // replace with real avatar
            alt="Neha Sharma"
            style={{
              width: "35px",
              height: "35px",
              borderRadius: "50%",
              marginRight: "10px",
              objectFit: "cover",
            }}
          />
          <span
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#000000",
  }}
>
  Neha Sharma
</span>
        </div>

        {/* Rating Badge */}
        <div
          style={{
            background: "#FFD84D",
            color: "#fff",
            fontSize: "13px",
            fontWeight: "600",
            padding: "4px 10px",
            borderRadius: "6px",
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          5 <FaStar size={12} color="#fff" />
        </div>
      </div>

      {/* Review Text */}
      <p
        style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "150%",
    letterSpacing: "2%",
    color: "#505050",
    marginBottom: "10px",
  }}
      >
        Rajesh and his team were incredibly helpful throughout our property
        search. They understood our requirements perfectly and showed us
        properties that matched our needs. The transaction was smooth and
        hassle-free.
      </p>

      {/* Date */}
      <div style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "150%",
    letterSpacing: "2%",
    color: "#A7A7A7",
  }}>May 12, 2025</div>
    </div>
    <div
      style={{
        border: "1px solid #eee",
        borderRadius: "10px",

       padding:"10px",
        fontFamily: "Arial, sans-serif",
          marginBottom:"10px"
      }}
    >
      {/* Header: Avatar + Name + Rating */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        {/* Avatar + Name */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src="https://randomuser.me/api/portraits/women/45.jpg" // replace with real avatar
            alt="Neha Sharma"
            style={{
              width: "35px",
              height: "35px",
              borderRadius: "50%",
              marginRight: "10px",
              objectFit: "cover",
            }}
          />
          <span
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#000000",
  }}
>
  Neha Sharma
</span>
        </div>

        {/* Rating Badge */}
        <div
          style={{
            background: "#FFD84D",
            color: "#fff",
            fontSize: "13px",
            fontWeight: "600",
            padding: "4px 10px",
            borderRadius: "6px",
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          5 <FaStar size={12} color="#fff" />
        </div>
      </div>

      {/* Review Text */}
      <p
        style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "150%",
    letterSpacing: "2%",
    color: "#505050",
    marginBottom: "10px",
  }}
      >
        Rajesh and his team were incredibly helpful throughout our property
        search. They understood our requirements perfectly and showed us
        properties that matched our needs. The transaction was smooth and
        hassle-free.
      </p>

      {/* Date */}
      <div style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "150%",
    letterSpacing: "2%",
    color: "#A7A7A7",
  }}>May 12, 2025</div>
    </div>

    <div
      style={{
        border: "1px solid #eee",
        borderRadius: "10px",

       padding:"10px",
        fontFamily: "Arial, sans-serif",
          marginBottom:"10px"
      }}
    >
      {/* Header: Avatar + Name + Rating */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        {/* Avatar + Name */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src="https://randomuser.me/api/portraits/women/45.jpg" // replace with real avatar
            alt="Neha Sharma"
            style={{
              width: "35px",
              height: "35px",
              borderRadius: "50%",
              marginRight: "10px",
              objectFit: "cover",
            }}
          />
          <span
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#000000",
  }}
>
  Neha Sharma
</span>
        </div>

        {/* Rating Badge */}
        <div
          style={{
            background: "#FFD84D",
            color: "#fff",
            fontSize: "13px",
            fontWeight: "600",
            padding: "4px 10px",
            borderRadius: "6px",
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          5 <FaStar size={12} color="#fff" />
        </div>
      </div>

      {/* Review Text */}
      <p
        style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "150%",
    letterSpacing: "2%",
    color: "#505050",
    marginBottom: "10px",
  }}
      >
        Rajesh and his team were incredibly helpful throughout our property
        search. They understood our requirements perfectly and showed us
        properties that matched our needs. The transaction was smooth and
        hassle-free.
      </p>

      {/* Date */}
      <div style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "150%",
    letterSpacing: "2%",
    color: "#A7A7A7",
  }}>May 12, 2025</div>
    </div>
      <div
      style={{
        border: "1px solid #eee",
        borderRadius: "10px",

       padding:"10px",
        fontFamily: "Arial, sans-serif",
          marginBottom:"10px"
      }}
    >
      {/* Header: Avatar + Name + Rating */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        {/* Avatar + Name */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src="https://randomuser.me/api/portraits/women/45.jpg" // replace with real avatar
            alt="Neha Sharma"
            style={{
              width: "35px",
              height: "35px",
              borderRadius: "50%",
              marginRight: "10px",
              objectFit: "cover",
            }}
          />
          <span
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "100%",
    letterSpacing: "0",
    color: "#000000",
  }}
>
  Neha Sharma
</span>
        </div>

        {/* Rating Badge */}
        <div
          style={{
            background: "#FFD84D",
            color: "#fff",
            fontSize: "13px",
            fontWeight: "600",
            padding: "4px 10px",
            borderRadius: "6px",
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          5 <FaStar size={12} color="#fff" />
        </div>
      </div>

      {/* Review Text */}
      <p
        style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "150%",
    letterSpacing: "2%",
    color: "#505050",
    marginBottom: "10px",
  }}
      >
        Rajesh and his team were incredibly helpful throughout our property
        search. They understood our requirements perfectly and showed us
        properties that matched our needs. The transaction was smooth and
        hassle-free.
      </p>

      {/* Date */}
      <div style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "150%",
    letterSpacing: "2%",
    color: "#A7A7A7",
  }}>May 12, 2025</div>
    </div>
    <button
  style={{
    background: "transparent",
    border: "1px solid #007bff", // blue border
    color: "#007bff",            // blue text
    fontWeight: "600",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    width:"100%"
  }}
>
  View All Reveiews
</button>

    </div>
   
    

      



     

     

      
</div>





            

          
          </div>
        </div>
      </div>
    </div>
  );
}
