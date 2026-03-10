import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/Adminwebsubscriptionmonthly.css"
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";
import editIcon from "../assets/img/editadminweb.svg";
import deleteIcon from "../assets/img/deleteadminweb.svg";
import arrowleftt from "../assets/img/arrowleftt.svg"
import close from "../assets/img/close-square.svg";

export default function ManageSubscriptions() {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState("yearly");
  const [userType, setUserType] = useState("agents");
  const [showAddPlanModal, setShowAddPlanModal] = useState(false);
  const [showEditPlanModal, setShowEditPlanModal] = useState(false);
  const [showEditFreePlanModal, setShowEditFreePlanModal] = useState(false);
  const [showAddCreditModal, setShowAddCreditModal] = useState(false);
  const [showEditCreditModal, setShowEditCreditModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [subFeatures, setSubFeatures] = useState(["Full CRM Access", "Advanced features"]);
    const [confirmOpen, setConfirmOpen] = useState(false);
      function handleDeleteConfirmed() {
    setConfirmOpen(false);
  }

  const plans = [
    {
      id: "free",
      title: "Free Package",
      subtitle: "Basic CRM access",
      price: "Free",
      originalPrice: null,
      features: ["Basic CRM features", "Limited access"],
      active: true,
      isFree: true,
    },
    {
      id: "premium",
      title: "Premium Package",
      subtitle: "No User",
      price: billingCycle === "yearly" ? "₹4,999" : "₹499",
      period: billingCycle === "yearly" ? "/Year" : "/Month",
      originalPrice: billingCycle === "yearly" ? "₹6,999" : null,
      features: ["Full CRM features", "Advanced features"],
      active: true,
      label: "Popular",
      isFree: false,
    },
    {
      id: "city",
      title: "City Manager",
      subtitle: "1 User",
      price: billingCycle === "yearly" ? "₹1,499" : "₹149",
      period: billingCycle === "yearly" ? "/Year" : "/Month",
      originalPrice: billingCycle === "yearly" ? "₹1,999" : null,
      features: ["Management feature", "1 user account"],
      active: true,
      isFree: false,
    },
  ];

  const subPlans = [
    {
      id: "manager",
      title: "Manager",
      subtitle: "1 User",
      price: billingCycle === "yearly" ? "₹1,499" : "₹149",
      period: billingCycle === "yearly" ? "/Year" : "/Month",
      originalPrice: billingCycle === "yearly" ? "₹1,999" : null,
      features: ["City level management", "1 user account"],
      active: true,
      savePercent: "17%",
    },
    {
      id: "subuser",
      title: "Sub-user",
      subtitle: "1 User",
      price: billingCycle === "yearly" ? "₹999" : "₹99",
      period: billingCycle === "yearly" ? "/Year" : "/Month",
      originalPrice: billingCycle === "yearly" ? "₹1,999" : null,
      features: ["City level management", "1 user account"],
      active: true,
      savePercent: "17%",
    },
  ];

  const creditPackages = [
    { id: 1, title: "1,000 Credits", desc: "For Small Campaigns", price: "₹1,000", active: true },
    { id: 2, title: "10,000 Credits", desc: "For Medium Campaigns", price: "₹10,000", active: true },
    { id: 3, title: "1,00,000 Credits", desc: "For Large Campaigns", price: "₹1,00,000", active: true },
    { id: 4, title: "2,00,000 Credits", desc: "For Large Campaigns", price: "₹2,00,000", active: true },
  ];

  const handleEditPlan = (plan) => {
    setSelectedPlan(plan);
    if (plan.isFree) {
      setShowEditFreePlanModal(true);
    } else {
      setShowEditPlanModal(true);
    }
  };

  const addSubFeature = () => {
    setSubFeatures([...subFeatures, ""]);
  };

  const removeSubFeature = (index) => {
    setSubFeatures(subFeatures.filter((_, i) => i !== index));
  };

  return (
    <div className="ps-page d-flex">
      <LeftNav />

      <div className="ps-content-wrap flex-grow-1">
        <TopNav />

        <div className="container-fluid ps-outer">
          <div className="ps-container-card ">
            <div className="ps-card-body">
              <div className="d-flex align-items-center justify-content-between mb-4 ps-header-row">
                <div className="d-flex align-items-center gap-2">
                   <img src={arrowleftt} onClick={() => navigate("/adminprofile")} style={{cursor: "pointer"}}></img>
                  <h2 className="ps-title mb-0">Manage Subscriptions</h2>
                </div>
              </div>

              {/* Controls row */}
              <div className="d-flex align-items-center justify-content-between flex-wrap ps-controls-row">
                <div>
                  <div className="ps-user-type-label mb-2">User Type</div>
                  <div className="d-flex align-items-center gap-2 ps-user-type">
                    <label
                      className={`ps-chip ${userType === "agents" ? "ps-chip-active" : ""}`}
                      onClick={() => setUserType("agents")}
                    >
                      <input type="checkbox" checked={userType === "agents"} readOnly />
                      <span>Agents</span>
                    </label>

                    <label
                      className={`ps-chip ${userType === "agency" ? "ps-chip-active" : ""}`}
                      onClick={() => setUserType("agency")}
                    >
                      <input type="checkbox" checked={userType === "agency"} readOnly />
                      <span>Agency</span>
                    </label>

                    <label
                      className={`ps-chip ${userType === "builders" ? "ps-chip-active" : ""}`}
                      onClick={() => setUserType("builders")}
                    >
                      <input type="checkbox" checked={userType === "builders"} readOnly />
                      <span>Builders</span>
                    </label>
                  </div>
                </div>

                <div className="ps-billing-wrapper">
                  <div className="ps-billing-toggle">
                    <button
                      className={`ps-toggle-btn ${billingCycle === "monthly" ? "active" : ""}`}
                      onClick={() => setBillingCycle("monthly")}
                    >
                      Monthly
                    </button>
                    <button
                      className={`ps-toggle-btn ${billingCycle === "yearly" ? "active" : ""}`}
                      onClick={() => setBillingCycle("yearly")}
                    >
                      Yearly
                    </button>
                  </div>
                </div>
              </div>

              {/* Plans grid */}
              <div className="ps-plans-row mt-4">
                <div className="ps-plans-grid">
                  {plans.map((p) => (
                    <div className="ps-plan-card" key={p.id}>
                      <div className="ps-plan-header">
                        <div className="ps-plan-header-left">
                          <div className="ps-plan-title">{p.title}</div>
                          <div className="ps-plan-sub">{p.subtitle}</div>
                        </div>
                        {p.active && <div className="ps-badge-active">● Active</div>}
                      </div>

                      <div className="ps-plan-body">
                        <div className="ps-plan-price-wrapper">
                          {p.originalPrice && <div className="ps-original-price">{p.originalPrice}</div>}
                          <div className="ps-plan-price">
                            {p.price}
                            {p.period && <span className="ps-period">{p.period}</span>}
                          </div>
                        </div>
                        <ul className="ps-plan-features">
                          {p.features.map((f, idx) => (
                            
                            <li key={idx} className="ps-feature"> {f}</li>
                          ))}
                        </ul>
                        {p.label && <div className="ps-plan-label">{p.label}</div>}
                      </div>

                      <div className="ps-plan-actions">
                        <button className="ps-btn-edit" onClick={() => handleEditPlan(p)}>Edit</button>
                        <button className="ps-btn-delete" onClick={() => setConfirmOpen(true)}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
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
                {/* Add New Plan Button */}
                <div style={{position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000}}>
                  <button className="ps-add-plan-btn" onClick={() => setShowAddPlanModal(true)}>
                    + Add New Plan
                  </button>
                </div>
              </div>

              {/* Sub Plans Grid */}
              <div className="ps-second-row mt-4">
                {subPlans.map((p) => (
                  <div className="ps-plan-card" key={p.id}>
                    <div className="ps-plan-header">
                      <div className="ps-plan-header-left">
                        <div className="ps-plan-title">{p.title}</div>
                        <div className="ps-plan-sub">{p.subtitle}</div>
                      </div>
                      {p.active && <div className="ps-badge-active">● Active</div>}
                    </div>

                    <div className="ps-plan-body">
                      <div className="ps-plan-price-wrapper">
                        {p.originalPrice && <div className="ps-original-price">{p.originalPrice}</div>}
                        <div className="ps-plan-price">
                          {p.price}
                          {p.period && <span className="ps-period">{p.period}</span>}
                        </div>
                      </div>
                      <ul className="ps-plan-features">
                        {p.features.map((f, idx) => (
                          <li key={idx} className="ps-feature"> {f}</li>
                        ))}
                      </ul>
                      {p.savePercent && <div className="ps-save-percent">Save {p.savePercent}</div>}
                    </div>

                    <div className="ps-plan-actions">
                      <button className="ps-btn-edit" onClick={() => handleEditPlan(p)}>Edit</button>
                      <button className="ps-btn-delete" onClick={() => setConfirmOpen(true)}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Push Notifications Credits section */}
              <div className="ps-credits-section mt-5">
                <h5 className="ps-credits-title mb-4">Push Notifications Credits</h5>

                <div className="ps-credits-grid">
                  {creditPackages.map((c) => (
                    <div key={c.id} className="ps-credit-item">
                      <div className="ps-credit-info">
                        <div>
                          <div className="ps-credit-name">{c.title}</div>
                          <div className="ps-credit-desc">{c.desc}</div>
                        </div>
                        {c.active && <div className="ps-badge-active">● Active</div>}
                      </div>
                      <div className="ps-credit-bottom">
                        <div className="ps-credit-price">{c.price}</div>
                        <div className="ps-credit-actions">
                          <button className="ps-icon-btn" onClick={() => setShowEditCreditModal(true)}>
                            <img src={editIcon} alt="edit" />
                          </button>
                          <button className="ps-icon-btn ps-delete">
                            <img src={deleteIcon} alt="delete" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4" style={{overflow: 'auto', display: 'flex', gap: '12px'}}>
                  <button className="ps-add-credit-btn" onClick={() => setShowAddCreditModal(true)}>
                    Add New Credit Package
                  </button>
                  <button className="ps-add-credit-btn" onClick={() => setShowEditCreditModal(true)}>
                    Edit Credit Package
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add New Plan Modal */}
      {showAddPlanModal && (
        <div className="sub-modal-overlay" onClick={() => setShowAddPlanModal(false)}>
          <div className="sub-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="sub-modal-header">
              <h3 className="sub-modal-title">Add New Plan</h3>
              <button style={{border:"none",background:"#fff"}} onClick={() => setShowAddPlanModal(false)}><img src={close} alt="Close" /></button>
            </div>
            <div className="sub-modal-body">
              <div className="sub-form-group">
                <label className="sub-form-label">Package Name</label>
                <input type="text" className="sub-form-control" placeholder="Enter Package Name" />
              </div>
              <div className="sub-form-row">
                <div className="sub-form-group">
                  <label className="sub-form-label">Package Feature</label>
                  <input type="text" className="sub-form-control" placeholder="Enter Package Feature" />
                </div>
                <div className="sub-form-group">
                  <label className="sub-form-label">Offer Price</label>
                  <input type="text" className="sub-form-control" placeholder="E.g 4,999" />
                </div>
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Original Price</label>
                <div className="sub-form-row">
                  <input type="text" className="sub-form-control" placeholder="E.g 6,999" />
                  <input type="text" className="sub-form-control" placeholder="E.g 4,999" />
                </div>
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Sub Features</label>
                <button className="sub-add-feature-btn" onClick={addSubFeature}>
                  <span className="sub-plus-icon">+</span> Add Feature
                </button>
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Status</label>
                <select className="sub-form-control">
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Plan Label (Optional)</label>
                <select className="sub-form-control">
                  <option>Popular</option>
                  <option>Best Value</option>
                  <option>Recommended</option>
                </select>
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Save up to (Optional)</label>
                <select className="sub-form-control">
                  <option>17%</option>
                  <option>20%</option>
                  <option>25%</option>
                </select>
              </div>
            </div>
            <div className="sub-modal-footer">
              <button className="sub-btn-secondary" onClick={() => setShowAddPlanModal(false)}>Clear Filters</button>
              <button className="sub-btn-primary">Apply</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Package Plan Modal */}
      {showEditPlanModal && (
        <div className="sub-modal-overlay" onClick={() => setShowEditPlanModal(false)}>
          <div className="sub-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="sub-modal-header">
              <h3 className="sub-modal-title">Edit Plan</h3>
              <button style={{border:"none",background:"#fff"}} onClick={() => setShowEditPlanModal(false)}><img src={close} alt="Close" /></button>
            </div>
            <div className="sub-modal-body">
              <div className="sub-form-group">
                <label className="sub-form-label">Package Name</label>
                <input type="text" className="sub-form-control" defaultValue="Premium Package" />
              </div>
              <div className="sub-form-row">
                <div className="sub-form-group">
                  <label className="sub-form-label">Package Feature</label>
                  <input type="text" className="sub-form-control" defaultValue="Full CRM Access" />
                </div>
                <div className="sub-form-group">
                  <label className="sub-form-label">Offer Price</label>
                  <input type="text" className="sub-form-control" defaultValue="4,999" />
                </div>
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Original Price</label>
                <div className="sub-form-row">
                  <input type="text" className="sub-form-control" defaultValue="6,999" />
                  <input type="text" className="sub-form-control" defaultValue="4,999" />
                </div>
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Sub Features</label>
                {subFeatures.map((feature, index) => (
                  <div key={index} className="sub-feature-row">
                    <input
                      type="text"
                      className="sub-form-control"
                      defaultValue={feature}
                      placeholder="Enter Feature"
                    />
                    <button className="sub-delete-feature-btn" onClick={() => removeSubFeature(index)}>
                      <img src={deleteIcon} alt="delete" />
                    </button>
                  </div>
                ))}
                <button className="sub-add-feature-btn" onClick={addSubFeature}>
                  <span className="sub-plus-icon">+</span> Add Feature
                </button>
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Status</label>
                <select className="sub-form-control">
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Plan Label (Optional)</label>
                <select className="sub-form-control">
                  <option>Popular</option>
                  <option>Best Value</option>
                  <option>Recommended</option>
                </select>
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Save up to (Optional)</label>
                <select className="sub-form-control">
                  <option>17%</option>
                  <option>20%</option>
                  <option>25%</option>
                </select>
              </div>
            </div>
            <div className="sub-modal-footer">
              <button className="sub-btn-secondary" onClick={() => setShowEditPlanModal(false)}>Clear Filters</button>
              <button className="sub-btn-primary">Apply</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Free Plan Modal */}
      {showEditFreePlanModal && (
        <div className="sub-modal-overlay" onClick={() => setShowEditFreePlanModal(false)}>
          <div className="sub-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="sub-modal-header">
              <h3 className="sub-modal-title">Edit Plan</h3>
              <button style={{border:"none",background:"#fff"}} onClick={() => setShowEditFreePlanModal(false)}><img src={close} alt="Close" /></button>
            </div>
            <div className="sub-modal-body">
              <div className="sub-form-group">
                <label className="sub-form-label">Package Name</label>
                <input type="text" className="sub-form-control" defaultValue="Premium Package" />
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Package Feature</label>
                <input type="text" className="sub-form-control" defaultValue="Full CRM Access" />
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Sub Features</label>
                {["Full CRM Access", "Advanced features"].map((feature, index) => (
                  <div key={index} className="sub-feature-row">
                    <input
                      type="text"
                      className="sub-form-control"
                      defaultValue={feature}
                      placeholder="Enter Feature"
                    />
                    <button className="sub-delete-feature-btn">
                      <img src={deleteIcon} alt="delete" />
                    </button>
                  </div>
                ))}
                <div className="sub-feature-row">
                  <input
                    type="text"
                    className="sub-form-control"
                    placeholder="Enter Feature"
                  />
                  <button className="sub-delete-feature-btn">
                    <img src={deleteIcon} alt="delete" />
                  </button>
                </div>
                <button className="sub-add-feature-btn">
                  <span className="sub-plus-icon">+</span> Add Feature
                </button>
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Status</label>
                <select className="sub-form-control">
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>
            <div className="sub-modal-footer">
              <button className="sub-btn-secondary" onClick={() => setShowEditFreePlanModal(false)}>Clear Filters</button>
              <button className="sub-btn-primary">Apply</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Push Notifications Credits Modal */}
      {showAddCreditModal && (
        <div className="sub-modal-overlay" onClick={() => setShowAddCreditModal(false)}>
          <div className="sub-modal-content sub-modal-small" onClick={(e) => e.stopPropagation()}>
            <div className="sub-modal-header">
              <h3 className="sub-modal-title">Add Plan</h3>
              <button style={{border:"none",background:"#fff"}} onClick={() => setShowAddCreditModal(false)}><img src={close} alt="Close" /></button>
            </div>
            <div className="sub-modal-body">
              <div className="sub-form-group">
                <label className="sub-form-label">Credits</label>
                <input type="text" className="sub-form-control" placeholder="Enter Credits" />
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Credits Description</label>
                <input type="text" className="sub-form-control" placeholder="Enter Credits" />
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Credits Price</label>
                <input type="text" className="sub-form-control" placeholder="Enter Credits Price" />
              </div>
            </div>
            <div className="sub-modal-footer">
              <button className="sub-btn-secondary" onClick={() => setShowAddCreditModal(false)}>Cancel</button>
              <button className="sub-btn-primary">Add</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Push Notifications Credits Modal */}
      {showEditCreditModal && (
        <div className="sub-modal-overlay" onClick={() => setShowEditCreditModal(false)}>
          <div className="sub-modal-content sub-modal-small" onClick={(e) => e.stopPropagation()}>
            <div className="sub-modal-header">
              <h3 className="sub-modal-title">Edit Plan</h3>
              <button style={{border:"none",background:"#fff"}} onClick={() => setShowEditCreditModal(false)}><img src={close} alt="Close" /></button>
            </div>
            <div className="sub-modal-body">
              <div className="sub-form-group">
                <label className="sub-form-label">Credits</label>
                <input type="text" className="sub-form-control" defaultValue="1,000" />
                <div className="sub-credit-note">1 Credit = 1 Rupee</div>
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Credits Description</label>
                <input type="text" className="sub-form-control" defaultValue="For Small Campaigns" />
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Credits Price</label>
                <input type="text" className="sub-form-control" defaultValue="₹ 1,000" />
              </div>
              <div className="sub-form-group">
                <label className="sub-form-label">Status</label>
                <select className="sub-form-control">
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>
            <div className="sub-modal-footer">
              <button className="sub-btn-secondary" onClick={() => setShowEditCreditModal(false)}>Cancel</button>
              <button className="sub-btn-primary">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
