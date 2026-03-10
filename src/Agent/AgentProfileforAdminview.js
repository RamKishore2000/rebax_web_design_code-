import React, { useState,useRef } from "react";
import "../assets/styles/AccountSettings.css";
import LeftNav from "../Agency/Common/AgencyLeftNav";
import TopNav from "../Agency/Common/AgencyTopNav";
import bluemap from "../assets/img/bluemap.svg";
import clock from "../assets/img/clock.svg";

import { useNavigate } from "react-router-dom";
import { FaTimes } from "react-icons/fa"; // ✅ Close icon
import vector from "../assets/img/Vector.svg"
import locationIcon from "../assets/location.svg"; // your existing icon
import frame from '../assets/frame.png'
import frame1 from '../assets/frame2.png'
import {  FaMapMarkerAlt, FaPen ,FaChevronRight} from "react-icons/fa";

import like from '../assets/like.png'
import dislike from '../assets/dislike.png'
import like1 from '../assets/like1.png'
import { FaStar, FaRegStar } from "react-icons/fa"; // ⭐ star icons
import callIcon from "../assets/img/call.svg";
import leadleft from "../assets/lead-left.svg";
import close from "../assets/img/close-square.svg";
import edit from '../assets/edit-2.png'
import locati from '../assets/lkc.png'
import imageplus from '../assets/image-plus.png'
// Images
import builderprofile1 from "../assets/img/builderprofile.svg";
import builderprofile2 from "../assets/img/smallbuilderprofile.svg";

// Modal


