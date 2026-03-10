// CRMOpenLead.js
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import LeftNav from "../Agency/Common/AgencyLeftNav";
import TopNav from "../Agency/Common/AgencyTopNav";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/CRMOpenLead.css";

import projectImg from "../assets/productimg.svg";

import leadleft from "../assets/lead-left.svg";
import leadleft1 from "../assets/logos.png";


import like from '../assets/like.png'
import dislike from '../assets/dislike.png'
import swiper from '../assets/mall20.png'
import location from '../assets/locicon.svg'
import loca from '../assets/xls.png'
import pdf from '../assets/pdf.png'
import zip from '../assets/zip.png'
import dld from '../assets/dld.png'
import locationIcon from "../assets/lkc.png";
import site from "../assets/bu.png";
import clock from '../assets/clock.png'

import Icon1 from "../assets/icon1.svg";

import Icon3 from "../assets/icon3.svg";
import Icon4 from "../assets/icon4.svg";
import s1 from "../assets/mmk.png";
import s2 from "../assets/mmk2.png";
import s3 from "../assets/mmke.png";
import s4 from "../assets/mmk4.png";
import s5 from "../assets/mmk5.png";
import s6 from "../assets/mmk6.png";
import waterImg from "../assets/watersupply.svg";
import powerImg from "../assets/power.svg";
import sewageImg from "../assets/sewage.svg";
import elevatorImg from "../assets/elevator.svg";
import parkingImg from "../assets/parking.svg";
import m1 from "../assets/img/swimming.svg";
import m2 from "../assets/img/gym.svg";
import m3 from "../assets/img/kidsplay.svg";
import m4 from "../assets/img/club.svg";
import m5 from "../assets/img/partyroom.svg";
import m6 from "../assets/img/theater.svg";
import m7 from "../assets/img/garden.svg";
import m8 from "../assets/img/partyarea.svg";
import m9 from "../assets/img/yogacenter.svg";
import m10 from "../assets/img/shuttle.svg";
import m11 from "../assets/img/cricket.svg";
import m12 from "../assets/img/football.svg";
import m13 from "../assets/img/basketball.svg";
import m14 from "../assets/img/meditiation.svg";
import m15 from "../assets/img/jogging.svg";
import m16 from "../assets/img/skating.svg";
import m17 from "../assets/img/cycling.svg";
import retail1 from "../assets/retail1.png";
import retail2 from "../assets/retail2.png";
import retail3 from "../assets/retail3.png";
import retail4 from "../assets/retail4.png";
import retail5 from "../assets/retail5.png";
import retail6 from "../assets/retail6.png";
import retail7 from "../assets/retail7.png";
import retail8 from "../assets/retail8.png";

// Other Amenities images
import other1 from "../assets/other1.png";
import other2 from "../assets/other2.png";
import other3 from "../assets/other3.png";
import other4 from "../assets/other4.png";
import other5 from "../assets/other5.png";
import other6 from "../assets/other6.png";
import other7 from "../assets/other7.png";
import other8 from "../assets/other8.png";
import other9 from "../assets/other9.png";
import other11 from "../assets/other11.png";
import other12 from "../assets/other12.png";
import vector from "../assets/img/Vector.svg"
import { FaPhone, FaWhatsapp, FaClock, FaChevronDown,FaShareAlt,FaChevronUp,FaChevronRight,FaHeart, FaRegHeart } from "react-icons/fa";
import lock from "../assets/lock2.png"
import { IoDocumentTextOutline } from "react-icons/io5";
import { GoogleMap, LoadScript, Marker, InfoWindow } from "@react-google-maps/api";
import { FaTimes } from "react-icons/fa"; // ✅ Close icon

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

const CONVENIENCE_FEATURES = [
  { icon: retail1, label: "On-site retail spaces" },
  { icon: retail3, label: "On-site restaurant" },
  { icon: retail4, label: "Medical store" },
  { icon: retail2, label: "Diagnostic center" },
  { icon: retail5, label: "Grocery store" },
  { icon: retail6, label: "ATM" },
  { icon: retail7, label: "Laundry facilities" },
  { icon: retail8, label: "High speed internet" },
];

const OTHER_AMENITIES = [
  { icon: other2, label: "Pet friendly amenities" },
  { icon: other3, label: "Car wash" },
  { icon: other4, label: "Solar for 24hr hot water" },
  { icon: other9, label: "LED lobby lights" },
  { icon: other5, label: "Balcony garden" },
  { icon: other6, label: "Mini theater" },
  { icon: other11, label: "Resident lounge" },
  { icon: other12, label: "Common area WiFi" },
  { icon: other6, label: "Valet Trash service" },
  { icon: other1, label: "On-site management" },
  { icon: other7, label: "Visitor parking" },
  { icon: other8, label: "Saloon & Spa" },
];

const RECREATIONAL_FEATURES = [
  { icon: m1, label: 'Swimming Pool' },
  { icon: m2, label: 'GYM' },
  { icon: m3, label: 'Kids Play' },
  { icon:m4, label: 'Club house' },
  { icon: m5, label: 'Party room' },
  { icon: m6, label: 'Theatre' },
  { icon: m7, label: 'Garden' },
  { icon: m8, label: 'Party area' },
  { icon: m9, label: 'Yoga Center' },
  { icon: m10, label: 'Shuttle court' },
  { icon: m11, label: 'Cricket practice net' },
  { icon: m12, label: 'Football court' },
  { icon:m13, label: 'Basketball Court' },
  { icon: m14, label: 'Meditation area' },
  { icon: m15, label: 'Jogging track' },
  { icon:m16, label: 'Skating rink' },
  { icon:m17, label: 'Cycling Path' },
];



export default function CRMOpenLead() {
  const { id } = useParams();
  const navigate = useNavigate();
  const position = [17.4399, 78.4983]; // Example: Gachiboli coordinates
  
   const [activeTab, setActiveTab] = useState("All");
   const [activeTab1, setActiveTab1] = useState("All");
  const [openIndex, setOpenIndex] = useState(0);
   const [selected, setSelected] = useState(null);
    const [showFilters, setShowFilters] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
     const [open, setOpen] = useState(true);
      const [liked, setLiked] = useState(false);
          const [liked1, setLiked1] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted ✅");
    setIsOpen(false);
  };

  const containerStyle = {
    width: "100%",
    height: "200px",
  };

  const center = {
    lat: 17.4399, // Gachiboli latitude
    lng: 78.4983, // Gachiboli longitude
  };

  const toggleInvoice = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };
  const [active, setActive] = useState("All");
   const [active1, setActive1] = useState("Security");

  const buttons = [
    "Security",
    "Basic Infrastructure",
    "Recreational Amenities",
    "Convenience Amenities",
    "Other Amenities",
  ];
