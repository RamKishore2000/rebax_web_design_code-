// src/pages/ManageProjects.js
import React, { useState } from "react";
import LeftNav from "../common/LeftNav";
import TopNav from "../common/TopNav";
import "../../assets/styles/ManageProject.css";

import dotIcon from "../../assets/img/three-dots.svg"; // 3 dots
import closeIcon from "../../assets/img/closeblack.svg"; // X close
import editIcon from "../../assets/img/whitepecil.svg"; // Pen
import deleteIcon from "../../assets/img/reddelete.svg"; // Delete
import location from "../../assets/img/location.svg";
import left from "../../assets/img/personal-left.svg";
import { useNavigate } from "react-router-dom";

const ManageProjects = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "HB Residences",
      location: "Jubilee hills, Hyderabad",
      date: "May 6, 2025",
      status: "active",
      image: "https://picsum.photos/400/250?random=1",
    },
    {
      id: 2,
      name: "Parkview Residences",
      location: "Jubilee hills, Hyderabad",
      date: "May 6, 2025",
      status: "active",
      image: "https://picsum.photos/400/250?random=2",
    },
    {
      id: 3,
      name: "HB Residences",
      location: "Jubilee hills, Hyderabad",
      date: "May 6, 2025",
      status: "deactive",
      image: "https://picsum.photos/400/250?random=3",
    },
  ]);

  const [filter, setFilter] = useState("all");
  const [openMenu, setOpenMenu] = useState(null);

  const handleDeactivate = (id) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "deactive" } : p))
    );
    setOpenMenu(null);
  };

  const handleActivate = (id) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "active" } : p))
    );
    setOpenMenu(null);
  };

  const filteredProjects = projects.filter((p) =>
    filter === "all" ? true : p.status === filter
  );

  return (
    <div className="d-flex" style={{ background: "#fafbfb" }}>
      <LeftNav />

      <div className="flex-grow-1">
        <TopNav />

        <div className="p-3 ">
          <div className="total-project-card ">
            <div className="manage-projects-container p-4">
              {/* Header */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="fw-bold">
                  <img
                    src={left}
                    width={24}
                    height={24}
                    className="me-2"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      navigate(-1);
                    }}
                  />{" "}
                  Manage Projects
                </h5>
                <div className="filter-tabs">
                  <button
                    className={filter === "all" ? "active" : ""}
                    onClick={() => setFilter("all")}
                  >
                    All
                  </button>
                  <button
                    className={filter === "active" ? "active" : ""}
                    onClick={() => setFilter("active")}
                  >
                    Active
                  </button>
                  <button
                    className={filter === "deactive" ? "active" : ""}
                    onClick={() => setFilter("deactive")}
                  >
                    Deactive
                  </button>
                </div>
              </div>

              {/* Project Cards */}
              <div className="projects-grid">
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    className={`project-card ${project.status === "deactive" ? "deactive" : ""
                      }`}
                  >
                   <div className="project-image-wrapper">
  <img
    src={project.image}
    alt={project.name}
    className="project-mainimage"
    onClick={() => {
      if (project.status === "deactive") return; // disable navigation
      navigate("/builder-projectdetails");
    }}
    style={{
      cursor: project.status === "deactive" ? "not-allowed" : "pointer",
    }}
  />

  {project.status === "deactive" && (
    <div className="project-overlay">
      <span className="overlay-text">Deactivated</span>
    </div>
  )}
</div>



                    <div className="project-info">
                      {/* Title */}
                      <div className="project-mainname mt-2">{project.name}</div>

                      {/* Location */}
                      <div
                        className="project-mainlocation mt-2"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        <img
                          src={location}
                          alt="location"
                          className="me-2"
                          style={{ width: "14px", height: "14px" }}
                        />
                        <span>{project.location}</span>
                      </div>

                      {/* Date + Menu */}
                      <div className="d-flex justify-content-between align-items-center mt-2">
                        <div
                          className="project-maindate"
                          style={{ margin: 0, lineHeight: "20px" }}
                        >
                          {project.date}
                        </div>

                        <div
                          className="menu-wrapper"
                          style={{
                            position: "relative",
                            display: "flex",
                            alignItems: "center",
                          }}
                        >
                          <img
                            src={openMenu === project.id ? closeIcon : dotIcon}
                            alt="menu"
                            className="menu-btn"
                            onClick={() =>
                              setOpenMenu(
                                openMenu === project.id ? null : project.id
                              )
                            }
                            style={{
                              width: "24px",
                              height: "24px",
                              objectFit: "contain",
                              cursor: "pointer",
                            }}
                          />

                          {openMenu === project.id && (
                            <div className="menu-popup">
                              <button
                                className={`menu-item ${project.status === "deactive"
                                    ? "disabled"
                                    : ""
                                  }`}
                                disabled={project.status === "deactive"}
                              >
                                <img src={editIcon} alt="edit" /> Edit Project
                              </button>

                              {project.status === "active" ? (
                                <button
                                  className="menu-item danger"
                                  onClick={() => handleDeactivate(project.id)}
                                >
                                  <img src={deleteIcon} alt="deactivate" />{" "}
                                  Deactivate Project
                                </button>
                              ) : (
                                <button
                                  className="menu-item"
                                  onClick={() => handleActivate(project.id)}
                                >
                                  <img src={deleteIcon} alt="activate" />{" "}
                                  Activate Project
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Floating Add Project Button */}

            </div>
          </div>
          <div className="add-project-wrapper">
            <div
              className="add-project-floating"
              onClick={() => {
                navigate("/builder-addproject");
              }}
            >
              <span className="add-project-floatingtext">
                + Add Project
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageProjects;
