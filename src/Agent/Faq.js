import React, { useState } from "react";
import LeftNav from "../Agent/Common/LeftNav";
import TopNav from "../Agent/Common/TopNav";
 
import "../assets/styles/FAQAccordion.css"; // ✅ import css
import up from "../assets/img/up.svg";
import down from "../assets/img/down.svg";
import leftarrow from "../assets/img/personal-left.svg"
import { useNavigate } from "react-router-dom";
 
const FAQAccordion = () => {
    const navigate = useNavigate();
  const FAQS = [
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
 
  const [openIndex, setOpenIndex] = useState(0);
 
  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
 
  return (
    <div  style={{ background: "#fff", minHeight: "100vh" ,  marginTop:"72px" }}>
      {/* Left Sidebar */}
      <LeftNav />
 
      {/* Main Content Area */}
      <div className="main-content" style={{ marginLeft: "250px"  }}>
        <TopNav />
<div className="p-4">
 
        <div className=" faq-content p-4">
            <div className="helpsupport"><img src={leftarrow} alt="back"  onClick={()=>{
                navigate(-1)
            }} style={{cursor:"pointer"}} className="me-2"  width={28} height={28}/>Help and Support</div>
          <h3 className="faqs-helpsupport mt-4 mb-4">FAQs</h3>
          {FAQS.map((faq, index) => (
            <div
              key={index}
              className={`faq-card mb-3 mt-2 bg-white  ${
                openIndex === index ? "active" : ""
              }`}
            >
              <button
                className="w-100 d-flex justify-content-between align-items-center p-3 border-0 bg-transparent"
                onClick={() => toggleFAQ(index)}
              >
 
                <span className="text-start d-flex align-items-center  faq-question">{faq.question}</span>
                <img
                  src={openIndex === index ? up : down}
                  alt="toggle icon"
                  style={{ width: "24px", height: "24px" }}
                />
              </button>
 
              <div className="faq-answer px-3 ">
                {openIndex === index && (
                  <>
                    <p className="mb-2">{faq.answer}</p>
                    {faq.video && (
  <div className="mt-2" style={{ position: "relative", paddingTop: "56.25%", /* 16:9 ratio */ }}>
    <iframe
      src="https://www.youtube.com/embed/dQw4w9WgXcQ"
      title="FAQ Video"
      frameBorder="0"
      allowFullScreen
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        borderRadius: "8px",
      }}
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
    </div>
  );
};
 
export default FAQAccordion;