const [activeSize, setActiveSize] = useState("1250 SFT");

  const sizes = ["1250 SFT", "1645 SFT", "1860 SFT", "2850 SFT", "3450 SFT"];

  // Dummy lead data (replace with API later)
  const leadData = {
    id: id || "20250513",
    customer: {
      fullName: "Alexander Mitchell",
      email: "alexander.mitchell@gmail.com",
      phone: "+91 98765 43210",
      altPhone: "",
      address: "13th Street, New York, NY 10011, USA",
    },
    property: {
      type: "Apartment",
      bhk: "2 BHK",
      community: "Green Estates Residences",
      facing: "North",
      location: "Downtown, Financial District",
      area: [800, 4500],
      budget: [20, 400],
    },
    transport: ["Metro", "Bus Stop", "Highway"],
    leadMgmt: {
      status: "Yet to Contact",
      source: "Website",
      owner: "Assign To",
      projects: ["Sunset Villas", "Lakeside Residences"],
      created: "May 13, 2025 at 10:35 AM",
      modified: "May 15, 2025 at 12:35 PM",
    },
    builders: [
      { name: "ABC Builders", date: "May 6, 2025" },
      { name: "Surya Developers", date: "Apr 8, 2025" },
    ],
    projects: [
      { name: "Parkview Residences", location: "Jubilee Hills, Hyderabad", date: "May 6, 2025", img: projectImg },
      { name: "Parkview Residences", location: "Jubilee Hills, Hyderabad", date: "May 6, 2025", img: projectImg },
      { name: "Parkview Residences", location: "Jubilee Hills, Hyderabad", date: "May 6, 2025", img: projectImg },
    ],
    siteVisits: [
      {
        project: "Parkview Residences",
        builder: "Surya Developers",
        visited: "May 6, 2025, 10:35 AM",
      },
    ],
    tasks: [
      {
        title: "Follow-up Call",
        date: "May 20, 2025 at 2:30 PM",
        notes: "Discuss Lakeside Residences options and pricing",
      },
    ],
    invoices: [
      {
        customer: "Michael Thompson",
        phone: "+91 98765 43210",
        date: "May 6, 2025",
        builder: "Elemental Realty",
        stage: "Processing",
        status: "Accepted",
        commission: "1,17,000",
      },
    ],
    feedback: [
      {
        date: "May 13, 2025 at 10:35 AM",
        text: "Lead Created via website inquiry. Customer is looking for a 2 BHK apartment in Lakeside Residences with a budget of 4,50,000.",
      },
      {
        date: "May 15, 2025 at 10:35 AM",
        text: "Lead Updated via follow-up call.",
      },
    ],
    history: [
      { date: "May 13, 2025", text: "Lead Created" },
      { date: "May 15, 2025", text: "Status changed to Prospect, Added project." },
    ],
  };

  // Sliders state
  const [areaMin, setAreaMin] = useState(1200);
  const [areaMax, setAreaMax] = useState(2500);
  const [budgetMin, setBudgetMin] = useState(40);   // Lakhs
  const [budgetMax, setBudgetMax] = useState(120);  // Lakhs

  return (
    <div className="">
      <LeftNav />
      
      <div className="main-content" style={{ marginLeft: "250px"  }} >
        <TopNav />
        <div className="p-4" style={{position:"absolute",top:70,left:250,right:0}}>
          <div className="crm-openlead-container p-4">

            {/* Lead ID + actions */}
           <div className="d-flex justify-content-between align-items-center mb-4">
  <div className="d-flex align-items-center">
    <img 
      src={leadleft || "default-back.png"} 
      className="me-2" 
      alt="back"  
      style={{ cursor: "pointer" }} 
      onClick={() => navigate(-1)} 
    />
     <img 
      src={leadleft1 || "default-back.png"} 
      className="me-2" 
      alt="back"  
      style={{ cursor: "pointer" }} 
      onClick={() => navigate(-1)} 
      width="36" height="36"
    />
    <div>
     
     
      <p style={{ margin: 0, fontSize: "14px", color: "#6b7280" }}>
        Parkview Residences <br />
        by Suriya Developers
      </p>
    </div>
  </div>

  <div className="d-flex align-items-center gap-3">
   
    <div className="d-flex align-items-center gap-2">
      <img src={like} alt="like" width="24" height="24" />
      <span>128</span>
      <img src={dislike} alt="comment" width="24" height="24" />
      <span>12</span>
    </div>
  </div>
</div>




            {/* CUSTOMER INFO */}
           
               <img 
      src={swiper} 
      className="me-2" 
      alt="back"  
     
      width="100%" height="350px" 
    />
             <div className="d-flex gap-2 mt-4">
    <img src={swiper} alt="image1" style={{ width: "24%", height: "150px", objectFit: "cover",borderRadius:"10px" }} />
    <img src={swiper} alt="image2" style={{ width: "24%", height: "150px", objectFit: "cover",borderRadius:"10px" }} />
    <img src={swiper} alt="image3" style={{ width: "24%", height: "150px", objectFit: "cover",borderRadius:"10px" }} />
    <img src={swiper} alt="image4" style={{ width: "24%", height: "150px", objectFit: "cover" ,borderRadius:"10px"}} />
  </div> 
  <div style={{ filter: "blur(3px)" }}>
  <div className="crm-card1  p-2 mt-4">
  {/* Top row */}
 
  <div className="d-flex justify-content-between align-items-center mb-2">
    
    {/* Left side: stacked text */}
    <div className="d-flex flex-column justify-content-center"  style={{
    // decrease this value to make corners less rounded
  }}>
      <span style={{ fontSize: "15px", fontWeight: "500", color: "#808080" }}>
        Agent Commission
      </span>
      <span style={{ fontSize: "14px", fontWeight: "600", color: "#262626" }}>
        2.75% after 20% Payment
      </span>
    </div>

    {/* Right side: View Terms with icon */}
    <div className="d-flex align-items-center">
      <span style={{ fontSize: "12px", fontWeight: "600", color: "#6F70FA", marginRight: "5px" }}>
        View Terms
      </span>
      <IoDocumentTextOutline 
        size={18} 
        color="#7C3AED" 
        style={{ marginLeft: 6 }} 
      />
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
    >
      <span
  style={{
    fontFamily: "Manrope",
    fontWeight: 800,
    fontStyle: "normal",
    fontSize: "16px",
    lineHeight: "100%",
    letterSpacing: "0",
  }}
>
  Register to Builder
</span>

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
  <div className="crm-card1 mt-4 p-4">
    <div className="d-flex justify-content-between align-items-center mb-3">
    <div className="d-flex align-items-center">
     
   <span
  style={{
    fontFamily: "Poppins",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "18px",
    lineHeight: "12px",
    letterSpacing: "0px",
    color:"#000"
  }}
>
  Parkview Residence
</span>

    </div>
    <div className="d-flex align-items-center">
    <FaChevronDown color="#000" style={{ cursor: "pointer" }} />
      
    </div>
  </div>
  {/* Row 1 */}
  <div className="d-flex justify-content-between align-items-center mb-3">
    <div className="d-flex align-items-center">
      <img src={location} alt="img1" style={{ width: "40px", height: "40px", borderRadius: "8px", marginRight: "10px" }} />
      <span style={{ fontSize: "16px", fontWeight: "600", color: "#262626", marginRight: "5px" }}>Custom Office</span>
    </div>
    <div className="d-flex align-items-center">
      <span style={{ fontSize: "14px", fontWeight: "500", color: "#808080", marginRight: "5px" }}>15km(25 min)</span>
      
    </div>
  </div>

  {/* Row 2 */}
  <div className="d-flex justify-content-between align-items-center mb-3">
    <div className="d-flex align-items-center">
      <img src={Icon1} alt="img2" style={{ width: "40px", height: "40px", borderRadius: "8px", marginRight: "10px" }} />
      <span style={{ fontSize: "16px", fontWeight: "600", color: "#262626", marginRight: "5px" }}>Spouse Office</span>
    </div>
    <div className="d-flex align-items-center">
      <span style={{ fontSize: "14px", fontWeight: "500", color: "#808080", marginRight: "5px" }}>10km(20 min)</span>
    
    </div>
  </div>

  {/* Row 3 */}
  <div className="d-flex justify-content-between align-items-center mb-3">
    <div className="d-flex align-items-center">
      <img src={Icon3} alt="img3" style={{ width: "40px", height: "40px", borderRadius: "8px", marginRight: "10px" }} />
      <span style={{ fontSize: "16px", fontWeight: "600", color: "#262626", marginRight: "5px" }}>Kid1 Office</span>
    </div>
    <div className="d-flex align-items-center">
      <span style={{ fontSize: "14px", fontWeight: "500", color: "#808080", marginRight: "5px" }}>5km(10 min)</span>
      
    </div>
  </div>

  {/* Row 4 */}
  <div className="d-flex justify-content-between align-items-center">
    <div className="d-flex align-items-center">
      <img src={Icon4} alt="img4" style={{ width: "40px", height: "40px", borderRadius: "8px", marginRight: "10px" }} />
      <span style={{fontSize: "16px", fontWeight: "600", color: "#262626", marginRight: "5px"}}>Kid2 Office</span>
    </div>
    <div className="d-flex align-items-center">
      <span style={{ fontSize: "14px", fontWeight: "500", color: "#808080", marginRight: "5px" }}>7km(15 min)</span>
     
    </div>
  </div>
</div>
 <div className="crm-car mb-4 mt-4">
  <div style={{  }}>
  {/* Header */}
  <h2  style={{
    fontFamily: "Poppins",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "18px",
    lineHeight: "12px",
    letterSpacing: "0px",
    color:"#000"
  }}>
   Parkview Overview
  </h2>

  {/* All text in one tag */}
  <p style={{ marginTop: "8px", fontSize: "14px", color: "#6b7280", lineHeight: "1.5" }}>
    Welcome back! Here’s a summary of your recent activity.
    You have 5 new notifications and 2 pending tasks.
    Your last login was on 29th September 2025 at 10:15 AM.
     You have 5 new notifications and 2 pending tasks.
    Your last login was on 29th September 2025 at 10:15 AM.
     You have 5 new notifications and 2 pending tasks.
    Your last login was on 29th September 2025 at 10:15 AM.
  </p>
</div>

 </div>
<div
  style={{
    fontFamily: "Poppins",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "18px",
    lineHeight: "12px",
    letterSpacing: "0px",
    marginBottom:"10px",
    color:"#000"
  }}
>
  USP Highlights
</div>
 <div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr", // 2 cards per row
    gap: "20px",
    
  }}
