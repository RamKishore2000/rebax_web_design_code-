// src/pages/ManageProject.js
import React, { useState, useRef, useEffect } from "react";
import LeftNav from "../common/LeftNav";
import TopNav from "../common/TopNav";
import "../../assets/styles/AddProject.css";
import down from "../../assets/img/down.svg";
import calendar from "../../assets/img/calendar.svg";
import up from "../../assets/img/up.svg";
import whitedown from "../../assets/img/whitedown.svg";
import imageplus from "../../assets/img/imageplus3.svg";
import redclose from "../../assets/img/redclose.svg";
import pdficon from "../../assets/img/pdffile.svg";
import deleteicon from "../../assets/img/blackdelete.svg";
import pdficonred from "../../assets/img/pdficonred.svg";
import excelicon from "../../assets/img/excelicon.svg";
import exceliconred from "../../assets/img/exceliconred.svg"
import dots from "../../assets/img/three-dots.svg";
import leftarrow from "../../assets/img/personal-left.svg"
import { useNavigate } from "react-router-dom";


import hr from "../../assets/img/24hr.svg";
import cctv from "../../assets/img/cctv.svg";
import accesscontrol from "../../assets/img/accesscontrol.svg";
import undercar from "../../assets/img/undercar.svg";
import deliverybox from "../../assets/img/deliverybox.svg";
import basement from "../../assets/img/Basement.svg";

//Recreational Amenities
import swimming from "../../assets/img/swimming.svg";
import gym from "../../assets/img/gym.svg";
import kidsplay from "../../assets/img/kidsplay.svg";
import club from "../../assets/img/club.svg";
import partyroom from "../../assets/img/partyroom.svg";
import theater from "../../assets/img/theater.svg";
import garden from "../../assets/img/garden.svg";
import partyarea from "../../assets/img/partyarea.svg";
import yogacenter from "../../assets/img/yogacenter.svg";
import shuttle from "../../assets/img/shuttle.svg";
import cricket from "../../assets/img/cricket.svg";
import football from "../../assets/img/football.svg";
import basketball from "../../assets/img/basketball.svg";
import meditaion from "../../assets/img/meditiation.svg";
import jogging from "../../assets/img/jogging.svg";
import skating from "../../assets/img/skating.svg";
import cycling from "../../assets/img/cycling.svg";


//Basic Infrasturuce
import watersupply from "../../assets/img/watersupply.svg";
import parking from "../../assets/img/parking.svg";
import power from "../../assets/img/power.svg";
import sewage from '../../assets/img/sewage.svg';
import elevator from "../../assets/img/elevator.svg";

//Convenience Amenities
import retail from "../../assets/img/retail.svg";
import restaurant from "../../assets/img/restaurant.svg";
import medical from "../../assets/img/medical.svg";
import diagnostic from "../../assets/img/diagnostic.svg";
import grocery from "../../assets/img/grocery.svg";
import atm from "../../assets/img/atm.svg";
import laundry from "../../assets/img/laundry.svg";
import internet from "../../assets/img/internet.svg";

//Other Amenities

import petfriendly from "../../assets/img/pet-friendly.svg";
import carwash from "../../assets/img/car-wash.svg";
import solar from "../../assets/img/solar.svg";
import led from "../../assets/img/LED.svg";
import balcony from "../../assets/img/Balcony.svg";
import mini from "../../assets/img/mini-theater.svg";
import lounge from "../../assets/img/lounge.svg";
import wifi from "../../assets/img/wifi.svg";
import trash from "../../assets/img/trash.svg";
import onsite from "../../assets/img/on-site.svg";
import parkingarea from "../../assets/img/visitor-parking-area.svg";
import saloon from "../../assets/img/saloon.svg";

