import React, { useContext, useState } from 'react';
import { WanderAuraContext } from '../context/WanderAuraContext';
import { Compass, Award, ShieldAlert, Sparkles, Send, Check } from 'lucide-react';

export default function Experiences() {
  const { addInquiry } = useContext(WanderAuraContext);
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [inquiryModal, setInquiryModal] = useState(null); // hold experience data if open
  const [inquiryForm, setInquiryForm] = useState({ name: '', email: '', date: '', notes: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const experiences = [
    {
      id: 'exp1',
      name: 'Private Yacht Cruise',
      category: 'Luxury',
      image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=800&q=80',
      description: 'Charter a 50-foot luxury yacht for a day of sailing. Complete with on-board catering, premium open bar, and custom itineraries around coastal caves and islands.',
      price: '₹15,000/hour',
      highlights: ['Charter-grade twin decks', 'Personal Michelin chef on board', 'Jet-skis and diving boards included']
    },
    {
      id: 'exp2',
      name: 'Hot Air Balloon Ride',
      category: 'Adventure',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80',
      description: 'Ascend silently over scenic canyons and valleys at sunrise. A breathtaking view of the mountain summits followed by a traditional champagne breakfast in the wild.',
      price: '₹8,500/flight',
      highlights: ['Private basket for up to 4 guests', 'Gourmet caviar & champagne breakfast', 'Professional flight photographer']
    },
    {
      id: 'exp3',
      name: 'Helicopter City Tour',
      category: 'Premium',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
      description: 'Get an unmatched bird\'s-eye view of architectural marvels and coastal shorelines. Fly in comfort inside modern, VIP-configured aircraft with elite pilots.',
      price: '₹35,000/tour',
      highlights: ['Bose noise-canceling headsets', 'Pre-flight glass of Dom Pérignon', 'Custom aerial flight routing']
    },
    {
      id: 'exp4',
      name: 'Scuba Diving Experience',
      category: 'Adventure',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
      description: 'Explore vibrant reefs and deep shipwrecks with top-tier gear and instructors. Perfect for both licensed divers seeking deep drops and novices wanting private introductions.',
      price: '₹4,500/session',
      highlights: ['1-on-1 instruction with PADI Master', 'Ultra-modern carbon-fiber dive kit', 'Video recordings of deep dives']
    },
    {
      id: 'exp5',
      name: 'Desert Safari',
      category: 'Exploration',
      image: 'https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=800&q=80',
      description: 'Tackle golden dunes in a top-range private Land Cruiser. Followed by a relaxing evening at a royal Bedouin tent featuring fire dancing, camels, and traditional banquets.',
      price: '₹12,000/safari',
      highlights: ['Private luxury 4x4 cruiser', 'Falconry and camel riding events', 'VIP carpet lounge & hot buffet']
    }
  ];

  const filteredExperiences = selectedCategory === 'All' 
    ? experiences 
    : experiences.filter(exp => exp.category === selectedCategory);

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (inquiryForm.name && inquiryForm.email) {
      addInquiry({
        name: inquiryForm.name,
        email: inquiryForm.email,
        subject: `Experience Inquiry: ${inquiryModal.name}`,
        message: `Bespoke booking inquiry for ${inquiryModal.name}. Preferred Date: ${inquiryForm.date || 'TBD'}. Notes: ${inquiryForm.notes || 'None'}`
      });
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setInquiryModal(null);
        setInquiryForm({ name: '', email: '', date: '', notes: '' });
      }, 2500);
    }
  };

  return (
    <div className="container section-padding animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
        <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--secondary)', letterSpacing: '0.25em', display: 'block', marginBottom: '0.5rem' }}>
          Curated Encounters
        </span>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text)' }}>
          Exclusive Travel <span style={{ color: 'var(--secondary)' }}>Experiences</span>
        </h1>
        <p style={{ color: 'var(--muted)', fontWeight: '300' }}>
          Bespoke excursions designed for guests who demand uniqueness. Select an experience and request private scheduling below.
        </p>
      </div>

      {/* Filter Tabs */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '0.75rem',
        flexWrap: 'wrap'
      }}>
        {['All', 'Luxury', 'Adventure', 'Premium', 'Exploration'].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className="btn-outline"
            style={{
              padding: '0.5rem 1.25rem',
              fontSize: '0.8rem',
              borderRadius: '20px',
              textTransform: 'none',
              backgroundColor: selectedCategory === cat ? 'rgba(14, 165, 233, 0.1)' : 'transparent',
              borderColor: selectedCategory === cat ? 'var(--secondary)' : 'var(--border-light)',
              color: selectedCategory === cat ? 'var(--secondary)' : 'var(--text)'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Experiences Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
        gap: '2.5rem'
      }}>
        {filteredExperiences.map((exp) => (
          <div 
            key={exp.id}
            className="glass-card"
            style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', background: 'var(--surface)', borderColor: 'var(--border-light)' }}
          >
            {/* Image */}
            <div style={{ height: '230px', overflow: 'hidden', position: 'relative' }}>
              <img 
                src={exp.image} 
                alt={exp.name} 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.8s ease'
                }}
                onMouseEnter={e => e.target.style.transform = 'scale(1.1)'}
                onMouseLeave={e => e.target.style.transform = 'scale(1)'}
              />
              <div style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                background: 'var(--gold-gradient)',
                color: '#FFFFFF',
                padding: '0.25rem 0.75rem',
                borderRadius: '4px',
                fontSize: '0.75rem',
                fontWeight: '700'
              }}>
                {exp.category}
              </div>
              <div style={{
                position: 'absolute',
                bottom: '1rem',
                right: '1rem',
                background: 'rgba(10, 25, 47, 0.9)',
                padding: '0.35rem 0.75rem',
                borderRadius: '4px',
                fontSize: '0.85rem',
                color: 'var(--secondary)',
                fontWeight: '600',
                border: '1px solid var(--border)'
              }}>
                {exp.price}
              </div>
            </div>

            {/* Content */}
            <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '1.25rem' }}>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--text)', fontWeight: '600' }}>{exp.name}</h3>
              <p style={{ fontSize: '0.9rem', flexGrow: 1, lineHeight: '1.6', color: 'var(--muted)' }}>{exp.description}</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)', letterSpacing: '0.05em' }}>Bespoke Features</span>
                {exp.highlights.map((hl, i) => (
                  <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text)' }}>
                    <span style={{ color: 'var(--secondary)' }}>•</span> {hl}
                  </span>
                ))}
              </div>

              <button 
                onClick={() => setInquiryModal(exp)}
                className="btn-gold"
                style={{ padding: '0.65rem', fontSize: '0.8rem', width: '100%', justifyContent: 'center' }}
              >
                Inquire with Travel Experts
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* VIP INQUIRY DRAWER MODAL */}
      {inquiryModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(10, 25, 47, 0.5)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 2000,
          padding: '1.5rem',
          overflowY: 'auto'
        }}>
          <div className="glass-card modal-card" style={{
            width: '100%',
            maxWidth: '500px',
            background: 'var(--surface)',
            padding: '2.5rem',
            border: '1px solid var(--border)',
            position: 'relative',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            {/* Close button */}
            <button 
              onClick={() => setInquiryModal(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                color: 'var(--muted)',
                fontSize: '1.5rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              ×
            </button>

            {formSubmitted ? (
              <div style={{ textAlign: 'center', padding: '2rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: 'rgba(226, 184, 87, 0.1)',
                  border: '1px solid var(--secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Check size={32} style={{ color: 'var(--secondary)' }} />
                </div>
                <div>
                  <h3 style={{ marginBottom: '0.5rem', color: 'var(--text)' }}>Inquiry Recorded</h3>
                  <p style={{ color: 'var(--muted)' }}>A BlueSky Holidays representative will contact you shortly.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Sparkles size={18} style={{ color: 'var(--secondary)' }} />
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--text)', fontWeight: '600' }}>Bespoke Inquiry</h3>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                  Request scheduling and custom logistics for <span style={{ color: 'var(--secondary)', fontWeight: '600' }}>{inquiryModal.name}</span>.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={inquiryForm.name}
                    onChange={(e) => setInquiryForm({...inquiryForm, name: e.target.value})}
                    placeholder="Enter your name" 
                    className="glass-input" 
                    style={{ color: 'var(--text)' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={inquiryForm.email}
                    onChange={(e) => setInquiryForm({...inquiryForm, email: e.target.value})}
                    placeholder="name@domain.com" 
                    className="glass-input" 
                    style={{ color: 'var(--text)' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Preferred Date</label>
                  <input 
                    type="date" 
                    value={inquiryForm.date}
                    onChange={(e) => setInquiryForm({...inquiryForm, date: e.target.value})}
                    className="glass-input" 
                    style={{ color: 'var(--text)' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Special Requests / Logistics</label>
                  <textarea 
                    rows="3"
                    value={inquiryForm.notes}
                    onChange={(e) => setInquiryForm({...inquiryForm, notes: e.target.value})}
                    placeholder="E.g., transport needs, culinary preferences..." 
                    className="glass-input"
                    style={{ resize: 'none', fontFamily: 'inherit', color: 'var(--text)' }}
                  />
                </div>

                <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>
                  Submit Request <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

