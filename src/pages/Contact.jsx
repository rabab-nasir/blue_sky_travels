import React, { useContext, useState } from 'react';
import { WanderAuraContext } from '../context/WanderAuraContext';
import { PhoneCall, Mail, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const { addInquiry } = useContext(WanderAuraContext);

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      addInquiry({
        name: form.name,
        email: form.email,
        subject: form.subject || 'General Inquiry',
        message: form.message
      });
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <div className="container section-padding animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
        <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--secondary)', letterSpacing: '0.25em', display: 'block', marginBottom: '0.5rem' }}>
          Get In Touch
        </span>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '1rem' }}>
          Connect With Our <span className="text-gold">Travel Experts</span>
        </h1>
        <p style={{ color: 'var(--muted)', fontWeight: '300' }}>
          Reach out for tailored itinerary adjustments, family vacations, corporate packages, or general inquiries.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
        gap: '3.5rem',
        alignItems: 'start'
      }}>
        {/* LEFT COLUMN: VIP info details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)' }}>Direct Channels</h2>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
              Feel free to call us directly or drop an email. We generally respond to emails within 3-4 hours.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Phone */}
            <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', background: 'var(--surface)' }}>
              <div style={{ width: '40px', height: '40px', background: 'rgba(226, 184, 87, 0.05)', borderRadius: '6px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--secondary)' }}>
                <PhoneCall size={18} />
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)', display: 'block' }}>Customer Support Hotline</span>
                <span style={{ fontSize: '1rem', fontWeight: '500', color: 'var(--text)' }}>+91 98765 43210</span>
              </div>
            </div>

            {/* Email */}
            <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', background: 'var(--surface)' }}>
              <div style={{ width: '40px', height: '40px', background: 'rgba(226, 184, 87, 0.05)', borderRadius: '6px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--secondary)' }}>
                <Mail size={18} />
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)', display: 'block' }}>Corporate Email</span>
                <span style={{ fontSize: '1rem', fontWeight: '500', color: 'var(--text)' }}>info@blueskyholidays.in</span>
              </div>
            </div>

            {/* Office Address */}
            <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', background: 'var(--surface)' }}>
              <div style={{ width: '40px', height: '40px', background: 'rgba(226, 184, 87, 0.05)', borderRadius: '6px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--secondary)' }}>
                <MapPin size={18} />
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)', display: 'block' }}>Headquarters</span>
                <span style={{ fontSize: '0.95rem', fontWeight: '500', color: 'var(--text)' }}>Office No. 305, Business Square, Baner Road, Pune, Maharashtra 411045</span>
              </div>
            </div>
          </div>

          {/* Pune Office hours */}
          <div className="glass-card" style={{
            padding: '1.5rem',
            background: 'var(--surface)',
            border: '1px solid var(--border-light)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem'
          }}>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--secondary)', textTransform: 'uppercase' }}>Pune Office Hours</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: '1.5' }}>
              Monday – Saturday: 09:30 AM to 06:30 PM (IST)<br />
              Sunday: Closed<br />
              Our customer helpline remains available 24/7 for travelers currently on active trips.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Inquiry Form */}
        <div className="glass-card" style={{
          padding: '2.5rem 2rem',
          background: 'var(--surface)',
          border: '1px solid var(--border)'
        }}>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
              <CheckCircle size={48} style={{ color: 'var(--secondary)' }} />
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Message Sent</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                  Your inquiry has been successfully sent. A representative will contact you via email shortly.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
                Send Us a Message
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Full Name</label>
                <input 
                  type="text" 
                  required
                  value={form.name}
                  onChange={(e) => setForm({...form, name: e.target.value})}
                  placeholder="Jane Doe" 
                  className="glass-input" 
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Email Address</label>
                <input 
                  type="email" 
                  required
                  value={form.email}
                  onChange={(e) => setForm({...form, email: e.target.value})}
                  placeholder="jane.doe@example.com" 
                  className="glass-input" 
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Subject</label>
                <input 
                  type="text" 
                  value={form.subject}
                  onChange={(e) => setForm({...form, subject: e.target.value})}
                  placeholder="e.g. Honeymoon package, custom trip, family tour" 
                  className="glass-input" 
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Message</label>
                <textarea 
                  rows="4" 
                  required
                  value={form.message}
                  onChange={(e) => setForm({...form, message: e.target.value})}
                  placeholder="Describe your travel plans and dates in detail..." 
                  className="glass-input"
                  style={{ resize: 'none', fontFamily: 'inherit' }}
                />
              </div>

              <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>
                Submit Travel Request <Send size={14} />
              </button>
            </form>
          )}
        </div>
      </div>

    </div>
  );
}