>
  {/* Card 1 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#3BBB001A",
    }}
  >
    <p style={{ margin: 0, fontSize: "16px",  fontWeight :"700",color: "#3BBB00" }}>Green Living</p>
    <p style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "#808080" }}>
      Eco-friendly design with 40% green spaces
    </p>
  </div>

  {/* Card 2 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#4995FF1A",
    }}
  >
    <p style={{ margin: 0, fontSize: "16px",  fontWeight :"700",color: "#4995FF"}}>Security</p>
    <p style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "#808080" }}>
     24/7 security with advanced surveillance
    </p>
  </div>

  {/* Card 3 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#09FFC61A",
    }}
  >
    <p style={{ margin: 0, fontSize: "16px",  fontWeight :"700",color: "#008364"}}>Smart Homes</p>
    <p style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "#808080" }}>
     IoT enabled living spaces with automation
    </p>
  </div>

  {/* Card 4 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#9747FF1A",
    }}
  >
    <p style={{ margin: 0, fontSize: "16px",  fontWeight :"700",color: "#9747FF"}}>Community</p>
    <p style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "#808080" }}>
     Vibrant community spaces for social activities
    </p>
  </div>

  {/* Card 5 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#FF097C1A",
    }}
  >
    <p style={{ margin: 0, fontSize: "16px",  fontWeight :"700",color: "#FF097C" }}>Smart Homes</p>
    <p style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "#808080" }}>
    IoT enabled living spaces with automation
    </p>
  </div>

  {/* Card 6 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#FB64001A",
    }}
  >
    <p style={{ margin: 0, fontSize: "16px",  fontWeight :"700",color: "#FB6400" }}>Community</p>
    <p style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "#808080" }}>
      Vibrant community spaces for social activities
    </p>
  </div>
</div>
 <div className="d-flex justify-content-between align-items-center mb-3 mt-2"
   onClick={() => setOpen(!open)}
        style={{ cursor: "pointer" }}>
    <div className="d-flex align-items-center">
     
      <span style={{
    fontFamily: "Poppins",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "18px",
    lineHeight: "12px",
    letterSpacing: "0px",
    color:"#000"
  }}>Property Specification</span>
    </div>
    <div className="d-flex align-items-center">
       {open ? (
            <FaChevronUp color="#000" />
          ) : (
            <FaChevronDown color="#000" />
          )}
      
    </div>
  </div>
  {open && (
<div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr", // 3 cards per row
    gap: "20px",

  }} className="mt-4"
>
  {/* Card 1 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
    <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>Apartments</p>
    <p style={{ margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080" }}>
     Property Type
    </p>
  </div>

  {/* Card 2 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
    <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>Gated</p>
    <p style={{  margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080"}}>
     Community
    </p>
  </div>

  {/* Card 3 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
     <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>jubilee hills, Hyderabad</p>
    <p style={{  margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080"}}>
     Location
    </p>
  </div>

  {/* Card 4 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
     <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>Under  Construction</p>
    <p style={{  margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080"}}>
    Project Status
    </p>
  </div>

  {/* Card 5 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
    <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>December 2025</p>
    <p style={{  margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080"}}>
     Completion Date
    </p>
  </div>

  {/* Card 6 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
    <p style={{ margin: 0, fontSize: "14px", color: "#808080" }}>15 Acres</p>
    <p style={{ margin: 0, fontSize: "16px", fontWeight: "600", color: "#262626" }}>
     Project  Area
    </p>
  </div>
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
     <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>4 </p>
    <p style={{  margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080"}}>
      No.of Towers
    </p>
  </div>

  {/* Card 5 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
     <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>G+50 </p>
    <p style={{  margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080"}}>
     Total Floors
    </p>
  </div>

  {/* Card 6 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
    <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>250</p>
    <p style={{  margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080"}}>
      Total Units
    </p>
  </div>
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
     <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>East, west, north,south</p>
    <p style={{  margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080"}}>
     Available Facings
    </p>
  </div>
</div>
  )}
 <div className="d-flex justify-content-between align-items-center mb-3 mt-2">
    <div className="d-flex align-items-center">
     
      <span style={{
    fontFamily: "Poppins",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "18px",
    lineHeight: "12px",
    letterSpacing: "0px",
    color:"#000"
  }}>Property Pricing</span>
    </div>
    <div className="d-flex align-items-center">
    <FaChevronDown color="#000" style={{ cursor: "pointer" }} />
      
    </div>
  </div>
<div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr", // 3 cards per row
    gap: "20px",

  }} className="mt-4"
>
  {/* Card 1 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
    <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>₹ 1.2 cr - ₹ 3.5 cr</p>
    <p style={{ margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080" }}>
    Budget Range
    </p>
  </div>

  {/* Card 2 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
    <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>₹ 7000</p>
    <p style={{  margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080"}}>
     price Per SFT
    </p>
  </div>

  {/* Card 3 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
     <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>₹ 8 Lakhs</p>
    <p style={{  margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080"}}>
    Amenities cost
    </p>
  </div>

  {/* Card 4 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
     <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>₹ 3 Lakhs</p>
    <p style={{  margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080"}}>
    Car Parking Cost
    </p>
  </div>

  {/* Card 5 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
    <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>₹ 2 Lakhs</p>
    <p style={{  margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080"}}>
     Extra car parking cost
    </p>
  </div>

  {/* Card 6 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
    <p style={{ margin: 0, fontSize: "14px", color: "#808080" }}>₹ 50 per SFT         </p>
    <p style={{ margin: 0, fontSize: "16px", fontWeight: "600", color: "#262626" }}>
    East Facing Premium
    </p>
  </div>
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
     <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>₹ 50 per SFT           </p>
    <p style={{  margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080"}}>
     Corner Premium
    </p>
  </div>

  {/* Card 5 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
     <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>₹ 25 per SFT from 5th Floor          </p>
    <p style={{  margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080"}}>
     Floor rise charges
    </p>
  </div>

  {/* Card 6 */}
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
    <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>₹ 50 per SFT          </p>
    <p style={{  margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080"}}>
      Corpus Fund
    </p>
  </div>
  <div
    style={{
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
      background: "#fff",
    }}
  >
     <p style={{ margin: 0, fontSize: "20px",fontWeight:"600" ,color: "#343434" }}>₹ 36 per SFT for 2 years  </p>
    <p style={{  margin: 0, fontSize: "14px", fontWeight: "500", color: "#808080"}}>
    
    </p>
  </div>
 
</div>
<div className="crm-card mt-4 p-4 ">
  <h2 style={{
    fontFamily: "Poppins",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "18px",
    lineHeight: "12px",
    letterSpacing: "0px",
    color:"#000"
  }}>Floor Plans</h2>

  {/* BHK Filter */}
 <div className="flex gap-3 mb-3 flex-wrap">
     <div className="crm-tabs d-flex align-items-center">
      <button
        className={`crm-tab ${activeTab === "All" ? "active1" : ""}`}
        onClick={() => setActiveTab("All")}
      >
        All
      </button>

      <button
        className={`crm-tab ${activeTab === "1BHK" ? "active1" : ""}`}
        onClick={() => setActiveTab("1BHK")}
      >
        1BHK
      </button>

      <button
        className={`crm-tab ${activeTab === "2BHK" ? "active1" : ""}`}
        onClick={() => setActiveTab("2BHK")}
      >
        2BHK
      </button>

      <button
        className={`crm-tab ${activeTab === "3BHK" ? "active1" : ""}`}
        onClick={() => setActiveTab("3BHK")}
      >
        3BHK
      </button>

      <button
        className={`crm-tab ${activeTab === "4BHK" ? "active1" : ""}`}
        onClick={() => setActiveTab("4BHK")}
      >
        4BHK
      </button>
    </div>

     
    </div>
  {/* Size Filter */}
 <div className="flex gap-3 mb-3 flex-wrap">
  <div className="crm-tabs1 d-flex align-items-center">
    <button
      style={{ margin: "0 6px" ,padding:"20px",whiteSpace:"nowrap"}}
      className={`crm-tab4 ${activeTab1 === "All" ? "active" : ""}`}
      onClick={() => setActiveTab1("All")}
    >
      All
    </button>

    <button
      style={{ margin: "0 6px",padding:"20px",whiteSpace:"nowrap" }}
      className={`crm-tab4 ${activeTab1 === "1BHK" ? "active" : ""}`}
      onClick={() => setActiveTab1("1BHK")}
    >
      1250 SFT
    </button>

    <button
      style={{ margin: "0 6px",padding:"20px",whiteSpace:"nowrap" }}
      className={`crm-tab4 ${activeTab1 === "2BHK" ? "active" : ""}`}
      onClick={() => setActiveTab1("2BHK")}
    >
      1645 SFT
    </button>

    <button
      style={{ margin: "0 6px",padding:"20px", whiteSpace:"nowrap"}}
      className={`crm-tab4 ${activeTab1 === "3BHK" ? "active" : ""}`}
      onClick={() => setActiveTab1("3BHK")}
    >
      1860 SFT
    </button>

    <button
      style={{ margin: "0 6px" ,padding:"20px",whiteSpace:"nowrap"}}
      className={`crm-tab4 ${activeTab1 === "4BHK" ? "active" : ""}`}
      onClick={() => setActiveTab1("4BHK")}
    >
      2850 SFT
    </button>

    <button
      style={{ margin: "0 6px",padding:"20px", whiteSpace:"nowrap" }}
      className={`crm-tab4 ${activeTab1 === "5BHK" ? "active" : ""}`}
      onClick={() => setActiveTab1("5BHK")}
    >
      3450 SFT
    </button>
  </div>
</div>





  {/* Horizontal Cards Row */}
 <div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr", // 3 cards per row
    gap: "20px",
   
  }}
