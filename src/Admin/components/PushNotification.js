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
    { value: "basic", label: "Basic Package" },
    { value: "standard", label: "Standard Package" },
    { value: "premium", label: "Premium Package" },
  ];

  const actionOptions = [
    { value: "open_app", label: "Open App" },
    { value: "open_link", label: "Open Link" },
    { value: "call_us", label: "Call Us" },
  ];

  const options = [
    "All Users",
    "All Non-Subscribers",
    "All Subscribers",
    "All Unsubscribers",
    "All Inactive Users",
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
        <div className="p-4">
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
                    {/* <div className="credits-box d-flex justify-content-between align-items-center">
              <div>
                <p className="mb-0 credits-label mt-2">Available credits</p>
                <h5 className="credits-value mt-4">{credits}</h5>
              </div>
              <Button className="btn-add-credit">
               <span className="btn-add-credittext"> Add Credit</span>
                </Button>
            </div> */}

                {/* ✅ Send To Section - Top */}
                <div className="send-to-box-top mb-3">
                  <Form.Label>Send to</Form.Label>
                 
                  <div className="d-flex gap-4 mt-2">
                    <Form.Check
                      type="checkbox"
                      id="agents"
                      label="Agents"
                      className="checkbox-inline"
                    />
                    <Form.Check
                      type="checkbox"
                      id="agency"
                      label="Agency"
                      className="checkbox-inline"
                    />
                    <Form.Check
                      type="checkbox"
                      id="builders"
                      label="Builders"
                      className="checkbox-inline"
                    />
                  </div>
                  </div>
              


                <Form.Group className="mb-3">
                  <Form.Label>City</Form.Label>
                  <Form.Select className="push-input">
                    <option>Select city</option>
                    {cityOptions.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Package</Form.Label>
                  <Form.Select className="push-input">
                    <option>Select package</option>
                    {packageOptions.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.label}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Notification Title</Form.Label>
                  <Form.Control type="text" className="push-input"  placeholder="Enter notification title..." />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Notification Body</Form.Label>
                  <Form.Control as="textarea" rows={3} placeholder="Enter notification message..." />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Call to action</Form.Label>
                  <Form.Select className="push-input">
                    <option>Select</option>
                    {actionOptions.map((a) => (
                      <option key={a.value} value={a.value}>
                        {a.label}
                      </option>
                    ))}
                  </Form.Select>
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
