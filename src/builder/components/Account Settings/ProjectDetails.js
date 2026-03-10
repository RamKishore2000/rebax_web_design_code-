// CRMOpenLead.js
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import LeftNav from "../common/LeftNav";
import TopNav from "../common/TopNav";
import "../../assets/styles/CRMproject.css"
import "bootstrap/dist/css/bootstrap.min.css";
import projectImg from "../../assets/img/productimg.svg";
import leadleft from "../../assets/img/lead-left.svg";
import projectlogo from "../../assets/img/projectlogo.svg";
import like from '../../assets/img/projectlike.svg'
import dislike from '../../assets/img/projectdislike.svg'
import projectframe from '../../assets/img/projectframe.png'
import paymentplan from '../../assets/img/paymentplan.svg'
import projectpdf from '../../assets/img/projectpdf.svg'
import projectgallery from '../../assets/img/projectgallery.svg'
import projectexport from '../../assets/img/projectexport.svg';
import projectshare from "../../assets/img/projectshare.svg"


import hr from "../../assets/img/24hr.svg";
import cctv from "../../assets/img/cctv.svg";
import accesscontrol from "../../assets/img/accesscontrol.svg";
import undercar from "../../assets/img/undercar.svg";
import deliverybox from "../../assets/img/deliverybox.svg";
import basement from "../../assets/img/Basement.svg";



//Basic Infrasturuce
import watersupply from "../../assets/img/watersupply.svg";
import parking from "../../assets/img/parking.svg";
import power from "../../assets/img/power.svg";
import sewage from '../../assets/img/sewage.svg';
import elevator from "../../assets/img/elevator.svg";



import swimming from "../../assets/img/swimming.svg";
import gym from "../../assets/img/gym.svg";
import kidsplay from "../../assets/img/kidsplay.svg";
import club from "../../assets/img/club.svg";
import partyroom from "../../assets/img/partyroom.svg";
import theater from "../../assets/img/theater.svg";
import garden from "../../assets/img/garden.svg";
import partyarea from "../../assets/img/partyarea.svg";
import yogacenter from "../../assets/img/yogacenter.svg";
import shuttle from "../../assets/img/shuttle.svg";
import cricket from "../../assets/img/cricket.svg";
import football from "../../assets/img/football.svg";
import basketball from "../../assets/img/basketball.svg";
import meditaion from "../../assets/img/meditiation.svg";
import jogging from "../../assets/img/jogging.svg";
import skating from "../../assets/img/skating.svg";
import cycling from "../../assets/img/cycling.svg";


//Convenience Amenities
import retail from "../../assets/img/retail.svg";
import restaurant from "../../assets/img/restaurant.svg";
import medical from "../../assets/img/medical.svg";
import diagnostic from "../../assets/img/diagnostic.svg";
import grocery from "../../assets/img/grocery.svg";
import atm from "../../assets/img/atm.svg";
import laundry from "../../assets/img/laundry.svg";
import internet from "../../assets/img/internet.svg";


//Other Amenities

import petfriendly from "../../assets/img/pet-friendly.svg";
import carwash from "../../assets/img/car-wash.svg";
import solar from "../../assets/img/solar.svg";
import led from "../../assets/img/LED.svg";
import balcony from "../../assets/img/Balcony.svg";
import mini from "../../assets/img/mini-theater.svg";
import lounge from "../../assets/img/lounge.svg";
import wifi from "../../assets/img/wifi.svg";
import trash from "../../assets/img/trash.svg";
import onsite from "../../assets/img/on-site.svg";
import parkingarea from "../../assets/img/visitor-parking-area.svg";
import saloon from "../../assets/img/saloon.svg";


import {  FaChevronDown,FaShareAlt,FaChevronUp } from "react-icons/fa";
import { IoDocumentTextOutline } from "react-icons/io5";
import { GoogleMap, LoadScript, Marker, InfoWindow } from "@react-google-maps/api";
import "swiper/css";
import "swiper/css/pagination";

