import React from "react";
import { Modal } from "react-bootstrap";
import close from "../assets/img/close-square.svg"; // custom close icon

function CRMFeedback({ show, onClose }) {
  return (
    <Modal
      show={show}
      onHide={onClose}
      centered
      dialogClassName="custom-feedback-modal"
    >
      <div className="custom-modal-wrapper position-relative">
        <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="feedback-label">Feedback</div>
        {/* Close Button */}
        <button style={{border:"none",background:"#fff"}} onClick={onClose}>
          <img src={close} alt="Close" />
        </button>
        </div>


        {/* Content */}
        <div className="feedback-card w-100">
          <span className="text-primary fw-semibold">
            20/03/2025 18:35
          </span>{" "}
          – Spoke to customer and pitched Elemental Village property.
          He said he is interested and asked me to call tomorrow evening at 6 pm.
        </div>
      </div>

      {/* Inline Styles */}
      <style jsx>{`
        /* Modal Container */
        .custom-feedback-modal {
          max-width: 863px !important;
          width: 863px !important;
          margin: auto;
        }

        .custom-feedback-modal .modal-content {
          border-radius: 16px;
          overflow: hidden;
          width: 100%;
          padding: 0 !important;
          border: none;
          background: #fff;
        }

        /* Wrapper */
        .custom-modal-wrapper {
          padding: 24px 32px;
          background: #fff;
          border-radius: 16px;
        }

        /* Close Button */
        .btn-custom-close {
          position: absolute;
          top: 16px;
          right: 16px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
        }

        /* Feedback Card */
        .feedback-card {
          border: 1px solid #e2e4e9;
          border-radius: 16px;
          padding: 20px;
          background: #fff;
          font-size: 15px;
          line-height: 1.6;
          color: #000;
        }
      `}</style>
    </Modal>
  );
}

export default CRMFeedback;
