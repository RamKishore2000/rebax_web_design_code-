import React, { useState,useEffect } from "react";
import LeftNav from "../Agency/Common/AgencyLeftNav";
import TopNav from "../Agency/Common/AgencyTopNav";
import "../assets/styles/PersonalIDs.css";
import pencil from "../assets/img/pencil.svg";
import personalleft from "../assets/img/personal-left.svg";
import { useNavigate } from "react-router-dom"
 
export default function PersonalIDs() {
    const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    refraId: "MH/A/12345/2020",
    aadhaar: "XXXX XXXX 4567",
    pan: "ABCDE1234F",
    gst: "27AADCB2230M1ZT",
    tan: "MUMB12345A",
  });
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  useEffect(() => {
  window.scrollTo(0, 0);
}, []);

 
  return (
    <div style={{ background: "#fafbfc", minHeight: "100vh", marginTop:"72px" }}>
      <LeftNav />
      <div className="main-content" style={{ marginLeft: "250px"  }}>
        <TopNav />
        <div className="p-4">
          <div className="">
            <div className="card p-4 personal-ids-card">
              {/* Header */}
              {/* Header */}
<div className="d-flex justify-content-between align-items-center mb-4">
  <h6 className="personal-head mb-0"><img src={personalleft} style={{cursor:"pointer"}} className="me-2" width={28} height={28} onClick={()=>{
    navigate(-1)
  }}/>Personal IDs</h6>
 
  {!isEditing ? (
    // Show edit button only if not editing
    <button
      className="border-0"
      style={{ background: "none" }}
      onClick={() => setIsEditing(true)}
    >
      <img src={pencil} width={20} height={20} alt="edit" />
    </button>
  ) : (
    // Show save button only if editing
  <></>
  )}
</div>
 
 
              {/* Form */}
              <div className="form-group mb-3">
                <label className="form-label personal-label mb-2">REFRA IDs</label>
                <input
                  type="text"
                  name="refraId"
                  className="form-control personal-input"
                  value={formData.refraId}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
 
              <div className="form-group mb-3">
                <label className="form-label personal-label">Aadhaar</label>
                <input
                  type="text"
                  name="aadhaar"
                  className="form-control personal-input"
                  value={formData.aadhaar}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
 
              <div className="form-group mb-3">
                <label className="form-label personal-label">PAN</label>
                <input
                  type="text"
                  name="pan"
                  className="form-control personal-input"
                  value={formData.pan}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
 
              <div className="form-group mb-3">
                <label className="form-label personal-label">GST</label>
                <input
                  type="text"
                  name="gst"
                  className="form-control personal-input"
                  value={formData.gst}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
 
              <div className="form-group mb-3">
                <label className="form-label personal-label">TAN</label>
                <input
                  type="text"
                  name="tan"
                  className="form-control personal-input"
                  value={formData.tan}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
 
              {isEditing && (
  <div className="d-flex justify-content-end">
    <button
      className="personal-uspbtn d-flex justify-content-center align-items-center px-4"
      onClick={() => setIsEditing(false)}
      style={{ minWidth: "120px" }} // keeps button width consistent
    >
      <span className="personal-uspbtntext">Save</span>
    </button>
  </div>
)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}