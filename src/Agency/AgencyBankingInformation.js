import React, { useState,useEffect} from "react";
import LeftNav from "../Agency/Common/AgencyLeftNav";
import TopNav from "../Agency/Common/AgencyTopNav";
import "../assets/styles/PersonalIDs.css";
import pencil from "../assets/img/pencil.svg";
import personalleft from "../assets/img/personal-left.svg";
import { useNavigate } from "react-router-dom";
 
export default function BankingInformation() {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
 
  // Dummy data (replace later with API)
  const [formData, setFormData] = useState({
    bankName: "HDFC Bank",
    accountHolder: "Rajesh Sharma",
    accountNumber: "XXXX XXXX XXXX 5678",
    branch: "Vashi",
    ifsc: "HDFC0001234",
  });
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  useEffect(() => {
  window.scrollTo(0, 0);
}, []);

 
  return (
    <div  style={{ background: "#fafbfc", minHeight: "100vh", marginTop:"72px" }}>
      <LeftNav />
      <div className="main-content" style={{ marginLeft: "250px"  }}>
        <TopNav />
        <div className="p-4">
          <div className="">
            <div className="card p-4 personal-ids-card">
              {/* Header */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h6 className="personal-head mb-0">
                  <img
                    src={personalleft}
                    style={{ cursor: "pointer" }}
                    className="me-2"
                    width={28}
                    height={28}
                    onClick={() => navigate(-1)}
                    alt="back"
                  />
                  Banking Information
                </h6>
 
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
                  <></>
                )}
              </div>
 
              {/* Form */}
              <div className="form-group mb-3">
                <label className="form-label personal-label">Bank Name</label>
                <input
                  type="text"
                  name="bankName"
                  className="form-control personal-input"
                  value={formData.bankName}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
 
              <div className="form-group mb-3">
                <label className="form-label personal-label">Name in Bank Account</label>
                <input
                  type="text"
                  name="accountHolder"
                  className="form-control personal-input"
                  value={formData.accountHolder}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
 
              <div className="form-group mb-3">
                <label className="form-label personal-label">Bank Account Number</label>
                <input
                  type="text"
                  name="accountNumber"
                  className="form-control personal-input"
                  value={formData.accountNumber}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
 
              <div className="form-group mb-3">
                <label className="form-label personal-label">Bank Branch</label>
                <input
                  type="text"
                  name="branch"
                  className="form-control personal-input"
                  value={formData.branch}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
 
              <div className="form-group mb-3">
                <label className="form-label personal-label">IFSC Code</label>
                <input
                  type="text"
                  name="ifsc"
                  className="form-control personal-input"
                  value={formData.ifsc}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
 
              {/* Save button shows only in edit mode */}
              {isEditing && (
                <div className="d-flex justify-content-end">
                  <button
                    className="personal-uspbtn d-flex justify-content-center align-items-center px-4"
                    onClick={() => setIsEditing(false)}
                    style={{ minWidth: "120px" }}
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
 