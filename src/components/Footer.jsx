import React, { useState } from 'react';
import { Compass, Mail, Send, Award, ShieldCheck, HelpCircle } from 'lucide-react';

export default function Footer({ setCurrentPage }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const partners = [
    'Taj Hotels',
    'The Oberoi',
    'Marriott International',
    'Air India',
    'Emirates',
    'Singapore Airlines'
  ];

  return (
    <footer style={{
      backgroundColor: 'var(--surface)', /* Luminous Deep Navy Card/Surface */
      borderTop: '1px solid var(--border-light)',
      paddingTop: '5rem',
      paddingBottom: '2.5rem',
      color: 'var(--text)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        bottom: '-100px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(226, 184, 87, 0.06) 0%, rgba(0,0,0,0) 70%)',
        pointerEvents: 'none'
      }}></div>

      <div className="container">
        {/* Footer Top Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '3rem',
          marginBottom: '4rem'
        }}>
          {/* Brand Col */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Compass size={24} style={{ color: 'var(--secondary)' }} />
              <span style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.3rem',
                fontWeight: '700',
                letterSpacing: '0.05em',
                textTransform: 'uppercase'
              }}>
                BlueSky <span style={{ color: 'var(--secondary)' }}>Holidays</span>
              </span>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.7', fontWeight: '300' }}>
              BlueSky Holidays is a premium travel company helping you plan memorable domestic and international vacations with carefully planned itineraries and 24/7 travel support.
            </p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--secondary)', border: '1px solid var(--border)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
                EST. 2026
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text)', border: '1px solid var(--border-light)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
                MEMBER IATA
              </span>
            </div>
          </div>

          {/* Quick Links Col */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--secondary)', fontWeight: '600' }}>
              Explore Journeys
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <li>
                <button onClick={() => { setCurrentPage('Destinations'); window.scrollTo(0,0); }} style={{ color: 'var(--muted)', transition: '0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--text)'} onMouseLeave={e => e.target.style.color = 'var(--muted)'}>
                  Destinations
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('Experiences'); window.scrollTo(0,0); }} style={{ color: 'var(--muted)', transition: '0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--text)'} onMouseLeave={e => e.target.style.color = 'var(--muted)'}>
                  Luxury Experiences
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('Packages'); window.scrollTo(0,0); }} style={{ color: 'var(--muted)', transition: '0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--text)'} onMouseLeave={e => e.target.style.color = 'var(--muted)'}>
                  Bespoke Packages
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('Trip Planner'); window.scrollTo(0,0); }} style={{ color: 'var(--muted)', transition: '0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--text)'} onMouseLeave={e => e.target.style.color = 'var(--muted)'}>
                  Trip Planner
                </button>
              </li>
            </ul>
          </div>

          {/* Concierge Services Col */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--secondary)', fontWeight: '600' }}>
              Contact Office
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <li>
                <button onClick={() => { setCurrentPage('About Us'); window.scrollTo(0,0); }} style={{ color: 'var(--muted)', transition: '0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--text)'} onMouseLeave={e => e.target.style.color = 'var(--muted)'}>
                  About Our Agency
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('Contact'); window.scrollTo(0,0); }} style={{ color: 'var(--muted)', transition: '0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--text)'} onMouseLeave={e => e.target.style.color = 'var(--muted)'}>
                  Contact Us
                </button>
              </li>
              <li style={{ color: 'var(--muted)' }}>
                Hotline: <span style={{ color: 'var(--text)', fontWeight: '500' }}>+91 98765 43210</span>
              </li>
              <li style={{ color: 'var(--muted)' }}>
                Email: <span style={{ color: 'var(--text)', fontWeight: '500' }}>info@blueskyholidays.in</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Col */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--secondary)', fontWeight: '600' }}>
              Travel Updates
            </h4>
            <p style={{ fontSize: '0.85rem', lineHeight: '1.5', fontWeight: '300' }}>
              Subscribe to receive updates on handpicked holiday packages, international tours, and travel offers.
            </p>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', width: '100%', position: 'relative' }}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass-input"
                  style={{
                    width: '100%',
                    paddingRight: '3rem',
                    fontSize: '0.85rem',
                    borderTopRightRadius: 0,
                    borderBottomRightRadius: 0
                  }}
                />
                <button
                  type="submit"
                  className="btn-gold"
                  style={{
                    padding: '0 1rem',
                    borderTopLeftRadius: 0,
                    borderBottomLeftRadius: 0,
                    boxShadow: 'none',
                    minWidth: '50px'
                  }}
                >
                  <Send size={16} />
                </button>
              </div>
              {submitted && (
                <span className="animate-fade-in" style={{ fontSize: '0.8rem', color: 'var(--secondary)', fontWeight: '500' }}>
                  Thank you! You have successfully subscribed to our newsletter.
                </span>
              )}
            </form>
          </div>
        </div>

        {/* Divider line */}
        <hr style={{ border: 'none', borderTop: '1px solid var(--border-light)', margin: '2rem 0' }} />

        {/* Partners Section */}
        <div style={{
          textAlign: 'center',
          marginBottom: '3rem'
        }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--muted)', display: 'block', marginBottom: '1.25rem' }}>
            Preferred Hospitality & Airline Partners
          </span>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '2.5rem',
            opacity: 0.55
          }}>
            {partners.map(p => (
              <span key={p} style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '0.95rem',
                letterSpacing: '0.05em',
                fontWeight: '400',
                color: 'var(--text)'
              }}>
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Bottom info */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem',
          fontSize: '0.75rem',
          color: 'var(--muted)',
          textAlign: 'center'
        }}>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <span>© 2026 BlueSky Holidays. All rights reserved.</span>
            <button style={{ fontSize: 'inherit' }}>Privacy Policy</button>
            <button style={{ fontSize: 'inherit' }}>Terms of Service</button>
            <span>Registered Office: Pune, Maharashtra, India</span>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '0.25rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Award size={12} style={{ color: 'var(--secondary)' }} /> IATA Certified Agent</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><ShieldCheck size={12} style={{ color: 'var(--secondary)' }} /> Secure Payments</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
