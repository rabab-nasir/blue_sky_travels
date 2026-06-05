import React, { useContext, useState, useEffect } from 'react';
import { WanderAuraContext } from '../context/WanderAuraContext';
import { ChevronRight, ArrowRight, Shield, Award, PhoneCall, Sparkles, Star, Calendar, Users, Compass } from 'lucide-react';

export default function Home() {
  const { destinations, packages, navigateToPackage, setCurrentPage, formatPrice } = useContext(WanderAuraContext);

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "The entire Bali trip was perfectly planned. Everything from hotels to transfers was smooth.",
      author: "Priya Sharma",
      status: "Verified Traveler",
      location: "Pune, India"
    },
    {
      quote: "Excellent service and great value for money. Highly recommended for international travel.",
      author: "Rahul Mehta",
      status: "Family Traveler",
      location: "Mumbai, India"
    },
    {
      quote: "Our family trip to Kashmir was amazing. The team handled everything professionally.",
      author: "Sneha Kulkarni",
      status: "Group Traveler",
      location: "Bangalore, India"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { value: '50+', label: 'Destinations' },
    { value: '5,000+', label: 'Happy Customers' },
    { value: '100%', label: 'Verified Hotels' },
    { value: '24/7', label: 'Travel Support' }
  ];

  const galleryImages = [
    { url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80', title: 'Sub-aquatic Explorations' },
    { url: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=600&q=80', title: 'Celestial Balloon Ascent' },
    { url: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=600&q=80', title: 'Bespoke Yacht Voyages' },
    { url: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80', title: 'Bungalow Sanctuary' },
    { url: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=600&q=80', title: 'Alpine Peak Chalet' },
    { url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80', title: 'Bonsai Temple Gardens' }
  ];

  return (
    <div className="animate-fade-in" style={{ width: '100%' }}>
      
      {/* 1. HERO SECTION */}
      <section style={{
        height: 'calc(100vh - var(--header-height))',
        minHeight: '600px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        overflow: 'hidden',
      }}>
        {/* Parallax Background */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'linear-gradient(rgba(2, 6, 23, 0.6), rgba(2, 6, 23, 0.95)), url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 1,
          transform: 'scale(1.05)',
          animation: 'pulseGlow 15s infinite ease-in-out'
        }}></div>

        <div className="container" style={{ zIndex: 5, position: 'relative' }}>
          <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            
            {/* Elegant Monogram Monolith */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '60px',
              height: '60px',
              border: '1px solid var(--secondary)',
              borderRadius: '50%',
              marginBottom: '2rem',
              boxShadow: '0 0 15px var(--gold-glow)'
            }}>
              <Sparkles size={24} style={{ color: 'var(--secondary)' }} />
            </div>

            <span style={{
              textTransform: 'uppercase',
              fontSize: '0.85rem',
              letterSpacing: '0.3em',
              color: 'var(--secondary)',
              fontWeight: '600',
              marginBottom: '1rem',
              display: 'block'
            }}>
              Your Journey Begins Here
            </span>
            
            <h1 style={{
              maxWidth: '850px',
              marginBottom: '1.5rem',
              fontFamily: 'var(--font-serif)',
              fontWeight: '700',
              lineHeight: '1.15'
            }}>
              Explore the World <br />with <span className="text-gold">Confidence</span>
            </h1>

            <p style={{
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              maxWidth: '650px',
              color: 'var(--muted)',
              marginBottom: '3rem',
              fontWeight: '300'
            }}>
              Discover unforgettable journeys, handpicked destinations, and hassle-free travel experiences designed for every traveler.
            </p>

            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button 
                onClick={() => setCurrentPage('Packages')} 
                className="btn-gold"
              >
                Explore Packages <ArrowRight size={16} />
              </button>
              <button 
                onClick={() => setCurrentPage('Contact')} 
                className="btn-outline"
              >
                Contact Us
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 2. TRAVEL STATISTICS */}
      <section style={{
        background: '#04091a',
        padding: '3rem 0',
        borderBottom: '1px solid var(--border)'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
            textAlign: 'center'
          }}>
            {stats.map((stat, i) => (
              <div key={i} className="glass-card" style={{ padding: '1.5rem', border: 'none', boxShadow: 'none' }}>
                <h3 style={{
                  fontSize: '2.5rem',
                  fontFamily: 'var(--font-serif)',
                  fontWeight: '700',
                  color: 'var(--secondary)',
                  marginBottom: '0.25rem'
                }}>
                  {stat.value}
                </h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED DESTINATIONS */}
      <section className="section-padding" style={{ position: 'relative' }}>
        <div className="container">
          <div className="section-header">
            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--secondary)', letterSpacing: '0.2em', display: 'block', marginBottom: '0.5rem' }}>
              Bespoke Escapes
            </span>
            <h2>Featured Destinations</h2>
            <p className="sub-header">
              Hand-picked locations featuring unrivaled natural beauty, elite hotels, and deep cultural heritage.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '2.5rem'
          }}>
            {destinations.slice(0, 3).map((dest) => (
              <div 
                key={dest.id} 
                className="glass-card"
                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              >
                {/* Image */}
                <div style={{ height: '260px', overflow: 'hidden', position: 'relative' }}>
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
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'rgba(2, 6, 23, 0.8)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    border: '1px solid var(--border)',
                    color: 'var(--secondary)'
                  }}>
                    {dest.region}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '1rem' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      {dest.country}
                    </span>
                    <h3 style={{ fontSize: '1.25rem', marginTop: '0.25rem', color: 'var(--text)' }}>{dest.name}</h3>
                  </div>
                  <p style={{ fontSize: '0.9rem', flexGrow: 1 }}>{dest.description}</p>
                  
                  {/* Highlights list */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', borderTop: '1px solid var(--border-light)', paddingTop: '1rem', fontSize: '0.8rem' }}>
                    {dest.vipHighlights.map((hl, i) => (
                      <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text)' }}>
                        <span style={{ color: 'var(--secondary)' }}>•</span> {hl}
                      </span>
                    ))}
                  </div>

                  <button 
                    onClick={() => { setCurrentPage('Destinations'); window.scrollTo(0,0); }}
                    className="btn-text"
                    style={{ marginTop: '0.5rem', alignSelf: 'flex-start' }}
                  >
                    View Packages <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>      {/* 4. POPULAR PACKAGES */}
      <section className="section-padding" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div className="section-header">
            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--secondary)', letterSpacing: '0.2em', display: 'block', marginBottom: '0.5rem' }}>
              All-inclusive Packages
            </span>
            <h2>Popular Featured Packages</h2>
            <p className="sub-header">
              Explore our handpicked domestic and international holiday packages, complete with flights, accommodations, and guided excursions.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
            gap: '2.5rem'
          }}>
            {packages.map((pkg) => (
              <div 
                key={pkg.id} 
                className="glass-card"
                style={{ 
                  overflow: 'hidden', 
                  display: 'flex', 
                  flexDirection: 'column',
                  background: 'var(--background)',
                  borderColor: 'var(--border-light)'
                }}
              >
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
                  <div style={{
                    position: 'absolute',
                    bottom: '1rem',
                    left: '1rem',
                    background: 'var(--gold-gradient)',
                    color: '#FFFFFF',
                    padding: '0.35rem 1rem',
                    borderRadius: '4px',
                    fontSize: '0.9rem',
                    fontWeight: '700'
                  }}>
                    {formatPrice(pkg.price)}
                  </div>
                </div>

                <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      background: 'rgba(226, 184, 87, 0.08)', 
                      color: 'var(--secondary)', 
                      padding: '0.25rem 0.5rem', 
                      borderRadius: '4px',
                      border: '1px solid rgba(226, 184, 87, 0.2)'
                    }}>
                      {pkg.category}
                    </span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Star size={14} fill="var(--secondary)" color="var(--secondary)" /> {pkg.rating}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', color: 'var(--text)' }}>{pkg.name}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>{pkg.tagline}</p>

                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    borderTop: '1px solid var(--border-light)',
                    paddingTop: '1rem',
                    marginTop: '0.5rem'
                  }}>
                    <span style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Calendar size={14} style={{ color: 'var(--secondary)' }} /> {pkg.duration}
                    </span>
                    <button 
                      onClick={() => navigateToPackage(pkg.id)}
                      className="btn-gold" 
                      style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY TRAVEL WITH US */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header">
            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--secondary)', letterSpacing: '0.2em', display: 'block', marginBottom: '0.5rem' }}>
              Why BlueSky Holidays
            </span>
            <h2>Why Choose Us</h2>
            <p className="sub-header">
              We are committed to delivering seamless, hassle-free travel experiences designed around your preferences.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '2rem'
          }}>
            <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', background: 'var(--surface)' }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '8px',
                backgroundColor: 'rgba(226, 184, 87, 0.05)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Award size={24} style={{ color: 'var(--secondary)' }} />
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>Best Price Guarantee</h3>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                Get the best competitive rates for domestic and international tours without compromised quality.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', background: 'var(--surface)' }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '8px',
                backgroundColor: 'rgba(226, 184, 87, 0.05)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Users size={24} style={{ color: 'var(--secondary)' }} />
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>Trusted Travel Experts</h3>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                Our experienced planning team organizes itineraries with precision, drawing on deep destination knowledge.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', background: 'var(--surface)' }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '8px',
                backgroundColor: 'rgba(226, 184, 87, 0.05)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Compass size={24} style={{ color: 'var(--secondary)' }} />
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>Customized Itineraries</h3>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                Modify any pre-built package or design completely custom flights, stays, and visits based on your desires.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', background: 'var(--surface)' }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '8px',
                backgroundColor: 'rgba(226, 184, 87, 0.05)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Star size={24} style={{ color: 'var(--secondary)' }} />
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>Verified Hotels</h3>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                We partner with thoroughly vetted, high-rated hotels and resorts to guarantee safe and comfortable stays.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', background: 'var(--surface)' }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '8px',
                backgroundColor: 'rgba(226, 184, 87, 0.05)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <PhoneCall size={24} style={{ color: 'var(--secondary)' }} />
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>24/7 Customer Support</h3>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                Travel with peace of mind. Our support line is open round-the-clock for any real-time assistance.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', background: 'var(--surface)' }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '8px',
                backgroundColor: 'rgba(226, 184, 87, 0.05)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Shield size={24} style={{ color: 'var(--secondary)' }} />
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>Secure Booking Process</h3>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                Your data and transactions are fully protected with industry-standard encryption protocols.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIAL SLIDER */}
      <section className="section-padding" style={{ background: '#020510', borderTop: '1px solid var(--border-light)' }}>
        <div className="container" style={{ position: 'relative' }}>
          <div style={{
            maxWidth: '800px',
            margin: '0 auto',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem',
            alignItems: 'center'
          }}>
            <span style={{ fontSize: '1.5rem', color: 'var(--secondary)' }}>“</span>
            
            <p className="animate-fade-in" key={activeTestimonial} style={{
              fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
              fontFamily: 'var(--font-serif)',
              lineHeight: '1.6',
              color: 'var(--text)',
              fontWeight: '400',
              fontStyle: 'italic',
              minHeight: '120px'
            }}>
              {testimonials[activeTestimonial].quote}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <h4 style={{ fontSize: '1.1rem', letterSpacing: '0.05em' }}>{testimonials[activeTestimonial].author}</h4>
              <span style={{ fontSize: '0.8rem', color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                {testimonials[activeTestimonial].status} — {testimonials[activeTestimonial].location}
              </span>
            </div>

            {/* Indicator dots */}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: idx === activeTestimonial ? 'var(--secondary)' : 'rgba(255,255,255,0.1)',
                    transition: 'all 0.3s ease'
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. TRAVEL GALLERY MASONRY */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header">
            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--secondary)', letterSpacing: '0.2em', display: 'block', marginBottom: '0.5rem' }}>
              Visual Chronicles
            </span>
            <h2>Our Travel Gallery</h2>
            <p className="sub-header">
              A collection of beautiful moments captured by our travelers during their vacations.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '1.5rem'
          }}>
            {galleryImages.map((img, idx) => (
              <div 
                key={idx} 
                className="glass-card"
                style={{
                  height: '300px',
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: '8px',
                  border: 'none',
                  boxShadow: 'none'
                }}
              >
                <img 
                  src={img.url} 
                  alt={img.title} 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'all 0.5s ease'
                  }}
                  className="gallery-img"
                />
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(to top, rgba(2,6,23,0.95) 0%, rgba(2,6,23,0.2) 60%, transparent 100%)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: '1.5rem',
                  opacity: 0,
                  transition: 'all 0.3s ease'
                }}
                className="gallery-overlay"
                >
                  <span style={{
                    color: 'var(--text)',
                    fontSize: '1rem',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: '600'
                  }}>
                    {img.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <style dangerouslySetInnerHTML={{__html: `
          .glass-card:hover .gallery-img {
            transform: scale(1.1);
          }
          .glass-card:hover .gallery-overlay {
            opacity: 1 !important;
          }
        `}} />
      </section>

    </div>
  );
}
