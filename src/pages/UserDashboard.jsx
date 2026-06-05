import React, { useContext } from 'react';
import { WanderAuraContext } from '../context/WanderAuraContext';
import { Calendar, Heart, Shield, Compass, Clock, Award, CreditCard, Trash2, ArrowRight } from 'lucide-react';

export default function UserDashboard() {
  const { 
    bookings, 
    cancelBooking, 
    customTrips, 
    deleteCustomTrip, 
    wishlist, 
    packages, 
    navigateToPackage,
    currentUser,
    formatPrice
  } = useContext(WanderAuraContext);

  const upcomingBookings = bookings.filter(b => b.status === 'upcoming');
  const pastBookings = bookings.filter(b => b.status === 'completed');
  const wishlistedItems = packages.filter(p => wishlist.includes(p.id));

  return (
    <div className="container section-padding animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
      
      {/* 1. Profile Header Card */}
      <div className="glass-card" style={{
        padding: '2.5rem',
        background: 'radial-gradient(circle at 90% 10%, rgba(226, 184, 87, 0.08) 0%, var(--surface) 80%)',
        border: '1px solid var(--border)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '2rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          {/* Avatar */}
          <div style={{ position: 'relative' }}>
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--secondary)' }}
            />
            <div style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              backgroundColor: 'var(--secondary)',
              color: '#FFFFFF',
              borderRadius: '50%',
              width: '22px',
              height: '22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 5px var(--secondary)'
            }}>
              <Award size={12} />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)', color: 'var(--text)' }}>{currentUser.name}</h2>
              <span style={{ 
                fontSize: '0.75rem', 
                background: 'var(--gold-gradient)', 
                color: '#FFFFFF', 
                padding: '0.2rem 0.5rem', 
                borderRadius: '4px',
                fontWeight: '700'
              }}>
                {currentUser.vipStatus}
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: '0.25rem' }}>
              Member since {currentUser.joined} • Email: {currentUser.email}
            </p>
          </div>
        </div>

        {/* Dynamic counts */}
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', textTransform: 'uppercase' }}>Active Bookings</span>
            <span style={{ fontSize: '1.75rem', fontFamily: 'var(--font-serif)', color: 'var(--secondary)', fontWeight: '600' }}>
              {upcomingBookings.length}
            </span>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', textTransform: 'uppercase' }}>Saved Packages</span>
            <span style={{ fontSize: '1.75rem', fontFamily: 'var(--font-serif)', color: 'var(--text)', fontWeight: '600' }}>
              {wishlist.length}
            </span>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', textTransform: 'uppercase' }}>Custom Plans</span>
            <span style={{ fontSize: '1.75rem', fontFamily: 'var(--font-serif)', color: 'var(--text)', fontWeight: '600' }}>
              {customTrips.length}
            </span>
          </div>
        </div>
      </div>

      {/* 2. MAIN DASHBOARD COLUMNS */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
        gap: '3rem',
        alignItems: 'start'
      }}>
        
        {/* LEFT COLUMN: Booked Packages & Past history */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          
          {/* Upcoming Trips */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text)' }}>
              <Calendar size={18} style={{ color: 'var(--secondary)' }} /> Upcoming Tours
            </h3>

            {upcomingBookings.length === 0 ? (
              <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>You have no active tour bookings at the moment.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {upcomingBookings.map(b => (
                  <div key={b.id} className="glass-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
                    <div style={{ height: '140px', overflow: 'hidden', position: 'relative' }}>
                      <img src={b.image} alt={b.packageName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <div style={{
                        position: 'absolute',
                        top: '1rem',
                        left: '1rem',
                        background: 'rgba(10, 25, 47, 0.9)',
                        padding: '0.25rem 0.6rem',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        color: 'var(--secondary)',
                        border: '1px solid var(--border)'
                      }}>
                        Departure Date: {b.date}
                      </div>
                    </div>

                    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div>
                        <h4 style={{ fontSize: '1.1rem', color: 'var(--text)', fontWeight: '600' }}>{b.packageName}</h4>
                        <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Guests: {b.travelers} Travelers</span>
                      </div>

                      {b.addons && b.addons.length > 0 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
                          {b.addons.map((add, idx) => (
                            <span key={idx} style={{ fontSize: '0.7rem', color: 'var(--secondary)', background: 'rgba(226, 184, 87, 0.05)', padding: '0.15rem 0.4rem', borderRadius: '4px', border: '1px solid rgba(226, 184, 87, 0.15)' }}>
                              ★ {add}
                            </span>
                          ))}
                        </div>
                      )}

                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderTop: '1px solid var(--border-light)',
                        paddingTop: '1rem',
                        marginTop: '0.25rem'
                      }}>
                        <div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block' }}>Total Paid</span>
                          <span style={{ color: 'var(--secondary)', fontWeight: '600', fontSize: '1.1rem' }}>{formatPrice(b.totalCost)}</span>
                        </div>
                        <button 
                          onClick={() => cancelBooking(b.id)}
                          className="btn-outline"
                          style={{
                            padding: '0.4rem 0.85rem',
                            fontSize: '0.75rem',
                            borderColor: 'rgba(239, 68, 68, 0.3)',
                            color: 'rgba(239, 68, 68, 0.9)'
                          }}
                        >
                          Cancel Booking
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Booking History Table */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text)' }}>
              <Clock size={18} style={{ color: 'var(--secondary)' }} /> Booking History
            </h3>

            {pastBookings.length === 0 ? (
              <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>No completed tours recorded on this account.</p>
              </div>
            ) : (
              <div className="glass-card" style={{ overflow: 'hidden', overflowX: 'auto', padding: 0, background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ background: 'var(--surface-hover)', borderBottom: '1px solid var(--border-light)' }}>
                      <th style={{ padding: '1rem', color: 'var(--text)' }}>Package Name</th>
                      <th style={{ padding: '1rem', color: 'var(--text)' }}>Date</th>
                      <th style={{ padding: '1rem', color: 'var(--text)' }}>Booking Amount</th>
                      <th style={{ padding: '1rem', color: 'var(--text)' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pastBookings.map(b => (
                      <tr key={b.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                        <td style={{ padding: '1rem', fontWeight: '500', color: 'var(--text)' }}>{b.packageName}</td>
                        <td style={{ padding: '1rem', color: 'var(--muted)' }}>{b.date}</td>
                        <td style={{ padding: '1rem', color: 'var(--secondary)', fontWeight: '600' }}>{formatPrice(b.totalCost)}</td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{ fontSize: '0.7rem', color: '#10b981', background: 'rgba(16,185,129,0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                            Completed
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>

        {/* RIGHT COLUMN: Custom planned trips & Saved wishlist summary */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          
          {/* Custom Planned Trips */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text)' }}>
              <Compass size={18} style={{ color: 'var(--secondary)' }} /> Saved Custom Itineraries
            </h3>

            {customTrips.length === 0 ? (
              <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>You have no saved custom planned itineraries. Use our planner to create one!</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {customTrips.map(trip => (
                  <div key={trip.id} className="glass-card" style={{ padding: '1.75rem', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
                    <div style={{ display: 'flex', justifycontent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                      <div style={{ flexGrow: 1 }}>
                        <h4 style={{ color: 'var(--text)', fontSize: '1.1rem', fontWeight: '600' }}>{trip.title}</h4>
                        <span style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>{trip.region} ({trip.duration})</span>
                      </div>
                      <button 
                        onClick={() => deleteCustomTrip(trip.id)}
                        style={{ color: 'rgba(239, 68, 68, 0.7)', background: 'none', border: 'none', cursor: 'pointer' }}
                        title="Delete custom itinerary"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.75rem' }}>
                      <span style={{ background: 'var(--surface-hover)', padding: '0.15rem 0.4rem', borderRadius: '4px', color: 'var(--muted)' }}>
                        Stay: {trip.accommodation}
                      </span>
                      <span style={{ background: 'var(--surface-hover)', padding: '0.15rem 0.4rem', borderRadius: '4px', color: 'var(--muted)' }}>
                        Tier: {trip.budget}
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
                      {trip.activities.map((act, idx) => (
                        <span key={idx} style={{ fontSize: '0.7rem', color: 'var(--text)', background: 'var(--surface-hover)', padding: '0.15rem 0.4rem', borderRadius: '4px', border: '1px solid var(--border-light)' }}>
                          ✓ {act}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Starred Wishlist summary widget */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text)' }}>
              <Heart size={18} style={{ color: 'var(--secondary)' }} /> Saved Escapes
            </h3>

            {wishlistedItems.length === 0 ? (
              <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Starred packages will show up here for fast checkout.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {wishlistedItems.map(item => (
                  <div key={item.id} className="glass-card" style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
                    <div>
                      <h4 style={{ fontSize: '0.95rem', color: 'var(--text)', fontWeight: '600' }}>{item.name}</h4>
                      <span style={{ fontSize: '0.8rem', color: 'var(--secondary)' }}>From {formatPrice(item.price)} • {item.duration}</span>
                    </div>
                    <button 
                      onClick={() => navigateToPackage(item.id)}
                      className="btn-gold" 
                      style={{ padding: '0.4rem 0.75rem', fontSize: '0.7rem' }}
                    >
                      Book <ArrowRight size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Secure Charter Protocol */}
          <div className="glass-card" style={{
            padding: '1.5rem',
            background: 'rgba(226, 184, 87, 0.02)',
            border: '1px dashed var(--border)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '1rem'
          }}>
            <Shield size={20} style={{ color: 'var(--secondary)', flexShrink: 0, marginTop: '0.2rem' }} />
            <div style={{ fontSize: '0.8rem', lineHeight: '1.5' }}>
              <span style={{ display: 'block', fontWeight: '600', color: 'var(--text)', marginBottom: '0.25rem' }}>
                Safe Travel Guarantee
              </span>
              <p style={{ color: 'var(--muted)' }}>
                All bookings are backed by verified hotels, handpicked operators, and 24/7 Pune-based helpdesk support for stress-free travel.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
