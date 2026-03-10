import React, { useState } from "react";
import "../../assets/styles/SubscriptionPackages.css";
import { Button } from "react-bootstrap";
import LeftNav from "../../components/common/LeftNav";
import TopNav from "../../components/common/TopNav";
import medium from "../../assets/img/medium.svg";
import left from "../../assets/img/personal-left.svg";
import { useNavigate } from "react-router-dom";

export default function SubscriptionPackages() {
  const [billingCycle, setBillingCycle] = useState("monthly");
  const navigate = useNavigate();

  // -------- Monthly Packages --------
  const monthlyRow1 = [
    {
      title: "Free Package",
      subtitle: "Basic CRM access",
      price: "Free",
      features: ["✔ Basic CRM features", "✔ Limited access"],
      button: { text: "Current Plan", class: "btn-light-custom" },
    },
    {
      title: "Premium Package",
      subtitle: "No User",
      price: "₹4,999",
      cycle: "month",
      features: ["✔ Full CRM features", "✔ Advanced features"],
      button: { text: "Upgrade Now", class: "btn-purple" },
      highlight: true,
    },
    {
      title: "City Manager",
      subtitle: "1 User",
      price: "₹1,500",
      cycle: "month",
      features: ["✔ Management feature", "✔ 1 user account"],
      button: { text: "Continue", class: "btn-purple" },
      counter: true,
    },
  ];

  const monthlyRow2 = [
    {
      title: "Manager",
      subtitle: "1 User",
      price: "₹1,000",
      cycle: "month",
      features: ["✔ City level management", "✔ 1 user account"],
      button: { text: "Continue", class: "btn-purple" },
      counter: true,
    },
    {
      title: "Sub-user",
      subtitle: "1 User",
      price: "₹1,000",
      cycle: "month",
      features: ["✔ City level management", "✔ 1 user account"],
      button: { text: "Continue", class: "btn-purple" },
      counter: true,
    },
  ];

  // -------- Yearly Packages --------
  const yearlyRow1 = [
    {
      title: "Free Package",
      subtitle: "Basic CRM access",
      price: "Free",
      features: ["✔ Basic CRM features", "✔ Limited access"],
      button: { text: "Current Plan", class: "btn-light-custom" },
    },
    {
      title: "Premium Package",
      subtitle: "No User",
      price: "₹49,999",
      cycle: "year",
      features: ["✔ Full CRM features", "✔ Advanced features"],
      button: { text: "Upgrade Now", class: "btn-purple" },
      highlight: true,
    },
    {
      title: "City Manager",
      subtitle: "1 User",
      price: "₹15,000",
      cycle: "year",
      features: ["✔ Management feature", "✔ 1 user account"],
      button: { text: "Continue", class: "btn-purple" },
      counter: true,
    },
  ];

  const yearlyRow2 = [
    {
      title: "Manager",
      subtitle: "1 User",
      price: "₹10,000",
      cycle: "year",
      features: ["✔ City level management", "✔ 1 user account"],
      button: { text: "Continue", class: "btn-purple" },
      counter: true,
    },
    {
      title: "Sub-user",
      subtitle: "1 User",
      price: "₹10,000",
      cycle: "year",
      features: ["✔ City level management", "✔ 1 user account"],
      button: { text: "Continue", class: "btn-purple" },
      counter: true,
    },
  ];

  // Choose data based on billingCycle
  const row1Packages = billingCycle === "monthly" ? monthlyRow1 : yearlyRow1;
  const row2Packages = billingCycle === "monthly" ? monthlyRow2 : yearlyRow2;

  // Independent quantity for each card
  const [quantities, setQuantities] = useState({
    row1: monthlyRow1.map(() => 1),
    row2: monthlyRow2.map(() => 1),
  });

  const handleIncrease = (row, index) => {
    setQuantities((prev) => ({
      ...prev,
      [row]: prev[row].map((q, i) => (i === index ? q + 1 : q)),
    }));
  };

  const handleDecrease = (row, index) => {
    setQuantities((prev) => ({
      ...prev,
      [row]: prev[row].map((q, i) => (i === index && q > 1 ? q - 1 : q)),
    }));
  };

  // ---- Push Credits Logic ----
  const [selectedCredits, setSelectedCredits] = useState("1,000");

  const priceMap = {
    "1,000": "₹1,000",
    "10,000": "₹10,000",
    "1,00,000": "₹1,00,000",
    "2,00,000": "₹2,00,000",
  };

  return (
    <div className="d-flex" style={{ background: "#fffff" }}>
      {/* Left Navigation */}
      <LeftNav />

      {/* Main Content */}
      <div className="main-content flex-grow-1" style={{ background: "#fffff" }}>
        <TopNav />

        {/* Subscription Body */}
        <div className="p-4">
          <div className="subscription-total">
            <div className="subscription-container p-4">
              <h5 className="mb-4">
                <img
                  src={left}
                  width={24}
                  height={24}
                  alt="back"
                  className="me-2"
                  style={{cursor:"pointer"}}
                  onClick={() => navigate(-1)}
                />{" "}
                Subscription Packages
              </h5>

              {/* Tabs */}
              <div className="billing-tabs">
                <div
                  className={`tab ${billingCycle === "monthly" ? "active" : ""}`}
                  onClick={() => setBillingCycle("monthly")}
                >
                  Monthly
                </div>
                <div
                  className={`tab ${billingCycle === "yearly" ? "active" : ""}`}
                  onClick={() => setBillingCycle("yearly")}
                >
                  Yearly
                </div>
              </div>

              {/* Row 1 */}
              <div className="row justify-content-center mt-4 ">
                {row1Packages.map((pkg, idx) => (
                  <div className="col-md-3 mt-3" key={idx}>
                    <div className={`package-card ${pkg.highlight ? "premium" : ""}`}>
                      <div className="card-content">
                        <div style={{ borderBottom: "1px solid #F0F0F0" }}>
                          <h6 className="subscription-free-package">{pkg.title}</h6>
                          <p className="subscriptio-subtitle-package mt-2">
                            {pkg.subtitle}
                          </p>
                        </div>

                        <h4>
                          <span className="subscription-pkgprice">{pkg.price}</span>
                          {pkg.cycle && (
                            <span className="subscription-pkgcycle">
                              /{pkg.cycle}
                            </span>
                          )}
                        </h4>
                        <ul>
                          {pkg.features.map((f, i) => (
                            <li className="list-item-sub mt-2" key={i}>
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {pkg.counter ? (
                        <div className="d-flex align-items-center gap-2 mt-3">
                          <div className="quantity-box d-flex align-items-center">
                            <button
                              className="qty-btn"
                              onClick={() => handleDecrease("row1", idx)}
                              disabled={quantities.row1[idx] === 1}
                            >
                              −
                            </button>
                            <span className="qty-value">{quantities.row1[idx]}</span>
                            <button
                              className="qty-btn"
                              onClick={() => handleIncrease("row1", idx)}
                            >
                              +
                            </button>
                          </div>
                          <button className="btn-purple">Continue</button>
                        </div>
                      ) : (
                        <button className={`${pkg.button.class} w-100 mt-2`}>
                          <span className="pkg-button-text">{pkg.button.text}</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Row 2 */}
              <div className="row justify-content-center mt-4">
                {row2Packages.map((pkg, idx) => (
                  <div className="col-md-3 mt-3" key={idx}>
                    <div className={`package-card ${pkg.highlight ? "premium" : ""}`}>
                      <div className="card-content">
                        <div style={{ borderBottom: "1px solid #F0F0F0" }}>
                          <h6 className="subscription-free-package">{pkg.title}</h6>
                          <p className="subscriptio-subtitle-package mt-2">
                            {pkg.subtitle}
                          </p>
                        </div>

                        <h4>
                          <span className="subscription-pkgprice">{pkg.price}</span>
                          {pkg.cycle && (
                            <span className="subscription-pkgcycle">
                              /{pkg.cycle}
                            </span>
                          )}
                        </h4>
                        <ul>
                          {pkg.features.map((f, i) => (
                            <li className="list-item-sub mt-2" key={i}>
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {pkg.counter ? (
                        <div className="d-flex align-items-center gap-2 mt-3">
                          <div className="quantity-box d-flex align-items-center">
                            <button
                              className="qty-btn"
                              onClick={() => handleDecrease("row2", idx)}
                              disabled={quantities.row2[idx] === 1}
                            >
                              −
                            </button>
                            <span className="qty-value">{quantities.row2[idx]}</span>
                            <button
                              className="qty-btn"
                              onClick={() => handleIncrease("row2", idx)}
                            >
                              +
                            </button>
                          </div>
                          <button className="btn-purple">Continue</button>
                        </div>
                      ) : (
                        <button className={`${pkg.button.class} w-100 mt-2`}>
                          <span className="pkg-button-text">{pkg.button.text}</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Push Notifications */}
              <h6 className="push-notification-credit mt-5">Push Notifications Credits</h6>
              <div className="push-credits">
                <div className="creditss"> Credits : </div>
                <input
                  type="text"
                  value={selectedCredits}
                  readOnly
                  className="form-control push-credit-input my-3"
                />
                <div className="credit-buttons">
                  {Object.keys(priceMap).map((credits) => (
                    <Button
                      key={credits}
                      variant="outline-secondary"
                      onClick={() => setSelectedCredits(credits)}
                    >
                      {credits}
                    </Button>
                  ))}
                </div>

                <div className="d-flex justify-content-between align-items-center mt-4 mb-4">
                  <p className="note mb-0">
                    <img src={medium} width={12} height={12} className="me-1" alt="medium" />
                    For medium campaigns
                  </p>
                  <p className="mb-0 note-price">
                    Price: {priceMap[selectedCredits]} INR
                  </p>
                </div>

                <div className="d-flex justify-content-end mt-3">
                  <button className="btn-purplebtn">
                    <span className="btn-purpletext">Buy now</span>
                  </button>
                </div>
              </div>

              {/* Support */}
              <div className="support-box mt-4">
                <div className="contact-head-sub">Need Help Choosing?</div>
                <div className="contact-head-subtext mt-4">
                  Our team is ready to assist you in selecting the best plan for your business needs.
                </div>
                
                <button className="btn-contactbtn mt-3" onClick={()=>{
                    navigate('/builder-contact')
                }}>
                  <span className="btn-contactbtntxt" > Contact support</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
