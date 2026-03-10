import React, { useState } from "react";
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
    <div style={{marginTop:"72px" }} >
      <LeftNav />
      <div className="main-content" style={{ marginLeft: "250px"  }}>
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
                  <h5 >Rajesh Sharma</h5>
                 

<p
  className="profile-location mb-2 mt-2"
  style={{
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "14px",
    color: "#374151",
    fontFamily: "Manrope, sans-serif",
  }}
>
  <img
    src={bluemap}
    alt="map"
    style={{ width: "16px", height: "16px", marginRight: "4px" }}
  />
  {profile.location}
  <span
    style={{
      display: "flex",
      alignItems: "center",
      gap: "3px",
      marginLeft: "8px",
      color: "#FACC15", // yellow star color
      fontWeight: 600,
    }}
  >
    <FaStar size={14} />
    <span style={{ color: "#111827" }}>4.8</span>
  </span>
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
