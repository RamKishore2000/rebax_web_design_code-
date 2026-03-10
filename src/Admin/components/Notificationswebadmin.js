import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/Notificationswebadmin.css"; // make sure this path matches your project

// LeftNav / TopNav - keep your actual imports
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";

// image assets (ensure these files exist at these paths)
import ellipsewedadmin from "../assets/img/ellipsenotiadmin.svg";
import newuserweb from "../assets/img/newuserweb.svg";
import subendweb from "../assets/img/subendweb.svg";
import Crmactivity from "../assets/img/crmactivityweb.svg";
import newsubweb from "../assets/img/newsubweb.svg"

export default function NotificationsFullPage() {
  // toggles whether all items are marked read (demo state only)
  const [allRead, setAllRead] = useState(false);

  function handleMarkAllRead() {
    setAllRead(true);
  }

  return (
    <div className="ntf-page d-flex">
      <LeftNav />

      <div className="ntf-content-wrap flex-grow-1">
        <TopNav />

        <div className="container-fluid ntf-outer">
          <div className="card ntf-container-card mt-3">
            <div className="card-body">

              {/* Header: title + 3-dot menu */}
              <div className="d-flex justify-content-between align-items-start ntf-header-row">
                <div className="d-flex align-items-center gap-2">
                  <button className="btn ntf-back-btn" type="button">←</button>
                  <h2 className="ntf-title mb-0">Notifications</h2>
                </div>

                <button className="btn btn-outline-secondary ntf-more-top" title="More" type="button">
                  {ellipsewedadmin && <img src={ellipsewedadmin} alt="more" className="ntf-3dot" />}
                </button>
              </div>

              {/* Hero / Contact support */}
              <div className="ntf-hero-card mt-3">
                <div className="ntf-hero-inner">
                  <h5 className="ntf-hero-title">Need Help Choosing?</h5>
                  <p className="ntf-hero-sub">Our team is ready to assist you in selecting the best plan for your business needs.</p>
                  <button className="btn ntf-contact-btn" type="button">Contact support</button>
                </div>
                {/* optional illustration could go here */}
              </div>

              {/* ========== TODAY group (Mark All Read appears ONLY here) ========== */}
              <div className="ntf-group mt-4 mb-4">
                <div className="d-flex justify-content-between align-items-center mb-2 ntf-group-header">
                  <strong>Today</strong>

                  {/* Mark All Read - intentionally only in Today header */}
                  <button
                    className="btn btn-sm ntf-markall-btn"
                    onClick={handleMarkAllRead}
                    type="button"
                  >
                    Mark All Read
                  </button>
                </div>

                {/* Item 1 (dot + time) */}
                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={newuserweb} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">New User Registration</div>
                        <div className="ntf-item-sub">Sarah Johnson joined the platform</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">
                        <span
                          className="ntf-dot"
                          style={{ width: 8, height: 8, borderRadius: 999, background: "#FACC15", display: "inline-block", marginRight: 8 }}
                        />
                        {allRead ? "Read" : "Just now"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Item 2 (no dot) */}
                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={newsubweb} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">New Subscription</div>
                        <div className="ntf-item-sub">Via 'Premium Features Access' notification</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">{allRead ? "Read" : "3h ago"}</div>
                    </div>
                  </div>
                </div>

                {/* Item 3 (dot + time) */}
                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={subendweb} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">Subscription Ended</div>
                        <div className="ntf-item-sub">Non-renewal: Michael Brown</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">
                        <span
                          className="ntf-dot"
                          style={{ width: 8, height: 8, borderRadius: 999, background: "#FACC15", display: "inline-block", marginRight: 8 }}
                        />
                        {allRead ? "Read" : "2h ago"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Item 4 (no dot) */}
                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={Crmactivity} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">CRM Activity</div>
                        <div className="ntf-item-sub">Support ticket resolved by Admin Team</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">{allRead ? "Read" : "7h ago"}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ========== YESTERDAY group (manually written) ========== */}
              <div className="ntf-group mb-4">
                <div className="mb-2  ntf-group-header"><strong>Yesterday</strong></div>

                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={subendweb} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">New Subscription</div>
                        <div className="ntf-item-sub">Via 'Premium Features Access' notification</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">
                        <span
                          className="ntf-dot"
                          style={{ width: 8, height: 8, borderRadius: 999, background: "#FACC15", display: "inline-block", marginRight: 8 }}
                        />
                        3h ago
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={Crmactivity} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">CRM Activity</div>
                        <div className="ntf-item-sub">Support ticket resolved by Admin Team</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">7h ago</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ========== Specific date group (manually written) ========== */}
              <div className="ntf-group mb-4">
                <div className="mb-2  ntf-group-header"><strong>13-08-25</strong></div>

                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={newuserweb} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">New User Registration</div>
                        <div className="ntf-item-sub">Sarah Johnson joined the platform</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">Just now</div>
                    </div>
                  </div>
                </div>

                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={newsubweb} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">New Subscription</div>
                        <div className="ntf-item-sub">Via 'Premium Features Access' notification</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">3h ago</div>
                    </div>
                  </div>
                </div>

                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={subendweb} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">Subscription Ended</div>
                        <div className="ntf-item-sub">Non-renewal: Michael Brown</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">5h ago</div>
                    </div>
                  </div>
                </div>

                <div className="ntf-item card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3 ntf-left">
                      <div className="ntf-icon-wrap">
                        <img src={Crmactivity} alt="" className="ntf-item-icon" />
                      </div>
                      <div className="ntf-item-content">
                        <div className="ntf-item-title">CRM Activity</div>
                        <div className="ntf-item-sub">Support ticket resolved by Admin Team</div>
                      </div>
                    </div>

                    <div className="ntf-right">
                      <div className="ntf-time">7h ago</div>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
