import React, { useState } from "react";
import "../assets/styles/AccountSettings.css";
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";
import bluemap from "../assets/img/bluemap.svg";
import clock from "../assets/img/clock.svg";
import leftarrow from "../assets/img/leftarrow.svg";
import { useNavigate } from "react-router-dom";
import builderprofile1 from "../assets/img/builderprofile.svg";
import builderprofile2 from "../assets/img/smallbuilderprofile.svg";

// Modal
import EditProfileModal from "../components/Account Settings/EditProfileModal";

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

  const [membership, setMembership] = useState({
    plan: "Premium Plan",
    status: "Active",
    daysRemaining: "203+30 days",
    progress: 55,
    renewalDate: "June 10, 2025",
  });

  // Modal visibility
  const [showModal, setShowModal] = useState(false);

  // Save handler (updates state from modal)
  const handleSaveProfile = (updatedProfile, updatedAbout) => {
    setProfile(updatedProfile);
    setAbout(updatedAbout);
    setShowModal(false);
  };

  return (
    <div className="d-flex " style={{ background: "#fff" }}>
      <LeftNav />
      <div className="main-content flex-grow-1">
        <TopNav />
       
          <div className="account-settings">
             <div className="p-3">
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
                  <h5 className="profile-name1 mb-1">{profile.name}</h5>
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
                <button
                  className="profile-edit-btn"
                  onClick={() => setShowModal(true)}
                >
                  Edit
                </button>
              </div>

              <div className="about-card mt-4 p-3">
                <h6 className="profile-aboutme mt-2">About Me</h6>
                <p className="profile-abouttext small mb-0">{about}</p>
                <h6 className="profile-membership mt-4">Membership</h6>
                <div className="membership-box p-3 rounded">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="account-membershipplan">
                      {membership.plan}
                    </span>
                    <span className="account-membershipstatus">
                      {membership.status}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mt-4 mb-3">
                    <span className="account-daysremaining">Days Remaining</span>
                    <span className="account-membershipdaysleft">
                      {membership.daysRemaining}
                    </span>
                  </div>

                  <div className="progress my-2" style={{ height: "9px" }}>
                    <div
                      className="progress-bar bg-success"
                      style={{ width: `${membership.progress}%` }}
                    ></div>
                  </div>
                  <div className="account-renewalDate mt-2">
                    Renewal on {membership.renewalDate}
                  </div>
                </div>
                <div className="text-end mb-4">
                  <button className="upgrade-packagebtn mt-4 " onClick={()=>{
                    navigate('/builder-subscription')
                  }}>
                    <span className="upgrade-packagebtntext">
                      {" "}
                      Upgrade Package
                    </span>
                  </button>
                </div>

                <div className="setting-items d-flex justify-content-between align-items-center mt-4 mb-2" onClick={()=>{
                  navigate('/builder-BillingSummary')
                }}>
                  <span className="billing-summarytext"> Billing Summary</span>
                  <span className="text-muted">
                    <img src={leftarrow} alt="back" />
                  </span>
                </div>
              </div>
              <div className="settings-list mt-4">
                <div className="setting-item d-flex justify-content-between align-items-center p-3 mb-4" onClick={()=>{
                  navigate("/builder-manageproject")
                }}>
                  <span className="billing-summarytext">Manage Projects</span>
                  <span className="text-muted">
                    <img src={leftarrow} alt="back" />
                  </span>
                </div>

                <div className="setting-item d-flex justify-content-between align-items-center p-3 mb-4" onClick={()=>{
                  navigate("/builder-personal-information")
                }}>
                  <span className="billing-summarytext">Builder Information</span>
                  <span className="text-muted">
                    <img src={leftarrow} alt="back" />
                  </span>
                </div>

                <div className="setting-item d-flex justify-content-between align-items-center p-3 mb-4" onClick={()=>{
                  navigate("/builder-personal-id")
                }}>
                  <span className="billing-summarytext">Professional IDs</span>
                  <span className="text-muted">
                    <img src={leftarrow} alt="back" />
                  </span>
                </div>

                <div className="setting-item d-flex justify-content-between align-items-center p-3 mb-4" onClick={()=>{
                  navigate("/builder-banking-information")
                }}>
                  <span className="billing-summarytext">Banking Information</span>
                  <span className="text-muted">
                    <img src={leftarrow} alt="back" />
                  </span>
                </div>

                <div className="setting-item d-flex justify-content-between align-items-center p-3 mb-4" onClick={()=>{
                  navigate("/builder-manage-user")
                }}>
                  <span className="billing-summarytext">Manage Users</span>
                  <span className="text-muted">
                    <img src={leftarrow} alt="back" />
                  </span>
                </div>

                <div className="setting-item d-flex justify-content-between align-items-center p-3 mb-4" onClick={()=>{
                  navigate("/builder-Achivements");
                }}>
                  <span className="billing-summarytext">Achievements</span>
                  <span className="text-muted">
                    <img src={leftarrow} alt="back" />
                  </span>
                </div>
                <div className="setting-item d-flex justify-content-between align-items-center p-3 mb-4" onClick={()=>{
                  navigate('/Builder-Partnership')
                }}>
                  <span className="billing-summarytext">Builder Partnership</span>
                  <span className="text-muted">
                    <img src={leftarrow} alt="back" />
                  </span>
                </div>
                

                <div className="setting-item d-flex justify-content-between align-items-center p-3 mb-4" onClick={()=>{
                  navigate('/builder-registration-settings')
                }}>
                  <span className="billing-summarytext">Registration Settings </span>
                  <span className="text-muted">
                    <img src={leftarrow} alt="back" />
                  </span>
                </div>

                <div className="setting-item d-flex justify-content-between align-items-center p-3 mb-4" onClick={()=>{
                  navigate('/builder-Ratings-and-Reviews')
                }}>
                  <span className="billing-summarytext">Ratings & Reviews</span>
                  <span className="text-muted">
                    <img src={leftarrow} alt="back" />
                  </span>
                </div>

                <div className="setting-item d-flex justify-content-between align-items-center p-3 mb-4" onClick={()=>{
                  navigate('/builder-change-password')
                }}>
                  <span className="billing-summarytext">Change Password</span>
                  <span className="text-muted">
                    <img src={leftarrow} alt="back" />
                  </span>
                </div>

                <div className="setting-item d-flex justify-content-between align-items-center p-3 mb-4" onClick={()=>{
                  navigate("/builder-help-support")
                }}>
                  <span className="billing-summarytext">Help & Support</span>
                  <span className="text-muted">
                    <img src={leftarrow} alt="back" />
                  </span>
                </div>
              </div>

              <div className="Log-out  mb-4">
                <button className="logout-btn">
                  <span className="logout-text"> Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <EditProfileModal
        show={showModal}
        onClose={() => setShowModal(false)}
        profile={profile}
        about={about}
        onSave={handleSaveProfile}
      />
    </div>
  );
}