>
  {/* Card */}
  <div className="crm-card mt-4 p-2 ">
  <div
    style={{
      
      borderRadius: "8px",
      background: "#fff",
      overflow: "hidden",
    }}
  >
    <img
      src={swiper}
      alt="card"
      style={{ width: "100%", height: "150px", objectFit: "cover" }}
    />

    {/* Title + Share */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 10px", // smaller padding
      }}
    >
      <span
        style={{
          fontSize: "16px",
          fontWeight: "600",
          color: "#262626",
          lineHeight: "1.2", // tighter spacing
        }}
      >
        4BHK
      </span>
      <FaShareAlt style={{ fontSize: "18px", color: "#555", cursor: "pointer" }} />
    </div>

    {/* Size */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "6px 10px", // less padding
      }}
    >
      <span style={{ fontSize: "14px", fontWeight: "500", color: "#262626", lineHeight: "1.2" }}>
        Size
      </span>
      <span style={{ fontSize: "14px", fontWeight: "600", color: "#262626", lineHeight: "1.2" }}>
        1250 sFt
      </span>
    </div>

    {/* Type */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "6px 10px", // less padding
      }}
    >
      <span style={{ fontSize: "14px", fontWeight: "500", color: "#262626", lineHeight: "1.2" }}>
        Type
      </span>
      <span style={{ fontSize: "14px", fontWeight: "600", color: "#262626", lineHeight: "1.2" }}>
        2 Bed, 2 Bath
      </span>
    </div>
  </div>
  </div>
  <div className="crm-card mt-4 p-2 ">
  <div
    style={{
      
      borderRadius: "8px",
      background: "#fff",
      overflow: "hidden",
    }}
  >
    <img
      src={swiper}
      alt="card"
      style={{ width: "100%", height: "150px", objectFit: "cover" }}
    />

    {/* Title + Share */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 10px", // smaller padding
      }}
    >
      <span
        style={{
          fontSize: "16px",
          fontWeight: "600",
          color: "#262626",
          lineHeight: "1.2", // tighter spacing
        }}
      >
        4BHK
      </span>
      <FaShareAlt style={{ fontSize: "18px", color: "#555", cursor: "pointer" }} />
    </div>

    {/* Size */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "6px 10px", // less padding
      }}
    >
      <span style={{ fontSize: "14px", fontWeight: "500", color: "#262626", lineHeight: "1.2" }}>
        Size
      </span>
      <span style={{ fontSize: "14px", fontWeight: "600", color: "#262626", lineHeight: "1.2" }}>
        1250 sFt
      </span>
    </div>

    {/* Type */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "6px 10px", // less padding
      }}
    >
      <span style={{ fontSize: "14px", fontWeight: "500", color: "#262626", lineHeight: "1.2" }}>
        Type
      </span>
      <span style={{ fontSize: "14px", fontWeight: "600", color: "#262626", lineHeight: "1.2" }}>
        2 Bed, 2 Bath
      </span>
    </div>
  </div>
  </div>
   <div className="crm-card mt-4 p-2 ">
  <div
    style={{
      
      borderRadius: "8px",
      background: "#fff",
      overflow: "hidden",
    }}
  >
    <img
      src={swiper}
      alt="card"
      style={{ width: "100%", height: "150px", objectFit: "cover" }}
    />

    {/* Title + Share */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 10px", // smaller padding
      }}
    >
      <span
        style={{
          fontSize: "16px",
          fontWeight: "600",
          color: "#262626",
          lineHeight: "1.2", // tighter spacing
        }}
      >
        4BHK
      </span>
      <FaShareAlt style={{ fontSize: "18px", color: "#555", cursor: "pointer" }} />
    </div>

    {/* Size */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "6px 10px", // less padding
      }}
    >
      <span style={{ fontSize: "14px", fontWeight: "500", color: "#262626", lineHeight: "1.2" }}>
        Size
      </span>
      <span style={{ fontSize: "14px", fontWeight: "600", color: "#262626", lineHeight: "1.2" }}>
        1250 sFt
      </span>
    </div>

    {/* Type */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "6px 10px", // less padding
      }}
    >
      <span style={{ fontSize: "14px", fontWeight: "500", color: "#262626", lineHeight: "1.2" }}>
        Type
      </span>
      <span style={{ fontSize: "14px", fontWeight: "600", color: "#262626", lineHeight: "1.2" }}>
        2 Bed, 2 Bath
      </span>
    </div>
  </div>
  </div>
  
