import React, { useState } from 'react';
import '../assets/styles/Webadmincontact.css';
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";
import ChatSidebar from "./ChatSidebar";
import rebaxiconweb from "../assets/img/rebaxiconweb.svg";
import arrowleftt from "../assets/img/arrowleftt.svg"

const Webadmincontact = () => {
  const [contacts] = useState([
    {
      id: 1,
      name: 'John Smith',
      lastMessage: 'Hi, I need help with my property listing',
      time: '10:30 AM',
      unread: 2,
      avatar: 'JS',
      online: true
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      lastMessage: 'Thanks for your help!',
      time: '9:45 AM',
      unread: 0,
      avatar: 'SJ',
      online: false
    },
    {
      id: 3,
      name: 'Mike Wilson',
      lastMessage: 'Can you check my account?',
      time: 'Yesterday',
      unread: 1,
      avatar: 'MW',
      online: true
    },
    {
      id: 4,
      name: 'Emily Davis',
      lastMessage: 'The images are loading now',
      time: 'Yesterday',
      unread: 0,
      avatar: 'ED',
      online: false
    },
    {
      id: 5,
      name: 'Emily Davis',
      lastMessage: 'The images are loading now',
      time: 'Yesterday',
      unread: 0,
      avatar: 'ED',
      online: false
    },
    {
      id: 6,
      name: 'Emily Davis',
      lastMessage: 'The images are loading now',
      time: 'Yesterday',
      unread: 0,
      avatar: 'ED',
      online: false
    },
    {
      id: 7,
      name: 'Emily Davis',
      lastMessage: 'The images are loading now',
      time: 'Yesterday',
      unread: 0,
      avatar: 'ED',
      online: false
    },
    
  ]);

  const [selectedContact, setSelectedContact] = useState(contacts[0]);

  const [messages, setMessages] = useState([
    {
      sender: 'support',
      text: "Hello! Thanks for reaching out. I'm Arpat from the REMAXS Support Team. I'd love to help you with this issue. Could you please share the property ID or link you're trying to view?"
    },
    {
      sender: 'user',
      text: "Hi, I'm trying to view a property listing, but the images are not loading. It just keeps showing a spinning icon."
    },
    {
      sender: 'support',
      text: "Got it. This might be a rendering issue specific to certain Android versions. Can you please try the following:\n\n1. Reopen the app\n2. Clear the app cache from your phone settings\n3. Make sure you're using the latest version of the app"
    },
    {
      sender: 'user',
      text: "Sure. The property ID is aff8602714. It's a 3BR/1K listing in Glenbloock."
    },
    {
      sender: 'support',
      text: "Thanks for trying. We'll escalate this to our technical team immediately. In the meantime, you can reach us directly at (877) 216-56-59 for urgent queries or call us at (877) 216-56-59."
    },
    {
      sender: 'user',
      text: "I tried all three steps. Still getting a blank screen when I open."
    }
  ]);

  const [inputValue, setInputValue] = useState('');
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);

  const handleSend = () => {
    if (inputValue.trim()) {
      setMessages([...messages, { sender: 'user', text: inputValue }]);
      setInputValue('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const toggleAttachmentMenu = () => {
    setShowAttachmentMenu(!showAttachmentMenu);
  };

  const handleAttachmentOption = (type) => {
    console.log(`Selected attachment type: ${type}`);
    setShowAttachmentMenu(false);
    // Add your file picker logic here based on type
  };

  return (
    <div className="d-flex">
      <LeftNav />
      <div className="main-content flex-grow-1 ">
        <TopNav />
        <div className="contact-support-container">

          {/* Sidebar with contacts list */}
          <ChatSidebar
            contacts={contacts}
            selectedContact={selectedContact}
            onSelectContact={setSelectedContact}
          />

          {/* Chat area */}
          <div className="chat-area">
            <div className="contact-header">
              <div className="header-left">
                <div className="support-avatar">
                  {selectedContact.avatar}
                </div>
                <div className="header-info">
                  <h1 className="contact-title">{selectedContact.name}</h1>
                  <span className="contact-status">{selectedContact.online ? 'Online' : 'Offline'}</span>
                </div>
              </div>
              <div className="header-actions">
                <button className="icon-btn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M15.05 5A5 5 0 0 1 19 8.95M15.05 1A9 9 0 0 1 23 8.94m-1 7.98v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <button className="icon-btn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="1" fill="currentColor"/>
                    <circle cx="12" cy="5" r="1" fill="currentColor"/>
                    <circle cx="12" cy="19" r="1" fill="currentColor"/>
                  </svg>
                </button>
              </div>
            </div>

            <div className="messages-container">
              {messages.map((message, index) => (
                <div key={index} className={`message ${message.sender}`}>
                  {message.sender === 'support' && (
                    <div className="message-avatar">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                    </div>
                  )}
                  <div className="message-bubble">
                    {message.text}
                  </div>
                </div>
              ))}
              <div className="typing-indicator">
                <span>Okay, thanks.</span>
              </div>
            </div>

            <div className="input-container">
              <div className="attachment-wrapper">
                <button className="attachment-btn" onClick={toggleAttachmentMenu}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                {showAttachmentMenu && (
                  <div className="attachment-menu">
                    <div className="attachment-option" onClick={() => handleAttachmentOption('document')}>
                      <div className="attachment-icon document-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <polyline points="13 2 13 9 20 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <span>Document</span>
                    </div>

                    <div className="attachment-option" onClick={() => handleAttachmentOption('image')}>
                      <div className="attachment-icon image-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="white" strokeWidth="2"/>
                          <circle cx="8.5" cy="8.5" r="1.5" fill="white"/>
                          <polyline points="21 15 16 10 5 21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <span>Photos</span>
                    </div>

                    <div className="attachment-option" onClick={() => handleAttachmentOption('audio')}>
                      <div className="attachment-icon audio-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path d="M9 18V5l12-2v13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <circle cx="6" cy="18" r="3" stroke="white" strokeWidth="2"/>
                          <circle cx="18" cy="16" r="3" stroke="white" strokeWidth="2"/>
                        </svg>
                      </div>
                      <span>Audio</span>
                    </div>

                    <div className="attachment-option" onClick={() => handleAttachmentOption('video')}>
                      <div className="attachment-icon video-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <polygon points="23 7 16 12 23 17 23 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <rect x="1" y="5" width="15" height="14" rx="2" ry="2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <span>Video</span>
                    </div>
                  </div>
                )}
              </div>

              <input
                type="text"
                className="message-input"
                placeholder="Type a message..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button className="send-button" onClick={handleSend}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 8L11 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Webadmincontact;
