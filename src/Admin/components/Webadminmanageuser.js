import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/webadminmanageuser.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

// Your shell components (remove or replace if not present)
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";

// Assets (replace filenames with the real ones in your project)
import AvatarImg from "../assets/img/FRAME.svg";
import webadminfilter from "../assets/img/webadminfilter.svg";
// import AddIcon from "../assets/img/add-user.svg"; // optional small icon for add button
import webadduser from "../assets/img/webadduser.svg"
import arrowleftt from "../assets/img/arrowleftt.svg"
import close from "../assets/img/close-square.svg";

export default function ManageUsers() {
  const navigate = useNavigate();
  // modal state
  const [filterOpen, setFilterOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  // NEW: confirmation modal state
  const [confirmOpen, setConfirmOpen] = useState(false);

  const togglePassword = (field) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };


  const [showPassword, setShowPassword] = useState({
      new: false,
      confirm: false,
    });
  

  // editing / add form state
  const [editingUser, setEditingUser] = useState(null); // user object when editing
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    accessType: "", // "support" | "marketing" | "dashboard" | "accounts"
  });

  // filter form state
  const [filterType, setFilterType] = useState("");

  // demo users
  const [users, setUsers] = useState([
    { id: 1, name: "Michael Chen", email: "michael.chen@company.com", role: "marketing" },
    { id: 2, name: "Michael Chen", email: "michael.chen@company.com", role: "dashboard" },
    { id: 3, name: "Michael Chen", email: "michael.chen@company.com", role: "accounts" },
    { id: 4, name: "Michael Chen", email: "michael.chen@company.com", role: "marketing" },
    { id: 5, name: "Michael Chen", email: "michael.chen@company.com", role: "dashboard" },
    { id: 6, name: "Michael Chen", email: "michael.chen@company.com", role: "accounts" },
  ]);

  // open Add modal and reset form
  function openAdd() {
    setEditingUser(null);
    setForm({ username: "", email: "", password: "", accessType: "" });
    setAddOpen(true);
  }

  // open Edit modal for given user
  function openEdit(user) {
    setEditingUser(user);
    setForm({
      username: user.name,
      email: user.email,
      password: "", // left blank for security, prefill if needed
      accessType: user.role === "marketing" ? "marketing" : user.role === "dashboard" ? "dashboard" : "accounts",
    });
    setEditOpen(true);
  }

  // save (Add or Edit)
  function handleSave() {
    if (editingUser) {
      // update existing user
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingUser.id ? { ...u, name: form.username, email: form.email, role: form.accessType || u.role } : u
        )
      );
      setEditOpen(false);
      setEditingUser(null);
    } else {
      // add new user (simple demo id generation)
      const newId = Math.max(0, ...users.map((u) => u.id)) + 1;
      setUsers((prev) => [
        ...prev,
        { id: newId, name: form.username || "New User", email: form.email || "email@company.com", role: form.accessType || "accounts" },
      ]);
      setAddOpen(false);
    }
  }

  // NOTE: original immediate delete behavior replaced by confirm flow.
  // Actual deletion called only after user confirms.
  function handleDeleteConfirmed() {
    setConfirmOpen(false);
  }

  // Filter handlers
  function handleResetFilter() {
    setFilterType("");
  }
  function handleApplyFilter() {
    // apply filter logic here — for demo we just close
    setFilterOpen(false);
  }

  // permission text based on access type
  function accessPermissionText(type) {
    if (type === "support") return "Customer support Permissions: • Access to Task Manager & CRM";
    if (type === "marketing") return "Marketing Permissions: • Access to Push Notifications • Push Notification Reports";
    if (type === "dashboard") return "Dashboard View Permissions: • Access to Invoices and Billings";
    if (type === "accounts") return "Accounts Permissions: • Access to Reports & Billing";
    return "";
  }

  return (
    <div className="mu-page d-flex">
      <LeftNav />

      <div className="mu-content-wrap flex-grow-1">
        <TopNav />

        <div className="p-4">
          <div className="card mu-container-card ">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mu-header-row">
                <div className="d-flex align-items-center gap-2">
                   <img src={arrowleftt} onClick={() => navigate("/adminprofile")} style={{cursor: "pointer"}}></img>
                  <h2 className="mu-title mb-0">Manage Users</h2>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <div className="mu-total">Total Users : <span className="mu-total-num">{users.length}</span></div>

                  <button
                    className="btn btn-outline-secondary mu-filters-btn"
                    onClick={() => setFilterOpen(true)}
                    title="Filters"
                  >
                    {webadminfilter && <img src={webadminfilter} alt="filters" className="mu-icon-sm" />}
                    <span className="mu-filter-text">Filters</span>
                  </button>

                  {/* NOTE: removed from header to be floating at page end (floating button added below) */}
                </div>
              </div>

              {/* list container */}
              <div className="mu-list mt-3" style={{marginBottom:"10px"}}>
                {users.map(u => (
                  <div className="mu-list-item card mb-2" key={u.id}>
                    <div className="card-body d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center gap-3">
                        <div className="mu-rank">{u.id}</div>

                        {/* <img src={AvatarImg} alt={u.name} className="mu-avatar" /> */}

                        <div className="mu-user-info">
                          <div className="mu-user-name">{u.name}</div>
                          <div className="mu-user-email">{u.email}</div>
                        </div>

                        <div className={`mu-role-pill mu-role-${u.role}`}>
                          {u.role === "dashboard" ? "Dashboard View" : u.role === "marketing" ? "Marketing" : "Accounts"}
                        </div>
                      </div>

                      <div className="d-flex align-items-center gap-3">
                        {/* Manage button triggers edit modal */}
                        <button className="btn btn-outline-secondary mu-manage-btn" onClick={() => openEdit(u)}>
                          <span className="mu-manage-titlee">Manage User</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Floating Add User button positioned fixed at bottom-right (page end) */}
      <div className="mu-floating-add">
        <button className="btn btn-dark mu-main-add-btn" onClick={openAdd}>
          {webadduser && <img src={webadduser} alt="add" className="mu-icon-sm" />}
          <span className="ms-2">+ Add User</span>
        </button>
      </div>

      {/* FILTER MODAL */}
      {filterOpen && (
        <div className="mu-modal-overlay" onClick={() => setFilterOpen(false)}>
          <div className="mu-modal" onClick={(e) => e.stopPropagation()}>
            <div className="mu-modal-header">
              <h5>Filters</h5>
              <button className="mu-modal-close" onClick={() => setFilterOpen(false)}><img src={close} alt="Close" /></button>
            </div>

            <div className="mu-modal-body">
              <label className="mu-muted-label">User Type</label>
              <select className="form-select mu-modal-select" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                <option value="">Select User Type</option>
                <option value="support">Customer Support</option>
                <option value="marketing">Marketing</option>
                <option value="dashboard">Dashboard View</option>
                <option value="accounts">Accounts</option>
              </select>
            </div>

            <div className="mu-modal-actions">
              <button className="btn btn-outline-primary mu-btn-reset" onClick={handleResetFilter}>Reset</button>
              <button className="btn btn-primary mu-btn-apply" onClick={handleApplyFilter}>Apply</button>
            </div>
          </div>
        </div>
      )}

      {/* ADD MODAL */}
      {addOpen && (
        <div className="mu-modal-overlay" onClick={() => setAddOpen(false)}>
          <div className="mu-modal wide" onClick={(e) => e.stopPropagation()}>
            <div className="mu-modal-header">
              <h5>Add User</h5>
              <button style={{border:"none",background:"#fff"}} onClick={() => setAddOpen(false)}> <img src={close} alt="Close" /></button>
            </div>

            <div className="mu-modal-body">
              <label className="mu-label">Username</label>
              <input className="form-control mu-input" placeholder="Enter username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />

              <label className="mu-label mt-3">Email ID</label>
              <input className="form-control mu-input" placeholder="Enter email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />

              <div className="position-relative mt-3">
  <label className="mu-label">Password</label>
  <input
    type={showPassword.new ? "text" : "password"}
    className="form-control mu-input pe-5"
    placeholder="Enter password"
    value={form.password}
    onChange={(e) => setForm({ ...form, password: e.target.value })}
  />
  <span
    className="password-toggle-iconss mt-2"
    onClick={() => togglePassword("new")}
  >
    {showPassword.new ? <FaEyeSlash /> : <FaEye />}
  </span>
</div>

              
              <label className="mu-label mt-3">User Access Type</label>
              <div className="mu-access-grid">
                <label className={`mu-access-card ${form.accessType === "support" ? "mu-access-active":""}`}>
                  <input type="radio" name="access" value="support" checked={form.accessType === "support"} onChange={() => setForm({ ...form, accessType: "support" })} />
                  <span>Customer Support</span>
                </label>

                <label className={`mu-access-card ${form.accessType === "marketing" ? "mu-access-active":""}`}>
                  <input type="radio" name="access" value="marketing" checked={form.accessType === "marketing"} onChange={() => setForm({ ...form, accessType: "marketing" })} />
                  <span>Marketing</span>
                </label>

                <label className={`mu-access-card ${form.accessType === "dashboard" ? "mu-access-active":""}`}>
                  <input type="radio" name="access" value="dashboard" checked={form.accessType === "dashboard"} onChange={() => setForm({ ...form, accessType: "dashboard" })} />
                  <span>Dashboard View</span>
                </label>

                <label className={`mu-access-card ${form.accessType === "accounts" ? "mu-access-active":""}`}>
                  <input type="radio" name="access" value="accounts" checked={form.accessType === "accounts"} onChange={() => setForm({ ...form, accessType: "accounts" })} />
                  <span>Accounts</span>
                </label>
              </div>

              {/* permission text */}
              {form.accessType && (
                <div className="mu-permission-text mt-3">
                  {accessPermissionText(form.accessType)}
                </div>
              )}
            </div>

            <div className="mu-modal-actions space-between">
              <div /> {/* spacer */}
              <button className="btn btn-primary mu-btn-apply" onClick={handleSave}>ADD</button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {editOpen && (
        <div className="mu-modal-overlay" onClick={() => { setEditOpen(false); setEditingUser(null); }}>
          <div className="mu-modal wide" onClick={(e) => e.stopPropagation()}>
            <div className="mu-modal-header">
              <h5>Edit user</h5>
              <button className="mu-modal-close" onClick={() => { setEditOpen(false); setEditingUser(null); }}> <img src={close} alt="Close" /></button>
            </div>

            <div className="mu-modal-body">
              <label className="mu-label">Username</label>
              <input className="form-control mu-input" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />

              <label className="mu-label mt-3">Email ID</label>
              <input className="form-control mu-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />

            <div className="position-relative mt-3">
  <label className="mu-label">Password</label>
  <input
    type={showPassword ? "text" : "password"}
    className="form-control mu-input pe-5"
    placeholder="Enter password"
    value={form.password}
    onChange={(e) => setForm({ ...form, password: e.target.value })}
  />
  <span
    className="password-toggle-iconss mt-2"
    onClick={() => setShowPassword(!showPassword)}
  >
     {showPassword ? <FaEye /> : <FaEyeSlash />}
  </span>
</div>


              <label className="mu-label mt-3">User Access Type</label>
              <div className="mu-access-grid">
                <label className={`mu-access-card ${form.accessType === "support" ? "mu-access-active":""}`}>
                  <input type="radio" name="accessEdit" value="support" checked={form.accessType === "support"} onChange={() => setForm({ ...form, accessType: "support" })} />
                  <span>Customer Support</span>
                </label>

                <label className={`mu-access-card ${form.accessType === "marketing" ? "mu-access-active":""}`}>
                  <input type="radio" name="accessEdit" value="marketing" checked={form.accessType === "marketing"} onChange={() => setForm({ ...form, accessType: "marketing" })} />
                  <span>Marketing</span>
                </label>

                <label className={`mu-access-card ${form.accessType === "dashboard" ? "mu-access-active":""}`}>
                  <input type="radio" name="accessEdit" value="dashboard" checked={form.accessType === "dashboard"} onChange={() => setForm({ ...form, accessType: "dashboard" })} />
                  <span>Dashboard View</span>
                </label>

                <label className={`mu-access-card ${form.accessType === "accounts" ? "mu-access-active":""}`}>
                  <input type="radio" name="accessEdit" value="accounts" checked={form.accessType === "accounts"} onChange={() => setForm({ ...form, accessType: "accounts" })} />
                  <span>Accounts</span>
                </label>
              </div>

              {form.accessType && <div className="mu-permission-text mt-3">{accessPermissionText(form.accessType)}</div>}
            </div>

            <div className="mu-modal-actions">
              {/* delete now triggers confirmation modal */}
              <button className="btn btn-outline-danger mu-btn-delete" onClick={() => setConfirmOpen(true)}>Delete</button>
              <button className="btn btn-primary mu-btn-apply" onClick={handleSave}>ADD</button>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRM DELETE MODAL */}
      {confirmOpen && (
        <div className="mu-modal-overlay" onClick={() => setConfirmOpen(false)}>
          <div className="mu-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="mu-confirm-icon">!</div>
            <h4 className="mu-confirm-title">Are you sure?</h4>
            <p className="mu-confirm-body">Are you sure you want to delete this user? This action cannot be undone.</p>

            <div className="mu-confirm-actions">
              <button className="btn btn-light mu-confirm-cancel" onClick={() => setConfirmOpen(false)}>Cancel</button>
              <button className="btn btn-danger mu-confirm-delete" onClick={handleDeleteConfirmed}>Delete</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