</div>

  <div style={{ display: "flex", gap: "10px" }} className="mt-4">
      {buttons.map((btn) => (
        <button
          key={btn}
          onClick={() => setActive1(btn)}
          style={{
            padding: "6px 16px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            backgroundColor: active1 === btn ? "#000" : "#fff",
            color: active1 === btn ? "#fff" : "#000",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          {btn}
        </button>
      ))}
    </div>
   <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "20px",
    padding: "16px",
    border: "1px solid #ccc",
    borderRadius: "12px",
    backgroundColor: "#f9f9f9",
    overflowX: "auto",
     flexWrap: "wrap",      // 👈 this makes items go to next line
    justifyContent: "flex-start" // 👈 optional: center the items nicely
  }}
  className="mt-4"
>
 {active1 === "Security" && (
          <>
            
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={s1}
                alt="Security"
                style={{ borderRadius: "8px", marginBottom: "8px", width: "40px", height: "40px" }}
              />
              <span style={{ fontSize: "14px", fontWeight: "500" }}>24/7 security personnel</span>
            </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={s2}
                alt="Security"
                style={{ borderRadius: "8px", marginBottom: "8px", width: "40px", height: "40px" }}
              />
              <span style={{ fontSize: "14px", fontWeight: "500" }}>CCTV</span>
            </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={s3}
                alt="Security"
                style={{ borderRadius: "8px", marginBottom: "8px", width: "40px", height: "40px" }}
              />
              <span style={{ fontSize: "14px", fontWeight: "500" }}>Access control systems</span>
            </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={s4}
                alt="Security"
                style={{ borderRadius: "8px", marginBottom: "8px", width: "40px", height: "40px" }}
              />
              <span style={{ fontSize: "14px", fontWeight: "500" }}>Under car scanner</span>
            </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={s5}
                alt="Security"
                style={{ borderRadius: "8px", marginBottom: "8px", width: "40px", height: "40px" }}
              />
              <span style={{ fontSize: "14px", fontWeight: "500" }}>Smart delivery boxes</span>
            </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={s6}
                alt="Security"
                style={{ borderRadius: "8px", marginBottom: "8px", width: "40px", height: "40px" }}
              />
              <span style={{ fontSize: "14px", fontWeight: "500" }}>Basement security system</span>
            </div>
          </>
        )}

        {/* Basic Infrastructure items */}
        {active1 === "Basic Infrastructure" && (
          <>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={waterImg}
                alt="Basic Infrastructure"
                style={{ borderRadius: "8px", marginBottom: "8px", width: "40px", height: "40px" }}
              />
              <span style={{ fontSize: "14px", fontWeight: "500" }}>Basic Infrastructure</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={powerImg}
                alt="Basic Infrastructure"
                style={{ borderRadius: "8px", marginBottom: "8px", width: "40px", height: "40px" }}
              />
              <span style={{ fontSize: "14px", fontWeight: "500" }}>Water supply</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={sewageImg}
                alt="Basic Infrastructure"
                style={{ borderRadius: "8px", marginBottom: "8px", width: "40px", height: "40px" }}
              />
              <span style={{ fontSize: "14px", fontWeight: "500" }}>Power backup</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={elevatorImg}
                alt="Basic Infrastructure"
                style={{ borderRadius: "8px", marginBottom: "8px", width: "40px", height: "40px" }}
              />
              <span style={{ fontSize: "14px", fontWeight: "500" }}>Sewage management</span>
            </div>
             <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={parkingImg}
                alt="Basic Infrastructure"
                style={{ borderRadius: "8px", marginBottom: "8px", width: "40px", height: "40px" }}
              />
              <span style={{ fontSize: "14px", fontWeight: "500" }}>Elevator</span>
            </div>
          </>
        )}

        {/* Recreational Amenities items */}
        {active1 === "Recreational Amenities" && (
          <>
          {RECREATIONAL_FEATURES.map((item, idx) => (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={item.icon}
                alt="Recreational Amenities"
                style={{ borderRadius: "8px", marginBottom: "8px", width: "40px", height: "40px" }}
              />
              <span style={{ fontSize: "14px", fontWeight: "500" }}>{item.label}</span>
            </div>
            
          ))}
             
            
             
           
             
          </>
        )}

        {/* Convenience Amenities items */}
        {active1 === "Convenience Amenities" && (
          <>
           {CONVENIENCE_FEATURES.map((item, idx) => (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={item.icon}
                alt="Convenience Amenities"
                style={{ borderRadius: "8px", marginBottom: "8px", width: "40px", height: "40px" }}
              />
              <span style={{ fontSize: "14px", fontWeight: "500" }}>{item.label}</span>
            </div>
             ))}
          </>
        )}

        {/* Other Amenities items */}
        {active1 === "Other Amenities" && (
          <>
          {OTHER_AMENITIES.map((item, idx) => (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={item.icon}
                alt="Other Amenities"
                style={{ borderRadius: "8px", marginBottom: "8px", width: "40px", height: "40px" }}
              />
              <span style={{ fontSize: "14px", fontWeight: "500" }}>{item.label}</span>
            </div>
             ))}
          </>
        )}
