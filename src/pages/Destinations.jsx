import React, { useContext, useState } from 'react';
import { WanderAuraContext } from '../context/WanderAuraContext';
import InteractiveWorldMap from '../components/InteractiveWorldMap';
import { Search, MapPin, Compass, ArrowRight, Heart } from 'lucide-react';

export default function Destinations() {
  const { destinations, wishlist, toggleWishlist, setCurrentPage, formatPrice } = useContext(WanderAuraContext);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState(null);

  // Filter logic
  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          dest.country.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          dest.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion ? dest.region === selectedRegion : true;
    return matchesSearch && matchesRegion;
  });

  return (
    <div className="container section-padding animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
      
      {/* Page Header */}
      <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
        <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--secondary)', letterSpacing: '0.255em', display: 'block', marginBottom: '0.5rem' }}>
          Global Sanctuary Inventory
        </span>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '1rem' }}>
          Explore Our Vetted <span className="text-gold">Destinations</span>
        </h1>
        <p style={{ color: 'var(--muted)', fontWeight: '300' }}>
          Filter destinations using our interactive regional board or browse all hand-selected locations worldwide.
        </p>
      </div>

      {/* Interactive World Map Component */}
      <div style={{ width: '100%' }}>
        <InteractiveWorldMap 
          activeRegion={selectedRegion} 
          onSelectRegion={(region) => setSelectedRegion(region)} 
        />
      </div>

      {/* Search & Filter Controls */}
      <div className="glass-card" style={{
        padding: '1.5rem',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1.5rem',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        background: 'rgba(11, 15, 25, 0.95)'
      }}>
        {/* Search input */}
        <div style={{ display: 'flex', alignItems: 'center', position: 'relative', flexGrow: 1, minWidth: '200px' }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', color: 'var(--secondary)' }} />
          <input
            type="text"
            placeholder="Search by country, resort details, activities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="glass-input"
            style={{
              width: '100%',
              paddingLeft: '3rem',
              fontSize: '0.9rem'
            }}
          />
        </div>

        {/* Region tabs shortcut */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {['Domestic', 'Europe', 'Middle East', 'Asia-Pacific'].map(region => (
            <button
              key={region}
              onClick={() => setSelectedRegion(selectedRegion === region ? null : region)}
              className="btn-outline"
              style={{
                padding: '0.5rem 1rem',
                fontSize: '0.8rem',
                textTransform: 'none',
                backgroundColor: selectedRegion === region ? 'rgba(226,184,87,0.1)' : 'transparent',
                borderColor: selectedRegion === region ? 'var(--secondary)' : 'var(--border-light)',
                color: selectedRegion === region ? 'var(--secondary)' : 'var(--text)'
              }}
            >
              {region}
            </button>
          ))}
        </div>
      </div>

      {/* Destinations Grid */}
      <div>
        {filteredDestinations.length === 0 ? (
          <div className="glass-card" style={{ padding: '4rem', textAlign: 'center' }}>
            <Compass size={40} style={{ color: 'var(--secondary)', marginBottom: '1.5rem', animation: 'pulseGlow 2s infinite' }} />
            <h3 style={{ marginBottom: '0.5rem' }}>No Destinations Match Your Request</h3>
            <p>Try resetting the search terms or selecting a different map sector.</p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedRegion(null); }}
              className="btn-gold" 
              style={{ marginTop: '1.5rem', padding: '0.5rem 1.5rem' }}
            >
              Reset Search Configuration
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
            gap: '2.5rem'
          }}>
            {filteredDestinations.map((dest) => (
              <div 
                key={dest.id}
                className="glass-card"
                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              >
                {/* Photo container */}
                <div style={{ height: '240px', overflow: 'hidden', position: 'relative' }}>
                  <img 
                    src={dest.image} 
                    alt={dest.name} 
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.8s ease'
                    }}
                    onMouseEnter={e => e.target.style.transform = 'scale(1.1)'}
                    onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                  />
                  {/* Floating tags */}
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    background: 'rgba(2, 6, 23, 0.8)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    border: '1px solid var(--border)',
                    color: 'var(--secondary)'
                  }}>
                    {dest.region}
                  </div>

                  {/* Rating indicator */}
                  <div style={{
                    position: 'absolute',
                    bottom: '1rem',
                    right: '1rem',
                    background: 'rgba(2, 6, 23, 0.8)',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    color: 'var(--text)'
                  }}>
                    <span style={{ color: 'var(--secondary)' }}>★</span> {dest.rating}
                  </div>
                </div>

                {/* Info Content */}
                <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '1.25rem' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <MapPin size={12} /> {dest.country}
                    </span>
                    <h3 style={{ fontSize: '1.3rem', marginTop: '0.25rem', color: 'var(--text)' }}>
                      {dest.name}
                    </h3>
                    <span style={{ fontSize: '0.9rem', color: 'var(--secondary)', fontWeight: '600', display: 'block', marginTop: '0.5rem' }}>
                      Starting from {formatPrice(dest.startingPrice)}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.9rem', flexGrow: 1 }}>{dest.description}</p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)', letterSpacing: '0.05em' }}>Bespoke Highlights</span>
                    {dest.vipHighlights.map((hl, i) => (
                      <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                        <span style={{ color: 'var(--secondary)' }}>•</span> {hl}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginTop: '0.5rem' }}>
                    <button 
                      onClick={() => { setCurrentPage('Packages'); window.scrollTo(0,0); }}
                      className="btn-gold"
                      style={{ padding: '0.6rem 1.25rem', fontSize: '0.8rem', flexGrow: 1, justifyContent: 'center' }}
                    >
                      Browse Packages <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
