// CRMOpenLead.js
import React, { useState ,useRef} from "react";
import { useParams, useNavigate } from "react-router-dom";
import LeftNav from "../Agent/Common/LeftNav";
import TopNav from "../Agent/Common/TopNav";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/CRMOpenLead.css";

import leadleft from "../assets/lead-left.svg";
import close from "../assets/img/close-square.svg";
import edit from '../assets/edit-2.png'
import locati from '../assets/lkc.png'
import imageplus from '../assets/image-plus.png'
import { FaStar, FaMapMarkerAlt, FaPen ,FaChevronRight} from "react-icons/fa";






export default function CRMOpenLead() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Feedback");
  const [show, setShow] = useState(false);
  const [openIndex, setOpenIndex] = useState(0);

  const toggleInvoice = (i) => {
    setOpenIndex(openIndex === i ? null : i);

  };
  const [profileImage, setProfileImage] = useState("https://randomuser.me/api/portraits/men/32.jpg");
  const fileInputRef = useRef(null);

  // Open file picker
  const handleIconClick = () => {
    fileInputRef.current.click();
  };

  // When file selected
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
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
              <h5 className="lead-head"><img 
  src={leadleft} 
  className="me-2" 
  alt="back"  
  style={{ cursor: "pointer" }} 
  onClick={() => navigate(-1)} 
/> Account Settings</h5>
              
            </div>
           
        {/* Header */}
        <div className="crm-card">
     <div
  className="p-4 d-flex align-items-center position-relative"
  style={{
    background: "linear-gradient(360deg, rgba(183, 184, 255, 0) 0%, rgba(111, 112, 250, 0.7) 100%)",
    color: "#000", // all text inside will be black,
borderRadius:"8px"
  }}
>
  <img
    src="https://randomuser.me/api/portraits/men/32.jpg"
    alt="Profile"
    className="rounded-circle border border-dark shadow me-3"
    style={{ width: "110px", height: "110px" }}
  />
  <div>
  <h2
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "28px",
    lineHeight: "100%",
    letterSpacing: "-2%",
    textAlign: "center",
  }}
>
  Rajesh Sharma
</h2>

    <div className="d-flex align-items-center small"  style={{
    fontFamily: "Manrope",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "16px",
    lineHeight: "100%",
    letterSpacing: "2%",
    textAlign: "center",
    marginBottom:"10px",
    color:"#061F35"
  }}>
      <img src={locati}  width="12px" height="12px"className="me-1" />
      Hyderabad, India
      <FaStar className="ms-3 text-warning" />
      4.8
    </div>
   <p
  className="small"
  style={{
    fontFamily: "Manrope",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "2%",
    color:"#303030"
  }}
>
  ID : AGRB76921 | 5 years Experience