const CONVENIENCE_FEATURES = [
  { icon: retail, label: "On-site retail spaces" },
  { icon: restaurant, label: "On-site restaurant" },
  { icon: medical, label: "Medical store" },
  { icon: diagnostic, label: "Diagnostic center" },
  { icon: grocery, label: "Grocery store" },
  { icon: atm, label: "ATM" },
  { icon: laundry, label: "Laundry facilities" },
  { icon: internet, label: "High speed internet" },
];
const OTHER_AMENITIES = [
  { icon: petfriendly, label: "Pet friendly amenities" },
  { icon: carwash, label: "Car wash" },
  { icon: solar, label: "Solar for 24hr hot water" },
  { icon: led, label: "LED lobby lights" },
  { icon: balcony, label: "Balcony garden" },
  { icon: mini, label: "Mini theater" },
  { icon: lounge, label: "Resident lounge" },
  { icon: wifi, label: "Common area WiFi" },
  { icon: trash, label: "Valet Trash service" },
  { icon: onsite, label: "On-site management" },
  { icon: parkingarea, label: "Visitor parking" },
  { icon: saloon, label: "Saloon & Spa" },
];
const RECREATIONAL_FEATURES = [
  { icon: swimming, label: 'Swimming Pool' },
  { icon: gym, label: 'GYM' },
  { icon: kidsplay, label: 'Kids Play' },
  { icon:club, label: 'Club house' },
  { icon: partyroom, label: 'Party room' },
  { icon: theater, label: 'Theatre' },
  { icon: garden, label: 'Garden' },
  { icon: partyarea, label: 'Party area' },
  { icon: yogacenter, label: 'Yoga Center' },
  { icon: shuttle, label: 'Shuttle court' },
  { icon: cricket, label: 'Cricket practice net' },
  { icon: football, label: 'Football court' },
  { icon:basketball, label: 'Basketball Court' },
  { icon: meditaion, label: 'Meditation area' },
  { icon: jogging, label: 'Jogging track' },
  { icon:skating, label: 'Skating rink' },
  { icon:cycling, label: 'Cycling Path' },
];
export default function ProjectDetails() {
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
    <div className="d-flex">
          <LeftNav />
          <div className=" flex-grow-1">
            <TopNav />
            
        <div className="dashboard mt-2 p-2">
          <div className="crm-openlead-container p-4">

            {/* Lead ID + actions */}
           <div className="d-flex justify-content-between align-items-center mb-4">
  <div className="d-flex align-items-center">
    <img 
      src={leadleft } 
      className="me-2" 
      alt="back"  
      style={{ cursor: "pointer" }} 
      onClick={() => navigate(-1)} 
    />
     <img 
      src={projectlogo} 
      className="me-2" 
      alt="back"  
      style={{ cursor: "pointer" }} 
      onClick={() => navigate(-1)} 
      width="36" height="36"
    />
    <div>
      <div className="project-detail-header mb-2" style={{ margin: 0}}>Parkview Residences </div>
        <div className="project-detail-name mt-2">by Suriya Developers</div>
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
               <img 
      src={projectframe} 
      className="me-2" 
      alt="back"  
     
      width="100%" height="350px" 
    />
             <div className="d-flex gap-2 mt-4">
    <img src={projectframe} alt="image1" style={{ width: "24%", height: "150px", objectFit: "cover",borderRadius:"10px" }} />
    <img src={projectframe} alt="image2" style={{ width: "24%", height: "150px", objectFit: "cover",borderRadius:"10px" }} />
    <img src={projectframe} alt="image3" style={{ width: "24%", height: "150px", objectFit: "cover",borderRadius:"10px" }} />
    <img src={projectframe} alt="image4" style={{ width: "24%", height: "150px", objectFit: "cover" ,borderRadius:"10px"}} />
  </div> 
  <div >
  <div className="crm-card1  p-2 mt-4">
  {/* Top row */}
 
  <div className="d-flex justify-content-between align-items-center mb-2">
    
    {/* Left side: stacked text */}
    <div className="d-flex flex-column justify-content-center"  style={{
    // decrease this value to make corners less rounded
  }}>
      <span className="agent-commission">
        Agent Commission
      </span>
      <span className="agent-commission-value mt-3" >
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
 <div className="crm-car mb-4 mt-4">
  <div style={{  }}>
  {/* Header */}
  <h2 className="project-overview-label" style={{ margin: 0 }}>
  Project Overview
  </h2>

  {/* All text in one tag */}
  <p className="project-overview-text mt-3" style={{ lineHeight: "1.5" }}>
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
<div className="project-overview-label mb-3 mt-3"> USP Highlights</div>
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
    
      borderRadius: "8px",
      padding: "15px",
      background: "#3BBB001A",
    }}
  >
    <p style={{ margin: 0, fontSize: "16px",  fontWeight :"700",color: "#3BBB00",fontFamily:"Manrope" }}>Green Living</p>
    <p style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "#808080",fontFamily:"Manrope" }}>
      Eco-friendly design with 40% green spaces
    </p>
  </div>

  {/* Card 2 */}
  <div
    style={{
     
      borderRadius: "8px",
      padding: "15px",
      background: "#4995FF1A",
    }}
  >
    <p style={{ margin: 0, fontSize: "16px",  fontWeight :"700",color: "#4995FF",fontFamily:"Manrope" }}>Security</p>
    <p style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "#808080",fontFamily:"Manrope"  }}>
     24/7 security with advanced surveillance
    </p>
  </div>

  {/* Card 3 */}
  <div
    style={{
      
      borderRadius: "8px",
      padding: "15px",
      background: "#09FFC61A",
    }}
  >
    <p style={{ margin: 0, fontSize: "16px",  fontWeight :"700",color: "#008364",fontFamily:"Manrope" }}>Smart Homes</p>
    <p style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "#808080",fontFamily:"Manrope"  }}>
     IoT enabled living spaces with automation
    </p>
  </div>

  {/* Card 4 */}
  <div
    style={{
     
      borderRadius: "8px",
      padding: "15px",
      background: "#9747FF1A",
    }}
  >
    <p style={{ margin: 0, fontSize: "16px",  fontWeight :"700",color: "#9747FF",fontFamily:"Manrope" }}>Community</p>
    <p style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "#808080",fontFamily:"Manrope"  }}>
     Vibrant community spaces for social activities
    </p>
  </div>

  {/* Card 5 */}
  <div
    style={{
     
      borderRadius: "8px",
      padding: "15px",
      background: "#FF097C1A",
    }}
  >
    <p style={{ margin: 0, fontSize: "16px",  fontWeight :"700",color: "#FF097C",fontFamily:"Manrope"  }}>Smart Homes</p>
    <p style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "#808080" ,fontFamily:"Manrope" }}>
    IoT enabled living spaces with automation
    </p>
  </div>

  {/* Card 6 */}
  <div
    style={{
    
      borderRadius: "8px",
      padding: "15px",
      background: "#FB64001A",
    }}
  >
    <p style={{ margin: 0, fontSize: "16px",  fontWeight :"700",color: "#FB6400",fontFamily:"Manrope"  }}>Community</p>
    <p style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "#808080",fontFamily:"Manrope"  }}>
      Vibrant community spaces for social activities
    </p>
  </div>
