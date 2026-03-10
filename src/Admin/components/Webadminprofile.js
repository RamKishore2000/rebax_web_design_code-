import React from "react";
import { useNavigate } from "react-router-dom";
import "../assets/styles/Webadminprofile.css";
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";
import arrowleftt from "../assets/img/arrowleftt.svg";

export default function Webadminprofile() {
  const navigate = useNavigate();

  const menuItems = [
    { title: "Billing Summary & Invoices", path: "/Adminbillingsummary" },
    { title: "Manage Users", path: "/Webadminmanageuser" },
    { title: "Manage Subscriptions", path: "/Adminwebsubscriptionmonthly" },
    { title: "Change Password", path: "/AdminChangePassword" },
    { title: "Help & Support Settings", path: "/AdminHelpSupport" },
  ];

  const handleLogout = () => {
    // Add logout logic here
    console.log("Logout clicked");
    navigate("/login");
  };

  return (
    <div className="d-flex">
      <LeftNav />
      <div className="main-content flex-grow-1">
        <TopNav />
        <div className="p-4">
          <div style={{border:"1px solid #D6D6D6A3",borderRadius:"10px"}} className="p-4">
            {/* Header */}
            <div className="profile-header">
              <button className="profile-back-btn" onClick={() => navigate(-1)}>
                <img src={arrowleftt}></img>
              </button>
              <h1 className="profile-title">Account Settings</h1>
            </div>

            {/* Settings Card */}
            <div className="profile-settings-card">
              {/* Menu Items */}
              {menuItems.map((item, index) => (
                <div
                  key={index}
                  className="profile-menu-item"
                  onClick={() => navigate(item.path)}
                >
                  <span className="profile-menu-text">{item.title}</span>
                  <span className="profile-menu-arrow">&#8250;</span>
                </div>
              ))}

              {/* Logout Button */}
              <button className="profile-logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
