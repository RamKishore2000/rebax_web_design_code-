import React, { useState } from "react";
import LeftNav from "../Agency/Common/AgencyLeftNav";
import TopNav from "../Agency/Common/AgencyTopNav";
import personalleft from "../assets/img/personal-left.svg";
import dummyUser from "../assets/img/builderprofile.svg";
import { useNavigate } from "react-router-dom";
import "../assets/styles/ManageUsers.css";
import { Modal, Form } from "react-bootstrap";
import close from "../assets/img/close-square.svg";
import "../assets/styles/customModal.css"; // ✅ same modal CSS
import addcircle from "../assets/img/add-circle.svg";
import blueedit from "../assets/img/blueedit.svg";
import deletes from "../assets/img/delete.svg";

export default function ManageUsers() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("citymanagers");

  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(null);

  const [editIndex, setEditIndex] = useState(null);
  const [showManagerDropdown, setShowManagerDropdown] = useState(false);
  const [showSubUserDropdown, setShowSubUserDropdown] = useState(false);

  const [newUser, setNewUser] = useState({
    type: "",
    name: "",
    email: "",
    region: "",
    password: "",
    managers: [],
    subUsers: [],
  });

  const [cityManagers, setCityManagers] = useState([
    { id: 1, name: "Priya Desai", email: "priya@example.com", region: "Mumbai Region", img: dummyUser },
  ]);
  const [managers, setManagers] = useState([
    { id: 2, name: "Amit Patel", email: "amit@example.com", region: "Delhi Region", img: dummyUser },
  ]);
  const [subUsers, setSubUsers] = useState([
    { id: 3, name: "Vikram Singh", email: "vikram@example.com", region: "Pune Region", img: dummyUser },
  ]);

  const tabNames = {
    citymanagers: "City Manager",
    managers: "Manager",
    subusers: "Sub User",
  };

  const getActiveUsers = () => {
    if (activeTab === "citymanagers") return [cityManagers, setCityManagers];
    if (activeTab === "managers") return [managers, setManagers];
    return [subUsers, setSubUsers];
  };

  const handleAddUser = () => {
    setEditIndex(null);
    setNewUser({
      type: tabNames[activeTab],
      name: "",
      email: "",
      region: "",
      password: "",
      managers: [],
      subUsers: [],
    });
    setShowModal(true);
  };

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
      managers: user.managers || [],
      subUsers: user.subUsers || [],
    });
    setShowModal(true);
  };

  const handleSaveUser = () => {
    const [activeUsers, setActiveUsers] = getActiveUsers();
    if (editIndex !== null) {
      const updated = [...activeUsers];
      updated[editIndex] = { ...updated[editIndex], ...newUser };
      setActiveUsers(updated);
    } else {
      setActiveUsers([...activeUsers, { id: Date.now(), img: dummyUser, ...newUser }]);
    }
    setShowModal(false);
  };

  const handleDeleteUser = (index) => {
    setDeleteIndex(index);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    const [activeUsers, setActiveUsers] = getActiveUsers();
    if (deleteIndex !== null) {
      const updated = activeUsers.filter((_, i) => i !== deleteIndex);
      setActiveUsers(updated);
    }
    setShowDeleteModal(false);
    setDeleteIndex(null);
  };

  const [activeUsers] = getActiveUsers();

  return (
    <div className="d-flex" style={{ background: "#fafbfc", minHeight: "100vh" }}>
      <LeftNav />
      <div className="main-content" style={{ marginLeft: "250px"  }}>
        <TopNav />
        <div className="p-4"style={{marginTop:"72px"}}>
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

            {/* Add Button */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div
                className="add-user-link d-flex align-items-center"
                onClick={handleAddUser}
                style={{ cursor: "pointer" }}
              >
                <img src={addcircle} alt="circle" width={20} height={20} className="me-2" />
                Add {tabNames[activeTab]}
              </div>

              <div>
                {activeTab === "citymanagers" && (
                  <span className="total-userstext" style={{ color: "red" }}>
                    No cityManagers Remaining
                  </span>
                )}
                {activeTab === "managers" && (
                  <span className="total-userstext" style={{ color: "red" }}>
                    3 Managers Remaining
                  </span>
                )}
                {activeTab === "subusers" && (
                  <span className="total-userstext" style={{ color: "red" }}>
                    2 Subusers Remaining
                  </span>
                )}
              </div>
            </div>

            {/* User List */}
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

            {/* ✅ Add/Edit Modal - Same style as CRMAddLead */}
            <Modal show={showModal} onHide={() => setShowModal(false)} centered dialogClassName="custom-addlead-modal">
              <div className="custom-modal-wrapper">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h5 className="m-0 fw-semibold">{editIndex !== null ? "Edit User" : "Add User"}</h5>
                  <button className="btn-custom-close" onClick={() => setShowModal(false)}>
                    <img src={close} alt="Close" />
                  </button>
                </div>

                <Form>
                  <Form.Group className="mb-3">
                    <Form.Label className="filter-label">Type of User</Form.Label>
                    <Form.Control type="text" readOnly value={newUser.type} className="addlead-input" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="filter-label">Name</Form.Label>
                    <Form.Control
                      type="text"
                      value={newUser.name}
                      onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                      className="addlead-input"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="filter-label">Email</Form.Label>
                    <Form.Control
                      type="email"
                      value={newUser.email}
                      onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                      className="addlead-input"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="filter-label">Region</Form.Label>
                    <Form.Control
                      type="text"
                      value={newUser.region}
                      onChange={(e) => setNewUser({ ...newUser, region: e.target.value })}
                      className="addlead-input"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="filter-label">Password</Form.Label>
                    <Form.Control
                      type="password"
                      value={newUser.password}
                      onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                      className="addlead-input"
                    />
                  </Form.Group>

                  {/* ✅ City Manager Dropdown */}
                  {activeTab === "citymanagers" && (
                    <Form.Group className="mb-3 position-relative">
                      <Form.Label className="filter-label">Managers</Form.Label>
                      <div
                        className="addlead-input border"
                        style={{ cursor: "pointer"}}
                        onClick={() => setShowManagerDropdown((prev) => !prev)}
                      >
                        {newUser.managers?.length > 0 ? newUser.managers.join(", ") : "Select Managers"}
                      </div>

                      {showManagerDropdown && (
                        <div className="dropdown-list">
                          {(() => {
                            const allManagers = ["Manager 1", "Manager 2", "Manager 3"];
                            const isAllSelected = newUser.managers?.length === allManagers.length;

                           return (
  <>
    <label className="dropdown-item fw-semibold mt-2 d-flex justify-content-between align-items-center">
      <span className="mt-2">Select All</span>
      <input className="mt-2"
      style={{width:"20px" ,height:"20px"}}
        type="checkbox"
        checked={isAllSelected}
        onChange={(e) => {
          setNewUser({
            ...newUser,
            managers: e.target.checked ? allManagers : [],
          });
        }}
      />
    </label>

    {allManagers.map((m, i) => (
      <label key={i} className="dropdown-item d-flex justify-content-between align-items-center">
        <span>{m}</span>
        <input
        style={{width:"20px" ,height:"20px"}}
          type="checkbox"
          checked={newUser.managers?.includes(m)}
          onChange={(e) => {
            const selected = newUser.managers || [];
            setNewUser({
              ...newUser,
              managers: e.target.checked
                ? [...selected, m]
                : selected.filter((s) => s !== m),
            });
          }}
        />
      </label>
    ))}
  </>
);

                          })()}
                        </div>
                      )}
                    </Form.Group>
                  )}

                  {/* ✅ Manager Dropdown */}
                  {activeTab === "managers" && (
                    <Form.Group className="mb-3 position-relative">
                      <Form.Label className="filter-label">Sub Users</Form.Label>
                      <div
                        className="addlead-input border"
                        style={{ cursor: "pointer", background: "#fff" }}
                        onClick={() => setShowSubUserDropdown((prev) => !prev)}
                      >
                        {newUser.subUsers?.length > 0 ? newUser.subUsers.join(", ") : "Select Sub Users"}
                      </div>

                      {showSubUserDropdown && (
                        <div className="dropdown-list">
                          {(() => {
                            const allOptions = ["SubUser 1", "SubUser 2", "SubUser 3"];
                            const isAllSelected = newUser.subUsers?.length === allOptions.length;

                            return (
  <>
  <div className="px-3">
    <label className="dropdown-item fw-semibold  d-flex justify-content-between align-items-center">
      <span className="mt-2">Select All</span>
      <input className="mt-2"
      style={{width:"20px" ,height:"20px"}}
        type="checkbox"
        checked={isAllSelected}
        onChange={(e) => {
          setNewUser({
            ...newUser,
            subUsers: e.target.checked ? allOptions : [],
          });
        }}
      />
    </label>

    {allOptions.map((sub, i) => (
      <label
        key={i}
        className="dropdown-item d-flex justify-content-between align-items-center"
      >
        <span>{sub}</span>
        <input
          type="checkbox"
          style={{width:"20px" ,height:"20px"}}
          checked={newUser.subUsers?.includes(sub)}
          onChange={(e) => {
            const selected = newUser.subUsers || [];
            setNewUser({
              ...newUser,
              subUsers: e.target.checked
                ? [...selected, sub]
                : selected.filter((s) => s !== sub),
            });
          }}
        />
      </label>
    ))}
    </div>
  </>
);

                          })()}
                        </div>
                      )}
                    </Form.Group>
                  )}

                  {/* Save button same style as ADD in CRMAddLead */}
                  <div className="d-flex justify-content-end">
                    <button className="btn-apply2" onClick={handleSaveUser}>
                      SAVE
                    </button>
                  </div>
                </Form>
              </div>
            </Modal>

            {/* Delete Confirm Modal */}
           {showDeleteModal && (
  <div className="modal-backdrop1">
    <div className="modal-box">
      <h3 className="delete-lead-label">Confirm Delete</h3>
      <p className="delete-label-text mt-3 mb-3">
        Are you sure you want to delete this user?<br />
        Once deleted, all associated data will be permanently lost.
      </p>
      <div className="modal-actions">
        <button
          className="modal-cancel"
          onClick={() => setShowDeleteModal(false)}
        >
          <span className="modal-cancel-text">Cancel</span>
        </button>
        <button
          className="modal-delete"
          onClick={confirmDelete}
        >
          <span className="modal-delete-text">Delete</span>
        </button>
      </div>
    </div>
  </div>
)}

          </div>
        </div>
      </div>
    </div>
  );
}
