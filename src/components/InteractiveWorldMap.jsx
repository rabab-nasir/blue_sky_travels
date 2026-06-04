import React, { useState } from 'react';
import { Globe, PlaneTakeoff, MapPin } from 'lucide-react';

export default function InteractiveWorldMap({ activeRegion, onSelectRegion }) {
  const [hoveredRegion, setHoveredRegion] = useState(null);

  const regions = [
    {
      id: 'India',
      name: 'India (Domestic)',
      x: 550,
      y: 195,
      radius: 35,
      countries: 'Goa, Kashmir, Kerala, Manali',
      destinations: ['Goa Beach Escape', 'Kerala Backwater Retreat', 'Kashmir Paradise Tour']
    },
    {
      id: 'Europe',
      name: 'Europe (International)',
      x: 380,
      y: 110,
      radius: 45,
      countries: 'Switzerland, etc.',
      destinations: ['Switzerland Premium Tour']
    },
    {
      id: 'Middle East',
      name: 'Middle East (International)',
      x: 480,
      y: 160,
      radius: 35,
      countries: 'UAE (Dubai)',
      destinations: ['Dubai Explorer']
    },
    {
      id: 'Asia-Pacific',
      name: 'Asia-Pacific (International)',
      x: 670,
      y: 230,
      radius: 45,
      countries: 'Indonesia (Bali), Thailand, Singapore',
      destinations: ['Bali Tropical Escape']
    }
  ];

  // Specific pins to draw on map
  const destinationPins = [
    { name: 'Kashmir', cx: 545, cy: 170, region: 'India' },
    { name: 'Goa', cx: 542, cy: 202, region: 'India' },
    { name: 'Kerala', cx: 548, cy: 218, region: 'India' },
    { name: 'Swiss Alps', cx: 375, cy: 115, region: 'Europe' },
    { name: 'Dubai', cx: 485, cy: 165, region: 'Middle East' },
    { name: 'Bali', cx: 670, cy: 242, region: 'Asia-Pacific' }
  ];

  return (
    <div className="glass-card" style={{
      padding: '2.5rem 1.5rem',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '1.5rem'
    }}>
      {/* Background radial lines */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: 0.05,
        backgroundImage: 'radial-gradient(var(--secondary) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        pointerEvents: 'none'
      }}></div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        width: '100%',
        alignItems: 'center',
        borderBottom: '1px solid var(--border-light)',
        paddingBottom: '1rem',
        zIndex: 2
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Globe size={20} style={{ color: 'var(--secondary)' }} />
          <h3 style={{ fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Interactive Operations Map
          </h3>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.8rem' }}>
          <button 
            onClick={() => onSelectRegion(null)}
            className="btn-outline"
            style={{
              padding: '0.25rem 0.75rem',
              fontSize: '0.75rem',
              textTransform: 'none',
              borderRadius: '12px',
              backgroundColor: activeRegion === null ? 'rgba(212,175,55,0.1)' : 'transparent',
              borderColor: activeRegion === null ? 'var(--secondary)' : 'var(--border-light)'
            }}
          >
            Show All Regions
          </button>
        </div>
      </div>

      {/* SVG Map Container */}
      <div style={{
        width: '100%',
        overflowX: 'auto',
        zIndex: 2,
        position: 'relative'
      }}>
        <svg 
          viewBox="0 0 800 350" 
          width="100%" 
          style={{ minWidth: '600px', display: 'block' }}
        >
          {/* Grid lines in background */}
          <line x1="0" y1="175" x2="800" y2="175" stroke="rgba(255,255,255,0.06)" strokeDasharray="5,5" />
          <line x1="400" y1="0" x2="400" y2="350" stroke="rgba(255,255,255,0.06)" strokeDasharray="5,5" />

          {/* Dotted Flight Path curves (Atmospheric connection arcs originating from Pune, India) */}
          <path d="M 545 195 Q 460 120 375 115" fill="none" stroke="rgba(226, 184, 87, 0.3)" strokeWidth="1.5" strokeDasharray="4,4" />
          <path d="M 545 195 Q 515 175 485 165" fill="none" stroke="rgba(226, 184, 87, 0.3)" strokeWidth="1.5" strokeDasharray="4,4" />
          <path d="M 545 195 Q 610 215 670 242" fill="none" stroke="rgba(226, 184, 87, 0.3)" strokeWidth="1.5" strokeDasharray="4,4" />

          {/* Region Glowing Hot-Zones */}
          {regions.map((region) => {
            const isActive = activeRegion === region.id;
            const isHovered = hoveredRegion === region.id;
            return (
              <g 
                key={region.id}
                onClick={() => onSelectRegion(region.id)}
                onMouseEnter={() => setHoveredRegion(region.id)}
                onMouseLeave={() => setHoveredRegion(null)}
                style={{ cursor: 'pointer' }}
              >
                {/* Glow ring */}
                <circle 
                  cx={region.x} 
                  cy={region.y} 
                  r={region.radius} 
                  fill={isActive ? 'rgba(226, 184, 87, 0.08)' : isHovered ? 'rgba(226, 184, 87, 0.04)' : 'transparent'}
                  stroke={isActive ? 'var(--secondary)' : isHovered ? 'rgba(226, 184, 87, 0.4)' : 'rgba(255, 255, 255, 0.08)'}
                  strokeWidth={isActive ? 2 : 1}
                  strokeDasharray={isActive ? 'none' : '4,4'}
                  style={{ transition: 'all 0.3s ease' }}
                />

                {/* Central hotspot pulse */}
                <circle 
                  cx={region.x} 
                  cy={region.y} 
                  r="6" 
                  fill={isActive ? 'var(--secondary)' : 'rgba(226, 184, 87, 0.4)'}
                  style={{
                    animation: isActive ? 'pulseGlow 2s infinite' : 'none',
                    transition: 'all 0.3s ease'
                  }}
                />

                {/* Region Text Labels */}
                <text
                  x={region.x}
                  y={region.y - region.radius - 8}
                  textAnchor="middle"
                  fill={isActive ? 'var(--secondary)' : isHovered ? 'var(--text)' : 'var(--muted)'}
                  style={{
                    fontSize: '11px',
                    fontWeight: '600',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    fontFamily: 'var(--font-sans)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {region.name}
                </text>
              </g>
            );
          })}

          {/* Luxury Destination Pins */}
          {destinationPins.map((pin) => {
            const isRegionActive = activeRegion === pin.region;
            return (
              <g key={pin.name} style={{ pointerEvents: 'none' }}>
                {/* Gold glowing locator */}
                <circle 
                  cx={pin.cx} 
                  cy={pin.cy} 
                  r="4" 
                  fill="var(--secondary)" 
                  style={{
                    filter: isRegionActive ? 'drop-shadow(0 0 4px var(--secondary))' : 'none'
                  }}
                />
                
                {/* Subtle outer ripple for active region pins */}
                {isRegionActive && (
                  <circle 
                    cx={pin.cx} 
                    cy={pin.cy} 
                    r="8" 
                    fill="none" 
                    stroke="var(--secondary)" 
                    strokeWidth="0.5" 
                    style={{ opacity: 0.7 }}
                  />
                )}

                {/* Label */}
                <text
                  x={pin.cx + 7}
                  y={pin.cy + 3}
                  fill="var(--text)"
                  style={{
                    fontSize: '9px',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: isRegionActive ? '600' : '400',
                    opacity: isRegionActive ? 1 : 0.6,
                    letterSpacing: '0.05em'
                  }}
                >
                  {pin.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Region Status Board */}
      <div 
        className="glass-card" 
        style={{
          width: '100%',
          background: 'var(--surface-hover)',
          padding: '1rem',
          borderRadius: '8px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          fontSize: '0.85rem'
        }}
      >
        <div>
          <span style={{ color: 'var(--muted)', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>Selected Region</span>
          <span style={{ color: 'var(--secondary)', fontWeight: '600', fontSize: '1rem' }}>
            {activeRegion ? activeRegion : 'All Sectors'}
          </span>
        </div>
        <div>
          <span style={{ color: 'var(--muted)', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>Available Routes</span>
          <span style={{ color: 'var(--text)' }}>
            {activeRegion ? 'Daily flights & local transfers' : 'Domestic and International routes'}
          </span>
        </div>
        <div>
          <span style={{ color: 'var(--muted)', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>Active Packages</span>
          <span style={{ color: 'var(--text)' }}>
            {activeRegion 
              ? regions.find(r => r.id === activeRegion)?.destinations.join(', ')
              : '6 Handpicked Featured Packages Available'}
          </span>
        </div>
      </div>
    </div>
  );
}
