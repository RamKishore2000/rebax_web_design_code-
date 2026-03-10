// CRMOpenLead.js
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import LeftNav from "../Agent/Common/LeftNav";
import TopNav from "../Agent/Common/TopNav";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/CRMOpenLead.css";

import leadleft from "../assets/lead-left.svg";

import edit from '../assets/edit-2.png'
import close from "../assets/img/close-square.svg";
import frame from '../assets/frame.png'
import frame1 from '../assets/frame2.png'
import del from '../assets/dltt.png'
import { FaStar, FaMapMarkerAlt, FaPen ,FaChevronRight} from "react-icons/fa";
import { FaEllipsisV, FaEdit, FaTrash ,FaTimes,FaPlus,FaImage } from "react-icons/fa";





export default function CRMOpenLead() {
  const { id } = useParams();
  const navigate = useNavigate();
   const [show1, setShow1] = useState(false);
  const [show, setShow] = useState(false);
  const [openIndex, setOpenIndex] = useState(0);
  const [selected, setSelected] = useState("thisYear");
  const [activeTab, setActiveTab] = useState("Leads");
   const [menuOpen, setMenuOpen] = useState(null); // store id of card that has menu open
   const [preview, setPreview] = useState(null);
     const [showModal, setShowModal] = useState(false); // modal open/close
  const [isEditMode, setIsEditMode] = useState(false); // add or edit
  const [achievementTitle, setAchievementTitle] = useState(""); // title
  const [achievementImage, setAchievementImage] = useState(frame); // image preview
  const [selectedFile, setSelectedFile] = useState(null); // raw file

  // ==========================
  // 🔹 OPEN MODAL HANDLER
  // ==========================
  const handleOpenModal = (mode, data = null) => {
    setIsEditMode(mode === "edit");
    setShowModal(true);

    if (mode === "edit" && data) {
      setAchievementTitle(data.title);
      setAchievementImage(data.image);
    } else {
      setAchievementTitle("");
      setAchievementImage(frame); // reset to default
    }
  };

  // ==========================
  // 🔹 FILE UPLOAD HANDLER
  // ==========================
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setAchievementImage(URL.createObjectURL(file));
    }
  };

  // ==========================
  // 🔹 SAVE HANDLER
  // ==========================
  const handleSave = () => {
    const newAchievement = {
      title: achievementTitle,
      image: achievementImage,
    };
    console.log(isEditMode ? "Edited Achievement:" : "New Achievement:", newAchievement);
    setShowModal(false);
  };


  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file)); // generate preview URL
    }
  };

  const toggleInvoice = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };
 const awards = [
    { id: 1, title: "Top Agency 2024", image: frame },
    { id: 2, title: "Top Agency 2024", image: frame1 },
    { id: 3, title: "Top Agency 2024", image: frame },
    { id: 4, title: "Top Agency 2024", image:frame },
    { id: 5, title: "Top Agency 2024", image: frame1},
    { id: 6, title: "Top Agency 2024", image: frame },
  ];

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
/> Achievements</h5>

