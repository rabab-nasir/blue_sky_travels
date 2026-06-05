import React, { useContext, useState } from 'react';
import { WanderAuraContext } from '../context/WanderAuraContext';
import { Heart, Star, Calendar, Clock, DollarSign, Filter, Compass } from 'lucide-react';

export default function Packages() {
  const { packages, wishlist, toggleWishlist, navigateToPackage, formatPrice } = useContext(WanderAuraContext);

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [priceFilter, setPriceFilter] = useState('All');
  const [durationFilter, setDurationFilter] = useState('All');

  // Filter algorithms
  const filteredPackages = packages.filter(pkg => {
    // Category Filter
    const matchesCategory = categoryFilter === 'All' ? true : pkg.category === categoryFilter;

    // Price Filter
    let matchesPrice = true;
    if (priceFilter === 'under-25000') matchesPrice = pkg.price < 25000;
    else if (priceFilter === '25000-75000') matchesPrice = pkg.price >= 25000 && pkg.price <= 75000;
    else if (priceFilter === 'above-75000') matchesPrice = pkg.price > 75000;

    // Duration Filter
    let matchesDuration = true;
    const days = parseInt(pkg.duration);
    if (durationFilter === 'short') matchesDuration = days < 5;
    else if (durationFilter === 'medium') matchesDuration = days >= 5 && days <= 6;
    else if (durationFilter === 'long') matchesDuration = days >= 7;

    return matchesCategory && matchesPrice && matchesDuration;
  });

  return (
    <div className="container section-padding animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      
      {/* Page Header */}
      <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
        <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--secondary)', letterSpacing: '0.25em', display: 'block', marginBottom: '0.5rem' }}>
          Explore Our Offerings
        </span>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '1rem' }}>
          Curated Holiday <span className="text-gold">Packages</span>
        </h1>
        <p style={{ color: 'var(--muted)', fontWeight: '300' }}>
          Pre-planned travel packages merging verified hotels, comfortable transit, and local sightseeing tours.
        </p>
      </div>

      {/* Filter Matrix Panel */}
      <div className="glass-card" style={{
        padding: '2rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1.5rem',
        background: 'var(--surface)'
      }}>
        {/* Category selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)', letterSpacing: '0.05em' }}>Experience Theme</label>
          <select 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="glass-input"
            style={{ width: '100%', cursor: 'pointer', appearance: 'none', backgroundColor: 'var(--background)', color: 'var(--text)' }}
          >
            <option value="All">All Themes</option>
            <option value="Domestic Tours">Domestic Tours</option>
            <option value="International Tours">International Tours</option>
          </select>
        </div>

        {/* Budget tier selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)', letterSpacing: '0.05em' }}>Price Range</label>
          <select 
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
            className="glass-input"
            style={{ width: '100%', cursor: 'pointer', appearance: 'none', backgroundColor: 'var(--background)', color: 'var(--text)' }}
          >
            <option value="All">All Pricing Tiers</option>
            <option value="under-25000">Under ₹25,000</option>
            <option value="25000-75000">₹25,000 - ₹75,000</option>
            <option value="above-75000">Above ₹75,000</option>
          </select>
        </div>

        {/* Duration selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)', letterSpacing: '0.05em' }}>Trip Duration</label>
          <select 
            value={durationFilter}
            onChange={(e) => setDurationFilter(e.target.value)}
            className="glass-input"
            style={{ width: '100%', cursor: 'pointer', appearance: 'none', backgroundColor: 'var(--background)', color: 'var(--text)' }}
          >
            <option value="All">All Durations</option>
            <option value="short">Short Escapes (&lt; 5 Days)</option>
            <option value="medium">Mid-Length Tours (5 - 6 Days)</option>
            <option value="long">Grand Journeys (7+ Days)</option>
          </select>
        </div>
      </div>

      {/* Packages Grid */}
      <div>
        {filteredPackages.length === 0 ? (
          <div className="glass-card" style={{ padding: '4rem', textAlign: 'center' }}>
            <Compass size={40} style={{ color: 'var(--secondary)', marginBottom: '1.5rem' }} />
            <h3 style={{ marginBottom: '0.5rem' }}>No Packages Found</h3>
            <p>We do not have pre-built packages aligning with these exact parameters. Let us design a bespoke plan instead!</p>
            <button 
              onClick={() => { setCategoryFilter('All'); setPriceFilter('All'); setDurationFilter('All'); }}
              className="btn-gold" 
              style={{ marginTop: '1.5rem', padding: '0.5rem 1.5rem' }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '2.5rem'
          }}>
            {filteredPackages.map((pkg) => {
              const inWish = wishlist.includes(pkg.id);
              return (
                <div 
                  key={pkg.id} 
                  className="glass-card"
                  style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                >
                  {/* Visual Image Banner */}
                  <div style={{ height: '240px', overflow: 'hidden', position: 'relative' }}>
                    <img 
                      src={pkg.image} 
                      alt={pkg.name} 
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.8s ease'
                      }}
                      onMouseEnter={e => e.target.style.transform = 'scale(1.1)'}
                      onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                    />

                    {/* Category Label */}
                    <div style={{
                      position: 'absolute',
                      top: '1rem',
                      left: '1rem',
                      background: 'rgba(2, 6, 23, 0.8)',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '4px',
                      fontSize: '0.75rem',
                      color: 'var(--secondary)',
                      border: '1px solid var(--border)',
                      fontWeight: '500'
                    }}>
                      {pkg.category}
                    </div>

                    {/* Wishlist Heart Toggle */}
                    <button
                      onClick={() => toggleWishlist(pkg.id)}
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: 'rgba(2, 6, 23, 0.8)',
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: inWish ? 'var(--secondary)' : 'var(--text)',
                        border: '1px solid var(--border-light)',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <Heart size={16} fill={inWish ? 'var(--secondary)' : 'transparent'} />
                    </button>

                    {/* Starting Price */}
                    <div style={{
                      position: 'absolute',
                      bottom: '1rem',
                      left: '1rem',
                      background: 'var(--gold-gradient)',
                      color: '#FFFFFF',
                      padding: '0.35rem 0.85rem',
                      borderRadius: '4px',
                      fontSize: '0.9rem',
                      fontWeight: '700',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                    }}>
                      {formatPrice(pkg.price)}
                    </div>
                  </div>

                  {/* Content Container */}
                  <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Clock size={14} style={{ color: 'var(--secondary)' }} /> {pkg.duration}
                      </span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Star size={14} fill="var(--secondary)" color="var(--secondary)" /> {pkg.rating}
                      </span>
                    </div>

                    <div>
                      <h3 style={{ fontSize: '1.3rem', color: 'var(--text)', lineHeight: '1.3' }}>{pkg.name}</h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--muted)', fontStyle: 'italic', marginTop: '0.25rem' }}>
                        "{pkg.tagline}"
                      </p>
                    </div>

                    <p style={{ fontSize: '0.9rem', flexGrow: 1, lineHeight: '1.6' }}>
                      {pkg.longDescription.substring(0, 120)}...
                    </p>

                    {/* Inclusions teaser */}
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
                      {pkg.inclusions.slice(0, 2).map((inc, i) => (
                        <span key={i} style={{ fontSize: '0.75rem', color: 'var(--muted)', background: 'rgba(255,255,255,0.03)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                          ✓ {inc}
                        </span>
                      ))}
                      {pkg.inclusions.length > 2 && (
                        <span style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>
                          +{pkg.inclusions.length - 2} More
                        </span>
                      )}
                    </div>

                    <button 
                      onClick={() => navigateToPackage(pkg.id)}
                      className="btn-gold"
                      style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
                    >
                      View Details & Book
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
