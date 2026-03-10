import React, { useState } from "react";
import "../assets/styles/AccountSettings.css";
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";

import bluemap from "../assets/img/bluemap.svg";
import clock from "../assets/img/clock.svg";

import { useNavigate } from "react-router-dom";
import { FaTimes } from "react-icons/fa"; // ✅ Close icon
import vector from "../assets/img/Vector.svg"
import locationIcon from "../assets/img/location.svg"; // your existing icon
import frame from '../assets/img/frame.png'
import frame1 from '../assets/img/frame2.png'
import { FaStar, FaMapMarkerAlt, FaPen ,FaChevronRight} from "react-icons/fa";
import {  FaRegStar } from "react-icons/fa";
import like from '../assets/img/normallike.svg'
import dislike from '../assets/img/normaldislike.svg'
import like1 from '../assets/img/like.svg'

import callIcon from "../assets/img/call.svg";

// Images
import builderprofile1 from "../assets/img/builderprofile.svg";
import builderprofile2 from "../assets/img/smallbuilderprofile.svg";

// Modal


export default function AccountSettings() {
  const navigate = useNavigate();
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
   <div className="d-flex">
         <LeftNav />
         <div className="main-content flex-grow-1">
        <TopNav />
        <div className="p-3">
          <div className="account-settings container-fluid px-4 py-3">
            <div className="account-card p-4">
              <div className="banner position-relative">
                <img
                  src={profile.bannerImg}
                  alt="banner"
                  className="banner-img img-fluid w-100 rounded"
                />
                <div className="profile-logo position-absolute">
                  <img src={profile.profileImg} alt="profile" />
                </div>
              </div>
              <div className="profile-info d-flex justify-content-between align-items-start">
                <div>
                  <h5 className="profile-name mb-1">{profile.name}</h5>
                  <p className="profile-location mb-2 mt-2">
                    <img src={bluemap} alt="map" /> {profile.location}
                  </p>
                  <p className="profile-idexp mt-1">
                    ID : {profile.id}
                    <span className="ms-4">
                      <img
                        src={clock}
                        className="me-1 align-middle"
                        alt="clock"
                      />
                      {profile.experience} Experience
                    </span>
                  </p>
                </div>
               <img src={callIcon} alt="call" width="36" height="36" />
              </div>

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
              <div className="d-flex justify-content-end mt-3">
 <button
      style={{
        background:
          "linear-gradient(270.35deg, #FFBF00 -2.86%, #FFD34F 53.95%, #FFBF00 110.62%)",
        color: "#000",
        
        fontWeight: 800,
        fontSize: "16px",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        width: "290px",
        height: "50px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 16px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
      onClick={() => setIsOpen(true)}
    >
      <span>Register to Builder</span>

      <div
        style={{
          backgroundColor: "#A36100", // brown circle
          borderRadius: "50%",
          width: "32px",
          height: "32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img src={vector} alt="arrow" style={{ width: "14px", height: "14px" }} />
      </div>
    </button>
    {isOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex:"9999"
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "8px",
              width: "400px",
              position: "relative",
            }}
          >
            {/* Header */}
            <h2 style={{ marginBottom: "15px",fontSize:"20px",fontWeight:"500px" }}>Register to Builder</h2>

             <FaTimes
              onClick={() => setIsOpen(false)}
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                fontSize: "20px",
                color: "#333",
                cursor: "pointer",
              }}
            />

            {/* Form */}
            <form onSubmit={handleSubmit}>
               
              <div style={{ marginBottom: "12px" }}>
                <label>Agency Name</label>
                <input
                  type="text"
                  required
                  style={{
                    width: "100%",
                    marginTop: "5px",
                    padding: "8px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Manager Name</label>
                <input
                  type="text"
                  required
                  style={{
                    width: "100%",
                    marginTop: "5px",
                    padding: "8px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Email</label>
                <input
                  type="email"
                  required
                  style={{
                    width: "100%",
                    marginTop: "5px",
                    padding: "8px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Phone Number</label>
                <input
                  type="tel"
                  required
                  style={{
                    width: "100%",
                    marginTop: "5px",
                    padding: "8px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
              </div>


              <div style={{ marginBottom: "10px" }}>
                <label>
                  <input type="checkbox" required /> I agree to terms and
                  conditions
                </label>
              </div>

              <button
                type="submit"
                style={{
                  background: "#6F70FA",
                  color: "#fff",
                  padding: "10px",
                  border: "none",
                  borderRadius: "6px",
                  fontWeight: "600",
                  cursor: "pointer",
                  marginLeft:"auto",
                  width: "100%",
                  float:"right"
                }}
              >
                Submit Registration
              </button>
            </form>
          </div>
        </div>
      )}
  </div>
   <div
      style={{
        background: "#fff",
        borderRadius: "16px",
        padding: "20px",
        border: "1px solid #e5e7eb",
        width: "100%",
       
        margin: "30px auto",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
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
        <h3
          style={{
            fontSize: "18px",
            fontWeight: "600",
            color: "#111827",
            margin: 0,
          }}
        >
          Projects
        </h3>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            background: "#f3f4f6",
            borderRadius: "25px",
            padding: "4px",
          }}
        >
          {["Active", "Completed"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "6px 20px",
                borderRadius: "20px",
                border: "none",
                background:
                  activeTab === tab ? "#111827" : "transparent",
                color: activeTab === tab ? "#fff" : "#6b7280",
                fontWeight: 500,
                cursor: "pointer",
                fontSize: "14px",
                transition: "0.3s",
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "10px",
        }}
      >
        {projects.map((p, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "14px",
              overflow: "hidden",
              boxShadow: "0 1px 5px rgba(0,0,0,0.05)",
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-4px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            {/* Image */}
            <div style={{ width: "100%", height: "140px", overflow: "hidden" }}>
              <img
                src={p.image}
                alt={p.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>

            {/* Content */}
            <div style={{ padding: "12px 14px" }}>
              <h4
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#111827",
                  margin: "0 0 6px 0",
                }}
              >
                {p.title}
              </h4>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  color: "#6b7280",
                  fontSize: "13px",
                  marginBottom: "10px",
                }}
              >
                <img src={locationIcon} alt="location" width={12} height={12} />
                <span>{p.location}</span>
              </div>

              <div
                style={{
                  fontSize: "12px",
                  color: "#6b7280",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span>{p.date}</span>
                <span
  style={{
    fontSize: "18px",
    fontWeight: "bold",
    color: "#6b7280",
    lineHeight: "1",
  }}
>
  ⋮
</span>
              </div>
            </div>
          </div>
        ))}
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
       marginTop:"30px",
        margin: "0 auto",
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
       border: "1px solid #DDDCDC",  // Grey border
        borderRadius: "12px",
       
        overflow: "hidden",
        fontFamily: "Arial, sans-serif",
        color: "#000",
        padding: "10px 20px", // ⬅ adds inner left/right padding
        marginTop:"30px",
        
      }}
      
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "15px",
        }}
      >
        <h5 style={{ margin: 0, fontWeight: 600 }}>Builder Ratings & Reviews</h5>
        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px", width: "150px" }}>
  {/* Likes & Dislikes Row */}
  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
    <img src={like} alt="like" width="20" height="20" />
    <span style={{ fontSize: "14px", color: "#111827" }}>128</span>
    <img src={dislike} alt="dislike" width="20" height="20" />
    <span style={{ fontSize: "14px", color: "#111827" }}>12</span>
  </div>

  {/* Ratio Bar */}
  <div
    style={{
      width: "100%",
      height: "5px",
      backgroundColor: "#e5e7eb",
      borderRadius: "3px",
      overflow: "hidden",
      display: "flex",
    }}
  >
    {/* Green portion (likes) */}
    <div
      style={{
        width: `${(128 / (128 + 12)) * 100}%`,
        backgroundColor: "#22c55e",
        height: "100%",
      }}
    ></div>
    {/* Red portion (dislikes) */}
    <div
      style={{
        width: `${(12 / (128 + 12)) * 100}%`,
        backgroundColor: "#ef4444",
        height: "100%",
      }}
    ></div>
  </div>
</div>

        </div>
      </div>

      {/* Reviews */}
     {reviews.map((review, index) => (
  <div
    key={index}
    style={{
      position: "relative",
      border: "1px solid #e5e7eb",
      borderRadius: "10px",
      padding: "18px",
      marginBottom: "15px",
      backgroundColor: "#fff",
      boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
    }}
  >
    {/* ✅ Like Icon (top-right) */}
    <img
      src={like1}
      alt="like"
      width="18"
      height="18"
      style={{
        position: "absolute",
        top: "15px",
        right: "15px",
        cursor: "pointer",
      }}
    />

    {/* Header Section */}
    <div style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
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

    {/* Review Text */}
    <p
      style={{
        fontSize: "14px",
        color: "#374151",
        marginBottom: "8px",
        lineHeight: "1.5",
      }}
    >
      {review.text}
    </p>

    {/* Date */}
    <p style={{ fontSize: "12px", color: "#9ca3af", margin: 0 }}>
      {review.date}
    </p>
  </div>
))}


      {/* View All Button */}
      <button
        style={{
          width: "100%",
          border: "1px solid #6366f1",
          borderRadius: "8px",
          padding: "8px 0",
          color: "#6366f1",
          background: "#fff",
          fontWeight: 600,
          cursor: "pointer",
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
