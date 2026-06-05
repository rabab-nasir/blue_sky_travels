import React, { useContext, useState } from 'react';
import { WanderAuraContext } from '../context/WanderAuraContext';
import { ShieldCheck, Mail, Database, Compass, Trash2, Plus, FileText, BarChart2 } from 'lucide-react';

export default function AdminDashboard() {
  const { 
    bookings, 
    packages, 
    addPackage, 
    deletePackage, 
    destinations, 
    addDestination, 
    deleteDestination, 
    inquiries, 
    markInquiryRead, 
    deleteInquiry,
    formatPrice
  } = useContext(WanderAuraContext);

  const [activeTab, setActiveTab] = useState('stats'); // 'stats', 'packages', 'destinations', 'inquiries'

  // Package Form States
  const [pkgForm, setPkgForm] = useState({
    name: '',
    destinationId: destinations[0]?.id || '',
    duration: '5 Days / 4 Nights',
    price: 25000,
    category: 'Domestic Tours',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
    tagline: 'An amazing travel experience',
    longDescription: 'Enjoy top quality hotels and curated local experiences.',
    inclusions: 'Private AC vehicle transfers, Premium hotel stays, daily breakfast',
    exclusions: 'Flights/train tickets, personal shopping'
  });

  // Destination Form States
  const [destForm, setDestForm] = useState({
    name: '',
    country: '',
    region: 'Domestic',
    description: '',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
    vipHighlights: 'Luxury stays, Guided tour, VIP fast-track'
  });

  // Reply popup simulation
  const [replyInquiryId, setReplyInquiryId] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [replySent, setReplySent] = useState(false);

  // Math metrics
  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalCost, 0);
  const totalInquiries = inquiries.length;
  const unreadInquiries = inquiries.filter(i => i.status === 'unread').length;

  const handleAddPackage = (e) => {
    e.preventDefault();
    if (!pkgForm.name || !pkgForm.price) return;

    addPackage({
      name: pkgForm.name,
      destinationId: pkgForm.destinationId,
      duration: pkgForm.duration,
      price: Number(pkgForm.price),
      category: pkgForm.category,
      image: pkgForm.image,
      tagline: pkgForm.tagline,
      longDescription: pkgForm.longDescription,
      inclusions: pkgForm.inclusions.split(',').map(s => s.trim()),
      exclusions: pkgForm.exclusions.split(',').map(s => s.trim())
    });

    setPkgForm({
      name: '',
      destinationId: destinations[0]?.id || '',
      duration: '5 Days / 4 Nights',
      price: 25000,
      category: 'Domestic Tours',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
      tagline: 'An amazing travel experience',
      longDescription: 'Enjoy top quality hotels and curated local experiences.',
      inclusions: 'Private AC vehicle transfers, Premium hotel stays, daily breakfast',
      exclusions: 'Flights/train tickets, personal shopping'
    });
    alert('Package successfully added to listings!');
  };

  const handleAddDestination = (e) => {
    e.preventDefault();
    if (!destForm.name || !destForm.country) return;

    addDestination({
      name: destForm.name,
      country: destForm.country,
      region: destForm.region,
      description: destForm.description,
      image: destForm.image,
      vipHighlights: destForm.vipHighlights.split(',').map(s => s.trim())
    });

    setDestForm({
      name: '',
      country: '',
      region: 'Domestic',
      description: '',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
      vipHighlights: 'Luxury stays, Guided tour, VIP fast-track'
    });
    alert('New Destination successfully added!');
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    setReplySent(true);
    markInquiryRead(replyInquiryId);
    setTimeout(() => {
      setReplySent(false);
      setReplyInquiryId(null);
      setReplyText('');
    }, 2000);
  };

  return (
    <div className="container section-padding animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      
      {/* 1. Header with Badge */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#ef4444', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: '600' }}>
            <ShieldCheck size={14} /> Operations Center
          </span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', marginTop: '0.25rem', color: 'var(--text)' }}>
            BlueSky Holidays <span style={{ color: 'var(--secondary)' }}>Admin Dashboard</span>
          </h1>
        </div>

        {/* Navigation tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {[
            { id: 'stats', label: 'Overview', icon: <BarChart2 size={14} /> },
            { id: 'packages', label: 'Manage Packages', icon: <Database size={14} /> },
            { id: 'destinations', label: 'Manage Destinations', icon: <Compass size={14} /> },
            { id: 'inquiries', label: `Inquiries (${unreadInquiries})`, icon: <Mail size={14} /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="btn-outline"
              style={{
                padding: '0.45rem 1rem',
                fontSize: '0.8rem',
                borderRadius: '6px',
                textTransform: 'none',
                gap: '0.35rem',
                backgroundColor: activeTab === tab.id ? 'rgba(226, 184, 87, 0.08)' : 'transparent',
                borderColor: activeTab === tab.id ? 'var(--secondary)' : 'var(--border-light)',
                color: activeTab === tab.id ? 'var(--secondary)' : 'var(--text)'
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. STATS & ANALYTICS TAB */}
      {activeTab === 'stats' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {/* Numbers Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem'
          }}>
            <div className="glass-card" style={{ padding: '2rem', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', textTransform: 'uppercase' }}>Total Revenue</span>
              <h3 style={{ fontSize: '2.2rem', fontFamily: 'var(--font-serif)', color: 'var(--secondary)', fontWeight: '700', marginTop: '0.25rem' }}>
                {formatPrice(totalRevenue)}
              </h3>
            </div>
            <div className="glass-card" style={{ padding: '2rem', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', textTransform: 'uppercase' }}>Total Bookings</span>
              <h3 style={{ fontSize: '2.2rem', fontFamily: 'var(--font-serif)', color: 'var(--text)', fontWeight: '700', marginTop: '0.25rem' }}>
                {bookings.length}
              </h3>
            </div>
            <div className="glass-card" style={{ padding: '2rem', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', textTransform: 'uppercase' }}>Active Packages</span>
              <h3 style={{ fontSize: '2.2rem', fontFamily: 'var(--font-serif)', color: 'var(--text)', fontWeight: '700', marginTop: '0.25rem' }}>
                {packages.length}
              </h3>
            </div>
            <div className="glass-card" style={{ padding: '2rem', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', textTransform: 'uppercase' }}>Pending Inquiries</span>
              <h3 style={{ fontSize: '2.2rem', fontFamily: 'var(--font-serif)', color: unreadInquiries > 0 ? '#ef4444' : 'var(--text)', fontWeight: '700', marginTop: '0.25rem' }}>
                {unreadInquiries}
              </h3>
            </div>
          </div>

          {/* Styled CSS Bar Chart - Popularity */}
          <div className="glass-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-serif)', color: 'var(--text)', fontWeight: '600' }}>Sectors Revenue Breakdown</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Revenue contribution across domestic and international operation sectors.</p>
            </div>

            {/* Custom CSS Bar Graph */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
              {[
                { name: 'Domestic (Goa, Kashmir, Kerala, Manali)', pct: 85, rev: '₹6.80 Lakh', color: 'var(--gold-gradient)' },
                { name: 'Europe (Swiss Alps)', pct: 55, rev: '₹3.78 Lakh', color: 'var(--gold-gradient)' },
                { name: 'Middle East (Dubai)', pct: 25, rev: '₹1.20 Lakh', color: 'var(--gold-gradient)' },
                { name: 'Asia-Pacific (Bali, Singapore, Thailand)', pct: 45, rev: '₹2.10 Lakh', color: 'var(--gold-gradient)' }
              ].map(bar => (
                <div key={bar.name} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text)' }}>
                    <span style={{ fontWeight: '500' }}>{bar.name}</span>
                    <span style={{ color: 'var(--secondary)', fontWeight: '600' }}>{bar.rev} ({bar.pct}%)</span>
                  </div>
                  <div style={{ width: '100%', height: '10px', background: 'var(--surface-hover)', borderRadius: '5px', overflow: 'hidden' }}>
                    <div style={{ width: `${bar.pct}%`, height: '100%', background: bar.color, borderRadius: '5px', transition: 'width 1s ease' }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. MANAGE PACKAGES TAB */}
      {activeTab === 'packages' && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '3rem',
          alignItems: 'start'
        }}>
          {/* Active listings checklist */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h3 style={{ fontSize: '1.3rem', fontFamily: 'var(--font-serif)', color: 'var(--text)', fontWeight: '600' }}>Active Tour Listings</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {packages.map(p => (
                <div key={p.id} className="glass-card" style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', color: 'var(--text)', fontWeight: '600' }}>{p.name}</h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--secondary)' }}>{formatPrice(p.price)} • {p.duration}</span>
                  </div>
                  <button 
                    onClick={() => deletePackage(p.id)}
                    style={{ color: '#ef4444', padding: '6px', background: 'none', border: 'none', cursor: 'pointer' }}
                    title="Delete package"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Form to add a package */}
          <form onSubmit={handleAddPackage} className="glass-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
            <h3 style={{ fontSize: '1.3rem', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text)', fontWeight: '600' }}>
              <Plus size={18} style={{ color: 'var(--secondary)' }} /> Add New Package
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Package Title</label>
              <input 
                type="text" required
                value={pkgForm.name}
                onChange={(e) => setPkgForm({...pkgForm, name: e.target.value})}
                placeholder="e.g. Goa Beach Escape Luxury Edition" 
                className="glass-input" 
                style={{ color: 'var(--text)' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Destination Sector</label>
                <select 
                  value={pkgForm.destinationId}
                  onChange={(e) => setPkgForm({...pkgForm, destinationId: e.target.value})}
                  className="glass-input"
                  style={{ backgroundColor: 'var(--surface)', color: 'var(--text)' }}
                >
                  {destinations.map(d => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Theme Category</label>
                <select 
                  value={pkgForm.category}
                  onChange={(e) => setPkgForm({...pkgForm, category: e.target.value})}
                  className="glass-input"
                  style={{ backgroundColor: 'var(--surface)', color: 'var(--text)' }}
                >
                  <option value="Domestic Tours">Domestic Tours</option>
                  <option value="International Tours">International Tours</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Duration</label>
                <input 
                  type="text" required
                  value={pkgForm.duration}
                  onChange={(e) => setPkgForm({...pkgForm, duration: e.target.value})}
                  placeholder="e.g. 5 Days / 4 Nights" 
                  className="glass-input" 
                  style={{ color: 'var(--text)' }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Price per Guest (INR)</label>
                <input 
                  type="number" required
                  value={pkgForm.price}
                  onChange={(e) => setPkgForm({...pkgForm, price: e.target.value})}
                  className="glass-input" 
                  style={{ color: 'var(--text)' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Tagline Quote</label>
              <input 
                type="text" required
                value={pkgForm.tagline}
                onChange={(e) => setPkgForm({...pkgForm, tagline: e.target.value})}
                placeholder="Sun, sand, and premium beachside luxury..." 
                className="glass-input" 
                style={{ color: 'var(--text)' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Long Description</label>
              <textarea 
                rows="3" required
                value={pkgForm.longDescription}
                onChange={(e) => setPkgForm({...pkgForm, longDescription: e.target.value})}
                className="glass-input"
                style={{ resize: 'none', fontFamily: 'inherit', color: 'var(--text)' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Inclusions (Comma separated list)</label>
              <input 
                type="text" 
                value={pkgForm.inclusions}
                onChange={(e) => setPkgForm({...pkgForm, inclusions: e.target.value})}
                placeholder="Private AC Sedan, Premium Beach Resort stays, Daily breakfast..." 
                className="glass-input" 
                style={{ color: 'var(--text)' }}
              />
            </div>

            <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
              Publish Package
            </button>
          </form>
        </div>
      )}

      {/* 4. MANAGE DESTINATIONS TAB */}
      {activeTab === 'destinations' && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '3rem',
          alignItems: 'start'
        }}>
          {/* Active listings checklist */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h3 style={{ fontSize: '1.3rem', fontFamily: 'var(--font-serif)', color: 'var(--text)', fontWeight: '600' }}>Active Global Locations</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {destinations.map(d => (
                <div key={d.id} className="glass-card" style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
                  <div style={{ flexGrow: 1 }}>
                    <h4 style={{ fontSize: '0.95rem', color: 'var(--text)', fontWeight: '600' }}>{d.name}</h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--secondary)' }}>{d.country} ({d.region})</span>
                  </div>
                  <button 
                    onClick={() => deleteDestination(d.id)}
                    style={{ color: '#ef4444', padding: '6px', background: 'none', border: 'none', cursor: 'pointer' }}
                    title="Delete destination"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Form to add a destination */}
          <form onSubmit={handleAddDestination} className="glass-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
            <h3 style={{ fontSize: '1.3rem', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text)', fontWeight: '600' }}>
              <Plus size={18} style={{ color: 'var(--secondary)' }} /> Add New Destination
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Destination Name</label>
              <input 
                type="text" required
                value={destForm.name}
                onChange={(e) => setDestForm({...destForm, name: e.target.value})}
                placeholder="e.g. Kerala Backwaters" 
                className="glass-input" 
                style={{ color: 'var(--text)' }}
              />
            </div>

            <div style={{ gridTemplateColumns: '1fr 1fr', display: 'grid', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Country</label>
                <input 
                  type="text" required
                  value={destForm.country}
                  onChange={(e) => setDestForm({...destForm, country: e.target.value})}
                  placeholder="e.g. India" 
                  className="glass-input" 
                  style={{ color: 'var(--text)' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Region Sector</label>
                <select 
                  value={destForm.region}
                  onChange={(e) => setDestForm({...destForm, region: e.target.value})}
                  className="glass-input"
                  style={{ backgroundColor: 'var(--surface)', color: 'var(--text)' }}
                >
                  <option value="Domestic">Domestic</option>
                  <option value="Europe">Europe</option>
                  <option value="Middle East">Middle East</option>
                  <option value="Asia-Pacific">Asia-Pacific</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Description summary</label>
              <textarea 
                rows="3" required
                value={destForm.description}
                onChange={(e) => setDestForm({...destForm, description: e.target.value})}
                placeholder="Describe local resort details, vistas..." 
                className="glass-input"
                style={{ resize: 'none', fontFamily: 'inherit', color: 'var(--text)' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)' }}>VIP Highlights (Comma separated list)</label>
              <input 
                type="text" 
                value={destForm.vipHighlights}
                onChange={(e) => setDestForm({...destForm, vipHighlights: e.target.value})}
                className="glass-input" 
                style={{ color: 'var(--text)' }}
              />
            </div>

            <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
              Add Destination Location
            </button>
          </form>
        </div>
      )}

      {/* 5. CLIENT MESSAGES TAB */}
      {activeTab === 'inquiries' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h3 style={{ fontSize: '1.3rem', fontFamily: 'var(--font-serif)', color: 'var(--text)', fontWeight: '600' }}>Customer Inquiries Inbox</h3>

          {inquiries.length === 0 ? (
            <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', background: 'var(--surface)', borderColor: 'var(--border-light)' }}>
              <p style={{ color: 'var(--muted)' }}>No messages in your inquiries mailbox.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {inquiries.map(inq => (
                <div 
                  key={inq.id}
                  className="glass-card"
                  style={{
                    padding: '2rem',
                    background: inq.status === 'unread' ? 'rgba(226, 184, 87, 0.02)' : 'var(--surface)',
                    borderColor: inq.status === 'unread' ? 'var(--secondary)' : 'var(--border-light)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <h4 style={{ fontSize: '1.1rem', color: 'var(--text)', fontWeight: '600' }}>{inq.subject}</h4>
                        {inq.status === 'unread' && (
                          <span style={{ fontSize: '0.65rem', background: '#ef4444', color: '#fff', padding: '0.1rem 0.4rem', borderRadius: '4px', textTransform: 'uppercase', fontWeight: '700' }}>
                            Unread
                          </span>
                        )}
                      </div>
                      <span style={{ fontSize: '0.85rem', color: 'var(--secondary)' }}>From: {inq.name} ({inq.email}) • Received: {inq.date}</span>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {inq.status === 'unread' && (
                        <button 
                          onClick={() => markInquiryRead(inq.id)}
                          className="btn-outline"
                          style={{ padding: '0.35rem 0.75rem', fontSize: '0.7rem' }}
                        >
                          Mark Read
                        </button>
                      )}
                      <button 
                        onClick={() => setReplyInquiryId(inq.id)}
                        className="btn-gold"
                        style={{ padding: '0.35rem 0.75rem', fontSize: '0.7rem' }}
                      >
                        Reply
                      </button>
                      <button 
                        onClick={() => deleteInquiry(inq.id)}
                        style={{ color: '#ef4444', padding: '6px', background: 'none', border: 'none', cursor: 'pointer' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'var(--muted)', background: 'var(--surface-hover)', padding: '1rem', borderRadius: '4px', lineHeight: '1.6' }}>
                    "{inq.message}"
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* REPLY POPUP DRAWER MODAL */}
          {replyInquiryId && (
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
                <button 
                  onClick={() => setReplyInquiryId(null)}
                  style={{ position: 'absolute', top: '1rem', right: '1rem', fontSize: '1.5rem', color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  ×
                </button>

                {replySent ? (
                  <div style={{ textAlign: 'center', padding: '2rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
                    <ShieldCheck size={48} style={{ color: 'var(--secondary)' }} />
                    <div>
                      <h3 style={{ marginBottom: '0.5rem', color: 'var(--text)' }}>Reply Sent Successfully</h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Your response has been sent to client.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSendReply} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <ShieldCheck size={18} style={{ color: 'var(--secondary)' }} />
                      <h3 style={{ fontSize: '1.25rem', color: 'var(--text)', fontWeight: '600' }}>Reply to Inquiry</h3>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <label style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Recipient Email</label>
                      <input 
                        type="text" disabled
                        value={inquiries.find(i => i.id === replyInquiryId)?.email || ''} 
                        className="glass-input" 
                        style={{ opacity: 0.5, color: 'var(--text)' }}
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <label style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--muted)' }}>Message Body</label>
                      <textarea 
                        rows="5" required
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Compose your reply..." 
                        className="glass-input"
                        style={{ resize: 'none', fontFamily: 'inherit', color: 'var(--text)' }}
                      />
                    </div>

                    <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                      Send Reply
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
}