<div
 onClick={() => setShow1(true)}
      style={{
        background: "black",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        padding: "8px 15px",
        borderRadius: "8px",
        cursor: "pointer",
        width: "77px",
      }}
    >
      <FaPlus size={14} />
      <span style={{ fontSize: "14px", fontWeight: "500" }}>Add </span>
    </div>
              
            </div>
           
        {/* Header */}
        {showModal && (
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
      zIndex: 1000,
    }}
  >
    <div
      style={{
        background: "#fff",
        borderRadius: "12px",
        width: "600px",
        maxWidth: "95%",
        padding: "20px",
        position: "relative",
      }}
    >
      {/* Header */}
      <div
        style={{
          fontWeight: "600",
          marginBottom: "15px",
          fontSize: "15px",
        }}
      >
        {isEditMode ? "Edit Achievement" : "Add Achievement"}
        <button
          onClick={() => setShowModal(false)}
          style={{
            position: "absolute",
            right: "15px",
            top: "15px",
           
            border:"none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            backgroundColor:"#fff"
          }}
        >
          <img
    src={close}
    alt="close"
   
   
  />
        </button>
      </div>

      {/* Title */}
      <div style={{ marginBottom: "15px" }}>
        <label style={{ fontSize: "13px", fontWeight: "500" }}>Title</label>
        <input
          type="text"
          value={achievementTitle}
          onChange={(e) => setAchievementTitle(e.target.value)}
          placeholder="Enter achievement title"
          style={{
            width: "100%",
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "6px",
            marginTop: "6px",
          }}
        />
      </div>

      {/* Image Upload */}
      <div style={{ marginBottom: "20px" }}>
        <label style={{ fontSize: "13px", fontWeight: "500" }}>Image</label>
        <div
          style={{
            border: "2px dashed #ddd",
            borderRadius: "8px",
            width: "100%",
            height: "180px",
            marginTop: "6px",
            position: "relative",
            overflow: "hidden",
            cursor: "pointer",
          }}
        >
          <input
            type="file"
            id="file-upload"
            style={{ display: "none" }}
            onChange={handleImageChange}
          />

          {achievementImage ? (
            <>
              {/* Image */}
              <img
                src={achievementImage}
                alt="Preview"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />

              {/* Overlay */}
              <label
                htmlFor="file-upload"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: "rgba(0,0,0,0.50)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <FaImage size={28} color="#fff" />
              </label>
            </>
          ) : (
            <label
              htmlFor="file-upload"
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                color: "#666",
                cursor: "pointer",
              }}
            >
              <FaImage size={24} style={{ marginBottom: "8px" }} />
              <p style={{ fontSize: "13px", margin: 0 }}>
                Upload project Thumbnail{" "}
                <span style={{ color: "#6f70fa" }}>Choose File</span>
              </p>
            </label>
          )}
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
        <button
          onClick={() => setShowModal(false)}
          style={{
            border: "1px solid #6f70fa",
            background: "transparent",
            color: "#6f70fa",
            fontWeight: "600",
            padding: "8px 18px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          style={{
            background: "linear-gradient(90deg,#6f70fa,#7367f0)",
            border: "none",
            color: "#fff",
            fontWeight: "600",
            padding: "8px 18px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Save
        </button>
      </div>
    </div>
  </div>
)}

        
   {show1 && (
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
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "10px",
              width: "500px",
              maxWidth: "95%",
              padding: "20px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              position: "relative",
            }}
          >
            {/* Header */}
            <div
              style={{
                fontWeight: "600",
                fontSize: "16px",
                marginBottom: "15px",
              }}
            >
              Add Achievement
              <button
                onClick={() => setShow1(false)}
                style={{
                  border: "none",
                  background: "white",
                 
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  position: "absolute",
                  right: "15px",
                  top: "15px",
                }}
              >
               <img
    src={close}
    alt="close"
   
  />
              </button>
            </div>

            {/* Title Input */}
            <div style={{ marginBottom: "15px" }}>
              <label
                style={{
                  fontSize: "14px",
                  fontWeight: "500",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                Title
              </label>
              <input
                type="text"
                placeholder="Enter achievement title"
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ddd",
                }}
              />
            </div>

            {/* Upload Image */}
            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  fontSize: "14px",
                  fontWeight: "500",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                Image
              </label>

              <label
  htmlFor="file-upload"
  style={{
    border: "2px dashed #ddd",
    borderRadius: "8px",
    width: "100%",
    height: "180px",
    textAlign: "center",
    cursor: "pointer",
    color: "#666",
    display: "flex",
    flexDirection: "column",   // ✅ makes them stack vertically
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  }}
>
  {preview ? (
    <img
      src={preview}
      alt="Preview"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  ) : (
    <>
      <FaImage size={24} style={{ marginBottom: "8px" }} />
      <p style={{ fontSize: "13px", margin: "0" }}>
        Upload project Thumbnail{" "}
        <span style={{ color: "#6f70fa" }}>Choose File</span>
      </p>
    </>
  )}
</label>


              <input
                id="file-upload"
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleFileChange}
              />
            </div>

            {/* Buttons */}
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
              }}
            >
              <button
                onClick={() => {
                  setShow1(false);
                  setPreview(null);
                }}
                style={{
                  border: "1px solid #6f70fa",
                  background: "white",
                  color: "#6f70fa",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: "pointer",
                  width:"179px"
                }}
              >
                Cancel
              </button>
              <button
                style={{
                  border: "none",
                  background: "linear-gradient(90deg, #6f70fa, #7367f0)",
                  color: "white",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: "pointer",
                  width:"179px"
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
 <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",

        gap: "20px",
      }}
    >
      {awards.map((award) => (
        <div
          key={award.id}
          style={{
            border: "1px solid #eee",
            borderRadius: "12px",
            overflow: "hidden",
            background: "#F4F4F4",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            position: "relative",
            padding:"10px"
          }}
        >
          {/* Image */}
          <img
            src={award.image}
            alt={award.title}
            style={{ width: "100%", height: "180px", objectFit: "cover",borderRadius:"5px" }}
          />

          {/* Title + ellipsis */}
          <div
            style={{
             
              fontWeight: "600",
              fontSize: "14px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
            className="mt-2"
          >
            {award.title}
           <button
  style={{
    border: "none",
    background: "transparent",
    cursor: "pointer",
    padding: "4px",
  }}
  onClick={() =>
    setMenuOpen(menuOpen === award.id ? null : award.id)
  }
>
  {menuOpen === award.id ? (
    <FaTimes />   // show X icon when menu is open
  ) : (
    <FaEllipsisV />  // show ellipsis when closed
  )}
</button>

          </div>

          {/* Popup Menu */}
          {menuOpen === award.id && (
            <div
              style={{
                position: "absolute",
                right: "10px",
                bottom: "50px",
                background: "#000000",
                border: "1px solid #eee",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                zIndex: 10,
                width: "150px",
              }}
            >
              <div
                style={{
                  padding: "10px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                }}
                onClick={() => handleOpenModal("edit", { title: "Top Agency 2024", image: frame })}
              >
                <img src={edit} width="16px" height="16px"  style={{ filter: "brightness(0) invert(1)" }} /> <span style={{color:"#fff"}}>Edit</span>
              </div>
              <div
                style={{
                  padding: "10px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                  color: "red",
                }}
              >
              <img src={del} width="16px" height="16px" /> <span>Delete</span>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>





            

          
          </div>
        </div>
      </div>
    </div>
  );
}