</div>
 <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        padding: "10px",
        width: "350px",
        background: "#fff",
      }}
      className="mt-4"
    >
      {/* Top Row: Location + Share */}
     
      {/* Top Row: Location + Share */}
      
        <span style={{ fontSize: "16px", fontWeight: "600", color: "#262626" }}>
          Location
        </span>
        <FaShareAlt style={{ fontSize: "18px", color: "#555", cursor: "pointer" }} />
      </div>

      {/* Google Map */}
      <LoadScript googleMapsApiKey="AIzaSyBeeIWUhRhc2ZW9oKxUugzu8y9JQgFVcvA">
        <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={15}>
          <Marker position={center} onClick={() => setSelected(center)} />
          {selected && (
            <InfoWindow position={center} onCloseClick={() => setSelected(null)}>
              <div>Gachiboli</div>
            </InfoWindow>
          )}
        </GoogleMap>
      </LoadScript>

      {/* Below Map Text */}
      <div style={{ marginTop: "8px" }}>
        <span style={{ fontSize: "14px", color: "#555" }}>Gachiboli</span>
      </div>
    

      {/* Map */}
  

      {/* Below Map Text */}
      
     
    
</div>
<div className="mt-4" style={{fontSize:"20px",fontWeigt:"500",marginBottom:"10px"}}>Downloads</div>
<div
  style={{
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    width: "100%",
    padding: "10px",
    background: "#fff",
  }}