</div>
 <div className="d-flex justify-content-between align-items-center mb-3 mt-2"
   onClick={() => setOpen(!open)}
        style={{ cursor: "pointer" }}>
    <div className="d-flex align-items-center">
      <span className="project-overview-label mt-4" >Property Specification</span>
    </div>
  </div>
  {open && (
<div className="mt-4 px-3"
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr", // 3 cards per row
    gap: "20px",

  }} 
>

  <div className="project-specification-card">
    <p className="project-specification-label">Apartments</p>
    <p className="project-specification-type"> Property Type</p>
  </div>

  <div className="project-specification-card" >
    <p className="project-specification-label">Gated</p>
    <p className="project-specification-type"> Community</p>
  </div>

<div className="project-specification-card">
     <p className="project-specification-label">jubilee hills, Hyderabad</p>
    <p className="project-specification-type"> Location</p>
  </div>

<div className="project-specification-card">
      <p className="project-specification-label">Under  Construction</p>
    <p className="project-specification-type"> Project Status</p>
  </div>

  <div className="project-specification-card">
    <p className="project-specification-label">December 2025</p>
    <p className="project-specification-type">Completion Date</p>
  </div>

   <div className="project-specification-card">
   <p className="project-specification-label">15 Acres</p>
    <p className="project-specification-type">Project  Area</p>
  </div>

