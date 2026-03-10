import React, { useState } from 'react';
import '../assets/styles/ChatSidebar.css';

const ChatSidebar = ({ contacts, selectedContact, onSelectContact }) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter contacts based on search query
  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="chat-sidebar-wrapper">
      <div className="sidebar-header-fixed">
        <h2 className="sidebar-title">Messages</h2>
        <button className="new-chat-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <div className="search-container-fixed">
        <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="8" stroke="#999" strokeWidth="2"/>
          <path d="M21 21l-4.35-4.35" stroke="#999" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder="Search messages..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="contacts-list-scrollable">
        {filteredContacts.length > 0 ? (
          filteredContacts.map((contact) => (
          <div
            key={contact.id}
            className={`contact-item ${selectedContact.id === contact.id ? 'active' : ''}`}
            onClick={() => onSelectContact(contact)}
          >
            <div className="contact-avatar-wrapper">
              <div className="contact-avatar">{contact.avatar}</div>
              {contact.online && <span className="online-indicator"></span>}
            </div>
            <div className="contact-info">
              <div className="contact-top">
                <h3 className="contact-name">{contact.name}</h3>
                <span className="contact-time">{contact.time}</span>
              </div>
              <div className="contact-bottom">
                <p className="contact-message">{contact.lastMessage}</p>
                {contact.unread > 0 && (
                  <span className="unread-badge">{contact.unread}</span>
                )}
              </div>
            </div>
          </div>
        ))
        ) : (
          <div className="no-results">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="8" stroke="#ccc" strokeWidth="2"/>
              <path d="M21 21l-4.35-4.35" stroke="#ccc" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <p>No contacts found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatSidebar;