export default function AccountSettings() {
  const navigate = useNavigate();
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
  
  // Profile state
  const [profile, setProfile] = useState({
    name: "Green Estates",
    location: "Hyderabad, India",
    id: "AGR876921",
    experience: "5 years",
    bannerImg: builderprofile1,
    profileImg: builderprofile2,
  });

  const [about, setAbout] = useState(
    "With over 5 years of experience in the Hyderabad real estate market, I specialize in luxury properties and commercial spaces. My team and I are committed to providing exceptional service to both buyers and sellers. We pride ourselves on our deep knowledge of local markets, strong negotiation skills, and attention to detail throughout the entire transaction process."
  );
const reviews = [
    {
      name: "Neha Sharma",
      image: frame, // default image
      rating: 5,
      date: "May 12, 2025",
      text: "Rajesh and his team were incredibly helpful throughout our property search. They understood our requirements perfectly and showed us properties that matched our needs. The transaction was smooth and hassle-free.",
    },
    {
      name: "Suresh Mehta",
      image: frame1,
      rating: 4,
      date: "Apr 28, 2025",
      text: "Great experience working with this agency. They have deep knowledge of the Mumbai market and helped me find the perfect commercial space for my business. Highly recommended for their professionalism.",
    },
  ];

  const [membership, setMembership] = useState({
    plan: "Premium Plan",
    status: "Active",
    daysRemaining: "203+30 days",
    progress: 55,
    renewalDate: "June 10, 2025",
  });

  // Modal visibility
  const [showModal, setShowModal] = useState(false);
  const [open, setOpen] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Active");

  const projects = [
    {
      title: "Parkview Residences",
      location: "Jubilee Hills, Hyderabad",
      date: "May 6, 2025",
      image:
        "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=500", // sample
    },
    {
      title: "Parkview Residences",
      location: "Jubilee Hills, Hyderabad",
      date: "May 6, 2025",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500",
    },
    {
      title: "Parkview Residences",
      location: "Jubilee Hills, Hyderabad",
      date: "May 6, 2025",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500",
    },
    {
      title: "Parkview Residences",
      location: "Jubilee Hills, Hyderabad",
      date: "May 6, 2025",
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=500",
    },
  ];
  
    const handleSubmit = (e) => {
      e.preventDefault();
      alert("Form submitted ✅");
      setIsOpen(false);
    };

  // Save handler (updates state from modal)
  const handleSaveProfile = (updatedProfile, updatedAbout) => {
    setProfile(updatedProfile);
    setAbout(updatedAbout);
    setShowModal(false);
  };

  return (
    <div style={{marginTop:"72px" }} >
      <LeftNav />
      <div className="main-content" style={{ marginLeft: "250px"  }}>
        <TopNav />
        <div className="p-3">
          <div className="account-settings container-fluid px-4 py-3">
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
                style={{ width: "80px", height: "80px" }}
              />
              <div>
                <h2 className="h5 mb-1">Rajesh Sharma</h2>
                <div className="d-flex align-items-center small">
                  <img src={locati}  width="12px" height="12px"className="me-1" />
                  Hyderabad, India
                  <FaStar className="ms-3 text-warning" />
                  4.8
                </div>
                <p className="small">ID : AGRB76921 | 5 years Experience</p>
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
            <div className="account-card1 p-4">
              
           

              <div className="about-card mt-4 p-3">
                <h6 className="profile-aboutme mt-2">About Me</h6>
                <p className="profile-abouttext small mb-0">{about}</p>
                <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
        marginTop: "20px",
        fontFamily: "Manrope, sans-serif",
      }}
    >
      {/* Sales Card */}
      <div
        style={{
          background: "#F6F6FE",
          borderRadius: "12px",
          padding: "14px 30px",
          textAlign: "center",
          flex: 1,
        }}
      >
        <h4
          style={{
            color: "#3B82F6",
            fontWeight: 700,
            margin: 0,
            fontSize: "22px",
          }}
        >
          42
        </h4>
        <p
          style={{
            margin: 0,
            fontSize: "14px",
            color: "#555",
            fontWeight: 500,
          }}
        >
          Sales
        </p>
      </div>

      {/* Partnerships Card */}
      <div
        style={{
          background: "#F6F6FE",
          borderRadius: "12px",
          padding: "14px 30px",
          textAlign: "center",
          flex: 1,
        }}
      >
        <h4
          style={{
            color: "#6366F1",
            fontWeight: 700,
            margin: 0,
            fontSize: "22px",
          }}
        >
          18
        </h4>
        <p
          style={{
            margin: 0,
            fontSize: "14px",
            color: "#555",
            fontWeight: 500,
          }}
        >
          Partnerships
        </p>
      </div>

      {/* Revoked Card */}
      <div
        style={{
          background: "#F6F6FE",
          borderRadius: "12px",
          padding: "14px 30px",
          textAlign: "center",
          flex: 1,
        }}
      >
        <h4
          style={{
            color: "#4B5563",
            fontWeight: 700,
            margin: 0,
            fontSize: "22px",
          }}
        >
          1
        </h4>
        <p
          style={{
            margin: 0,
            fontSize: "14px",
            color: "#555",
            fontWeight: 500,
          }}
        >
          Revoked
        </p>
      </div>
    </div>
      
    

               
               

               
              </div>
             
   
              

               <div
      style={{
       fontFamily: "Manrope, sans-serif",
    backgroundColor: "#fff",
    border: "1px solid #E5E7EB",
    borderRadius: "12px",
    padding: "20px",
    width: "100%",
    marginTop: "30px",
    display: "block",          // ✅ ensures margin-top works
    position: "relative",      // ✅ prevents margin collapsing
    zIndex: 1,  
       
      }}
    >
      <h5
        style={{
          fontWeight: 700,
          fontSize: "16px",
          marginBottom: "16px",
        }}
      >
        Achievements
      </h5>

      <div
        style={{
          display: "flex",
          gap: "16px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {/* Card 1 */}
        <div
          style={{
            backgroundColor: "#F4F4F4",
            borderRadius: "12px",
            padding: "8px",
            textAlign: "center",
           width: "265px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
          }}
        >
          <img
            src={frame}
            alt="Achievement"
            style={{
              width: "100%",
              height: "120px",
              objectFit: "cover",
              borderRadius: "8px",
              marginBottom: "8px",
            }}
          />
          <p
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "#000",
              margin: 0,
            }}
          >
            Top Agency 2024
          </p>
        </div>

        {/* Card 2 */}
        <div
          style={{
            backgroundColor: "#F4F4F4",
            borderRadius: "12px",
            padding: "8px",
            textAlign: "center",
            width: "265px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
          }}
        >
          <img
            src={frame1}
            alt="Achievement"
            style={{
              width: "100%",
              height: "120px",
              objectFit: "cover",
              borderRadius: "8px",
              marginBottom: "8px",
            }}
          />
          <p
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "#000",
              margin: 0,
            }}
          >
            Top Agency 2024
          </p>
        </div>

        {/* Card 3 */}
        <div
          style={{
            backgroundColor: "#F4F4F4",
            borderRadius: "12px",
            padding: "8px",
            textAlign: "center",
            width: "265px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
          }}
        >
          <img
            src={frame}
            alt="Achievement"
            style={{
              width: "100%",
              height: "120px",
              objectFit: "cover",
              borderRadius: "8px",
              marginBottom: "8px",
            }}
          />
          <p
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "#000",
              margin: 0,
            }}
          >
            Top Agency 2024
          </p>
        </div>
      </div>
    </div>
    <div
      style={{
        border: "1px solid #E5E7EB",
        borderRadius: "12px",
        backgroundColor: "#fff",
        padding: "20px",
        fontFamily: "Inter, Arial, sans-serif",
        color: "#111827",
        marginTop: "30px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h4 style={{ margin: 0, fontWeight: 600, fontSize: "16px" }}>
          Builder Ratings & Reviews
        </h4>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <FaStar color="#FACC15" size={18} />
          <span style={{ fontWeight: 600, fontSize: "15px" }}>4.8</span>
          <span style={{ color: "#6B7280", fontSize: "14px" }}>(24)</span>
        </div>
      </div>

      {/* Reviews */}
      {reviews.map((review, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #E5E7EB",
            borderRadius: "10px",
            padding: "18px",
            marginBottom: "15px",
            backgroundColor: "#fff",
            boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "10px",
            }}
          >
            <img
              src={review.image}
              alt={review.name}
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                objectFit: "cover",
                marginRight: "10px",
              }}
            />
            <div style={{ flexGrow: 1 }}>
              <h6
                style={{
                  margin: 0,
                  fontWeight: 600,
                  fontSize: "15px",
                  color: "#111827",
                }}
              >
                {review.name}
              </h6>
            </div>

            <div style={{ display: "flex", gap: "2px" }}>
              {Array.from({ length: 5 }).map((_, i) =>
                i < review.rating ? (
                  <FaStar key={i} color="#FACC15" size={15} />
                ) : (
                  <FaRegStar key={i} color="#D1D5DB" size={15} />
                )
              )}
            </div>
          </div>

          <p
            style={{
              fontSize: "14px",
              color: "#374151",
              lineHeight: "1.6",
              marginBottom: "10px",
            }}
          >
            {review.text}
          </p>

          <p style={{ fontSize: "12px", color: "#9CA3AF", margin: 0 }}>
            {review.date}
          </p>
        </div>
      ))}

      {/* View All Button */}
      <button
        style={{
          width: "100%",
          border: "1px solid #6366F1",
          borderRadius: "8px",
          padding: "10px 0",
          color: "#6366F1",
          background: "#fff",
          fontWeight: 600,
          fontSize: "14px",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        View All Reviews
      </button>
    </div>



            </div>
          </div>
        </div>
      </div>
    
    </div>
  );
}