import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
export default function AddProject() {
  const [menuOpenIndex, setMenuOpenIndex] = useState(null);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    projectName: "",
    projectLogo: null,
    agentCommission: "",
    payoutAfter: "",
    projectOverview: "",
    usps: [{ title: "", content: "" }],
    activeAmenityTab: "security",
    amenities: {},
    projectType: "",
    projectArea: "",
    projectCommunity: "",
    projectStatus: "",
    paymentDocument: null,
    completionDate: "",
    pricePerSqFt: "",
    noOfUnits: "",
    noOfFloors: "",
    noOfTowers: "",
    projectThumbnail: null,
    gallery: [],  // ✅ only once
    reraId: "",
    budget: { min: "", max: "" },
    extraCosts: {
      carParking: "",
      cornerPremium: "",
      cornerPremium2: "",
      floorRise: "",
      corpusFund: "",
      maintenance: "",
    },
    floorPlans: [],
    amenities: {
      security: false,
      infrastructure: false,
      residential: false,
      customized: false,
      green: false,
    },
    location: "",
    brochure: null,
    paymentPlan: null,
  });

  const [newPlan, setNewPlan] = useState({ title: "", size: "", type: "", noOfFloors: "", image: null });

  const [mapPosition, setMapPosition] = useState(null);
  const [allowPick, setAllowPick] = useState(false);

  const redPin = new L.Icon({
    iconUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });

  // component that handles click when "Pick Location" mode is on
  function LocationPicker({ position, setPosition, setAddress, allowPick }) {
    useMapEvents({
      click(e) {
        if (!allowPick) return;
        const { lat, lng } = e.latlng;
        setPosition(e.latlng);
        fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`
        )
          .then((res) => res.json())
          .then((data) => {
            setAddress(data.display_name);
          })
          .catch(() => setAddress("Unknown location"));
      },
    });

    return position ? <Marker position={position} icon={redPin} /> : null;
  }

  // get current location on load
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setMapPosition({ lat: latitude, lng: longitude });
        fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
        )
          .then((res) => res.json())
          .then((data) =>
            setFormData((prev) => ({ ...prev, location: data.display_name }))
          );
      },
      () => {
        // fallback to Hyderabad
        setMapPosition({ lat: 17.385, lng: 78.4867 });
        setFormData((prev) => ({
          ...prev,
          location: "Hyderabad, Telangana, India",
        }));
      }
    );
  }, []);



  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e, field) => {
    const files = Array.from(e.target.files);

    setFormData((prev) => {
      if (field === "gallery") {
        return {
          ...prev,
          gallery: [...prev.gallery, ...files], // keep it an array
        };
      }
      return { ...prev, [field]: files[0] }; // single file fields
    });
  };


  const handleUSPChange = (index, field, value) => {
    const updated = [...formData.usps];
    updated[index][field] = value;
    setFormData((prev) => ({ ...prev, usps: updated }));
  };


  const addUSP = () => {
    setFormData((prev) => ({
      ...prev,
      usps: [...prev.usps, { title: "", content: "" }],
    }));
  };

  const handleFloorPlanChange = (index, field, value) => {
    const updated = [...formData.floorPlans];
    updated[index][field] = value;
    setFormData((prev) => ({ ...prev, floorPlans: updated }));
  };

  const addFloorPlan = () => {
    setFormData((prev) => ({
      ...prev,
      floorPlans: [...prev.floorPlans, { title: "", size: "", type: "", image: null }],
    }));
  };
  const [showPicker, setShowPicker] = useState(false);
  const mapRef = useRef(null);
  const pickerMapRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (window.google && !mapRef.current) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const map = new window.google.maps.Map(document.getElementById("map"), {
            center: { lat: latitude, lng: longitude },
            zoom: 14,
          });
          mapRef.current = map;

          const marker = new window.google.maps.Marker({
            position: { lat: latitude, lng: longitude },
            map: map,
          });

          const geocoder = new window.google.maps.Geocoder();
          geocoder.geocode(
            { location: { lat: latitude, lng: longitude } },
            (results, status) => {
              if (status === "OK" && results[0]) {
                setFormData((prev) => ({
                  ...prev,
                  location: results[0].formatted_address,
                }));
              }
            }
          );
        },
        () => alert("Unable to get your location.")
      );
    }
  }, []);

  useEffect(() => {
    if (showPicker && window.google) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        const pickerMap = new window.google.maps.Map(
          document.getElementById("picker-map"),
          {
            center: { lat: latitude, lng: longitude },
            zoom: 14,
          }
        );
        pickerMapRef.current = pickerMap;

        const marker = new window.google.maps.Marker({
          position: { lat: latitude, lng: longitude },
          map: pickerMap,
          draggable: true,
        });
        markerRef.current = marker;

        const geocoder = new window.google.maps.Geocoder();

        pickerMap.addListener("click", (e) => {
          marker.setPosition(e.latLng);
          geocoder.geocode({ location: e.latLng }, (results, status) => {
            if (status === "OK" && results[0]) {
              setFormData((prev) => ({
                ...prev,
                location: results[0].formatted_address,
              }));
            }
          });
        });
      });
    }
  }, [showPicker]);


  return (
    <div className="d-flex" style={{ background: "#fafbfc" }}>
      <LeftNav />
      <div className="main-content flex-grow-1">
        <TopNav />
        <div className="p-3">

          <div className="manage-project card p-4">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="manage-addnewproject  mb-2"><img src={leftarrow} alt="back" width={24} height={24} className="me-2" style={{ cursor: "pointer" }} onClick={() => {
                navigate(-1)
              }} />Add New Project</h5>
              <button className="btn btn-light">
                <i className="bi bi-three-dots-vertical"></i>
              </button>
            </div>

            {/* Basic Info */}
            <div className="section card p-3 mb-4">
              <h6 className="projects-basic mb-3">Basic Information</h6>
              <label className="form-label projects-name mt-2 mb-2">Project Name</label>
              <input
                type="text"
                name="projectName"
                className="form-control projects-input mb-3"
                placeholder="Enter Project Name"
                value={formData.projectName}
                onChange={handleChange}
              />
              <label className="form-label">Upload Project Logo</label>
              {formData.projectLogo ? (
                // ✅ Show full image preview inside the upload box
                <div
                  className="upload-box border rounded d-flex align-items-center justify-content-center w-100 mt-2 position-relative"
                  style={{
                    width: '100%',
                    height: "150px", // you can adjust height
                    borderStyle: "dashed",
                    overflow: "hidden",
                  }}
                >
                  {/* Full image preview */}
                  <img
                    src={URL.createObjectURL(formData.projectLogo)}
                    alt="Logo Preview"
                    style={{
                      width: "100%",
                      height: "150px",
                      maxHeight: "100%", // prevent overflowing vertically
                      objectFit: "contain",
                    }}
                  />

                  {/* Delete button floating top-right */}
                  <button
                    type="button"
                    className="btn border-0 bg-transparent p-0 position-absolute"
                    style={{ top: "8px", right: "8px" }}
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, projectLogo: null }))
                    }
                  >
                    <img
                      src={deleteicon}
                      alt="remove"
                      style={{ width: "20px", height: "20px" }}
                    />
                  </button>
                </div>
              ) : (
                // ✅ Upload box (default state)
                <div
                  className="upload-box border rounded d-flex flex-column align-items-center justify-content-center w-100 mt-2"
                  style={{
                    height: "150px",
                    borderStyle: "dashed",
                    cursor: "pointer",
                  }}
                  onClick={() => document.getElementById("projectLogoUpload").click()}
                >
                  <img src={imageplus} alt="upload" className="mb-2" />
                  <p className="text-muted m-0">Upload Project Logo (JPG/PNG)</p>
                  <input
                    type="file"
                    className="d-none"
                    id="projectLogoUpload"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        setFormData((prev) => ({ ...prev, projectLogo: file }));
                      }
                    }}
                  />
                </div>
              )}



              <div className="d-flex justify-content-between mt-3 w-100">
                <div className="projects-format">
                  Supported formats: PNG, JPEG
                </div>
                <div className="projects-format">
                  Max size: 25MB
                </div>
              </div>



            </div>

            {/* Commission */}
            <div className="section card p-3 mb-4">
              <h6 className="projects-basic mb-3">Commission Details</h6>

              {/* Row for commission and payout */}
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label projects-label">Agent Commission %</label>
                  <input
                    type="number"
                    name="agentCommission"
                    className="form-control projects-input"
                    value={formData.agentCommission}
                    onChange={handleChange}
                    placeholder="0"
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label projects-label">Payout After %</label>
                  <input
                    type="number"
                    name="payoutAfter"
                    className="form-control projects-input"
                    value={formData.payoutAfter}
                    onChange={handleChange}
                    placeholder="0"
                  />
                </div>
              </div>

              {/* Upload Payment Section */}
              {formData.paymentDocument ? (
                // ✅ Show uploaded file
                <div
                  className="uploaded-file d-flex align-items-center p-2 border rounded"
                  style={{ height: "56px" }}
                >
                  <img src={pdficonred} alt="PDF" className="me-2" width={40} height={40} />

                  <div className="flex-grow-1 d-flex justify-content-between align-items-center">
                    <div>
                      <div className="mb-0 file-uploadedtext">File Uploaded</div>
                      <div className="file-uploadedtextplain mt-1">
                        {formData.paymentDocument.name}
                      </div>
                    </div>

                    {/* Delete button */}
                    <button
                      type="button"
                      className="btn border-0 bg-transparent p-0 ms-2"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, paymentDocument: null }))
                      }
                    >
                      <img
                        src={deleteicon}
                        alt="remove"
                        style={{ width: "20px", height: "20px" }}
                      />
                    </button>
                  </div>
                </div>
              ) : (
                // ✅ Default upload box
                <div
                  className="upload-box border rounded d-flex flex-column align-items-center justify-content-center w-100 mt-2"
                  style={{
                    height: "100px",
                    borderStyle: "dashed",
                    cursor: "pointer",
                  }}
                  onClick={() => document.getElementById("paymentUpload").click()}
                >
                  <img src={pdficon} alt="upload" className="mb-2" />
                  <p className="text-muted m-0">
                    Upload Payment <a href="#">Terms & Conditions</a>
                  </p>




                  <input
                    type="file"
                    className="d-none"
                    id="paymentUpload"
                    accept="application/pdf"   // 👈 only allow PDF
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        setFormData((prev) => ({ ...prev, paymentDocument: file }));
                      }
                    }}
                  />
                </div>
              )}

            </div>


            {/* Overview */}
            <div className="section card p-3 mb-4">
              <h6 className="projects-basic mb-3">Project Overview</h6>
              <div className="position-relative">
                <textarea
                  name="projectOverview"
                  className="form-control pe-5"
                  rows="4"
                  maxLength={900}   // ✅ limit to 900 characters
                  value={formData.projectOverview}
                  onChange={handleChange}
                  placeholder="Enter Project Overview"
                ></textarea>
                <small
                  className="text-muted position-absolute"
                  style={{ bottom: "8px", right: "12px" }}
                >
                  {formData.projectOverview.length}/900
                </small>
              </div>
            </div>


            {/* USPs */}
            <div className="section card p-3 mb-4">
              <h6 className="projects-basic mb-3">Project USPs</h6>
              {formData.usps.map((usp, i) => (
                <div key={i} className="mb-3">
                  {/* USP Title */}
                  <label className="form-label projects-label">USP {i + 1} Title </label>
                  <input
                    type="text"
                    className="form-control projects-input mb-2"
                    value={usp.title}
                    onChange={(e) => handleUSPChange(i, "title", e.target.value)}
                  />

                  {/* USP Content */}
                  <label className="form-label projects-label mt-3">USP Content</label>
                  <div className="position-relative">
                    <textarea
                      className="form-control pe-5"
                      rows="2"
                      maxLength={120} // ✅ max 120 chars
                      value={usp.content}
                      onChange={(e) => handleUSPChange(i, "content", e.target.value)}
                    />
                    <small
                      className="text-muted position-absolute"
                      style={{ bottom: "8px", right: "12px" }}
                    >
                      {usp.content.length}/120
                    </small>
                  </div>
                </div>
              ))}
              <button className="projects-uspbtn" onClick={addUSP}>
                <span className="projects-uspbtntext"> + Add USP</span>
              </button>
            </div>


            {/* Property Specs */}
            <div className="section card p-3 mb-4">
              <h6 className="projects-basic mb-3">Property Specifications</h6>

              {/* Project Type */}
              <div className="mb-3">
                <select
                  className="form-select custom-select projects-input"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                >
                  <option value="">Select Project Type</option>
                  <option value="Residential Apartment">Residential Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Plot">Plot</option>
                </select>
              </div>

              {/* Project Community */}
              <div className="mb-3">
                <select
                  className="form-select custom-select projects-input"
                  name="projectCommunity"
                  value={formData.projectCommunity}
                  onChange={handleChange}
                >
                  <option value="">Select Project Community</option>
                  <option value="Gated">Gated Community</option>
                  <option value="Non-Gated">Non-Gated</option>
                </select>
              </div>

              {/* Project Status */}
              <div className="mb-3">
                <select
                  className="form-select custom-select projects-input"
                  name="projectStatus"
                  value={formData.projectStatus}
                  onChange={handleChange}
                >
                  <option value="">Select Project Status</option>
                  <option value="Ongoing">Ongoing</option>
                  <option value="Completed">Completed</option>
                  <option value="Upcoming">Upcoming</option>
                </select>
              </div>

              {/* Completion Date */}
              <div className="position-relative mb-3">
                <input
                  type="text"
                  name="completionDate"
                  className="form-control projects-input"
                  placeholder="Project Completion Date"
                  value={formData.completionDate}
                  onChange={handleChange}
                />
                <img
                  src={calendar}
                  alt="calendar"
                  className="position-absolute"
                  style={{ right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
                />
              </div>
              <div className="mb-3">
                <div className="projects-label mb-2">Project Area</div>
                <input
                  type="number"
                  name="noOfUnits"
                  className="form-control projects-input"
                  placeholder="Enter Area"
                  value={formData.noOfUnits}
                  onChange={handleChange}
                />
              </div>

              {/* Price per SFT/SQYD */}
              <div className="projects-label mb-2">Price per SFT/SQYD</div>
              <div className="mb-3 position-relative">

                <input
                  type="number"
                  name="pricePerSqFt"
                  className="form-control projects-input pe-5"
                  placeholder="0"
                  value={formData.pricePerSqFt}
                  onChange={handleChange}
                />
                <select
                  className="price-unit-inside"
                  name="priceUnit"
                  value={formData.priceUnit}
                  onChange={handleChange}
                >
                  <option value="SFT">SFT</option>
                  <option value="SQYD">SQYD</option>
                </select>
              </div>

              {/* No of Units */}
              <div className="mb-3">
                <div className="projects-label mb-2">No of Units</div>
                <input
                  type="number"
                  name="noOfUnits"
                  className="form-control projects-input"
                  placeholder="0"
                  value={formData.noOfUnits}
                  onChange={handleChange}
                />
              </div>

              {/* No of Floors + Towers */}
              <div className="row mb-3">
                {/* No of Floors */}
                <div className="col-md-6">
                  <label className="projects-label mb-2">No of Floors</label>
                  <input
                    type="number"
                    name="noOfFloors"
                    className="form-control projects-input"
                    placeholder="0"
                    value={formData.noOfFloors}
                    onChange={handleChange}
                  />
                </div>

                {/* No of Towers */}
                <div className="col-md-6">
                  <label className="projects-label mb-2">No of Towers</label>
                  <input
                    type="number"
                    name="noOfTowers"
                    className="form-control projects-input"
                    placeholder="0"
                    value={formData.noOfTowers}
                    onChange={handleChange}
                  />
                </div>
              </div>


              {/* RERA ID */}
              <div className="mb-3">
                <div className="projects-label mb-2">Enter RERA ID</div>
                <input
                  type="text"
                  name="reraId"
                  className="form-control projects-input"
                  placeholder="Enter RERA ID"
                  value={formData.reraId}
                  onChange={handleChange}
                />
              </div>
            </div>




            {/* Pricing */}
            {/* Property Pricing */}
            <div className="section card p-3 mb-4">
              <h6 className="projects-basic mb-3">Property Pricing</h6>

              {/* Budget */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="projects-label mb-2">From</label>
                  <div className="position-relative">
                    <span
                      className="position-absolute"
                      style={{
                        left: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "#808080",
                        fontWeight: "600",
                      }}
                    >
                      ₹
                    </span>
                    <input
                      type="number"
                      name="budget.min"
                      className="form-control projects-input ps-4"
                      placeholder="0"
                      value={formData.budget.min}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          budget: { ...prev.budget, min: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="projects-label mb-2">To</label>
                  <div className="position-relative">
                    <span
                      className="position-absolute"
                      style={{
                        left: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "#808080",
                        fontWeight: "600",
                      }}
                    >
                      ₹
                    </span>
                    <input
                      type="number"
                      name="budget.max"
                      className="form-control projects-input ps-4"
                      placeholder="0"
                      value={formData.budget.max}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          budget: { ...prev.budget, max: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Extra Costs */}
              {[
                { name: "amenitiesCost", label: "Amenities cost" },
                { name: "carParking", label: "Car parking cost" },
                { name: "extraCarParking", label: "Extra car parking cost" },
                { name: "eastFacing", label: "East facing premium" },
                { name: "cornerPremium", label: "Corner premium" },
                { name: "floorRise", label: "Floor rise charges" },
                { name: "corpusFund", label: "Corpus fund" },
                { name: "maintenance", label: "Maintenance" },
              ].map((field, i) => (
                <div className="mb-3 position-relative" key={i}>
                  <input
                    type="number"
                    name={field.name}
                    className="form-control projects-input pe-5"
                    placeholder={field.label}
                    value={formData.extraCosts[field.name] || ""}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        extraCosts: { ...prev.extraCosts, [field.name]: e.target.value },
                      }))
                    }
                  />
                  {/* Unit dropdown inside input */}
                  <select
                    className="price-unit-inside"
                    name={`${field.name}Unit`}
                    value={formData.extraCosts[`${field.name}Unit`] || "SFT"}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        extraCosts: { ...prev.extraCosts, [`${field.name}Unit`]: e.target.value },
                      }))
                    }
                  >
                    <option value="SFT">SFT</option>
                    <option value="SQYD">SQYD</option>
                  </select>
                </div>
              ))}
            </div>

            <div className="section  card p-3 mb-4">
              <h6 className="projects-basic mb-3">Floor Plans</h6>

              {/* Upload box */}
              <div
                className="upload-box border rounded d-flex flex-column align-items-center justify-content-center w-100 mb-3"
                style={{
                  height: "150px",
                  width: "100%",
                  borderStyle: "dashed",
                  cursor: "pointer",
                  position: "relative",
                  overflow: "hidden",
                }}
                onClick={() => document.getElementById("floorPlanUpload").click()}
              >
                {newPlan.preview ? (
                  // ✅ Show preview when file is selected (full box cover)
                  <img
                    src={newPlan.preview}
                    alt="floor plan preview"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover", // 👈 fills box
                    }}
                  />
                ) : (
                  // ✅ Default state (before upload)
                  <>
                    <img src={imageplus} alt="image-plus" />
                    <p className="text-muted m-0">
                      Drag and Drop file here or <span className="text-primary">Choose File</span>
                    </p>
                  </>
                )}

                {/* Hidden input */}
                <input
                  type="file"
                  className="d-none"
                  id="floorPlanUpload"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      setNewPlan((prev) => ({
                        ...prev,
                        image: file,
                        preview: URL.createObjectURL(file), // 👈 create preview
                      }));
                    }
                  }}
                />
              </div>


              {/* Single input form */}
              <div className="projects-label mb-2">Title</div>
              <input
                type="text"
                placeholder="Enter Name"
                className="form-control projects-input mb-2"
                value={newPlan.title}
                onChange={(e) => setNewPlan((prev) => ({ ...prev, title: e.target.value }))}
              />

              <div className="row mb-2">
                {/* Size */}
                <div className="col-md-6">
                  <label className="projects-label mb-2">Size (SFT/SQYD)</label>
                  <input
                    type="number"
                    placeholder="0"
                    className="form-control projects-input"
                    value={newPlan.size}
                    onChange={(e) => setNewPlan((prev) => ({ ...prev, size: e.target.value }))}
                  />
                </div>

                {/* Type */}
                <div className="col-md-6">
                  <label className="projects-label mb-2">Type</label>
                  <select
                    className="form-select projects-input"
                    value={newPlan.type}
                    onChange={(e) => setNewPlan((prev) => ({ ...prev, type: e.target.value }))}
                  >
                    <option value="">Select Type</option>
                    <option>1 BHK</option>
                    <option>2 BHK</option>
                    <option>3 BHK</option>
                  </select>
                </div>
              </div>

              <div className="projects-label mb-2 mt-2">No Of Floors</div>
              <input
                type="number"
                placeholder="No of Floors"
                className="form-control projects-input mb-3"
                value={newPlan.noOfFloors || ""}
                onChange={(e) => setNewPlan((prev) => ({ ...prev, noOfFloors: e.target.value }))}
              />

              {/* Add button */}
              <div className="text-end">
                <button
                  className="projects-floorplanbtn mb-3"
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      floorPlans: [...prev.floorPlans, newPlan],
                    }));
                    setNewPlan({ title: "", size: "", type: "", noOfFloors: "", image: null });
                  }}
                >
                  <span className="projects-uspbtntext">Add Floor Plan</span>
                </button>
              </div>


              <div className="floor-plan-preview-grid">
                {formData.floorPlans.map((plan, i) => (
                  <div
                    key={i}
                    className="floor-plan-card"
                  >
                    {plan.image ? (
                      <img
                        src={URL.createObjectURL(plan.image)}
                        alt="floor plan"
                        className="floor-plan-img"
                      />
                    ) : (
                      <div className="floor-plan-img placeholder d-flex align-items-center justify-content-center">
                        <i className="bi bi-image" style={{ fontSize: "24px", color: "#bbb" }}></i>
                      </div>
                    )}
                    <div className="floor-minitext mt-3 d-flex justify-content-between align-items-center">
                      <span>{plan.title || "Untitled"}</span>
                      <div className="position-relative">
                        <img
                          src={dots}
                          width={24}
                          height={24}
                          alt="options"
                          style={{ cursor: "pointer" }}
                          onClick={() => setMenuOpenIndex(menuOpenIndex === i ? null : i)}
                        />
                        {menuOpenIndex === i && (
                          <div
                            className="position-absolute bg-white border rounded shadow-sm p-2"
                            style={{ top: "30px", right: 0, zIndex: 10 }}
                          >
                            <button
                              className="btn btn-sm w-100 text-danger"
                              onClick={() => {
                                setFormData((prev) => ({
                                  ...prev,
                                  floorPlans: prev.floorPlans.filter((_, idx) => idx !== i),
                                }));
                                setMenuOpenIndex(null);
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="floor-minitextlabel mt-2" style={{ fontSize: "12px" }}>
                      Size: {plan.size || "N/A"}
                    </div>
                    <div className="floor-minitextlabel mt-2" style={{ fontSize: "12px" }}>
                      Type: {plan.type || "N/A"}
                    </div>

                  </div>
                ))}
              </div>


            </div>



            {/* Amenities */}
            <div className="p-3 mb-4">
              <h6 className="projects-basic mb-3">Amenities</h6>

              {/* Tabs */}
              <div className="d-flex gap-2 mb-4 mt-2 flex-wrap amenity-tabs">
                {[
                  { key: "security", label: "Security" },
                  { key: "infrastructure", label: "Basic Infrastructure" },
                  { key: "recreational", label: "Recreational Amenities" },
                  { key: "convenience", label: "Convenience Amenities" },
                  { key: "others", label: "Other Amenities" },
                ].map((cat) => (
                  <button
                    key={cat.key}
                    type="button"
                    className={`amenity-tab ${formData.activeAmenityTab === cat.key ? "active" : ""
                      }`}
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, activeAmenityTab: cat.key }))
                    }
                  >
                    {cat.label}
                  </button>
                ))}
              </div>


              {/* Cards */}
              <div className="row">
                {(formData.activeAmenityTab === "security"
                  ? [
                    { key: "hr", label: "24/7 Security personnel", icon: hr },
                    { key: "cctv", label: "CCTV", icon: cctv },
                    { key: "accesscontrol", label: "Access control", icon: accesscontrol },
                    { key: "undercar", label: "Under car scanner", icon: undercar },
                    { key: "deliverybox", label: "Smart delivery boxes", icon: deliverybox },
                    { key: "basement", label: "Basement security", icon: basement },
                  ]
                  : formData.activeAmenityTab === "infrastructure"
                    ? [
                      { key: "watersupply", label: "Water Supply", icon: watersupply },
                      { key: "parking", label: "Parking", icon: parking },
                      { key: "power", label: "Power Backup", icon: power },
                      { key: "sewage", label: "Sewage Treatment", icon: sewage },
                      { key: "elevator", label: "Elevator", icon: elevator },
                    ]
                    : formData.activeAmenityTab === "recreational"
                      ? [
                        { key: "swimming", label: "Swimming Pool", icon: swimming },
                        { key: "gym", label: "Gym", icon: gym },
                        { key: "kidsplay", label: "Kids Play Area", icon: kidsplay },
                        { key: "club", label: "Club House", icon: club },
                        { key: "partyroom", label: "Party Room", icon: partyroom },
                        { key: "theater", label: "Theater", icon: theater },
                        { key: "garden", label: "Garden", icon: garden },
                        { key: "partyarea", label: "Party Area", icon: partyarea },
                        { key: "yogacenter", label: "Yoga Center", icon: yogacenter },
                        { key: "shuttle", label: "Shuttle Court", icon: shuttle },
                        { key: "cricket", label: "Cricket practice net", icon: cricket },
                        { key: "football", label: "Football court", icon: football },
                        { key: "basketball", label: "Basketball Court", icon: basketball},
                        { key: "meditaion", label: "Meditation area", icon: meditaion },
                        { key: "jogging", label: "Jogging track", icon: jogging },
                        { key: "skating", label: "Skating rink", icon: skating },
                        { key: "cycling", label: "Cycling Path", icon: cycling },
                        

                      ]
                      : formData.activeAmenityTab === "convenience"
                        ? [
                          { key: "retail", label: "Retail Shops", icon: retail },
                          { key: "restaurant", label: "Restaurant", icon: restaurant },
                          { key: "medical", label: "Medical Center", icon: medical },
                          { key: "diagnostic", label: "Diagnostic Lab", icon: diagnostic },
                          { key: "grocery", label: "Grocery Store", icon: grocery },
                          { key: "atm", label: "ATM", icon: atm },
                          { key: "laundry", label: "Laundry", icon: laundry },
                          { key: "internet", label: "Internet", icon: internet },
                        ]
                        : [
                          { key: "petfriendly", label: "Pet Friendly", icon: petfriendly },
                          { key: "carwash", label: "Car Wash", icon: carwash },
                          { key: "solar", label: "Solar Panels", icon: solar },
                          { key: "led", label: "LED Lighting", icon: led },
                          { key: "balcony", label: "Balcony", icon: balcony },
                          { key: "mini", label: "Mini Theater", icon: mini },
                          { key: "lounge", label: "Lounge", icon: lounge },
                          { key: "wifi", label: "WiFi", icon: wifi },
                          { key: "trash", label: "Trash Disposal", icon: trash },
                          { key: "onsite", label: "On-site Services", icon: onsite },
                          { key: "parkingarea", label: "Visitor Parking", icon: parkingarea },
                          { key: "saloon", label: "Salon", icon: saloon },
                        ]
                ).map((item) => (
                  <div className="col-md-3 mb-3" key={item.key}>
                    <label className="amenity-card">
                      <img src={item.icon} alt={item.label} />
                      <span className="label-manage-project">{item.label}</span>
                      <input
                        type="checkbox"
                        checked={formData.amenities?.[item.key] || false}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            amenities: {
                              ...prev.amenities,
                              [item.key]: e.target.checked,
                            },
                          }))
                        }
                      />
                    </label>
                  </div>

                ))}
              </div>
            </div>


            {/* Location */}
            <div className="section card p-3 mb-4">
              <h6 className="fw-bold mb-3">Location</h6>

              {/* Map container */}
              <div className="map-placeholder mb-2" style={{ height: "300px" }}>
                {mapPosition && (
                  <MapContainer
                    center={mapPosition}
                    zoom={15}
                    style={{ height: "100%", width: "100%", borderRadius: "10px" }}
                  >
                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution="&copy; OpenStreetMap contributors"
                    />
                    <LocationPicker
                      position={mapPosition}
                      setPosition={setMapPosition}
                      setAddress={(addr) =>
                        setFormData((prev) => ({ ...prev, location: addr }))
                      }
                      allowPick={allowPick}
                    />
                  </MapContainer>
                )}
              </div>

              {/* Selected address */}
              <div className="text-secondary mb-2">
                <i className="bi bi-geo-alt text-danger me-2"></i>
                {formData.location || "Fetching current location..."}
              </div>

              {/* Button: Pick Location */}
              <div className="text-end">
                <button
                  className={` ${allowPick ? "btn-pick-location" : "btn-pick-location"}`}
                  onClick={() => setAllowPick(!allowPick)}
                >
                  <span className="btn-pick-locationtext">{allowPick ? "Done" : "Pick Location"}</span>
                </button>
              </div>
            </div>




            {/* Thumbnail */}
            <div className="section card p-3 mb-4">
              <h6 className="projects-basic mb-3">Project Thumbnail</h6>

              {/* Main Thumbnail */}
              {/* Main Thumbnail */}
              <div className="thumbnail-upload mb-3">
                {formData.projectThumbnail ? (
                  <div className="thumbnail-preview">
                    <img
                      src={URL.createObjectURL(formData.projectThumbnail)}
                      alt="Project Thumbnail"
                      className="thumbnail-img"
                    />
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, projectThumbnail: null }))
                      }
                    >
                      <img src={redclose} alt="remove" />
                    </button>
                  </div>
                ) : (

                  <label className="upload-box upload-large ">
                    <input
                      type="file"
                      hidden
                      onChange={(e) => handleFileChange(e, "projectThumbnail")}
                    />
                    <img src={imageplus} alt="upload" />
                    <p className="text-muted">
                      Drag and Drop file here or <span className="choose-file">Choose File</span>
                    </p>
                  </label>

                )}
              </div>


              {/* Gallery */}
              <h6 className="projects-basic mb-2">Gallery</h6>
              <div className="d-flex gap-2 flex-wrap">
                {/* Render previews if gallery is an array */}
                {Array.isArray(formData.gallery) &&
                  formData.gallery.map((file, index) => (
                    <div key={index} className="gallery-box">
                      <img src={URL.createObjectURL(file)} alt={`Gallery ${index + 1}`} />
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => {
                          const newGallery = formData.gallery.filter((_, i) => i !== index);
                          setFormData((prev) => ({ ...prev, gallery: newGallery }));
                        }}
                      >
                        <img src={redclose} alt="remove" />
                      </button>
                    </div>
                  ))}

                {/* Empty slots (max 5 total) */}
                {Array.isArray(formData.gallery) &&
                  formData.gallery.length < 5 &&
                  [...Array(5 - formData.gallery.length)].map((_, i) => (
                    <label key={i} className="upload-box1 ">
                      <input
                        type="file"
                        hidden
                        onChange={(e) => handleFileChange(e, "gallery")}
                      />
                      <img src={imageplus} alt="upload" />
                    </label>
                  ))}
              </div>

            </div>


            {/* Brochure */}
            <div className="section card p-3 mb-4">
              <h6 className="projects-basic mb-3">Project Brochure</h6>

              {/* Upload Box */}
              {!formData.brochure ? (
                <>
                  <label className="upload-box upload-large brochure-box">
                    <input
                      type="file"
                      hidden
                      accept="application/pdf"
                      onChange={(e) => handleFileChange(e, "brochure")}
                    />
                    <img src={pdficon} alt="upload" />
                    <p className="text-muted">
                      Drag and Drop file here or <span className="choose-file">Choose File</span>
                    </p>
                  </label>

                  {/* Footer Info BELOW the box */}
                  <div className="d-flex justify-content-between mt-1 text-muted small">
                    <span>Supported formats: PDF</span>
                    <span>Max size: 25MB</span>
                  </div>
                </>
              ) : (
                <div className="uploaded-file d-flex align-items-center p-2" style={{ height: "56px" }}>
                  <img src={pdficonred} alt="PDF" className="me-2" width={40} height={40} />

                  {/* Text block + delete inside */}
                  <div className="flex-grow-1 d-flex justify-content-between align-items-center">
                    <div>
                      <div className="mb-0 file-uploadedtext">File Uploaded</div>
                      <div className="file-uploadedtextplain mt-1">{formData.brochure.name}</div>
                    </div>

                    {/* Delete button at the end of text block */}
                    <button
                      type="button"
                      className="btn border-0 bg-transparent p-0 ms-2"
                      onClick={() => setFormData((prev) => ({ ...prev, brochure: null }))}
                    >
                      <img src={deleteicon} alt="remove" style={{ width: "20px", height: "20px" }} />
                    </button>
                  </div>
                </div>








              )}
            </div>



            {/* Payment Plans */}
            <div className="section card p-3 mb-4">
              <h6 className="fw-bold mb-3">Payment Plans</h6>

              {/* Upload Box */}
              {!formData.paymentPlan ? (
                <>
                  <label className="upload-box upload-large brochure-box">
                    <input
                      type="file"
                      hidden
                      accept="application/pdf"
                      onChange={(e) => handleFileChange(e, "paymentPlan")}
                    />
                    <img src={excelicon} alt="upload" />
                    <p className="text-muted">
                      Drag and Drop file here or <span className="choose-file">Choose File</span>
                    </p>
                  </label>

                  {/* Footer Info BELOW the box */}
                  <div className="d-flex justify-content-between mt-1 text-muted small">
                    <span>Supported formats: PDF</span>
                    <span>Max size: 10MB</span>
                  </div>
                </>
              ) : (
                <div className="uploaded-file d-flex align-items-center p-2" style={{ height: "56px" }}>
                  <img src={exceliconred} alt="Excel" className="me-2" width={40} height={40} />

                  {/* Text block + delete inside */}
                  <div className="flex-grow-1 d-flex justify-content-between align-items-center">
                    <div>
                      <div className="mb-0 file-uploadedtext">File Uploaded</div>
                      <div className="file-uploadedtextplain mt-1">{formData.paymentPlan.name}</div>
                    </div>

                    {/* Delete button at the end of text block */}
                    <button
                      type="button"
                      className="btn border-0 bg-transparent p-0 ms-2"
                      onClick={() => setFormData((prev) => ({ ...prev, paymentPlan: null }))}
                    >
                      <img src={deleteicon} alt="remove" style={{ width: "20px", height: "20px" }} />
                    </button>
                  </div>
                </div>
              )}
            </div>


            {/* Upload Button */}
            <div className="text-end">
              <button className="upload-manageproject px-5">
                <span className="upload-manageprojecttext">UPLOAD</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
