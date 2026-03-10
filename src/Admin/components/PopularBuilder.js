import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/styles/PopularBuilder.css";

import Lyk from "../assets/img/lyk.svg";
import DisLyk from "../assets/img/dislyk.svg";
import Frame from "../assets/img/FRAME.svg";
import AgentIcon from "../assets/img/Groupicn.svg";
import BookingIcon from "../assets/img/Booklead.svg";
import LeadIcon from "../assets/img/registerlead.svg";
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";
import arrowleftt from "../assets/img/arrowleftt.svg"

export default function PopularBuildersPage() {
  const navigate = useNavigate();
  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  const builders = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, i) => ({
        id: i + 1,
        name: "Modern Homes Inc",
        agents: 128,
        bookings: [230, 250, 230, 240, 230, 240, 230, 230][i] || 230,
        leads: [120, 150, 120, 130, 120, 150, 120, 120][i] || 120,
        avatarUrl:
          "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=64&h=64&fit=crop&crop=faces",
      })),
    []
  );

  return (
    <div className="pb-page">
      <LeftNav />
      <div className="pb-content-wrap">
        <TopNav/>

        <div className="pb-container-card">
          <div className="pb-header-row">
            <div className="pb-header-left">
              <img src={arrowleftt} onClick={() => navigate("/webadmindashboard")} style={{cursor: "pointer"}}></img>
              <h2 className="pb-page-title">Popular Builders</h2>
            </div>

            <div className="pb-filters-row">
              <div className="pb-filter-group">
                <label className="pb-label">City</label>
                <select value={city} onChange={(e) => setCity(e.target.value)} className="pb-select">
                  <option value="">Select City</option>
                  <option>Hyderabad</option>
                  <option>Bengaluru</option>
                  <option>Chennai</option>
                  <option>Mumbai</option>
                </select>
              </div>

              <div className="pb-filter-group">
                <label className="pb-label">State</label>
                <select value={state} onChange={(e) => setState(e.target.value)} className="pb-select">
                  <option value="">Select State</option>
                  <option>Telangana</option>
                  <option>Karnataka</option>
                  <option>Tamil Nadu</option>
                  <option>Maharashtra</option>
                </select>
              </div>

              <button className="pb-apply-btn">Apply</button>
            </div>
          </div>

          <div className="pb-cards-grid">
            {builders.map((b) => (
              <BuilderCard key={b.id} rank={b.id} data={b} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <div className="pb-topbar">
      <div className="pb-search-wrap">
        <span>🔍</span>
        <input placeholder="Search leads, projects, tasks…" className="pb-search-input" />
      </div>

      <div className="pb-topbar-right">
        <button title="Notifications" className="pb-icon-btn">🔔</button>
        <button title="Help" className="pb-icon-btn">❔</button>
        <div className="pb-profile-chip">
          <img alt="User" src={Frame} className="pb-profile-avatar" />
          <span className="pb-profile-name">Murali Krishna</span>
          <span style={{ opacity: 0.6 }}>▾</span>
        </div>
      </div>
    </div>
  );
}

function Sidebar() {
  const items = [
    { label: "Dashboard", icon: "▦" },
    { label: "Task Manager", icon: "✓" },
    { label: "CRM", icon: "👥" },
    { label: "Search", icon: "🔎" },
    { label: "Contacts", icon: "📇" },
  ];

  return (
    <aside className="pb-sidebar">
      <div className="pb-brand">REBAX</div>
      <nav style={{ display: "grid", gap: 6 }}>
        {items.map((it) => (
          <a key={it.label} href="#" className="pb-side-link">
            <span style={{ marginRight: 10 }}>{it.icon}</span>
            {it.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}

function BuilderCard({ rank, data }) {
  return (
    <div className="pb-card">
      <div className="pb-card-left-col">
        <div className="pb-rank-circle">{rank}</div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1 }}>
        <img src={data.avatarUrl} alt={data.name} className="pb-avatar" />
        <div style={{ display: "grid", gap: 4 }}>
          <div className="pb-card-title-row">
            <span className="pb-card-title">{data.name}</span>
            <div className="pb-rating-div" style={{marginLeft:65}}>
              <img src={Lyk} alt="Like" className="pb-badge-icon" />
              <span className="pb-rating-num">120</span>
              <img src={DisLyk} alt="Dislike" className="pb-badge-icon" />
              <span className="pb-rating-num">12</span>
            </div>
          </div>

          <ul className="pb-metrics-list">
            <Metric label="Registered Agents" value={data.agents} icon={AgentIcon} />
            <Metric label="Total Bookings" value={data.bookings} icon={BookingIcon} />
            <Metric label="Registered Leads" value={data.leads} icon={LeadIcon} />
          </ul>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value, icon }) {
  return (
    <li className="pb-metric-item">
      <img src={icon} alt={label} className="pb-metric-icon" />
      <span className="pb-metric-label">{label}</span>
      <span className="pb-metric-value">{value}</span>
    </li>
  );
}
