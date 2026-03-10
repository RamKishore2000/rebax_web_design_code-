import React, { useState } from "react";
import LeftNav from "../common/LeftNav";
import TopNav from "../common/TopNav";

import "../../assets/styles/FAQAccordion.css"; // ✅ import css
import up from "../../assets/img/up.svg";
import down from "../../assets/img/down.svg";
import leftarrow from "../../assets/img/personal-left.svg";
import { useNavigate } from "react-router-dom";

/* NEW: import edit & delete icons you mentioned */
import editadminweb from "../../assets/img/editadminweb.svg";
import deleteadminweb from "../../assets/img/deleteadminweb.svg";

const FAQAccordion = () => {
  const navigate = useNavigate();
  const FAQS_INITIAL = [
    {
      question: "What is this app used for?",
      answer:
        "The app allows users to buy, sell, rent, or lease residential and commercial properties.",
      video: true,
    },
    {
      question: "Can I save a property to view later?",
      answer:
        "Yes, you can save properties to your favorites for easy access later.",
    },
    {
      question: "How can I contact Builder or Agent?",
      answer:
        "You can contact builders or agents directly through the property details page.",
    },
    {
      question: "How do I post my property for sale or rent?",
      answer:
        "Go to the Post Property section and fill in the required details to list your property.",
    },
    {
      question: "How do I reset my password?",
      answer:
        "Use the Forgot Password option on the login screen to reset your password.",
    },
    {
      question: "How do I schedule a site visit?",
      answer:
        "Click on Schedule Site Visit on the property page and choose your preferred date and time.",
    },
    {
      question: "Can I visit a property without registering?",
      answer:
        "Some properties may require registration to schedule a visit. Please check the property details.",
    },
  ];

  const [faqs, setFaqs] = useState(FAQS_INITIAL);
  const [openIndex, setOpenIndex] = useState(0);

  /* NEW: state for add/edit modals */
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [form, setForm] = useState({ question: "", answer: "" });

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  /* NEW: Add modal handlers */
  function openAddModal() {
    setForm({ question: "", answer: "" });
    setAddOpen(true);
  }
  function closeAddModal() {
    setAddOpen(false);
  }
  function handleAddSave() {
    // simple append
    setFaqs((prev) => [...prev, { question: form.question || "Untitled", answer: form.answer || "" }]);
    setAddOpen(false);
  }

  /* NEW: Edit modal handlers */
  function openEditModal(index) {
    setEditingIndex(index);
    setForm({ question: faqs[index].question, answer: faqs[index].answer });
    setEditOpen(true);
  }
  function closeEditModal() {
    setEditOpen(false);
    setEditingIndex(null);
  }
  function handleEditSave() {
    setFaqs((prev) => prev.map((f, i) => (i === editingIndex ? { ...f, question: form.question, answer: form.answer } : f)));
    setEditOpen(false);
    setEditingIndex(null);
  }

  /* NEW: Delete handler with confirmation modal (simple window.confirm to avoid extra UI) */
  function handleDelete(index) {
    const ok = window.confirm("Are you sure you want to delete this FAQ?");
    if (!ok) return;
    setFaqs((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="d-flex" style={{ background: "#fff", minHeight: "100vh" }}>
      {/* Left Sidebar */}
      <LeftNav />

      {/* Main Content Area */}
      <div className="flex-grow-1">
        <TopNav />
        <div className="p-4">
          <div className=" faq-content p-4">
            <div className="helpsupport">
              <img
                src={leftarrow}
                alt="back"
                onClick={() => {
                  navigate(-1);
                }}
                style={{ cursor: "pointer" }}
                className="me-2"
                width={28}
                height={28}
              />
              Help and Support
            </div>
            <h3 className="faqs-helpsupport mt-4 mb-4">FAQs</h3>

            {/* NEW: Floating Add FAQ Button (keeps the design you used elsewhere) */}
            <button
              className="faq-add-btn"
              onClick={openAddModal}
              title="Add FAQ"
              type="button"
            >
              Add FAQ
            </button>

            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`faq-card mb-3 mt-2 bg-white ${openIndex === index ? "active" : ""}`}
              >
                <div
                  className="w-100 d-flex justify-content-between align-items-center p-3 border-0 bg-transparent"
                  onClick={() => toggleFAQ(index)}
                  style={{ cursor: "pointer" }}
                >
                  <span className="text-start d-flex align-items-center  faq-question">{faq.question}</span>

                  {/* NEW: action icons grouped - clicking them should NOT toggle the accordion; stopPropagation */}
                  <div className="faq-action-icons" onClick={(e) => e.stopPropagation()}>
                    <button className="faq-icon-btn" title="Edit" onClick={() => openEditModal(index)}>
                      <img src={editadminweb} alt="edit" width={18} height={18} />
                    </button>
                    <button className="faq-icon-btn" title="Delete" onClick={() => handleDelete(index)}>
                      <img src={deleteadminweb} alt="delete" width={18} height={18} />
                    </button>
                    {/* toggle chevron */}
                    <img src={openIndex === index ? up : down} alt="toggle icon" style={{ width: "24px", height: "24px", marginLeft: 8 }} />
                  </div>
                </div>

                <div className="faq-answer px-3 ">
                  {openIndex === index && (
                    <>
                      <p className="mb-2">{faq.answer}</p>
                      {faq.video && (
                        // <div className="mt-2">
                        //   <iframe
                        //     width="100%"
                        //     height="250"
                        //     src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                        //     title="FAQ Video"
                        //     frameBorder="0"
                        //     allowFullScreen
                        //   ></iframe>
                        // </div>
                        <div className="mt-2 video-container">
  <iframe
    src="https://www.youtube.com/embed/dQw4w9WgXcQ"
    title="FAQ Video"
    frameBorder="0"
    allowFullScreen
  ></iframe>
</div>

                      )}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ADD MODAL */}
      {addOpen && (
        <div className="faq-modal-overlay" onClick={() => closeAddModal()}>
          <div className="faq-modal" onClick={(e) => e.stopPropagation()}>
            <div className="faq-modal-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Add New FAQ</h5>
              <button className="btn-close" onClick={() => closeAddModal()} />
            </div>
            <div className="faq-modal-body">
              <div className="mb-3">
                <label className="form-label">FAQ Question</label>
                <input className="form-control" placeholder="Enter FAQ Question" value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} />
              </div>
              <div className="mb-3">
                <label className="form-label">FAQ Answer</label>
                <textarea className="form-control" placeholder="Enter FAQ Answer" value={form.answer} onChange={(e) => setForm({ ...form, answer: e.target.value })} />
              </div>
              <div className="mb-3">
                <label className="form-label">Add Link</label>
                <input className="form-control" placeholder="Add link" />
              </div>
            </div>
            <div className="faq-modal-actions d-flex justify-content-end gap-2">
              <button className="btn btn-outline-secondary" onClick={() => closeAddModal()}>Cancel</button>
              <button className="btn btn-primary" onClick={() => handleAddSave()}>Add</button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {editOpen && (
        <div className="faq-modal-overlay" onClick={() => closeEditModal()}>
          <div className="faq-modal" onClick={(e) => e.stopPropagation()}>
            <div className="faq-modal-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Edit FAQ</h5>
              <button className="btn-close" onClick={() => closeEditModal()} />
            </div>
            <div className="faq-modal-body">
              <div className="mb-3">
                <label className="form-label">FAQ Question</label>
                <input className="form-control" value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} />
              </div>
              <div className="mb-3">
                <label className="form-label">FAQ Answer</label>
                <textarea className="form-control" value={form.answer} onChange={(e) => setForm({ ...form, answer: e.target.value })} />
              </div>
              <div className="mb-3">
                <label className="form-label">Link</label>
                <input className="form-control" placeholder="Add link" />
              </div>
            </div>
            <div className="faq-modal-actions d-flex justify-content-between align-items-center">
              <button className="btn btn-outline-secondary" onClick={() => {
                // delete from edit modal
                if (window.confirm("Are you sure? This will delete the FAQ.")) {
                  setFaqs((prev) => prev.filter((_, i) => i !== editingIndex));
                  closeEditModal();
                }
              }}>Delete</button>
              <div>
                <button className="btn btn-outline-secondary me-2" onClick={() => closeEditModal()}>Cancel</button>
                <button className="btn btn-primary" onClick={() => handleEditSave()}>Update</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FAQAccordion;
