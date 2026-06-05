import React from 'react';
import { ShieldCheck, Calendar, Award, Star } from 'lucide-react';

export default function AboutUs() {
  const values = [
    {
      icon: <Award size={24} style={{ color: 'var(--secondary)' }} />,
      title: 'Best Price Guarantee',
      desc: 'We provide competitive rates and value-packed deals for domestic and international tours without compromised hospitality.'
    },
    {
      icon: <ShieldCheck size={24} style={{ color: 'var(--secondary)' }} />,
      title: 'Trusted Travel Experts',
      desc: 'Our packages are designed and handpicked by experts who thoroughly inspect resorts, routes, and local operations.'
    },
    {
      icon: <Calendar size={24} style={{ color: 'var(--secondary)' }} />,
      title: 'Customized Itineraries',
      desc: 'We tailor every element of your trip, adapting transport, dates, and hotels to match your unique desires.'
    }
  ];

  const team = [
    {
      name: 'Rohan Joshi',
      role: 'Founder & Chief Travel Designer',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
      bio: 'With over 15 years in tourism, Rohan founded BlueSky Holidays in Pune to restore trust, human care, and customization to travel booking.'
    },
    {
      name: 'Ananya Deshmukh',
      role: 'Head of Operations & Logistics',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      bio: 'Ananya manages relationships with verified luxury hotels, ground services, and flight coordinators to ensure hassle-free execution.'
    },
    {
      name: 'Vikram Malhotra',
      role: 'International Destination Lead',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
      bio: 'Specializing in European and Southeast Asian circuits, Vikram curates our signature Switzerland, Bali, and Dubai itineraries.'
    }
  ];

  return (
    <div className="container section-padding animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
      
      {/* Brand Intro Banner */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
        gap: '3rem',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
            The Heritage Story
          </span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', lineHeight: '1.2' }}>
            About <br /><span className="text-gold">BlueSky Holidays</span>
          </h1>
          <p style={{ color: 'var(--muted)', lineHeight: '1.8', fontWeight: '300' }}>
            BlueSky Holidays is a Pune-based travel company dedicated to creating memorable travel experiences. From relaxing beach vacations to international adventures, we help travelers explore the world with confidence through carefully planned itineraries and reliable travel support.
          </p>
          <p style={{ color: 'var(--muted)', lineHeight: '1.8', fontWeight: '300' }}>
            We serve families, honeymoon couples, and corporate groups across India, backing every tour with a dedicated support desk operating to resolve queries in real-time.
          </p>
        </div>

        <div style={{ position: 'relative', height: '400px', borderRadius: '12px', overflow: 'hidden' }}>
          <img 
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80" 
            alt="BlueSky Holidays Lounge" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div className="iata-badge" style={{
            position: 'absolute',
            bottom: '1.5rem',
            left: '1.5rem',
            right: '1.5rem',
            background: 'rgba(15, 23, 42, 0.95)',
            border: '1px solid var(--border)',
            padding: '1.25rem',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <Star size={24} style={{ color: 'var(--secondary)' }} />
            <div style={{ fontSize: '0.8rem' }}>
              <span style={{ display: 'block', fontWeight: '600', color: '#FFFFFF' }}>IATA Accredited Agency</span>
              <span style={{ color: 'var(--muted)' }}>Operated under high service benchmarks to secure global airline and hotel allocations.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Values */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', borderTop: '1px solid var(--border-light)', paddingTop: '3rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', marginBottom: '0.5rem' }}>Our Core Pillars</h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>We operate our travel systems on three strict operational parameters.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem', marginTop: '1rem' }}>
          {values.map((v, i) => (
            <div key={i} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', background: 'var(--surface)' }}>
              {v.icon}
              <h3 style={{ fontSize: '1.15rem' }}>{v.title}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: '1.6' }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Vetted Concierge Team */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', borderTop: '1px solid var(--border-light)', paddingTop: '3rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', marginBottom: '0.5rem' }}>Meet the Travel Designers</h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Each booking is monitored by a destination lead who coordinates hotel logistics and local transport.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem' }}>
          {team.map((t, idx) => (
            <div key={idx} className="glass-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', background: 'var(--surface)' }}>
              <div style={{ height: '240px', overflow: 'hidden' }}>
                <img 
                  src={t.image} 
                  alt={t.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', flexGrow: 1 }}>
                <div>
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--text)' }}>{t.name}</h3>
                  <span style={{ fontSize: '0.75rem', color: 'var(--secondary)', textTransform: 'uppercase', fontWeight: '500' }}>
                    {t.role}
                  </span>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: '1.6', marginTop: '0.5rem' }}>
                  {t.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