</p>

  </div>
  <button className="btn btn-link text-dark position-absolute top-0 end-0"
   onClick={() => setShow(true)}>
  <img src={edit} width="20px" height="20px"/>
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
      overflowY: "auto",
    }}
  >
    <div
      style={{
        background: "#fff",
        borderRadius: "12px",
        width: "836px",
        maxWidth: "95%",
        boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
        position: "relative",
        maxHeight: "90vh",
        overflowY: "auto",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "20px",
          borderBottom: "1px solid #eee",
          fontWeight: "600",
          fontSize: "18px",
          position: "sticky",
          top: 0,
          background: "#fff",
          zIndex: 1,
        }}
      >
        Edit Profile
        <button
          onClick={() => setShow(false)}
          style={{
            border: "none",
            background: "transparent",
            position: "absolute",
            right: "20px",
            top: "20px",
            fontSize: "20px",
            cursor: "pointer",
          }}
        >
           <img
    src={close}
    alt="close"
   />
        </button>
      </div>

      {/* Profile Image with Overlay Icon */}
    <div style={{ padding: "10px", borderRadius: "5px" }}>
      <div style={{ background: "#F4F4F4" }}>
        <div
          style={{
            textAlign: "center",
            marginTop: "20px",
            position: "relative",
            display: "inline-block",
            width: "100%",
          }}
        >
          {/* Profile Image */}
          <img
            src={profileImage}
            alt="Profile"
            style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              objectFit: "cover",
              backgroundColor: "#00000066", // semi-transparent black
            }}
          />

          {/* Overlay Icon */}
          <div
            onClick={handleIconClick}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              borderRadius: "50%",
              padding: "8px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={imageplus}
              alt="Edit"
              style={{ width: "16px", height: "16px" }}
            />
          </div>

          {/* Hidden File Input */}
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </div>
      </div>
    </div>
      {/* Form */}
      <div style={{ padding: "20px" }}>
        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "500", display: "block" }}>Name</label>
          <input
            type="text"
            defaultValue="Rajesh Sharma"
            style={{
              width: "100%",
              border: "1px solid #ccc",
              borderRadius: "6px",
              padding: "10px",
            }}
          />
        </div>
        

        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "500", display: "block" }}>Agent ID</label>
          <input
            type="text"
            defaultValue="AGRB76921"
            disabled
            style={{
              width: "100%",
              border: "1px solid #ccc",
              borderRadius: "6px",
              padding: "10px",
              background: "#f9f9f9",
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "500", display: "block" }}>Experience</label>
          <input
            type="text"
            defaultValue="5 years"
            style={{
              width: "100%",
              border: "1px solid #ccc",
              borderRadius: "6px",
              padding: "10px",
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "500", display: "block" }}>About Me</label>
          <textarea
            defaultValue="With over 5 years of experience in the Hyderabad real estate market, I specialize in luxury properties and commercial spaces. We pride ourselves on our deep knowledge of local markets, strong negotiation skills, and attention to detail throughout the entire transaction process."
            rows={5}
            style={{
              width: "100%",
              border: "1px solid #ccc",
              borderRadius: "6px",
              padding: "10px",
              resize: "none",
              overflow: "hidden",
            }}
          />
           <div style={{ textAlign: "right", }}>
          <button
            style={{
              background: "linear-gradient(90deg, #6f70fa 0%, #7367f0 100%)",
              border: "none",
              color: "#fff",
              fontWeight: "600",
              padding: "10px 30px",
              borderRadius: "10px",
              cursor: "pointer",
              width:"290px",
              height:"52"
            }}
            onClick={() => setShow(false)}
          >
            Save
          </button>
        </div>
        </div>
</div>
        {/* Save Button */}
       
      </div>
    </div>
 
)}

 
  
</div>
<div style={{padding:"20px"}} >
    <div
      style={{
        
         border: "1px solid #DDDCDC",  // Grey border
        borderRadius: "12px",
       
        overflow: "hidden",
        fontFamily: "Arial, sans-serif",
        color: "#000",
        padding:"10px"
        
      }}
    >
      {/* About Me */}
      <div style={{ padding: "20px" }}>
       <h5
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "20px",
    lineHeight: "100%",
    letterSpacing: "2%",
    marginBottom: "10px",
  }}
>
  About Me
</h5>

        <p  style={{
    fontFamily: "Poppins",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "12px",
    lineHeight: "150%",
    letterSpacing: "2%",
    color:"#505050"
  }}>
          With over 5 years of experience in the Hyderabad real estate market, I
          specialize in luxury properties and commercial spaces. My team and I
          are committed to providing exceptional service to both buyers and
          sellers. We pride ourselves on our deep knowledge of local markets,
          strong negotiation skills, and attention to detail throughout the
          entire transaction process.
        </p>
      </div>

      {/* Membership */}
      <div style={{ padding: "20px", borderTop: "1px solid #eee" }}>
        <h5 style={{  fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "20px",
    lineHeight: "100%",
    letterSpacing: "2%",
    marginBottom: "15px",
    color:"#000000" }}>MemberShip</h5>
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
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center",marginBottom:"10px" }}>
  <p style={{ color: "#555", fontSize: "13px", margin: 0 }}>Days Remaining</p>
  <p style={{ color: "#555", fontSize: "13px", margin: 0 }}>203+10 Days</p>
</div>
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
          onClick={() => navigate("/Upgrade")} 
        >
          Upgrade Package
        </button>
      </div>
      <div
        style={{
          padding: "10px 10px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        
          cursor: "pointer",
          
        }}
        onClick={() => navigate("/AgentBillingSummary")} //
       
      >
       <span
  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "2%",
  color:"#000000"
  }}
>
  Billing summary
