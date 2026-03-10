// src/pages/Notifications.js
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/Notification.css";
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";
import { Modal, Button, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import close from "../assets/img/close-square.svg";

// icons
import invoiceIcon from "../assets/img/invoiceweb.svg";
import newAgentIcon from "../assets/img/newuserweb.svg";
import reviewIcon from "../assets/img/reviewweb.svg";
import leadIcon from "../assets/img/newleadweb.svg";
import paymentIcon from "../assets/img/paymentweb.svg";
import taskIcon from "../assets/img/taskweb.svg";
import subReminderIcon from "../assets/img/subreminderweb.svg";
import subEndIcon from "../assets/img/subendweb.svg";
import leadStatusIcon from "../assets/img/leadstatusweb.svg";
import expiryIcon from "../assets/img/expiryweb.svg";
import rejectedIcon from "../assets/img/rejectedweb.svg";
import left from "../assets/img/personal-left.svg";

const typeConfig = {
  invoice: { icon: invoiceIcon, color: "blue" },
  newAgent: { icon: newAgentIcon, color: "purple" },
  review: { icon: reviewIcon, color: "violet" },
  newLead: { icon: leadIcon, color: "yellow" },
  payment: { icon: paymentIcon, color: "green" },
  task: { icon: taskIcon, color: "orange" },
  subscription: { icon: subReminderIcon, color: "yellow" },
  subEnd: { icon: subEndIcon, color: "red" },
  leadStatus: { icon: leadStatusIcon, color: "yellow" },
  expiry: { icon: expiryIcon, color: "orange" },
  rejected: { icon: rejectedIcon, color: "red" },
};

export default function Notifications() {
  const navigate = useNavigate();
  const [showAgentModal, setShowAgentModal] = useState(false);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
    const [agree, setAgree] = useState(false);

    const [reason, setReason] = useState("");
const [error, setError] = useState("");
const [agentReason, setAgentReason] = useState("");
const [agentError, setAgentError] = useState("");


  const [notifications, setNotifications] = useState([
    {
      section: "Today",
      data: [
        {
          title: "Invoice #1234 received",
          subtitle: "from John Smith",
          time: "Just now",
          type: "invoice",
          unread: true,
        },
        {
          title: "New Agent Registration",
          subtitle: "from John Smith",
          time: "Just now",
          type: "newAgent",
          unread: true,
        },
        {
          title: "New review received",
          subtitle: "from Sarah Wilson",
          time: "2h ago",
          type: "review",
          unread: true,
        },
        {
          title: "New Lead Registration",
          subtitle: "from John Smith",
          time: "Just now",
          type: "newLead",
          unread: true,
        },
        {
          title: "Payment confirmed",
          subtitle: "Project: Green Valley",
          time: "3h ago",
          type: "payment",
          unread: false,
        },
        {
          title: "Task assigned",
          subtitle: "Site inspection required",
          time: "5h ago",
          type: "task",
          unread: false,
        },
      ],
    },
    {
      section: "Yesterday",
      data: [
        {
          title: "Subscription Reminder",
          subtitle:
            "Your subscription expires in 10 days. Renew now to avoid disruption.",
          time: "1d ago",
          type: "subscription",
          unread: false,
        },
        {
          title: "Payment received",
          subtitle: "₹1,50,000 from Client 'Anita Desai'",
          time: "1d ago",
          type: "payment",
          unread: false,
        },
        {
          title: "Task assigned",
          subtitle: "Site inspection required",
          time: "1d ago",
          type: "task",
          unread: false,
        },
        {
          title: "Lead status updated",
          subtitle:
            "Lead #1023 changed from 'Interested' to 'Site Visit Scheduled'",
          time: "1d ago",
          type: "leadStatus",
          unread: false,
        },
      ],
    },
  ]);

  const handleMarkAllRead = () => {
    setNotifications((prev) =>
      prev.map((section) => ({
        ...section,
        data: section.data.map((item) => ({ ...item, unread: false })),
      }))
    );
  };

  return (
    <div className="ntf-page d-flex">
      <LeftNav />
      <div className="ntf-content-wrap flex-grow-1">
        <TopNav />

        <div className="container ntf-outer">
          <div className="card ntf-container-card ">
            <div className="card-body">
              {/* Header */}
              <div className="d-flex justify-content-between align-items-center ntf-header-row mb-3">
                <div className="d-flex align-items-center gap-2">
                  <button
                    className="ntf-back-btn"
                    type="button"
                    onClick={() => navigate(-1)}
                  >
                    <img src={left} width={28} height={28} alt="back" />
                  </button>
                  <h2 className="ntf-title mb-0">Notifications</h2>
                </div>

                <button
                  className="btn btn-sm ntf-markall-btn"
                  onClick={handleMarkAllRead}
                  type="button"
                >
                  Mark All as Read
                </button>
              </div>

              {/* Notification Sections */}
              {notifications.map((section, index) => (
                <div key={index} className="ntf-group mb-4">
                  <div className="ntf-group-header">{section.section}</div>
                  {section.data.map((item, idx) => {
                    const { icon, color } = typeConfig[item.type] || {};
                    return (
                      <NotificationCard
                        key={idx}
                        {...item}
                        icon={icon}
                        color={color}
                        onClick={() => {
                          if (item.type === "newAgent") setShowAgentModal(true);
                          if (item.type === "newLead") setShowLeadModal(true);
                        }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ========= New Agent Modal ========= */}
   <Modal
  show={showAgentModal}
  onHide={() => setShowAgentModal(false)}
  centered
  dialogClassName="new-agent-modal-dialog"
  contentClassName="new-agent-modal-content"
>
  <div className="new-agent-header">
    <h5 className="new-agent-title">New Agent Registration</h5>
    <img
      src={close}
      alt="close"
      className="new-agent-close"
      onClick={() => setShowAgentModal(false)}
      style={{ cursor: "pointer" }}
    />
  </div>

  <div className="new-agent-body">
    <p>
      <strong className="notify-namelabel">Name :</strong>{" "}
      <span className="notify-labeltext">John Smith</span>
    </p>

    <div className="city-row">
      <p>
        <strong className="notify-namelabel">City :</strong>{" "}
        <span className="notify-labeltext">Hyderabad</span>
      </p>
      <button className="view-profile-btn">
        <span className="view-profile-btntext">View Profile</span>
      </button>
    </div>

    {/* ====== Textarea with validation ====== */}
    <Form.Group>
      <Form.Control
        as="textarea"
        rows={3}
        placeholder="Enter reason for rejection"
        className="new-agent-input"
        value={agentReason}
        onChange={(e) => {
          setAgentReason(e.target.value);
          if (agentError) setAgentError("");
        }}
      />
      {agentError && (
        <div className="text-danger mt-1" style={{ fontSize: "13px" }}>
          {agentError}
        </div>
      )}
    </Form.Group>
  </div>

  <div className="new-agent-footer">
    <Button
      className="reject-btn"
      onClick={() => {
        if (!agentReason.trim()) {
          setAgentError("Please enter a reason for rejection");
          return;
        }
        setShowAgentModal(false);
      }}
    >
      Reject
    </Button>
    <Button className="accept-btn">Accept</Button>
  </div>
</Modal>


      {/* ========= New Lead Registration Modal ========= */}
   <Modal
  show={showLeadModal}
  onHide={() => setShowLeadModal(false)}
  centered
  dialogClassName="new-lead-modal-dialog"
  contentClassName="new-lead-modal-content"
  
>
  <div className="lead-modal-wrapper mb-4 ">
    <div className="d-flex justify-content-between align-items-center mb-4">
      <h5 className="fw-bold text-dark mt-4">New Lead Registration</h5>
      <img 
        src={close}
        alt="close"
        className="modal-close-btn mt-4"
        onClick={() => setShowLeadModal(false)}
        style={{ cursor: "pointer" }}
      />
    </div>

    <div className="reigstered-by text-center mb-2" style={{ fontSize: "14px" }}>
      Registered By <strong>Travis Head</strong>
    </div>

    <div className="text-center mt-3">
      <button className="view-profile-btn ">
        <span className="view-profile-btntext">View Profile</span>
      </button>
    </div>

    <div className="lead-details-divider">Details</div>

    <div className="lead-details">
      <p>
        <strong>Name :</strong> John Smith
      </p>
      <p>
        <strong>Ph No :</strong> ******9098
      </p>
      <p>
        <strong>Email ID :</strong> John******@gmail.com
      </p>
      <p>
        <strong>Project :</strong> HR Colony Residence
      </p>
      <p>
        <strong>City :</strong> Hyderabad
      </p>
    </div>

  

    {/* ====== Textarea with validation ====== */}
    <Form.Group className="mt-3">
      <Form.Control
        as="textarea"
        rows={3}
        placeholder="Enter reason for rejection"
        className="mt-3"
        style={{ background: "#FFFFFF8F", border: "1px solid #B8860B57" }}
        value={reason}
        onChange={(e) => {
          setReason(e.target.value);
          if (error) setError(""); // clear error while typing
        }}
      />
      {error && (
        <div className="text-danger mt-1" style={{ fontSize: "13px" }}>
          {error}
        </div>
      )}
    </Form.Group>
       <Form.Group className="mb-4">
          <Form.Check
            type="checkbox"
            id="termsCheckbox"
            className="mt-3"
            style={{fontSize:"13px"}}
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            label={
              <>
                I agree to the{" "}
                <a
                  href="#"
                  style={{ textDecoration: "underline", color: "#007bff" }}
                >
                  Terms & Conditions
                </a>{" "}
                and{" "}
                <a
                  href="#"
                  style={{ textDecoration: "underline", color: "#007bff" }}
                >
                  Privacy Policy
                </a>
              </>
            }
          />
        </Form.Group>

    <div className="d-flex justify-content-between mt-4 mb-4" >
      <button
        className="reject-btn"
        onClick={() => {
          if (!reason.trim()) {
            setError("Please enter a reason for rejection");
            return;
          }
          // if validation passes, close modal
          setShowLeadModal(false);
        }}
      >
        REJECT
      </button>
      <Button
        className="accept-btn"
        onClick={() => {
          setShowLeadModal(false);
          setShowAssignModal(true);
        }}
      >
        ACCEPT
      </Button>
    </div>
  </div>
</Modal>


      {/* ========= Assign Registered Lead Modal ========= */}
      <Modal
      show={showAssignModal}
      onHide={() => setShowAssignModal(false)}
      centered
      dialogClassName="assign-modal-dialog"
      contentClassName="assign-modal-content"
    >
      <div className="lead-modal-wrapper">
        {/* ===== MODAL HEADER ===== */}
        <div className="d-flex justify-content-between align-items-center mb-1">
          <h5 className="fw-bold text-dark">Assign Registered Lead</h5>
          <img
            src={close}
            alt="close"
            className="modal-close-btn"
            onClick={() => setShowAssignModal(false)}
            style={{ cursor: "pointer" }}
          />
        </div>

        {/* ===== DETAILS SECTION ===== */}
        <div className="lead-details-divider">Details</div>

        <div className="lead-details mb-3">
          <p>
            <strong>Lead ID :</strong> 87999797
          </p>
          <p>
            <strong>Name :</strong> John Smith
          </p>
          <p>
            <strong>Ph No :</strong> 9098890991
          </p>
          <p>
            <strong>Email ID :</strong> Johnsmith44@gmail.com
          </p>
          <p>
            <strong>Project :</strong> HR Colony Residence
          </p>
          <p>
            <strong>City :</strong> Hyderabad
          </p>
        </div>

        {/* ===== ASSIGN FIELD ===== */}
        <Form.Group className="mb-4">
          <Form.Label>Assign Lead To</Form.Label>
          <Form.Select>
            <option>Select User</option>
            <option>Murali Krishna</option>
            <option>John Doe</option>
            <option>Priya Sharma</option>
          </Form.Select>
        </Form.Group>

        {/* ===== TERMS CHECKBOX ===== */}
       

        {/* ===== BUTTONS ===== */}
        <div className="d-flex justify-content-between">
          <Button
            className="reject-btn"
            onClick={() => setShowAssignModal(false)}
          >
            CANCEL
          </Button>
          <Button className="accept-btn" disabled={!agree}>
            ASSIGN
          </Button>
        </div>
      </div>
    </Modal>
    </div>
  );
}

function NotificationCard({
  icon,
  title,
  subtitle,
  time,
  type,
  unread,
  color,
  onClick,
}) {
  const bgHighlight =
    unread && type === "newAgent"
      ? "#F0F1FF8C"
      : unread && type === "newLead"
      ? "#FACC150F"
      : "transparent";

  return (
    <div
      className={`ntf-item card mb-2 border-${color}`}
      style={{ background: bgHighlight, cursor: "pointer" }}
      onClick={onClick}
    >
      <div className="card-body d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-3 ntf-left">
          <div className={`ntf-icon-wrap bg-${color}-light`}>
            <img src={icon} alt="" className="ntf-item-icon" />
          </div>
          <div className="ntf-item-content">
            <div className="ntf-item-title">{title}</div>
            <div className="ntf-item-sub">{subtitle}</div>
          </div>
        </div>

        <div className="ntf-right">
          <div className="ntf-time">
            {unread && <span className="ntf-dot1" />}
            {time}
          </div>
        </div>
      </div>
    </div>
  );
}