<div className="project-specification-card">
     <p className="project-specification-label">4 </p>
    <p className="project-specification-type">No.of Towers</p>
  </div>

<div className="project-specification-card">
     <p className="project-specification-label">G+50 </p>
     <p className="project-specification-type">Total Floors</p>
  </div>


<div className="project-specification-card">
      <p className="project-specification-label">250</p>
<p className="project-specification-type"> Total Units</p>
  </div>

 <div className="project-specification-card">
     <p className="project-specification-label">East, west, north,south</p>
  <p className="project-specification-type">  Available Facings</p>
  </div>
</div>
  )}
 <div className="d-flex justify-content-between align-items-center mb-3 mt-2">
    <div className="d-flex align-items-center">
     
      <span className="project-overview-label mt-4">Property Pricing</span>
    </div>
    <div className="d-flex align-items-center">
    <FaChevronDown color="#000" style={{ cursor: "pointer" }} />
      
    </div>
  </div>
<div className="mt-4 px-3"
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr", // 3 cards per row
    gap: "20px",

  }}
>

  <div className="project-specification-card">
 <p className="project-specification-label">₹ 1.2 cr - ₹ 3.5 cr</p>
    <p className="project-specification-type"> Budget Range</p>
  </div>

  <div className="project-specification-card">
    <p className="project-specification-label">₹ 7000</p>
    <p className="project-specification-type"> price Per SFT</p>
  </div>

  <div className="project-specification-card">
      <p className="project-specification-label">₹ 8 Lakhs</p>
     <p className="project-specification-type"> Amenities cost</p>
  </div>

 <div className="project-specification-card">
     <p className="project-specification-label">₹ 3 Lakhs</p>
    <p className="project-specification-type">Car Parking Cost</p>
  </div>

 
 <div className="project-specification-card">
     <p className="project-specification-label">₹ 2 Lakhs</p>
    <p className="project-specification-type"> Extra car parking cost</p>
  </div>

 <div className="project-specification-card">
     <p className="project-specification-label">₹ 50 per SFT </p>
    <p className="project-specification-type">East Facing Premium</p>
  </div>

<div className="project-specification-card">
    <p className="project-specification-label">₹ 50 per SFT           </p>
    <p className="project-specification-type"> Corner Premium</p>
  </div>

<div className="project-specification-card">
     <p className="project-specification-label">₹ 25 per SFT from 5th Floor          </p>
    <p className="project-specification-type"> Floor rise charges </p>
  </div>

  <div className="project-specification-card">
  <p className="project-specification-label">₹ 50 per SFT          </p>
    <p className="project-specification-type">Corpus Fund</p>
  </div>

<div className="project-specification-card">
      <p className="project-specification-label">₹ 36 per SFT for 2 years </p>
    <p className="project-specification-type">Maintaince</p>
  </div>
</div>
<div className="crm-card mt-4 p-4 ">
  <h2 className="project-overview-label mb-3">Floor Plans</h2>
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
 <div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr", // 3 cards per row
    gap: "20px",
   
  }}
>

  <div className="crm-card mt-4 p-2 ">
  <div
    style={{
      
      borderRadius: "8px",
      background: "#fff",
      overflow: "hidden",
    }}
  >
    <img
      src={projectframe}
      alt="card"
      style={{ width: "100%", height: "150px", objectFit: "cover" }}
