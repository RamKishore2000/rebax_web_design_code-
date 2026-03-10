import React, { useState, useEffect, useRef } from "react";
import LeftNav from "../common/LeftNav";
import TopNav from "../common/TopNav";
import { Container, Form, Image } from "react-bootstrap";
import "../../assets/styles/ContactSupport.css";
import rubi from "../../assets/img/rubi.svg";
import send from "../../assets/img/send.svg";
import left from "../../assets/img/personal-left.svg";
import { useNavigate } from "react-router-dom";

const ContactSupport = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    { type: "user", text: "Hi, I'm trying to view a property listing, but the images are not loading. It just keeps showing a spinning icon." },
    { type: "support", text: "Hello! Thanks for reaching out. I'm Anjali from the REBAX Support Team. I'm sorry you're facing this issue. Could you please share the property ID or link you're trying to view?" },
    { type: "user", text: "Sure. The property ID is #RBX92714. It's a 3BHK listing in Gachibowli." },
    { type: "support", text: "Got it. This might be a rendering issue specific to certain Android versions. Can you please try the following:\n1. Close and reopen the app.\n2. Clear the app cache from your phone settings.\n3. Make sure you're using the latest version of the app." },
    { type: "user", text: "I tried all three steps. Still getting a blank screen when I open" },
    { type: "support", text: "Thanks for trying. We'll escalate this to our technical team immediately. In the meantime, you can reach us directly at support@rebaxrealty.com or call us at +91 91234 56789 for urgent queries" },
    { type: "user", text: "Okay, thanks." },
  ]);

  const messagesEndRef = useRef(null);

  const handleSend = () => {
    if (message.trim()) {
      setChat([...chat, { type: "user", text: message }]);
      setMessage("");
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  return (
    <div className="d-flex">
      <LeftNav />
      <div className="flex-grow-1 d-flex flex-column" style={{ background: "#fafbfc", minHeight: "100vh" }}>
        <TopNav />
        <div className="flex-grow-1 p-3 d-flex flex-column">
          <div className="faq-content2 p-3 flex-grow-1 d-flex flex-column">
            <Container fluid className="p-1 d-flex flex-column h-100">
              {/* Header */}
              <h5 className="mb-4 d-flex align-items-center">
                <img
                  src={left}
                  alt="back"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate(-1)}
                  width={28}
                  height={28}
                  className="me-2"
                />
                <img
                  src={rubi}
                  width={40}
                  height={40}
                  style={{ borderRadius: "40px" }}
                  className="me-2"
                  alt="support"
                />
                Contact Support
              </h5>

              {/* Chat Section */}
              <div className="chat-box2 d-flex flex-column flex-grow-1">
                {/* Scrollable Messages */}
                <div className="chat-messages2 flex-grow-1">
                  {chat.map((msg, index) => (
                    <div
                      key={index}
                      className={`message-row2 ${msg.type === "user" ? "user-msg" : "support-msg"}`}
                    >
                      {msg.type === "support" && (
                        <Image src={rubi} alt="avatar" className="chat-avatar" />
                      )}
                      <div
                        className={`message-bubble ${msg.type === "user" ? "user-bubble" : "support-bubble"}`}
                      >
                        {msg.text.split("\n").map((line, i) => (
                          <p key={i} className="mb-1">{line}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input Bar */}
                <div className="chat-inputbox p-3">
                  <div className="chat-input px-2">
                    <Form.Control
                      type="text"
                      placeholder="Ask me anything"
                      value={message}
                      className="chat-input-message"
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    />
                    <button onClick={handleSend} className="btn-send">
                      <img src={send} alt="send" width={24} height={24} />
                    </button>
                  </div>
                </div>
              </div>
            </Container>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSupport;
