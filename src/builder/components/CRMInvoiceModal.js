import React, { useState, useEffect } from "react";
import { Modal, Form, Button } from "react-bootstrap";
import close from "../assets/img/close-square.svg";
import up from "../assets/img/up.svg";
import down from "../assets/img/down.svg";
import "../assets/styles/CRMInvoiceModal.css";

function CRMInvoiceModal({ show, onClose }) {
  const [formData, setFormData] = useState({
    agentName: "",
    mobileNumber: "",
    email: "",
    address: "",
    pan: "",
    gstin: "",
    selectedLead: "",
    builderName: "",
    projectName: "",
    bankName: "",
    accountNumber: "",
    accountHolderName: "",
    ifscCode: "",
    bookedUnit: "",
    sqftType: "",
    commissionAmount: "",
  });

  const [isButtonEnabled, setIsButtonEnabled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  useEffect(() => {
    const hasValue = Object.values(formData).some((val) => val.trim() !== "");
    setIsButtonEnabled(hasValue);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <Modal
      show={show}
      onHide={onClose}
      centered
      dialogClassName="custom-invoice-modal"
      backdrop="static"
    >
      <div className="invoice-modal-wrapper">
        {/* Header */}
        <div className="invoice-header d-flex justify-content-between align-items-center">
          <h5 className="invoice-title">Invoice</h5>
          <button className="invoice-close-btn" onClick={onClose}>
            <img src={close} alt="close" />
          </button>
        </div>

        {/* Body */}
        <div className="invoice-body mt-4">
          <Form>
            {/* Agent Info */}
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Agent / Agency Name (Auto)"
                name="agentName"
                value={formData.agentName}
                onChange={handleChange}
                className="invoice-input"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Mobile Number"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                className="invoice-input"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="invoice-input"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="invoice-input"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="PAN"
                name="pan"
                value={formData.pan}
                onChange={handleChange}
                className="invoice-input"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="GSTIN"
                name="gstin"
                value={formData.gstin}
                onChange={handleChange}
                className="invoice-input"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Selected Lead (Auto)"
                name="selectedLead"
                value={formData.selectedLead}
                onChange={handleChange}
                className="invoice-input"
              />
            </Form.Group>
{/* Builder Name */}
<Form.Group className="mb-3">
  
  <div className="filter-dropdown position-relative">
    <Form.Select
      className={`invoice-input ${formData.builderName ? "selected" : ""}`}
      name="builderName"
      value={formData.builderName}
      onChange={handleChange}
      onClick={() => toggleDropdown("builderName")}
    >
      <option value="">Builder Name</option>
      <option value="DLF">DLF</option>
      <option value="Prestige">Prestige</option>
      <option value="Brigade">Brigade</option>
    </Form.Select>

    <img
      src={openDropdown === "builderName" ? down : up}
      alt="dropdown"
      className="dropdown-icon"
    />
  </div>
</Form.Group>

{/* Project Name */}
<Form.Group className="mb-3">
  
  <div className="filter-dropdown position-relative">
    <Form.Select
      className={`invoice-input ${formData.projectName ? "selected" : ""}`}
      name="projectName"
      value={formData.projectName}
      onChange={handleChange}
      onClick={() => toggleDropdown("projectName")}
    >
      <option value="">Project Name</option>
      <option value="Green Estates">Green Estates</option>
      <option value="Blue Meadows">Blue Meadows</option>
      <option value="Golden Heights">Golden Heights</option>
    </Form.Select>

    <img
      src={openDropdown === "projectName" ? down : up}
      alt="dropdown"
      className="dropdown-icon"
    />
  </div>
</Form.Group>



            {/* Bank Details */}
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Bank Name"
                name="bankName"
                value={formData.bankName}
                onChange={handleChange}
                className="invoice-input"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Account Number"
                name="accountNumber"
                value={formData.accountNumber}
                onChange={handleChange}
                className="invoice-input"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Account Holder Name"
                name="accountHolderName"
                value={formData.accountHolderName}
                onChange={handleChange}
                className="invoice-input"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="IFSC Code"
                name="ifscCode"
                value={formData.ifscCode}
                onChange={handleChange}
                className="invoice-input"
              />
            </Form.Group>

            {/* Booked Unit and SFT/SQYD */}
            <div className="d-flex gap-3 mb-3">
              <Form.Control
                type="text"
                placeholder="Booked Unit"
                name="bookedUnit"
                value={formData.bookedUnit}
                onChange={handleChange}
                className="invoice-input"
              />
              <Form.Control
                type="text"
                placeholder="SFT/SQYD"
                name="sqftType"
                value={formData.sqftType}
                onChange={handleChange}
                className="invoice-input"
              />
            </div>

            {/* Commission */}
            <Form.Group className="mb-4">
              <Form.Control
                type="text"
                placeholder="Enter Commission Amount"
                name="commissionAmount"
                value={formData.commissionAmount}
                onChange={handleChange}
                className="invoice-input"
              />
            </Form.Group>

            {/* Footer Buttons */}
            <div className="invoice-footer non-sticky gap-4">
  <button
    className="invoice-btn-save"
    disabled={!isButtonEnabled}
  >
    <span className="invoice-btn-savetext">Save Details</span>
  </button>

  <button
    className="invoice-btn-send"
    disabled={!isButtonEnabled}
  >
    <span className="invoice-btn-sendtext">Send Invoice</span>
  </button>
</div>

          </Form>
        </div>
      </div>
    </Modal>
  );
}

export default CRMInvoiceModal;