/>
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 10px", // smaller padding
      }}
    >
      <span className="floor-plan-label"> 4BHK</span>
      < img src={projectshare} width={20} height={20} style={{ cursor: "pointer" }} />
    </div>
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "6px 10px", // less padding
      }}
    >
      <span  className="floor-plan-values">Size</span>
      <span className="floor-plan-values">1250 sFt</span>
    </div>

    {/* Type */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "6px 10px", 
      }}
    >
       <span  className="floor-plan-values">Type</span>
      <span className="floor-plan-values">2 Bed, 2 Bath</span>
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
      src={projectframe}
      alt="card"
      style={{ width: "100%", height: "150px", objectFit: "cover" }}
    />
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 10px", // smaller padding
      }}
    >
     <span className="floor-plan-label">4BHK</span>
        < img src={projectshare} width={20} height={20} style={{ cursor: "pointer" }} />
    </div>
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "6px 10px", // less padding
      }}
    >
      <span  className="floor-plan-values"> Size</span>
      <span  className="floor-plan-values"> 1250 sFt</span>
    </div>
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "6px 10px", // less padding
      }}
    >
     <span  className="floor-plan-values">Type</span>
      <span  className="floor-plan-values">2 Bed, 2 Bath</span>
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
      src={projectframe}
      alt="card"
      style={{ width: "100%", height: "150px", objectFit: "cover" }}
    />
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 10px", // smaller padding
      }}
    >
      <span  className="floor-plan-label">4BHK</span>
       < img src={projectshare} width={20} height={20} style={{ cursor: "pointer" }} />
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
      <span  className="floor-plan-values">Size</span>
      <span  className="floor-plan-values">1250 sFt</span>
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
      <span  className="floor-plan-values">Type</span>
      <span  className="floor-plan-values">2 Bed, 2 Bath</span>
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
   
    gap: "30px",
    padding: "16px",
   border: "1px solid #E2E4E9",
    borderRadius: "12px",
    backgroundColor: "#fff",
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
                src={hr}
                alt="Security"
                style={{ borderRadius: "30px", width: "40px", height: "40px" }}
              />
              <span  className="mt-2 project-detail-labels" >24/7 security personnel</span>
            </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={cctv}
                alt="Security"
                 style={{ borderRadius: "30px", width: "40px", height: "40px" }}
              />
              <span  className="mt-2 project-detail-labels" >CCTV</span>
            </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={accesscontrol}
                alt="Security"
                 style={{ borderRadius: "30px", width: "40px", height: "40px" }}
              />
              <span  className="mt-2 project-detail-labels" >Access control systems</span>
            </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={undercar}
                alt="Security"
                 style={{ borderRadius: "30px", width: "40px", height: "40px" }}
              />
              <span  className="mt-2 project-detail-labels" >Under car scanner</span>
            </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={deliverybox}
                alt="Security"
                 style={{ borderRadius: "30px", width: "40px", height: "40px" }}
              />
              <span  className="mt-2 project-detail-labels" >Smart delivery boxes</span>
            </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={basement}
                alt="Security"
                 style={{ borderRadius: "30px", width: "40px", height: "40px" }}
              />
              <span  className="mt-2 project-detail-labels" >Basement security system</span>
            </div>
          </>
        )}
        {active1 === "Basic Infrastructure" && (
          <>
            
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={watersupply}
                alt="Basic Infrastructure"
               style={{ borderRadius: "30px", width: "40px", height: "40px" }}
              />
              <span  className="mt-2 project-detail-labels" >Water supply</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={power}
                alt="Basic Infrastructure"
                style={{ borderRadius: "30px", width: "40px", height: "40px" }}
              />
              <span  className="mt-2 project-detail-labels" >Power backup</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={sewage}
                alt="Basic Infrastructure"
                 style={{ borderRadius: "30px", width: "40px", height: "40px" }}
              />
              <span  className="mt-2 project-detail-labels" >Sewage management</span>
            </div>
             <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={elevator}
                alt="Basic Infrastructure"
                 style={{ borderRadius: "30px", width: "40px", height: "40px" }}
              />
              <span  className="mt-2 project-detail-labels" >Elevator</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={parking}
                alt="Basic Infrastructure"
                 style={{ borderRadius: "30px", width: "40px", height: "40px" }}
              />
              <span  className="mt-2 project-detail-labels" >Ample Parking</span>
            </div>
          </>
        )}
        {active1 === "Recreational Amenities" && (
          <>
          {RECREATIONAL_FEATURES.map((item, idx) => (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={item.icon}
                alt="Recreational Amenities"
                style={{ borderRadius: "30px", width: "40px", height: "40px" }}
              />
              <span  className="mt-2 project-detail-labels" >{item.label}</span>
            </div>
            
          ))}
</>
        )}

        {active1 === "Convenience Amenities" && (
          <>
           {CONVENIENCE_FEATURES.map((item, idx) => (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={item.icon}
                alt="Convenience Amenities"
                style={{ borderRadius: "30px", width: "40px", height: "40px" }}
              />
              <span  className="mt-2 project-detail-labels" >{item.label}</span>
            </div>
             ))}
          </>
        )}
        {active1 === "Other Amenities" && (
          <>
          {OTHER_AMENITIES.map((item, idx) => (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src={item.icon}
                alt="Other Amenities"
                 style={{ borderRadius: "30px", width: "40px", height: "40px" }}
              />
              <span  className="mt-2 project-detail-labels" >{item.label}</span>
            </div>
             ))}
          </>
        )}
