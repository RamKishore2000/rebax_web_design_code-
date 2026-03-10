import React, { useState } from "react";
import "../../assets/styles/EditProfileModal.css";
import imageplus2 from "../../assets/img/imageplus2.svg";
import close from "../../assets/img/close-square.svg";
export default function EditProfileModal({
  show,
  onClose,
  profile,
  about,
  onSave,
}) {
  const [formProfile, setFormProfile] = useState(profile);
  const [formAbout, setFormAbout] = useState(about);

  if (!show) return null;

  const handleSave = () => {
    onSave(formProfile, formAbout);
  };

  const handleImageUpload = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setFormProfile({ ...formProfile, [type]: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="modal-overlay" >
      <div className="modal-dialog-custom" style={{marginTop:"25%"}}>
        <div className="modal-header-custom">
          <h5>Edit Profile</h5>
          <button className="btn-custom-close border-0 bg-transparent mt-1" onClick={onClose}>
    <img src={close} alt="Close" style={{ width: "25px", height: "25px" }} />
  </button>
        </div>
   


        {/* Banner + Profile */}
        <div className="profile-banner-container px-4">
          {/* Banner */}
         {/* Banner */}
<label htmlFor="bannerUpload" className="profile-banner1 upload-container">
  {formProfile.bannerImg && (
    <img
      src={formProfile.bannerImg}
      alt="banner"
      className="banner-img1"
    />
  )}
  <div className="overlay-icon">
    <img src={imageplus2} alt="Upload Banner" />
  </div>
  <input
    type="file"
    id="bannerUpload"
    accept="image/*"
    style={{ display: "none" }}
    onChange={(e) => handleImageUpload(e, "bannerImg")}
  />
</label>

{/* Profile */}
<label htmlFor="profileUpload" className="profile-logo1 upload-container">
  {formProfile.profileImg && (
    <img src={formProfile.profileImg} alt="profile" />
  )}
  <div className="overlay-icon">
    <img src={imageplus2} alt="Upload Profile" />
  </div>
  <input
    type="file"
    id="profileUpload"
    accept="image/*"
    style={{ display: "none" }}
    onChange={(e) => handleImageUpload(e, "profileImg")}
  />
</label>

        </div>

        {/* Body */}
        <div className="modal-body-custom">
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              value={formProfile.name}
              onChange={(e) =>
                setFormProfile({ ...formProfile, name: e.target.value })
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Experience</label>
            <input
              type="text"
              className="form-control"
              value={formProfile.experience}
              onChange={(e) =>
                setFormProfile({ ...formProfile, experience: e.target.value })
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Builder ID</label>
            <input
              type="text"
              className="form-control"
              value={formProfile.id}
              onChange={(e) =>
                setFormProfile({ ...formProfile, id: e.target.value })
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">About</label>
            <textarea
              className="form-control"
              rows="4"
              value={formAbout}
              onChange={(e) => setFormAbout(e.target.value)}
            ></textarea>
          </div>

          <div className="text-end">
            <button className="editsave-btn" onClick={handleSave}>
             <span className="editsave-btntext" >Save</span> 
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
