import React,{useState} from "react";
import { Modal, Form, Button } from "react-bootstrap";
import close from "../assets/img/close-square.svg";
import "../assets/styles/customModal.css"; // same CSS file
import up from "../assets/img/up.svg";
import down from "../assets/img/down.svg";

function CRMAddLead({ show, onClose }) {
   const [source, setSource] = useState("");
   const [status, setStatus] = useState("");
const [openDropdown, setOpenDropdown] = useState("");

const toggleDropdown = (name) => {
  setOpenDropdown(openDropdown === name ? "" : name);
};

  return (
    <Modal
      show={show}
      onHide={onClose}
      centered
      dialogClassName="custom-addlead-modal"
    >
      <div className="custom-modal-wrapper ">
        {/* Top Close Button */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="m-0 fw-semibold">Add Lead</h5>
          <button  style={{border:"none",background:"#fff"}}onClick={onClose}>
            <img src={close} alt="Close" />
          </button>
        </div>

        {/* Form Body */}
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>First Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Michael"
              className="addlead-input"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Last Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Thompson"
              className="addlead-input"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email ID</Form.Label>
            <Form.Control
              type="email"
              placeholder="michael@example.com"
              className="addlead-input"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Phone No</Form.Label>
            <Form.Control
              type="text"
              placeholder="+91 9876543210"
              className="addlead-input"
            />
          </Form.Group>

        <Form.Group className="mb-3">
  <Form.Label className="filter-label">Source</Form.Label>
  <div className="filter-dropdown position-relative">
    <Form.Select
      className={`addlead-input ${source ? "selected" : ""}`}
      value={source}
      onChange={(e) => setSource(e.target.value)}
      onClick={() => toggleDropdown("source")}
    >
      <option value="">Select Source</option>
      <option>Magic Bricks</option>
      <option>99 Acres</option>
    </Form.Select>

    <img
      src={openDropdown === "source" ? down : up}
      alt="dropdown"
      className="dropdown-icon"
    />
  </div>
</Form.Group>

<Form.Group className="mb-4">
  <Form.Label className="filter-label">Status</Form.Label>
  <div className="filter-dropdown position-relative">
    <Form.Select
      className={`addlead-input ${status ? "selected" : ""}`}
      value={status}
      onChange={(e) => setStatus(e.target.value)}
      onClick={() => toggleDropdown("status")}
    >
      <option value="">Select Status</option>
      <option>Contacted</option>
      <option>Dead</option>
    </Form.Select>

    <img
      src={openDropdown === "status" ? down : up}
      alt="dropdown"
      className="dropdown-icon"
    />
  </div>
</Form.Group>


          {/* Add Button aligned right */}
          <div className="d-flex justify-content-end">
            <button className="btn-apply2">
              ADD
            </button>
          </div>
        </Form>
      </div>
    </Modal>
  );
}

export default CRMAddLead;
