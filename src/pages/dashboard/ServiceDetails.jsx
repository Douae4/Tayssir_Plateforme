import React, { useState } from 'react';

export const ServiceDetails = ({ onNavigate }) => {
  const [tab, setTab] = useState('BASIC');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>


      {/* Main Content */}
      <div className="animate-fade-in" style={{ flex: 1, maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '2rem', display: 'flex', gap: '3rem' }}>
        
        {/* Left Column */}
        <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Breadcrumbs & Title */}
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600, marginBottom: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span style={{ cursor: 'pointer' }}>Services</span> <span style={{ color: 'var(--color-border)' }}>/</span>
              <span style={{ cursor: 'pointer' }}>Education</span> <span style={{ color: 'var(--color-border)' }}>/</span>
              <span style={{ color: 'var(--color-text-main)' }}>Math Tutoring</span>
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: 0, color: 'var(--color-text-main)', lineHeight: 1.2 }}>
              Advanced Calculus & Algebra Tutoring for ENCG/ENSAM Students
            </h1>
          </div>

          {/* Hero Image */}
          <div style={{ width: '100%', height: '400px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', backgroundColor: 'var(--color-border)' }}>
            <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80" alt="Tablet and notes" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>

          {/* Seller Summary */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img src="https://i.pravatar.cc/100?img=11" alt="Amine R." style={{ width: '56px', height: '56px', borderRadius: '50%' }} />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <span style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-text-main)' }}>Amine R.</span>
                  <span style={{ backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: '0.65rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '2px' }}>✓ STUDENT VERIFIED</span>
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>3rd-year Engineering Student at ENCG</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem', fontSize: '0.75rem', fontWeight: 600 }}>
                  <span style={{ color: '#f59e0b' }}>★ 4.9</span>
                  <span style={{ color: 'var(--color-text-light)' }}>(42 reviews)</span>
                </div>
              </div>
            </div>
            <button style={{ backgroundColor: 'var(--color-secondary)', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              ✉️ Contact Me
            </button>
          </div>

          {/* Tabs */}
          <div style={{ borderBottom: '1px solid var(--color-border)', display: 'flex', gap: '2rem' }}>
            {['About This Gig', 'Reviews', 'Seller Profile'].map((t, i) => (
              <div key={t} style={{ padding: '1rem 0', fontSize: '0.875rem', fontWeight: i === 0 ? 700 : 600, color: i === 0 ? 'var(--color-primary)' : 'var(--color-text-muted)', borderBottom: i === 0 ? '2px solid var(--color-primary)' : '2px solid transparent', cursor: 'pointer', marginBottom: '-1px' }}>
                {t}
              </div>
            ))}
          </div>

          {/* Description */}
          <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
            <p style={{ marginBottom: '1rem' }}>
              Struggling with Complex Analysis or Linear Algebra? I'm here to help you bridge the gap between abstract theories and exam success.
            </p>
            <p style={{ marginBottom: '1.5rem' }}>
              As a final-year engineering student at École Mohammadia d'Ingénieurs (EMI), I've mastered the rigorous math curriculum required for top Moroccan schools like ENCG and ENSAM. I specialize in making difficult concepts intuitive.
            </p>
            
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem 0', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[
                "Multivariable Calculus (Integrals & Derivatives)",
                "Linear Algebra & Vector Spaces",
                "Differential Equations (ODEs/PDEs)",
                "Probability & Statistics for Business"
              ].map((item, idx) => (
                <li key={idx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <span style={{ color: 'var(--color-primary)' }}>✓</span> {item}
                </li>
              ))}
            </ul>

            <p style={{ margin: 0 }}>
              Sessions are conducted via Zoom or Google Meet using an iPad Pro for crystal clear digital whiteboarding. You will receive a PDF of all notes taken during our session immediately after we finish.
            </p>
          </div>

          {/* Reviews Section */}
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '1.5rem', marginTop: '1rem' }}>Student Reviews</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                { name: 'Yassine K.', school: 'ENCG Settat Student', time: '2 weeks ago', text: "Amine helped me pass my Linear Algebra finals when I was almost sure I'd fail. His explanation of subspaces was much clearer than my professor's. Highly recommended!" },
                { name: 'Sara M.', school: 'ENSAM Casablanca Student', time: '1 month ago', text: "Very patient and explained the steps for triple integrals clearly. The PDF notes are a lifesaver for revision." }
              ].map((rev, i) => (
                <div key={i} style={{ padding: '1.5rem', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)', fontWeight: 700 }}>
                        {rev.name[0]}
                      </div>
                      <div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)' }}>{rev.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>{rev.school}</div>
                      </div>
                    </div>
                    <div style={{ color: '#f59e0b', fontSize: '0.875rem', letterSpacing: '2px' }}>★★★★★</div>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.6, margin: '0 0 1rem 0' }}>"{rev.text}"</p>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>{rev.time}</div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (Sticky Pricing) */}
        <div style={{ width: '350px', flexShrink: 0 }}>
          <div style={{ position: 'sticky', top: '100px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Pricing Card */}
            <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
              
              <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border)' }}>
                {['BASIC', 'STANDARD', 'PREMIUM'].map(t => (
                  <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: '1rem 0', backgroundColor: tab === t ? 'var(--color-surface)' : 'var(--color-bg)', border: 'none', borderBottom: tab === t ? '2px solid var(--color-primary)' : '2px solid transparent', fontSize: '0.75rem', fontWeight: 700, color: tab === t ? 'var(--color-primary)' : 'var(--color-text-muted)', cursor: 'pointer' }}>
                    {t}
                  </button>
                ))}
              </div>

              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, margin: 0, color: 'var(--color-text-main)' }}>
                    {tab === 'BASIC' ? 'Quick Boost Session' : tab === 'STANDARD' ? 'Deep Dive Tutoring' : 'Exam Prep Package'}
                  </h3>
                  <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-primary)' }}>
                    {tab === 'BASIC' ? '150 DH' : tab === 'STANDARD' ? '250 DH' : '500 DH'}
                  </div>
                </div>

                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                  {tab === 'BASIC' ? 'A focused 60-minute one-on-one session to solve specific problems or clarify a single topic.' : tab === 'STANDARD' ? 'A comprehensive 2-hour session covering multiple topics and complex problem solving.' : '4 sessions of 1.5 hours each, complete review of curriculum and mock exam practice.'}
                </p>

                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <li style={{ display: 'flex', gap: '0.75rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', alignItems: 'center' }}>
                    <span style={{ color: 'var(--color-primary)' }}>⏱</span> {tab === 'BASIC' ? '1 Hour Delivery' : tab === 'STANDARD' ? '2 Hours Delivery' : '4 Days Delivery'}
                  </li>
                  <li style={{ display: 'flex', gap: '0.75rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', alignItems: 'center' }}>
                    <span style={{ color: 'var(--color-primary)' }}>✓</span> 1-on-1 Zoom Session
                  </li>
                  <li style={{ display: 'flex', gap: '0.75rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', alignItems: 'center' }}>
                    <span style={{ color: 'var(--color-primary)' }}>✓</span> Digital Notes (PDF)
                  </li>
                  {tab !== 'BASIC' && (
                    <li style={{ display: 'flex', gap: '0.75rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', alignItems: 'center' }}>
                      <span style={{ color: 'var(--color-primary)' }}>✓</span> Exam Prep Exercises
                    </li>
                  )}
                </ul>

                <button className="hover-lift" style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', fontWeight: 700, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                  CONTINUE ({tab === 'BASIC' ? '150 DH' : tab === 'STANDARD' ? '250 DH' : '500 DH'}) →
                </button>
                
                <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.65rem', color: 'var(--color-text-light)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  Secure Payment via TAYSSIR
                </div>
              </div>
            </div>

            {/* Guarantee Card */}
            <div style={{ backgroundColor: 'var(--color-primary-light)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', border: '1px solid rgba(14, 165, 233, 0.2)', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div style={{ color: 'var(--color-primary)', fontSize: '1.5rem' }}>🛡️</div>
              <div>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.25rem' }}>Tayssir Guarantee</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-main)', lineHeight: 1.5 }}>Your payment is held securely and only released to the student when you confirm the session was completed.</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