</span>
        <FaChevronRight size={14} color="#888" />
      </div>
    </div>
     <div
        style={{
          padding: "15px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #DDDCDC",
          background: "#fff",
          borderRadius:"10px",
          cursor: "pointer",
        }}
        className="mt-4"
         onClick={() => navigate("/PersonlInformatiom")} 
      >
        <span  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "2%",
  color:"#000000"
  }}>
          Personal Information
        </span>
        <FaChevronRight size={14} color="#888" />
      </div>

      <div
        style={{
          padding: "15px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #DDDCDC",
          background: "#fff",
          borderRadius:"10px",
          cursor: "pointer",
        }}
        className="mt-4"
         onClick={() => navigate("/ProfessionalIds")} 
      >
        <span style={{ fontSize: "15px", fontWeight: "500" }}>
          Professional IDs
        </span>
        <FaChevronRight size={14} color="#888" />
      </div>
       {/* <div
        style={{
          padding: "15px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #DDDCDC",
          background: "#fff",
          borderRadius:"10px",
          cursor: "pointer",
        }}
        className="mt-4"
         onClick={() => navigate("/RegistrationSettings")} 
      >
        <span style={{ fontSize: "15px", fontWeight: "500" }}>
        Registration Settings
        </span>
        <FaChevronRight size={14} color="#888" />
      </div> */}

      <div
       style={{
          padding: "15px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #DDDCDC",
          background: "#fff",
          borderRadius:"10px",
          cursor: "pointer",
        }}
        className="mt-4"
        onClick={() => navigate("/BankingInformation")} 
      >
        <span  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "2%",
  color:"#000000"
  }}>
          Banking Information
        </span>
        <FaChevronRight size={14} color="#888" />
      </div>

      {/* <div
       style={{
          padding: "15px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #DDDCDC",
          background: "#fff",
          borderRadius:"10px",
          cursor: "pointer",
        }}
        className="mt-4"
        onClick={() => navigate("/MangerUser")} 
      >
        <span style={{ fontSize: "15px", fontWeight: "500" }}>Manage Users</span>
        <FaChevronRight size={14} color="#888" />
      </div> */}

      <div
        style={{
          padding: "15px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #DDDCDC",
          background: "#fff",
          borderRadius:"10px",
          cursor: "pointer",
        }}
        className="mt-4"
        onClick={() => navigate("/Achivement")} 
      >
        <span  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "2%",
  color:"#000000"
  }}>Achievements</span>
        <FaChevronRight size={14} color="#888" />
      </div>

      <div
       style={{
          padding: "15px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #DDDCDC",
          background: "#fff",
          borderRadius:"10px",
          cursor: "pointer",
        }}
        className="mt-4"
        onClick={() => navigate("/BuilderPartnership")} 
      >
        <span  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "2%",
  color:"#000000"
  }}>
          Builder Partnerships
        </span>
        <FaChevronRight size={14} color="#888" />
      </div>

      <div
        style={{
          padding: "15px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #DDDCDC",
          background: "#fff",
          borderRadius:"10px",
          cursor: "pointer",
        }}
        className="mt-4"
        onClick={() => navigate("/AgentRatindsandReviews")} 
      >
        <span  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "2%",
  color:"#000000"
  }}>
          Builder Ratings & Reviews
        </span>
        <FaChevronRight size={14} color="#888" />
      </div>

      <div
        style={{
          padding: "15px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #DDDCDC",
          background: "#fff",
          borderRadius:"10px",
          cursor: "pointer",
        }}
        className="mt-4"
         onClick={() => navigate("/ChangePassword")} 
      >
        <span  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "2%",
  color:"#000000"
  }}>
          Change Password
        </span>
        <FaChevronRight size={14} color="#888" />
      </div>

      <div
        style={{
          padding: "15px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #DDDCDC",
          background: "#fff",
          borderRadius:"10px",
          cursor: "pointer",
        }}
        className="mt-4"
        onClick={() => navigate("/HelpandSupport")} 
      >
        <span  style={{
    fontFamily: "Poppins",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "100%",
    letterSpacing: "2%",
  color:"#000000"
  }}>
          Help & Support
        </span>
        <FaChevronRight size={14} color="#888" />
      </div>

      {/* Logout */}
      <div
        style={{
          background: "#fff5f5",
          padding: "15px 20px",
          textAlign: "center",
          color: "#dc3545",
          fontWeight: "600",
          cursor: "pointer",
          borderRadius:"10px"
         
        }}
        className="mt-4"
      >
        Logout
      </div>
</div>





            

          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
