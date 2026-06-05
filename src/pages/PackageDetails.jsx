import React, { useContext, useState } from 'react';
import { WanderAuraContext } from '../context/WanderAuraContext';
import { Calendar, Users, ShieldAlert, Sparkles, Star, ChevronDown, Check, Info } from 'lucide-react';

export default function PackageDetails() {
  const { 
    activePackageId, 
    packages, 
    addBooking, 
    addReview, 
    reviews, 
    setCurrentPage,
    formatPrice
  } = useContext(WanderAuraContext);

  // Fallback if no active ID
  const pkg = packages.find(p => p.id === activePackageId) || packages[0];
  const pkgReviews = reviews.filter(r => r.packageId === pkg.id);

  // Accordion state for day itinerary
  const [expandedDay, setExpandedDay] = useState(1);

  // Booking form states
  const [bookingDate, setBookingDate] = useState('');
  const [travelers, setTravelers] = useState(2);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Review states
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const addonsList = [
    { id: 'flight', name: 'Flight Upgrade (Return AC)', price: 25000 },
    { id: 'suite', name: '5-Star Luxury Suite Upgrade', price: 15000 },
    { id: 'lounge', name: 'Airport Lounge Access', price: 2500 },
    { id: 'wellness', name: 'Wellness & Spa Package', price: 6000 }
  ];

  const handleAddonToggle = (addonId) => {
    setSelectedAddons(prev => 
      prev.includes(addonId) ? prev.filter(id => id !== addonId) : [...prev, addonId]
    );
  };

  const calculateTotalCost = () => {
    const baseCost = pkg.price * travelers;
    const addonsCost = selectedAddons.reduce((sum, id) => {
      const addon = addonsList.find(a => a.id === id);
      return sum + (addon ? addon.price : 0);
    }, 0);
    return baseCost + addonsCost;
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingDate) return;

    const chosenAddonNames = selectedAddons.map(id => addonsList.find(a => a.id === id)?.name);

    addBooking({
      packageId: pkg.id,
      packageName: pkg.name,
      image: pkg.image,
      date: bookingDate,
      travelers: travelers,
      totalCost: calculateTotalCost(),
      addons: chosenAddonNames
    });

    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setCurrentPage('User Dashboard');
    }, 2500);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) return;

    addReview(pkg.id, {
      name: reviewName,
      rating: Number(reviewRating),
      comment: reviewComment
    });

    setReviewName('');
    setReviewComment('');
  };

  return (
    <div className="animate-fade-in" style={{ width: '100%' }}>
      {/* 1. HERO HEADER */}
      <section style={{
        height: '400px',
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        paddingBottom: '3rem',
        backgroundImage: `linear-gradient(to top, rgba(10, 25, 47, 0.98) 0%, rgba(10, 25, 47, 0.4) 60%, transparent 100%), url("${pkg.image}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '800px' }}>
            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--secondary)', letterSpacing: '0.15em' }}>
              {pkg.category} Package
            </span>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: '1.2', color: '#FFFFFF' }}>
              {pkg.name}
            </h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '1rem', fontStyle: 'italic', fontWeight: '300' }}>
              "{pkg.tagline}"
            </p>
          </div>
        </div>
      </section>

      {/* 2. BODY CONTENT GRID */}
      <section className="section-padding" style={{ padding: '4rem 0' }}>
        <div className="container" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '3.5rem',
          alignItems: 'start'
        }}>
          
          {/* LEFT: Description & Timeline Accordion & Reviews */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {/* Overview */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h2 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-serif)', color: 'var(--text)' }}>Itinerary Overview</h2>
              <p style={{ fontSize: '1rem', lineHeight: '1.7', color: 'var(--muted)', fontWeight: '300' }}>
                {pkg.longDescription}
              </p>
            </div>

            {/* Inclusions & Exclusions */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '2rem',
              borderTop: '1px solid var(--border-light)',
              borderBottom: '1px solid var(--border-light)',
              padding: '2rem 0'
            }}>
              <div>
                <h4 style={{ color: 'var(--secondary)', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                  What is Included
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
                  {pkg.inclusions.map((inc, i) => (
                    <li key={i} style={{ color: 'var(--text)' }}>✓ {inc}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 style={{ color: 'var(--muted)', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                  Not Included
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', opacity: 0.7 }}>
                  {pkg.exclusions.map((exc, i) => (
                    <li key={i} style={{ color: 'var(--muted)' }}>✕ {exc}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Itinerary Accordion */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h2 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-serif)', color: 'var(--text)' }}>Day-by-Day Itinerary</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {pkg.itinerary.map((day) => {
                  const isOpen = expandedDay === day.day;
                  return (
                    <div 
                      key={day.day}
                      className="glass-card"
                      style={{
                        padding: '1.25rem',
                        background: isOpen ? 'var(--surface-hover)' : 'var(--surface)',
                        borderColor: isOpen ? 'var(--secondary)' : 'var(--border-light)',
                      }}
                    >
                      <button 
                        onClick={() => setExpandedDay(isOpen ? null : day.day)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <span style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1rem',
                            fontWeight: '700',
                            color: 'var(--secondary)',
                            minWidth: '50px'
                          }}>
                            DAY {day.day}
                          </span>
                          <span style={{ fontSize: '1.05rem', fontWeight: '500', color: 'var(--text)' }}>
                            {day.title}
                          </span>
                        </div>
                        <ChevronDown 
                          size={18} 
                          style={{
                            color: 'var(--secondary)',
                            transform: isOpen ? 'rotate(180deg)' : 'none',
                            transition: 'transform 0.3s ease'
                          }} 
                        />
                      </button>

                      {isOpen && (
                        <div className="animate-fade-in" style={{
                          marginTop: '1rem',
                          paddingTop: '1rem',
                          borderTop: '1px solid var(--border-light)',
                          fontSize: '0.9rem',
                          color: 'var(--muted)',
                          lineHeight: '1.6',
                          fontWeight: '300'
                        }}>
                          {day.details}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reviews Tab */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', borderTop: '1px solid var(--border-light)', paddingTop: '2.5rem' }}>
              <h2 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-serif)', color: 'var(--text)' }}>Guest Reviews</h2>

              {/* Reviews List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {pkgReviews.map((rev, idx) => (
                  <div key={idx} className="glass-card" style={{ padding: '1.5rem', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <div>
                        <span style={{ fontWeight: '600', color: 'var(--text)' }}>{rev.name}</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block' }}>{rev.date}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '0.2rem' }}>
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={12} 
                            fill={i < rev.rating ? 'var(--secondary)' : 'transparent'} 
                            color="var(--secondary)" 
                          />
                        ))}
                      </div>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>"{rev.comment}"</p>
                  </div>
                ))}
              </div>

              {/* Submit a review */}
              <form onSubmit={handleReviewSubmit} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: 'var(--text)' }}>Submit a Review</h4>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <label style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Your Name</label>
                    <input 
                      type="text" 
                      required
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      placeholder="Jane Doe" 
                      className="glass-input" 
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <label style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Rating</label>
                    <select 
                      value={reviewRating}
                      onChange={(e) => setReviewRating(e.target.value)}
                      className="glass-input"
                      style={{ backgroundColor: 'var(--surface)' }}
                    >
                      <option value={5}>5 Stars (Excellent)</option>
                      <option value={4}>4 Stars (Very Good)</option>
                      <option value={3}>3 Stars (Average)</option>
                      <option value={2}>2 Stars (Below Par)</option>
                      <option value={1}>1 Star (Poor)</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Commentary</label>
                  <textarea 
                    rows="3" 
                    required
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share your experience details..." 
                    className="glass-input"
                    style={{ resize: 'none', fontFamily: 'inherit' }}
                  />
                </div>

                <button type="submit" className="btn-gold" style={{ alignSelf: 'flex-start', padding: '0.5rem 1.5rem', fontSize: '0.8rem' }}>
                  Publish Review
                </button>
              </form>
            </div>

          </div>

          {/* RIGHT: Booking Wizard Calculator */}
          <div style={{ position: 'sticky', top: '100px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="glass-card" style={{
              padding: '2.5rem 2rem',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              boxShadow: '0 12px 40px rgba(226, 184, 87, 0.08)'
            }}>
              
              {bookingSuccess ? (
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
                    <h3 style={{ marginBottom: '0.5rem', color: 'var(--text)' }}>Trip Booked Successfully</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Redirecting to your dashboard to review booking details...</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Starting from</span>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.25rem' }}>
                      <span style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', color: 'var(--secondary)', fontWeight: '700' }}>
                        {formatPrice(pkg.price)}
                      </span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>/ guest</span>
                    </div>
                  </div>

                  {/* Date Input */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Calendar size={13} /> Departure Date
                    </label>
                    <input 
                      type="date" 
                      required
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="glass-input" 
                      style={{ width: '100%', color: 'var(--text)' }}
                    />
                  </div>

                  {/* Travelers Counter */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Users size={13} /> Guest Count
                    </label>
                    <input 
                      type="number" 
                      min="1" 
                      max="10"
                      required
                      value={travelers}
                      onChange={(e) => setTravelers(Math.max(1, Number(e.target.value)))}
                      className="glass-input" 
                      style={{ width: '100%', color: 'var(--text)' }}
                    />
                  </div>

                  {/* VIP Addons Checklist */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)', letterSpacing: '0.05em' }}>
                      Premium Upgrades
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                      {addonsList.map(addon => (
                        <label 
                          key={addon.id} 
                          style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'center', 
                            fontSize: '0.8rem',
                            cursor: 'pointer',
                            padding: '0.4rem 0.5rem',
                            background: 'var(--surface-hover)',
                            borderRadius: '4px',
                            border: '1px solid transparent',
                            borderColor: selectedAddons.includes(addon.id) ? 'var(--border)' : 'transparent',
                            transition: '0.2s',
                            color: 'var(--text)'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <input 
                              type="checkbox" 
                              checked={selectedAddons.includes(addon.id)}
                              onChange={() => handleAddonToggle(addon.id)}
                              style={{ accentColor: 'var(--secondary)' }}
                            />
                            <span>{addon.name}</span>
                          </div>
                          <span style={{ color: 'var(--secondary)', fontWeight: '600' }}>+{formatPrice(addon.price)}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price Summary Breakdown */}
                  <div style={{ 
                    borderTop: '1px solid var(--border-light)', 
                    paddingTop: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--muted)' }}>
                      <span>Base package ({travelers} x {formatPrice(pkg.price)})</span>
                      <span>{formatPrice(pkg.price * travelers)}</span>
                    </div>
                    {selectedAddons.length > 0 && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--muted)' }}>
                        <span>Premium Upgrades</span>
                        <span>
                          {formatPrice(selectedAddons.reduce((sum, id) => sum + addonsList.find(a => a.id === id).price, 0))}
                        </span>
                      </div>
                    )}
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      fontSize: '1.15rem', 
                      color: 'var(--text)', 
                      fontWeight: '600',
                      borderTop: '1px dashed var(--border-light)',
                      paddingTop: '0.75rem',
                      marginTop: '0.25rem'
                    }}>
                      <span>Total Cost</span>
                      <span style={{ color: 'var(--secondary)', fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>
                        {formatPrice(calculateTotalCost())}
                      </span>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="btn-gold" 
                    style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
                  >
                    Confirm Booking
                  </button>
                  <span style={{ fontSize: '0.7rem', color: 'var(--muted)', textAlign: 'center', display: 'block' }}>
                    * Cancellations free up to 72 hours before flight.
                  </span>
                </form>
              )}
            </div>

            {/* Concierge Assistance Assist Panel */}
            <div className="glass-card" style={{
              padding: '1.25rem 1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              background: 'var(--surface)',
              border: '1px solid var(--border-light)'
            }}>
              <Info size={20} style={{ color: 'var(--secondary)' }} />
              <div style={{ fontSize: '0.8rem' }}>
                <span style={{ display: 'block', fontWeight: '600', color: 'var(--text)' }}>Need custom changes?</span>
                <span style={{ color: 'var(--muted)' }}>Our team is ready. Contact us or call our helpline number.</span>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

