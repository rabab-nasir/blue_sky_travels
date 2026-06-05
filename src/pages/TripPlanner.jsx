import React, { useContext, useState } from 'react';
import { WanderAuraContext } from '../context/WanderAuraContext';
import { Sparkles, Calendar, Compass, Layers, Check, ArrowRight, Shield } from 'lucide-react';

export default function TripPlanner() {
  const { addCustomTrip, setCurrentPage } = useContext(WanderAuraContext);

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [plannedTrip, setPlannedTrip] = useState(null);
  const [successSaved, setSuccessSaved] = useState(false);

  // Form selections
  const [region, setRegion] = useState('Domestic');
  const [travelStyle, setTravelStyle] = useState('Wellness & Relaxation');
  const [budget, setBudget] = useState('Premium (₹25,000 - ₹75,000)');
  const [accommodation, setAccommodation] = useState('Resort Stay');
  const [duration, setDuration] = useState('7 Days');
  const [activities, setActivities] = useState([]);

  const regionOptions = ['Domestic', 'Europe', 'Middle East', 'Asia-Pacific'];
  const styleOptions = ['Wellness & Relaxation', 'High Adventure', 'Romantic Honeymoon', 'Cultural Exploration'];
  const budgetOptions = ['Standard (Under ₹25,000)', 'Premium (₹25,000 - ₹75,000)', 'Luxury (Above ₹75,000)'];
  const accommodationOptions = ['Premium Hotel', 'Resort Stay', 'Luxury Private Villa', 'Traditional Houseboat'];
  const activityOptions = ['Guided Local Sightseeing', 'Water Sports Adventure', 'Bespoke Private Dining', 'Spa & Rejuvenation Session', 'Wildlife Jeep Safari'];

  const toggleActivity = (act) => {
    setActivities(prev => 
      prev.includes(act) ? prev.filter(a => a !== act) : [...prev, act]
    );
  };

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => Math.max(1, prev - 1));

  const generateItinerary = () => {
    setLoading(true);
    
    const loadingStages = [
      { text: 'Checking transport and flight availability...', time: 600 },
      { text: 'Vetting premium hotel and resort rooms in real-time...', time: 1300 },
      { text: 'Designing customized daily itineraries and sightseeing plans...', time: 2000 },
      { text: 'Finalizing your personalized travel blueprint...', time: 2700 }
    ];

    loadingStages.forEach(stage => {
      setTimeout(() => setLoadingMessage(stage.text), stage.time);
    });

    setTimeout(() => {
      setLoading(false);
      setPlannedTrip({
        title: `Custom Tour: ${region} Getaway`,
        region,
        travelStyle,
        duration,
        budget,
        accommodation,
        activities: activities.length > 0 ? activities : ['Local Sightseeing', 'Welcome Dinner'],
        itinerary: [
          { day: 1, title: 'Arrival & Destination Check-in', desc: `Arrive at your destination. Private AC vehicle transfer to your ${accommodation}. Rest of the day at leisure.` },
          { day: 2, title: 'Guided Local Sightseeing & Activities', desc: `Enjoy a full-day guided sightseeing tour covering major local highlights and customized activities.` },
          { day: 3, title: 'Leisure Day & Traditional Dining', desc: 'Indulge in a relaxing spa session, followed by an authentic local dinner and cultural performance.' },
          { day: 4, title: 'Departure Transfer', desc: 'Enjoy breakfast at the hotel. Check out and take your private transfer back to the airport or railway station.' }
        ]
      });
      setStep(4);
    }, 3200);
  };

  const handleSaveTrip = () => {
    if (!plannedTrip) return;
    
    addCustomTrip({
      region: plannedTrip.region,
      travelStyle: plannedTrip.travelStyle,
      duration: plannedTrip.duration,
      budget: plannedTrip.budget,
      accommodation: plannedTrip.accommodation,
      activities: plannedTrip.activities,
      title: plannedTrip.title
    });

    setSuccessSaved(true);
    setTimeout(() => {
      setSuccessSaved(false);
      setCurrentPage('User Dashboard');
    }, 2500);
  };

  const resetPlanner = () => {
    setStep(1);
    setPlannedTrip(null);
    setActivities([]);
  };

  return (
    <div className="container section-padding animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
        <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--secondary)', letterSpacing: '0.25em', display: 'block', marginBottom: '0.5rem' }}>
          Tailor-Made Vacation Planner
        </span>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text)' }}>
          Plan Your Custom <span style={{ color: 'var(--secondary)' }}>Holiday</span>
        </h1>
        <p style={{ color: 'var(--muted)', fontWeight: '300' }}>
          Answer a few quick questions about your travel style, budget, and lodging preferences to generate a personalized itinerary.
        </p>
      </div>

      {/* Main planner box */}
      <div className="glass-card" style={{
        maxWidth: '800px',
        margin: '0 auto',
        width: '100%',
        padding: '3rem 2.5rem',
        background: 'var(--surface)',
        border: '1px solid var(--border-light)',
        boxShadow: '0 12px 40px rgba(226, 184, 87, 0.04)'
      }}>

        {/* LOADING STATE */}
        {loading ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '3rem 0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2rem'
          }}>
            {/* Spinning Compass */}
            <div style={{
              width: '80px',
              height: '80px',
              border: '2px solid rgba(226, 184, 87, 0.1)',
              borderTop: '2px solid var(--secondary)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'spin 1.5s infinite linear'
            }}>
              <Compass size={32} style={{ color: 'var(--secondary)' }} />
            </div>

            <div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text)' }}>
                Creating Your Custom Itinerary
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--secondary)', minHeight: '24px' }}>
                {loadingMessage}
              </p>
            </div>

            {/* Skeleton Loading Card Grid */}
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="skeleton" style={{ height: '16px', width: '80%' }}></div>
              <div className="skeleton" style={{ height: '12px', width: '50%' }}></div>
              <div className="skeleton" style={{ height: '40px', width: '100%', marginTop: '1rem' }}></div>
            </div>

            <style dangerouslySetInnerHTML={{__html: `
              @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
            `}} />
          </div>
        ) : (
          /* ACTIVE FORMS STEP BY STEP */
          <div>
            {step === 1 && (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--secondary)', textTransform: 'uppercase' }}>Step 1 of 3</span>
                  <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)', marginTop: '0.25rem', color: 'var(--text)' }}>Select Destination Region & Style</h2>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {/* Region Choice */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--muted)', textTransform: 'uppercase' }}>Target Region</label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))', gap: '1rem' }}>
                      {regionOptions.map(r => (
                        <button
                          key={r}
                          onClick={() => setRegion(r)}
                          className="btn-outline"
                          style={{
                            padding: '1rem',
                            textAlign: 'center',
                            textTransform: 'none',
                            borderRadius: '6px',
                            backgroundColor: region === r ? 'rgba(226, 184, 87, 0.08)' : 'transparent',
                            borderColor: region === r ? 'var(--secondary)' : 'var(--border-light)',
                            color: region === r ? 'var(--secondary)' : 'var(--text)'
                          }}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Travel style Choice */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--muted)', textTransform: 'uppercase' }}>Travel Style</label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '1rem' }}>
                      {styleOptions.map(s => (
                        <button
                          key={s}
                          onClick={() => setTravelStyle(s)}
                          className="btn-outline"
                          style={{
                            padding: '1rem',
                            textAlign: 'center',
                            textTransform: 'none',
                            borderRadius: '6px',
                            backgroundColor: travelStyle === s ? 'rgba(226, 184, 87, 0.08)' : 'transparent',
                            borderColor: travelStyle === s ? 'var(--secondary)' : 'var(--border-light)',
                            color: travelStyle === s ? 'var(--secondary)' : 'var(--text)'
                          }}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleNext}
                  className="btn-gold" 
                  style={{ alignSelf: 'flex-end', marginTop: '1rem' }}
                >
                  Continue to Lodging <ArrowRight size={16} />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--secondary)', textTransform: 'uppercase' }}>Step 2 of 3</span>
                  <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)', marginTop: '0.25rem', color: 'var(--text)' }}>Choose Lodging & Budget Profile</h2>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {/* Accommodation */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--muted)', textTransform: 'uppercase' }}>Accommodation Type</label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '1rem' }}>
                      {accommodationOptions.map(acc => (
                        <button
                          key={acc}
                          onClick={() => setAccommodation(acc)}
                          className="btn-outline"
                          style={{
                            padding: '1rem',
                            textAlign: 'center',
                            textTransform: 'none',
                            borderRadius: '6px',
                            backgroundColor: accommodation === acc ? 'rgba(226, 184, 87, 0.08)' : 'transparent',
                            borderColor: accommodation === acc ? 'var(--secondary)' : 'var(--border-light)',
                            color: accommodation === acc ? 'var(--secondary)' : 'var(--text)'
                          }}
                        >
                          {acc}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--muted)', textTransform: 'uppercase' }}>Budget Category</label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1rem' }}>
                      {budgetOptions.map(b => (
                        <button
                          key={b}
                          onClick={() => setBudget(b)}
                          className="btn-outline"
                          style={{
                            padding: '1rem',
                            textAlign: 'center',
                            textTransform: 'none',
                            borderRadius: '6px',
                            backgroundColor: budget === b ? 'rgba(226, 184, 87, 0.08)' : 'transparent',
                            borderColor: budget === b ? 'var(--secondary)' : 'var(--border-light)',
                            color: budget === b ? 'var(--secondary)' : 'var(--text)'
                          }}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Duration input */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--muted)', textTransform: 'uppercase' }}>Tour Duration</label>
                    <select 
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="glass-input"
                      style={{ backgroundColor: 'var(--surface)', color: 'var(--text)', cursor: 'pointer' }}
                    >
                      <option value="5 Days">5 Days (Short Vacation)</option>
                      <option value="7 Days">7 Days (Standard Tour)</option>
                      <option value="10 Days">10 Days (Leisure Tour)</option>
                      <option value="14 Days">14 Days (Grand Getaway)</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                  <button onClick={handleBack} className="btn-outline">Back</button>
                  <button onClick={handleNext} className="btn-gold">Continue to Activities <ArrowRight size={16} /></button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--secondary)', textTransform: 'uppercase' }}>Step 3 of 3</span>
                  <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)', marginTop: '0.25rem', color: 'var(--text)' }}>Select Custom Activities</h2>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <label style={{ fontSize: '0.8rem', color: 'var(--muted)', textTransform: 'uppercase' }}>Activity Inclusions Checklist</label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {activityOptions.map(act => {
                      const isSelected = activities.includes(act);
                      return (
                        <label 
                          key={act}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '1rem',
                            background: 'var(--surface-hover)',
                            border: '1px solid var(--border-light)',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            transition: '0.2s',
                            borderColor: isSelected ? 'var(--secondary)' : 'var(--border-light)'
                          }}
                        >
                          <input 
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleActivity(act)}
                            style={{ accentColor: 'var(--secondary)', scale: '1.2' }}
                          />
                          <span style={{ fontSize: '0.9rem', color: isSelected ? 'var(--secondary)' : 'var(--text)' }}>
                            {act}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                  <button onClick={handleBack} className="btn-outline">Back</button>
                  <button onClick={generateItinerary} className="btn-gold">
                    Generate Itinerary <Sparkles size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: DISPLAY COMPLETED BESPOKE ITINERARY */}
            {step === 4 && plannedTrip && (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {successSaved ? (
                  <div style={{ textAlign: 'center', padding: '3rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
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
                      <h3 style={{ marginBottom: '0.5rem', color: 'var(--text)' }}>Itinerary Saved</h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Bespoke plan stored. Opening your dashboard...</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                      <div>
                        <span style={{ fontSize: '0.8rem', color: 'var(--secondary)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Layers size={12} /> Custom Planned Voyage
                        </span>
                        <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginTop: '0.25rem', color: 'var(--text)', fontWeight: '600' }}>
                          {plannedTrip.title}
                        </h2>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button onClick={resetPlanner} className="btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>
                          Re-Plan
                        </button>
                        <button onClick={handleSaveTrip} className="btn-gold" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>
                          Save to Profile
                        </button>
                      </div>
                    </div>

                    {/* Specifications list */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 120px), 1fr))',
                      gap: '1rem',
                      background: 'var(--surface-hover)',
                      padding: '1.25rem',
                      borderRadius: '6px',
                      fontSize: '0.85rem',
                      border: '1px solid var(--border-light)'
                    }}>
                      <div>
                        <span style={{ color: 'var(--muted)', display: 'block', fontSize: '0.75rem' }}>Style Profile</span>
                        <span style={{ fontWeight: '500', color: 'var(--text)' }}>{plannedTrip.travelStyle}</span>
                      </div>
                      <div>
                        <span style={{ color: 'var(--muted)', display: 'block', fontSize: '0.75rem' }}>Duration</span>
                        <span style={{ fontWeight: '500', color: 'var(--text)' }}>{plannedTrip.duration}</span>
                      </div>
                      <div>
                        <span style={{ color: 'var(--muted)', display: 'block', fontSize: '0.75rem' }}>Budget Class</span>
                        <span style={{ fontWeight: '500', color: 'var(--text)' }}>{plannedTrip.budget}</span>
                      </div>
                      <div>
                        <span style={{ color: 'var(--muted)', display: 'block', fontSize: '0.75rem' }}>Stay Preference</span>
                        <span style={{ fontWeight: '500', color: 'var(--text)' }}>{plannedTrip.accommodation}</span>
                      </div>
                    </div>

                    {/* Timeline itinerary */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <h4 style={{ color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.85rem' }}>
                        Suggested Operations Timeline
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {plannedTrip.itinerary.map(day => (
                          <div 
                            key={day.day}
                            style={{
                              display: 'flex',
                              gap: '1rem',
                              borderLeft: '2px solid var(--border)',
                              paddingLeft: '1.5rem',
                              position: 'relative'
                            }}
                          >
                            {/* Bullet dot */}
                            <div style={{
                              position: 'absolute',
                              left: '-5px',
                              top: '4px',
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                              backgroundColor: 'var(--secondary)'
                            }}></div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                              <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--secondary)' }}>
                                DAY {day.day}: {day.title}
                              </span>
                              <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                                {day.desc}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Vetted inclusions footer */}
                    <div style={{
                      borderTop: '1px solid var(--border-light)',
                      paddingTop: '1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontSize: '0.8rem',
                      color: 'var(--muted)'
                    }}>
                      <Shield size={14} style={{ color: 'var(--secondary)' }} />
                      <span>This generated route is subject to verification. Rates recalculate dynamically at checkout.</span>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
}