>
  {/* Item 1 */}
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "10px",
      borderRadius: "8px",
     
    }}
  >
    {/* Left side: image + text */}
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <div style={{background:"#FF000026",padding:"5px",borderRadius:"5px"}}>
      <img
        src={pdf}
        alt="item1"
        style={{ width: "30px", height: "30px", borderRadius: "8px" }}

      />
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: "16px", fontWeight: "600" }}>Project Brochure</span>
        <span style={{ fontSize: "14px", color: "#555" }}>PDF, 4.5 MB</span>
      </div>
    </div>

    {/* Right side image */}
    <img
      src={dld}
      alt="item1-right"
      style={{ width: "50px", height: "50px", borderRadius: "8px" }}
    />
  </div>

  {/* Item 2 */}
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "10px",
      borderRadius: "8px",
      
    }}
  >
    {/* Left side: image + text */}
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{background:"#4F92FF26",padding:"5px",borderRadius:"5px"}}>
      <img
        src={zip}
        alt="item2"
        style={{ width: "30px", height: "30px", borderRadius: "8px" }}
      />
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: "16px", fontWeight: "600" }}>Gallery Images</span>
        <span style={{ fontSize: "14px", color: "#555" }}> ZIP, 12.8 MB</span>
      </div>
    </div>

    {/* Right side image */}
    <img
      src={dld}
      alt="item2-right"
      style={{ width: "50px", height: "50px", borderRadius: "8px" }}
    />
  </div>

  {/* Item 3 */}
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "10px",
      borderRadius: "8px",
     
    }}
  >
    {/* Left side: image + text */}
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
       <div style={{background:"#55D24C26",padding:"5px",borderRadius:"5px"}}>
      <img
        src={loca}
        alt="item3"
        style={{ width: "30px", height: "30px", borderRadius: "8px" }}
      />
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: "16px", fontWeight: "600" }}> Payment Plans</span>
        <span style={{ fontSize: "14px", color: "#555" }}>PDF, 2.8 MB</span>
      </div>
    </div>

    {/* Right side image */}
    <img
      src={dld}
      alt="item3-right"
      style={{ width: "50px", height: "50px", borderRadius: "8px" }}
    />
  </div>
</div>

{/* similar Properties */}
 
        {/* Search & Profile */}
       
      

        

        {/* Tabs */}
       

        {/* --- Parkview Card (screenshot-style) --- */}
        {/* Responsive CSS just for this card */}
       <style>{`
          .pv-content { display: flex; gap: 16px; align-items: flex-start; }

          .pv-cta { display: flex; align-items: start; justify-content: end; }
          .pv-img { width: 340px; height: 190px; border-radius: 12px; object-fit: cover; display: block; }
           @media (max-width: 900px) {
           
            .pv-img { width: 100%; height: 220px; }
            
            .pv-cta { justify-content: flex-start; }
          }
            @media (max-width: 950px) {
 .left {
    width: 40%;
  }
        }
        `}</style>
        <div style={{fontSize:"20px",fontWeight:"500px"}} className="mt-4"> Simlar Properties</div>
        <div className="d-flex mt-4"
      >
<Swiper
className="property-swiper"
        modules={[Pagination, Autoplay]}
        slidesPerView={1}
        loop
        spaceBetween={24}
        pagination={{ clickable: true }}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        style={{
          borderRadius: "12px",
          overflow: "hidden",
          width: "100%",
        }}
      >
        <SwiperSlide>
         <div
          style={{
            border: "1px solid #e5e7eb",
             width:"100%",
            padding: 16,
            marginBottom: 20,
            borderRadius: 16,
            boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
            background: "#fff",
          }}
        >
          <div  >
          {/* Title + Location */}
          <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700 }}>
            Parkview Residences
          </h3>
          <div
            className="location-row"
          >
             <img
    src={locationIcon}
    alt="Location"
    style={{ width: 16, height: 16, objectFit: "contain", display: "block" }}
  />
            <span >Central park, jubilee hills, Hyderabad</span>
          </div>
 </div>
          {/* Content: Image (left) + Details (right) */}
          <div className="pv-content">
            {/* Left: Image */}
           <div  className="left-col">
  {/* Image wrapper set to 40% of card width */}
  <div style={{ width: "100%" }}>
    <img
      src={site}
      alt="Property"
      style={{
        width: "100%",        // fills wrapper (40% of card)
        height: "220px",      // keep fixed height (or replace with aspectRatio for auto)
        objectFit: "cover",   // crop/scale nicely
        borderRadius: "12px",
        aspectRatio:1/1
      }}
    />
  </div>

  {/* Heart Icon */}
<div
      onClick={() => setLiked(!liked)}
      style={{
        position: "absolute",
        top: 10,
        right: 10,
        background: "white",
        borderRadius: "9999px",
        padding: 8,
        boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
        cursor: "pointer",
        lineHeight: 1,
      }}
      aria-label="favorite"
    >
      {liked ? (
        <FaHeart color="#e63946" size={18} />
      ) : (
        <FaRegHeart color="#e63946" size={18} />
      )}
    </div>
</div>

            {/* Right: 3-column details */}
           <div className="pv-grid"   style={{
    display: "flex",
    justifyContent: "space-evenly", // pushes left & right apart
    gap: "24px",                     // adds spacing in middle
    width: "100%",
    marginTop:"-20px"

  }}
 >
              {/* Column 1 */}
              <div style={{ fontSize: 14 }}>
                <div  >
                <LabelValue label="Budget Range" value="₹45 - 50 lakhs" />
                <LabelValue label="Community" value="Parkview Heights" />

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "8px 0 0",
                    display: "grid",
                    gap: 8,
                  }}
                >
                  <DistanceItem
                    title="Customer office"
                    distance="15 km"
                    time="40 min"
                  />
                  <DistanceItem
                    title="Kid 1 school"
                    distance="05 km"
                    time="14 min"
                  />
                </ul>

                <div style={{ marginTop: 10 }}>
                  <div style={{ color: "#6b7280" }}>Agent Commission</div>
                  <a
                    href="#"
                    style={{
                      color: "#6366f1",
                      textDecoration: "none",
                      fontWeight: 500,

                      whiteSpace: "nowrap",
                    }}
                  >
                    2.75% after 20% Payment
                  </a>
                </div>
              </div>
