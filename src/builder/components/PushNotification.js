import React, { useState } from "react";
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";
import { Form, Button, Card } from "react-bootstrap";
import imageplus from "../assets/img/imageplus3.svg"; 
import "../assets/styles/PushNotification.css";
import Reports from "../components/PushNotificationReports";

const PushNotification = () => {
  const [credits, setCredits] = useState(250);
  const [images, setImages] = useState([null, null]);
  const [quantity, setQuantity] = useState(1); 
  const [selected, setSelected] = useState([]);
  const [activeTab, setActiveTab] = useState("send"); // ✅ manage tab

  const cityOptions = [
    { value: "hyderabad", label: "Hyderabad" },
    { value: "bangalore", label: "Bangalore" },
    { value: "chennai", label: "Chennai" },
    { value: "mumbai", label: "Mumbai" },
  ];

  const packageOptions = [
    { value: "basic", label: "Builder Page" },
    { value: "standard", label: "Project Page" },
   
  ];

  const actionOptions = [
    { value: "open_app", label: "Open App" },
    { value: "open_link", label: "Open Link" },
    { value: "call_us", label: "Call Us" },
  ];

  const options = [
    "All Agents",
    "Registered Agents",
    "Non Registered Agents",
   
  ];

  const handleCheck = (option) => {
    if (option === "All Users") {
      if (selected.includes("All Users")) {
        setSelected([]);
      } else {
        setSelected(options);
      }
    } else {
      let updated = [];
      if (selected.includes(option)) {
        updated = selected.filter((item) => item !== option);
      } else {
        updated = [...selected, option];
      }

      if (updated.length === options.length - 1 && !updated.includes("All Users")) {
        updated.push("All Users");
      }
      if (updated.length < options.length && updated.includes("All Users")) {
        updated = updated.filter((item) => item !== "All Users");
      }

      setSelected(updated);
    }
  };

  const handleImageChange = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const updatedImages = [...images];
        updatedImages[index] = reader.result;
        setImages(updatedImages);
      };
      reader.readAsDataURL(file);
    }
  };
 

  return (
    <div className="d-flex">
      <LeftNav />
      <div className="flex-grow-1">
        <TopNav />
        <div className="p-3">
        <div className="push-container">
            <div className="push-notifheader mt-3">Send Push Notification</div>
            <div className="push-tabs mt-2">
  <div className="tab-wrapper">
    <button
      className={`tab-btn ${activeTab === "send" ? "active" : ""}`}
      onClick={() => setActiveTab("send")}
    >
      Send
    </button>
    <button
      className={`tab-btn ${activeTab === "reports" ? "active" : ""}`}
      onClick={() => setActiveTab("reports")}
    >
      Reports
    </button>
  </div>
</div>

          <Card className="push-card">

            {activeTab === "send" && (
              <Form className="push-form">
                    <div className="credits-box1 d-flex justify-content-between align-items-center">
              <div>
                <p className="mb-0 credits-label mt-2">Available credits</p>
                <h5 className="credits-value mt-4">{credits}</h5>
              </div>
              <button className="btn-add-credit1">
               <span className="btn-add-credittext"> Add Credit</span>
                </button>
            </div>
                <Form.Group className="mb-3">
                  <Form.Label className="send-label">City</Form.Label>
                  <Form.Select className="push-input1">
                    <option>Select city</option>
                    {cityOptions.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="send-label">Project</Form.Label>
                  <Form.Select className="push-input1">
                    <option>Select Project</option>
                    {packageOptions.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.label}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="send-label">Notification Title</Form.Label>
                  <Form.Control type="text" className="push-input1"  placeholder="Enter notification title..." />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="send-label">Notification Body</Form.Label>
                  <Form.Control as="textarea" className="push-input2" rows={3} placeholder="Enter notification message..." />
                </Form.Group>

               
                {/* ✅ Send To Section */}
                <div className="send-to-box">
                  <p className="send-label">Send to</p>
                  {options.map((option) => (
                    <Form.Check
                      key={option}
                      type="checkbox"
                      id={option}
                      label={option}
                      checked={selected.includes(option)}
                      onChange={() => handleCheck(option)}
                      className={selected.includes(option) ? "checkbox-active" : "checkbox-inactive"}
                    />
                  ))}
                </div>

                {/* ✅ Upload Images */}
                <div className="upload-section">
                  <p className="upload-label">Add Images</p>

                  {[0, 1].map((i) => (
                    <div key={i} className="upload-box">
                      {images[i] ? (
                        <img src={images[i]} alt="Preview" className="upload-preview" />
                      ) : (
                        <div className="upload-inner">
                          <img src={imageplus} alt="Upload Icon" className="upload-icon-img" />
                          <p className="upload-text">
                            {i === 0 ? (
                              <>
                                <span>Image ratio 512 x 256px or 1024 x 512px</span>
                                <span className="sub-text mt-2 d-block">Max file size 1mb</span>
                              </>
                            ) : (
                              <>
                                <span>Image size 640 x 960px</span>
                                <span className="sub-text mt-2 d-block">Max file size 1mb</span>
                              </>
                            )}
                          </p>
                          <label className="upload-btn mt-2">
                            <span className="upload-imagetext">Upload Image</span>
                            <input
                              type="file"
                              accept="image/*"
                              hidden
                              onChange={(e) => handleImageChange(e, i)}
                            />
                          </label>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                 <div className="text-end">
                  <button className="btn-pushnotify">
                    <span className="btn-pushnotifytext">Send Notification</span>
                    </button>
                </div>

                {/* Submit */}
               
              </Form>
            )}

           {activeTab === "reports" && (
  <Reports />
)}

          </Card>
        </div>
        </div>
      </div>
    </div>
  );
};

export default PushNotification;
