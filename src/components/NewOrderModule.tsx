import React, { useState } from 'react';
import { personalInfo } from '../data';
import { WindowChrome } from './WindowChrome';

export const NewOrderModule: React.FC = () => {
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [orderDetails, setOrderDetails] = useState('');

  // Dynamically build the mailto link
  const getMailtoLink = () => {
    const subject = encodeURIComponent('[NEW ORDER] 2026 SWE Internship Query');
    const bodyText = `Client Name: ${clientName || 'N/A'}
Client Email: ${clientEmail || 'N/A'}

Order Details / Msg:
${orderDetails || 'No message provided.'}

---
Sent from Trading Terminal Portfolio`;
    const body = encodeURIComponent(bodyText);
    return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <WindowChrome
      title="NEW ORDER"
      tag="contact.form"
      className="span-12"
      id="module-new-order"
    >
      <form
        className="order-ticket"
        onSubmit={(e) => {
          // Allow default mailto action, but prevent form submission page reload
          if (!clientEmail || !orderDetails) {
            e.preventDefault();
            alert('Please fill out client details and order message before submitting.');
          }
        }}
      >
        <div className="ticket-grid">
          {/* Side (Static) */}
          <div className="ticket-field">
            <span className="field-label">SIDE</span>
            <div className="field-value" style={{ color: 'var(--up-color)' }}>
              BUY — one backend engineer, motivated
            </div>
          </div>

          {/* Qty (Static) */}
          <div className="ticket-field">
            <span className="field-label">QTY</span>
            <div className="field-value">
              1 · available summer 2026
            </div>
          </div>

          {/* Venue (Static) */}
          <div className="ticket-field">
            <span className="field-label">VENUE</span>
            <div className="field-value">
              {personalInfo.venue}
            </div>
          </div>

          {/* Client Name Input */}
          <div className="ticket-field">
            <label className="field-label" htmlFor="client-name-input">
              CLIENT (YOUR NAME)
            </label>
            <div className="field-value">
              <input
                id="client-name-input"
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. HR / HIRING MANAGER"
                required
              />
            </div>
          </div>

          {/* Client Email Input */}
          <div className="ticket-field">
            <label className="field-label" htmlFor="client-email-input">
              CONTACT EMAIL
            </label>
            <div className="field-value">
              <input
                id="client-email-input"
                type="email"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="hiring@company.com"
                required
              />
            </div>
          </div>

          {/* Order Details / Message Input */}
          <div className="ticket-field" style={{ gridColumn: 'span 1' }}>
            <label className="field-label" htmlFor="order-details-input">
              ORDER SPEC / MESSAGE
            </label>
            <div className="field-value">
              <textarea
                id="order-details-input"
                value={orderDetails}
                onChange={(e) => setOrderDetails(e.target.value)}
                placeholder="Enter job specs or message..."
                required
              />
            </div>
          </div>
        </div>

        {/* Submit Order Link Button */}
        <a
          href={getMailtoLink()}
          className="submit-btn"
          role="button"
          onClick={(e) => {
            if (!clientEmail || !orderDetails) {
              e.preventDefault();
              alert('Please complete the ticket form before submitting.');
            }
          }}
        >
          SUBMIT ORDER →
        </a>
      </form>
    </WindowChrome>
  );
};