</div>
{/* --- Location --- */}
<div className="crm-openlead-location-section1 mt-4">
  <div className="crm-openlead-location-header">
   <span  className="project-overview-label">Location</span>
   
      < img src={projectshare} width={20} height={20} style={{ cursor: "pointer" }} className="crm-openlead-shareicon" />
  </div>

  {/* Google Map */}
  <LoadScript googleMapsApiKey="AIzaSyBeeIWUhRhc2ZW9oKxUugzu8y9JQgFVcvA">
    <GoogleMap
      mapContainerClassName="crm-openlead-map-container"
      center={center}
      zoom={15}
    >
      <Marker position={center} onClick={() => setSelected(center)} />
      {selected && (
        <InfoWindow position={center} onCloseClick={() => setSelected(null)}>
          <div>Gachibowli</div>
        </InfoWindow>
      )}
    </GoogleMap>
  </LoadScript>

  <div className="crm-openlead-location-footer">
    <span>Gachibowli</span>
  </div>
</div>

 
</div>
<div className="mt-4 project-overview-label mb-3" >Downloads</div>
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
      <div >
      <img
        src={projectpdf}
        alt="item1"
        style={{ width: "40px", height: "40px", borderRadius: "8px" }}

      />
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: "16px", fontWeight: "600" }}>Project Brochure</span>
        <span style={{ fontSize: "14px", color: "#555" }}>PDF, 4.5 MB</span>
      </div>
    </div>

    {/* Right side image */}
    <img
      src={projectexport}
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
        <div >
      <img
        src={projectgallery}
        alt="item2"
        style={{ width: "40px", height: "40px", borderRadius: "8px" }}
      />
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: "16px", fontWeight: "600" }}>Gallery Images</span>
        <span style={{ fontSize: "14px", color: "#555" }}> ZIP, 12.8 MB</span>
      </div>
    </div>

    {/* Right side image */}
    <img
      src={projectexport}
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
       <div>
      <img
        src={paymentplan}
        alt="item3"
        style={{ width: "40px", height: "40px", borderRadius: "8px" }}
      />
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: "16px", fontWeight: "600" }}> Payment Plans</span>
        <span style={{ fontSize: "14px", color: "#555" }}>PDF, 2.8 MB</span>
      </div>
    </div>
    <img
      src={projectexport}
      alt="item3-right"
      style={{ width: "50px", height: "50px", borderRadius: "8px" }}
    />
  </div>
</div>
</div>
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
