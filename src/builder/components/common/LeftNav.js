import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../../assets/styles/LeftNav.css";

import dashboardblack from "../../assets/img/dashboardblack.svg";
import dashboardwhite from "../../assets/img/dashboardwhite.svg";
import crmblack from "../../assets/img/crmblack.svg";
import crmwhite from "../../assets/img/crmwhite.svg";
import searchblack from "../../assets/img/searchblack.svg";
import contactblack from "../../assets/img/contactblack.svg";
import contactwhite from "../../assets/img/contactwhite.svg";
import taskblack from "../../assets/img/taskblack.svg";
import taskwhite from "../../assets/img/taskwhite.svg";
import whitepush from "../../assets/img/whitepushnotification.svg"
import blackpush from "../../assets/img/Pushblack.svg"

export default function LeftNav() {
  const navigate = useNavigate();

  const navItems = [
    { id: "dashboard", label: "Dashboard", path: "/builder-dashboard", icon: dashboardblack, activeIcon: dashboardwhite },
    { id: "tasks", label: "Task Manager", path: "/builder-task", icon: taskblack, activeIcon: taskwhite },
    { id: "crm", label: "CRM", path: "/builder-crm", icon: crmblack, activeIcon: crmwhite },
    { id: "search", label: "Push Notifications", path: "/builder-pushnotification", icon: blackpush, activeIcon: whitepush },
    { id: "contacts", label: "Contacts", path: "/builder-contacts", icon: contactblack, activeIcon: contactwhite },
  ];

  return (
    <aside
      className="leftnav1 d-flex flex-column p-3 bg-white shadow-sm"
      style={{ position: "sticky", top: 0, height: "100vh" }}
    >
      <div className="mb-4 px-2 rebax-text">REBAX</div>

      <nav className="nav flex-column gap-2 mt-4">
        {navItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) =>
              `nav-link mt-2 w-100 text-start d-flex align-items-center ${isActive ? "active" : ""}`
            }
          >
            {({ isActive }) => (
              <>
                <img
                  src={isActive ? item.activeIcon : item.icon}
                  alt={item.label}
                  className="me-2"
                  width="24"
                  height="24"
                />
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
