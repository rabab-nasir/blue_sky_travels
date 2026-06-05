import React, { useContext } from 'react';
import { WanderAuraContext } from '../context/WanderAuraContext';
import { Heart, Star, Compass, Trash2, ArrowRight } from 'lucide-react';

export default function Wishlist() {
  const { wishlist, packages, toggleWishlist, navigateToPackage, setCurrentPage, formatPrice } = useContext(WanderAuraContext);

  const wishlistedPackages = packages.filter(pkg => wishlist.includes(pkg.id));

  return (
    <div className="container section-padding animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
        <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--secondary)', letterSpacing: '0.25em', display: 'block', marginBottom: '0.5rem' }}>
          Personalized Selections
        </span>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text)' }}>
          Your Saved <span style={{ color: 'var(--secondary)' }}>Wishlist</span>
        </h1>
        <p style={{ color: 'var(--muted)', fontWeight: '300' }}>
          View and manage the tour packages and signature itineraries you have saved for your future holiday plans.
        </p>
      </div>

      {wishlistedPackages.length === 0 ? (
        <div className="glass-card" style={{ padding: '5rem 2rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto', width: '100%', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
          <Heart size={40} style={{ color: 'var(--secondary)', marginBottom: '1.5rem', opacity: 0.7 }} />
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text)' }}>Wishlist is Empty</h3>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>
            Browse our list of curated packages or check out featured destinations to save items here.
          </p>
          <button 
            onClick={() => setCurrentPage('Packages')}
            className="btn-gold"
          >
            Browse Packages
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
          gap: '2.5rem'
        }}>
          {wishlistedPackages.map(pkg => (
            <div 
              key={pkg.id} 
              className="glass-card"
              style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', background: 'var(--surface)', borderColor: 'var(--border-light)' }}
            >
              {/* Image with delete shortcut overlay */}
              <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                <img 
                  src={pkg.image} 
                  alt={pkg.name} 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
                
                <button
                  onClick={() => toggleWishlist(pkg.id)}
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'rgba(10, 25, 47, 0.9)',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'rgba(239, 68, 68, 0.8)',
                    border: '1px solid rgba(239, 68, 68, 0.2)',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  title="Remove from Wishlist"
                  onMouseEnter={e => e.target.style.color = '#ef4444'}
                  onMouseLeave={e => e.target.style.color = 'rgba(239, 68, 68, 0.8)'}
                >
                  <Trash2 size={16} />
                </button>

                <div style={{
                  position: 'absolute',
                  bottom: '1rem',
                  left: '1rem',
                  background: 'var(--gold-gradient)',
                  color: '#FFFFFF',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '4px',
                  fontSize: '0.85rem',
                  fontWeight: '700'
                }}>
                  {formatPrice(pkg.price)}
                </div>
              </div>

              {/* Description */}
              <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--secondary)', textTransform: 'uppercase' }}>
                    {pkg.category}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    ★ {pkg.rating}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.2rem', color: 'var(--text)', fontWeight: '600' }}>{pkg.name}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted)', flexGrow: 1 }}>{pkg.tagline}</p>

                <button 
                  onClick={() => navigateToPackage(pkg.id)}
                  className="btn-gold"
                  style={{ width: '100%', justifyContent: 'center', fontSize: '0.8rem', marginTop: '0.5rem' }}
                >
                  Configure Trip & Book <ArrowRight size={14} />
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}

