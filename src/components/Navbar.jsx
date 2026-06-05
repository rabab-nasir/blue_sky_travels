import React, { useContext, useState } from 'react';
import { WanderAuraContext } from '../context/WanderAuraContext';
import { Compass, Heart, User, Menu, X, ShieldAlert, Globe } from 'lucide-react';

export default function Navbar() {
  const { 
    userPersona, 
    setUserPersona, 
    currentPage, 
    setCurrentPage, 
    wishlist 
  } = useContext(WanderAuraContext);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const navLinks = [
    { name: 'Home' },
    { name: 'Destinations' },
    { name: 'Experiences' },
    { name: 'Packages' },
    { name: 'Trip Planner' },
    { name: 'About Us' },
    { name: 'Contact' }
  ];

  const handleNavClick = (page) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
  };

  const activePersonaLabel = () => {
    switch (userPersona) {
      case 'admin': return 'Elite Admin';
      case 'user': return 'VIP Member';
      default: return 'Guest Traveler';
    }
  };

  return (
    <nav className="glass-nav" style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      width: '100%',
      height: 'var(--header-height)',
      display: 'flex',
      alignItems: 'center',
      transition: 'var(--transition-smooth)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '100%'
      }}>
        {/* LOGO */}
        <div 
          onClick={() => handleNavClick('Home')} 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            cursor: 'pointer',
            userSelect: 'none'
          }}
        >
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Compass size={28} className="logo-icon" style={{
              color: 'var(--secondary)',
              transition: 'transform 0.8s ease',
            }} />
            <div style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              border: '1px solid rgba(226, 184, 87, 0.4)',
              borderRadius: '50%',
              transform: 'scale(1.3)',
              pointerEvents: 'none'
            }}></div>
          </div>
          <span className="nav-logo-text" style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.5rem',
            fontWeight: '700',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            color: 'var(--text)',
            marginLeft: '0.25rem'
          }}>
            BlueSky <span style={{ color: 'var(--secondary)' }}>Holidays</span>
          </span>
        </div>

        {/* DESKTOP NAV LINKS */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-only-flex">
          <ul style={{
            display: 'flex',
            listStyle: 'none',
            gap: '1.75rem',
            fontSize: '0.85rem',
            fontWeight: '400',
            letterSpacing: '0.05em',
            textTransform: 'uppercase'
          }}>
            {navLinks.map((link) => {
              const isActive = currentPage === link.name;
              return (
                <li key={link.name}>
                  <button
                    onClick={() => handleNavClick(link.name)}
                    style={{
                      color: isActive ? 'var(--secondary)' : 'var(--muted)',
                      borderBottom: isActive ? '1px solid var(--secondary)' : '1px solid transparent',
                      paddingBottom: '4px',
                      transition: 'var(--transition-fast)',
                      fontWeight: isActive ? '600' : '400'
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) e.target.style.color = 'var(--text)';
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) e.target.style.color = 'var(--muted)';
                    }}
                  >
                    {link.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* ACTION ITEMS & PERSONA SELECTOR */}
        <div className="nav-actions-container" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          {/* Wishlist Icon */}
          <button 
            onClick={() => handleNavClick('Wishlist')}
            style={{ 
              position: 'relative', 
              color: currentPage === 'Wishlist' ? 'var(--secondary)' : 'var(--text)',
              display: 'flex',
              alignItems: 'center',
              padding: '6px'
            }}
            title="Wishlist"
          >
            <Heart size={20} fill={wishlist.length > 0 ? 'var(--secondary)' : 'transparent'} style={{
              color: wishlist.length > 0 ? 'var(--secondary)' : 'currentColor',
              transition: 'var(--transition-fast)'
            }} />
            {wishlist.length > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                background: 'var(--gold-gradient)',
                color: '#020617',
                fontSize: '0.7rem',
                fontWeight: '700',
                borderRadius: '50%',
                width: '16px',
                height: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 8px rgba(226, 184, 87, 0.4)'
              }}>
                {wishlist.length}
              </span>
            )}
          </button>

          {/* User Dashboard / Admin Shortcut */}
          <button
            onClick={() => handleNavClick(userPersona === 'admin' ? 'Admin Dashboard' : 'User Dashboard')}
            style={{
              color: (currentPage === 'User Dashboard' || currentPage === 'Admin Dashboard') ? 'var(--secondary)' : 'var(--text)',
              display: 'flex',
              alignItems: 'center',
              padding: '6px'
            }}
            title="Dashboard"
          >
            {userPersona === 'admin' ? <ShieldAlert size={20} /> : <User size={20} />}
          </button>

          {/* Persona Switcher Dropdown */}
          <div style={{ position: 'relative' }}>
            <button 
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="btn-outline"
              style={{
                padding: '0.4rem 0.85rem',
                fontSize: '0.75rem',
                borderRadius: '20px',
                textTransform: 'none',
                gap: '0.35rem',
                display: 'inline-flex',
                alignItems: 'center',
                borderColor: userPersona === 'admin' ? 'rgba(239, 68, 68, 0.5)' : 'var(--border)'
              }}
            >
              <Globe size={13} style={{ color: userPersona === 'admin' ? '#ef4444' : 'var(--secondary)' }} />
              <span className="hide-mobile">{activePersonaLabel()}</span>
            </button>

            {dropdownOpen && (
              <div className="glass-card" style={{
                position: 'absolute',
                right: 0,
                top: '120%',
                width: '160px',
                padding: '0.5rem',
                zIndex: 1001,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.25rem',
                borderRadius: '8px'
              }}>
                <button 
                  onClick={() => { setUserPersona('guest'); setDropdownOpen(false); }}
                  style={{
                    padding: '0.4rem 0.75rem',
                    textAlign: 'left',
                    fontSize: '0.8rem',
                    borderRadius: '4px',
                    color: userPersona === 'guest' ? 'var(--secondary)' : 'var(--text)',
                    backgroundColor: userPersona === 'guest' ? 'rgba(226, 184, 87, 0.08)' : 'transparent'
                  }}
                >
                  Guest Traveler
                </button>
                <button 
                  onClick={() => { setUserPersona('user'); setDropdownOpen(false); }}
                  style={{
                    padding: '0.4rem 0.75rem',
                    textAlign: 'left',
                    fontSize: '0.8rem',
                    borderRadius: '4px',
                    color: userPersona === 'user' ? 'var(--secondary)' : 'var(--text)',
                    backgroundColor: userPersona === 'user' ? 'rgba(226, 184, 87, 0.08)' : 'transparent'
                  }}
                >
                  VIP Member
                </button>
                <button 
                  onClick={() => { setUserPersona('admin'); setDropdownOpen(false); }}
                  style={{
                    padding: '0.4rem 0.75rem',
                    textAlign: 'left',
                    fontSize: '0.8rem',
                    borderRadius: '4px',
                    color: userPersona === 'admin' ? '#ef4444' : 'var(--text)',
                    backgroundColor: userPersona === 'admin' ? 'rgba(239,68,68,0.08)' : 'transparent',
                    fontWeight: userPersona === 'admin' ? '600' : '400'
                  }}
                >
                  Elite Admin
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-only"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ color: 'var(--text)', display: 'none' }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE NAV DRAWER */}
      {mobileMenuOpen && (
        <div className="glass-card" style={{
          position: 'fixed',
          top: 'var(--header-height)',
          left: 0,
          width: '100%',
          height: 'calc(100vh - var(--header-height))',
          zIndex: 999,
          borderRadius: 0,
          borderLeft: 'none',
          borderRight: 'none',
          padding: '2rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          boxShadow: 'none',
          overflowY: 'auto'
        }}>
          <ul style={{
            display: 'flex',
            flexDirection: 'column',
            listStyle: 'none',
            gap: '1.5rem',
            fontSize: '1.1rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            {navLinks.map((link) => {
              const isActive = currentPage === link.name;
              return (
                <li key={link.name}>
                  <button
                    onClick={() => handleNavClick(link.name)}
                    style={{
                      color: isActive ? 'var(--secondary)' : 'var(--text)',
                      fontWeight: isActive ? '600' : '400'
                    }}
                  >
                    {link.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* CSS overrides for desktop/mobile responsive logic */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .desktop-only-flex {
            display: none !important;
          }
          .mobile-only {
            display: flex !important;
          }
          .hide-mobile {
            display: none !important;
          }
        }
        .logo-icon:hover {
          transform: rotate(180deg);
        }
      `}} />
    </nav>
  );
}