</div>
              {/* Column 2 */}
              <div style={{ fontSize: 14 }}>
                                <div  >
                <LabelValue label="Property Type" value="Luxury Apartments" />
                <LabelValue label="Area Range" value="1,200 - 3,500 sqft" />

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    
                    display: "grid",
                    gap: 8,
                    whiteSpace: "nowrap",
                  }}
                >
                  <DistanceItem
                    title="Spouse office"
                    distance="12 km"
                    time="35 min"
                  />
                  <DistanceItem
                    title="Kid 2 school"
                    distance="08 km"
                    time="20 min"
                  />
                </ul>
               </div>
                <button
                  style={{
                    background: "#6366f1",
                    color: "#fff",
                    border: "none",
                    borderRadius: 10,
                    padding: "10px 16px",
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: "pointer",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                    whiteSpace: "nowrap",
                   
                    width:"100%"
                  }}
                   onClick={() => navigate("/AgencyProperty")}
                >
                  View Details
                </button>
              
                 
              </div>

              {/* Column 3: CTA */}
              {/* 🔒 Overlay Subscribe Card */}

            
            </div>
           
          </div>
           
        </div>
        </SwiperSlide>
         <SwiperSlide>
          <div
          style={{
            border: "1px solid #e5e7eb",
            width:"100%",
            padding: 16,
            marginBottom: 20,
            borderRadius: 16,
            boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
            background: "#fff",
          }}
        >
          <div  >
          {/* Title + Location */}
          <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700 }}>
            Parkview Residences
          </h3>
          <div
            className="location-row"
          >
             <img
    src={locationIcon}
    alt="Location"
    style={{ width: 16, height: 16, objectFit: "contain", display: "block" }}
  />
            <span >Central park, jubilee hills, Hyderabad</span>
          </div>
 </div>
          {/* Content: Image (left) + Details (right) */}
          <div className="pv-content">
            {/* Left: Image */}
           <div  className="left-col">
  {/* Image wrapper set to 40% of card width */}
  <div style={{ width: "100%" }}>
    <img
      src={site}
      alt="Property"
      style={{
        width: "100%",        // fills wrapper (40% of card)
        height: "220px",      // keep fixed height (or replace with aspectRatio for auto)
        objectFit: "cover",   // crop/scale nicely
        borderRadius: "12px",
        aspectRatio:1/1
      }}
    />
  </div>

  {/* Heart Icon */}
<div
      onClick={() => setLiked(!liked)}
      style={{
        position: "absolute",
        top: 10,
        right: 10,
        background: "white",
        borderRadius: "9999px",
        padding: 8,
        boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
        cursor: "pointer",
        lineHeight: 1,
      }}
      aria-label="favorite"
    >
      {liked ? (
        <FaHeart color="#e63946" size={18} />
      ) : (
        <FaRegHeart color="#e63946" size={18} />
      )}
    </div>
</div>

            {/* Right: 3-column details */}
           <div className="pv-grid"   style={{
    display: "flex",
    justifyContent: "space-evenly", // pushes left & right apart
    gap: "24px",                     // adds spacing in middle
    width: "100%",
    marginTop:"-20px"

  }}
 >
              {/* Column 1 */}
              <div style={{ fontSize: 14 }}>
                <div  >
                <LabelValue label="Budget Range" value="₹45 - 50 lakhs" />
                <LabelValue label="Community" value="Parkview Heights" />

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "8px 0 0",
                    display: "grid",
                    gap: 8,
                  }}
                >
                  <DistanceItem
                    title="Customer office"
                    distance="15 km"
                    time="40 min"
                  />
                  <DistanceItem
                    title="Kid 1 school"
                    distance="05 km"
                    time="14 min"
                  />
                </ul>

                <div style={{ marginTop: 10 }}>
                  <div style={{ color: "#6b7280" }}>Agent Commission</div>
                  <a
                    href="#"
                    style={{
                      color: "#6366f1",
                      textDecoration: "none",
                      fontWeight: 500,

                      whiteSpace: "nowrap",
                    }}
                  >
                    2.75% after 20% Payment
                  </a>
                </div>
              </div>
</div>
              {/* Column 2 */}
              <div style={{ fontSize: 14 }}>
                                <div  >
                <LabelValue label="Property Type" value="Luxury Apartments" />
                <LabelValue label="Area Range" value="1,200 - 3,500 sqft" />

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    
                    display: "grid",
                    gap: 8,
                    whiteSpace: "nowrap",
                  }}
                >
                  <DistanceItem
                    title="Spouse office"
                    distance="12 km"
                    time="35 min"
                  />
                  <DistanceItem
                    title="Kid 2 school"
                    distance="08 km"
                    time="20 min"
                  />
                </ul>
               </div>
                <button
                  style={{
                    background: "#6366f1",
                    color: "#fff",
                    border: "none",
                    borderRadius: 10,
                    padding: "10px 16px",
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: "pointer",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                    whiteSpace: "nowrap",
                   
                    width:"100%"
                  }}
                   onClick={() => navigate("/AgencyProperty")}
                >
                  View Details
                </button>
              
                 
              </div>

              {/* Column 3: CTA */}
              {/* 🔒 Overlay Subscribe Card */}

            
            </div>
           
          </div>
           
        </div>
        </SwiperSlide>


        </Swiper>

        {/* You can continue with charts/other sections below */}
        {/* Example:
        <div style={styles.chartContainer}>
          <Bar data={getDisplayData('source')} options={chartOptions} />
        </div>
        */}
        
        

      </div>
 
 
</div>
<div
  style={{
    position: "fixed",   // ✅ stays in place when scrolling
    top: "50%",
    left: "60%",
    transform: "translate(-50%, -50%)",
  background:
    "linear-gradient(280.09deg, #27A376 64.38%, #16C787 75.43%, #27A376 86.46%)",

    border: "1px solid #2CA67A",
    padding: "10px 16px",
    borderRadius: 12,
    boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
    zIndex: 9999,        // keep on top of everything
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontWeight: 600,
    color: "#fff",
    fontSize: 16,
    width: "235px",
    height:"53px",
    justifyContent:"center",
  }}
>
  <img src={lock} width="30px" height="30px"></img>
 <span>Subscribe To Unlock</span> 
</div>





        

           


            {/* SITE VISITS */}
            

            {/* TASKS */}


            {/* INVOICES */}
        




            {/* ACTION BUTTONS */}
            

          </div>
        </div>
      </div>
    </div>
  );
}
function LabelValue({ label, value }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ color: "#6b7280", fontSize:"12px",fontWeight:"600"}}>{label}</div>
      <div style={{
  marginTop: 2,
  fontSize: "14px",
  fontWeight: 600,
  
}}>{value}</div>
    </div>
  );
}

function DistanceItem({ title, distance, time }) {
  return (
    <li style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
      {/* Row 1: Icon + Title */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <img
          src={locationIcon}
          alt="Location"
          style={{ width: 16, height: 16, objectFit: "contain" }}
        />
        <span style={{ color: "#111827", fontSize: "12px",fontWeight:"600" }}>{title}</span>
      </div>

      {/* Row 2: Icon + Distance */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <img
          src={clock}
          alt="Location"
          style={{ width: 14, height: 14, objectFit: "contain" }}
        />
        <span style={{ fontSize: 12,fontWeight:600, color: "#059669" }}>
          Distance - {distance} ({time})
        </span>
      </div>
    </li>
  );
}





