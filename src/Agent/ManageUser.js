import React, { useState } from "react";
import LeftNav from "../Agent/Common/LeftNav";
import TopNav from "../Agent/Common/TopNav";
import personalleft from "../assets/img/personal-left.svg";
import dummyUser from "../assets/img/builderprofile.svg";
import { useNavigate } from "react-router-dom";
import "../assets/styles/ManageUsers.css";
import blueedit from "../assets/img/blueedit.svg";
import deletes from "../assets/img/delete.svg";
import addcircle from "../assets/img/add-circle.svg";
 
export default function ManageUsers() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("citymanagers");
 
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(null);
 
  const [editIndex, setEditIndex] = useState(null);
  const [newUser, setNewUser] = useState({
    type: "",
    name: "",
    email: "",
    region: "",
    password: "",
  });
 
  // 🔑 Separate users for each tab
  const [cityManagers, setCityManagers] = useState([
    { id: 1, name: "Priya Desai", email: "priya@example.com", region: "Mumbai Region", img: dummyUser },
  ]);
  const [managers, setManagers] = useState([
    { id: 2, name: "Amit Patel", email: "amit@example.com", region: "Delhi Region", img: dummyUser },
  ]);
  const [subUsers, setSubUsers] = useState([
    { id: 3, name: "Vikram Singh", email: "vikram@example.com", region: "Pune Region", img: dummyUser },
  ]);
 
  // Map for button names
  const tabNames = {
    citymanagers: "City Manager",
    managers: "Manager",
    subusers: "Sub User",
  };
 
  // Get active users and setter
  const getActiveUsers = () => {
    if (activeTab === "citymanagers") return [cityManagers, setCityManagers];
    if (activeTab === "managers") return [managers, setManagers];
    return [subUsers, setSubUsers];
  };
 
  // Open modal for Add User
  const handleAddUser = () => {
    setEditIndex(null);
    setNewUser({
      type: tabNames[activeTab],
      name: "",
      email: "",
      region: "",
      password: "",
    });
    setShowModal(true);
  };
 
  // Open modal for Edit User
  const handleEditUser = (index) => {
    const [activeUsers] = getActiveUsers();
    const user = activeUsers[index];
    setEditIndex(index);
    setNewUser({
      type: tabNames[activeTab],
      name: user.name,
      email: user.email,
      region: user.region,
      password: user.password || "",
    });
    setShowModal(true);
  };
 
  // Save new/edited user
  const handleSaveUser = () => {
    const [activeUsers, setActiveUsers] = getActiveUsers();
    if (editIndex !== null) {
      const updatedUsers = [...activeUsers];
      updatedUsers[editIndex] = { ...updatedUsers[editIndex], ...newUser };
      setActiveUsers(updatedUsers);
    } else {
      setActiveUsers([...activeUsers, { id: Date.now(), img: dummyUser, ...newUser }]);
    }
    setShowModal(false);
  };
 
  // Ask confirm delete
  const handleDeleteUser = (index) => {
    setDeleteIndex(index);
    setShowDeleteModal(true);
  };
 
  // Confirm delete
  const confirmDelete = () => {
    const [activeUsers, setActiveUsers] = getActiveUsers();
    if (deleteIndex !== null) {
      const updatedUsers = activeUsers.filter((_, i) => i !== deleteIndex);
      setActiveUsers(updatedUsers);
    }
    setShowDeleteModal(false);
    setDeleteIndex(null);
  };
 
  const [activeUsers] = getActiveUsers();
 
  return (
    <div style={{ background: "#fafbfc", minHeight: "100vh", marginTop:"72px" }}>
      <LeftNav />
      <div className="main-content" style={{ marginLeft: "250px"  }}>
        <TopNav />
        <div className="p-3">
          <div className="container-fluid px-4 py-3">
            <div className="card p-4 manage-users-card">
              {/* Header */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h6 className="personal-head mb-0">
                  <img
                    src={personalleft}
                    className="me-2"
                    width={28}
                    height={28}
                    alt="back"
                    style={{ cursor: "pointer" }}
                    onClick={() => navigate(-1)}
                  />
                  Manage Users
                </h6>
              </div>
 
              {/* Tabs */}
              <div className="manage-tabs mb-3">
                {["City Managers", "Managers", "Sub Users"].map((tab) => {
                  const key = tab.replace(" ", "").toLowerCase();
                  return (
                    <div
                      key={key}
                      className={`manage-tab ${activeTab === key ? "active" : ""}`}
                      onClick={() => setActiveTab(key)}
                    >
                      {tab}
                    </div>
                  );
                })}
              </div>
 
              {/* Add user link */}
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div
                  className="add-user-link d-flex align-items-center"
                  onClick={handleAddUser}
                  style={{ cursor: "pointer" }}
                >
                  <img src={addcircle} alt="circle" width={20} height={20} className="me-2" />
                  Add {tabNames[activeTab]}
                </div>
              </div>
 
              {/* User list */}
              {activeUsers.map((user, index) => (
                <div key={user.id} className="user-item">
                  <div className="user-info">
                    <img src={user.img} alt={user.name} width={45} height={45} />
                    <div>
                      <div className="user-name">{user.name}</div>
                      <div className="user-region mt-2">{user.region}</div>
                    </div>
                  </div>
                  <div className="d-flex gap-3">
                    <button className="user-btn-edit" onClick={() => handleEditUser(index)}>
                      <span className="user-btn-edittext">
                        <img src={blueedit} alt="edit" width={15} height={15} className="me-2" />
                        Edit
                      </span>
                    </button>
                    <button className="user-btn-delete" onClick={() => handleDeleteUser(index)}>
                      <span className="user-btn-deletetext">
                        <img src={deletes} alt="delete" width={15} height={15} className="me-2" />
                        Delete
                      </span>
                    </button>
                  </div>
                </div>
              ))}
 
              {/* Add/Edit Modal */}
              {showModal && (
                <div className="modal-overlay">
                  <div className="modal-content mb-4">
                    <div className="modal-header d-flex justify-content-between align-items-center mb-3">
                      <h6 className="mb-0">{editIndex !== null ? "Edit User" : "Add User"}</h6>
                      <button className="btn-close" onClick={() => setShowModal(false)}>
                        ×
                      </button>
                    </div>
 
                    <div className="mb-3">
                      <label className="form-label typeofuser">Type of User</label>
                      <input type="text" className="form-control typeofuserinput" value={newUser.type} readOnly />
                    </div>
 
                    <div className="mb-3">
                      <label className="form-label typeofuser">Name</label>
                      <input
                        type="text"
                        className="form-control typeofuserinput"
                        value={newUser.name}
                        onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                      />
                    </div>
 
                    <div className="mb-3">
                      <label className="form-label  typeofuser">Email</label>
                      <input
                        type="email"
                        className="form-control typeofuserinput"
                        value={newUser.email}
                        onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                      />
                    </div>
 
                    <div className="mb-3">
                      <label className="form-label  typeofuser">Region</label>
                      <input
                        type="text"
                        className="form-control typeofuserinput"
                        value={newUser.region}
                        onChange={(e) => setNewUser({ ...newUser, region: e.target.value })}
                      />
                    </div>
 
                    <div className="mb-3">
                      <label className="form-label typeofuser">Password</label>
                      <input
                        type="password"
                        className="form-control typeofuserinput"
                        value={newUser.password}
                        onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                      />
                    </div>
 
                    <div className="text-end ">
                      <button className="save-btn-manage px-4" onClick={handleSaveUser}>
                        <span className="save-btn-managertext">Save</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
 
              {/* Delete Confirm Modal */}
              {showDeleteModal && (
                <div className="modal-overlay">
                  <div className="modal-content">
                    <div className="modal-header d-flex justify-content-between align-items-center mb-3">
                      <h6 className="mb-0">Confirm Delete</h6>
                      <button className="btn-close" onClick={() => setShowDeleteModal(false)}>
                        ×
                      </button>
                    </div>
                    <p>Are you sure you want to delete this user?</p>
                    <div className="d-flex justify-content-end gap-2">
                      <button className="btn btn-secondary" onClick={() => setShowDeleteModal(false)}>
                        Cancel
                      </button>
                      <button className="btn btn-danger" onClick={confirmDelete}>
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}