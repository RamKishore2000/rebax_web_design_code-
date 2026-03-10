import React from "react";
import { Modal } from "react-bootstrap";

function CRMFeedback({ show, onClose }) {
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Feedback</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="border rounded p-3 bg-white">
          <span className="text-primary fw-semibold">20/03/2025 18:35</span> - 
          Spoke to customer and pitched elemental village property. <br />
          He said he is interested and asked me call tomorrow evening at 6 pm.
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default CRMFeedback;
