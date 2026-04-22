import React, { useState, useEffect } from 'react';
import Beams from './Beams';

// --- ICONS ---
export const Icon = ({ name, size = 24, className = '', style = {} }) => {
  const icons = {
    FileText: (
      <g>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </g>
    ),
    Calculator: (
      <g>
        <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
        <line x1="8" y1="10" x2="16" y2="10" />
        <line x1="8" y1="14" x2="16" y2="14" />
        <line x1="8" y1="18" x2="16" y2="18" />
        <line x1="8" y1="6" x2="16" y2="6" />
      </g>
    ),
    Shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    Zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
    Clock: (
      <g>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </g>
    ),
    Users: (
      <g>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </g>
    ),
    Lock: (
      <g>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </g>
    ),
    Phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />,
    ArrowRight: (
      <g>
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </g>
    ),
    Search: (
      <g>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </g>
    ),
    CheckCircle: (
      <g>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </g>
    ),
    Star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />,
    Mail: (
      <g>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </g>
    ),
    MapPin: (
      <g>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </g>
    ),
    Menu: (
      <g>
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </g>
    ),
    X: (
      <g>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </g>
    ),
    ChevronDown: <polyline points="6 9 12 15 18 9" />,
    Award: (
      <g>
        <circle cx="12" cy="8" r="7" />
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
      </g>
    ),
    BadgeCheck: (
      <g>
        <path d="M11.07 5.17A1 1 0 0 0 9 5.83v.2a1 1 0 0 1-1 1h-.2A1 1 0 0 0 6.17 9.07v.2a1 1 0 0 1-1 1h-.2A1 1 0 0 0 3 11.93v.2a1 1 0 0 1-1 1h-.2a1 1 0 0 0 0 1.93v.2a1 1 0 0 1 1 1h.2a1 1 0 0 0 1.83 2.17v.2a1 1 0 0 1 1 1h.2a1 1 0 0 0 1.93 3v.2a1 1 0 0 1 1 1h.2a1 1 0 0 0 2.17 1.83v.2a1 1 0 0 1 1 1h.2a1 1 0 0 0 3-.17v-.2a1 1 0 0 1 1-1h.2a1 1 0 0 0 2.17-1.83v-.2a1 1 0 0 1 1-1h.2a1 1 0 0 0 1.93-3v-.2a1 1 0 0 1 1-1h.2a1 1 0 0 0 2.83-2.17v-.2a1 1 0 0 1 1-1h.2a1 1 0 0 0 3-1.93v-.2a1 1 0 0 1 1-1h.2a1 1 0 0 0 0-1.93v-.2a1 1 0 0 1-1-1h-.2a1 1 0 0 0-1.83-2.17v-.2a1 1 0 0 1-1-1h-.2a1 1 0 0 0-1.93-3v-.2a1 1 0 0 1-1-1h-.2a1 1 0 0 0-2.17-1.83v-.2a1 1 0 0 1-1-1h-.2a1 1 0 0 0-3 .17v.2a1 1 0 0 1-1 1h-.2a1 1 0 0 0-2.17 1.83v.2a1 1 0 0 1-1 1h-.2A1 1 0 0 0 11.07 5.17z" />
        <polyline points="9 11 12 14 15 11" />
      </g>
    ),
    BarChart3: (
      <g>
        <path d="M3 3v18h18" />
        <path d="M18 17V9" />
        <path d="M13 17V5" />
        <path d="M8 17v-3" />
      </g>
    ),
    Heart: (
      <g>
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </g>
    )
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
    >
      {icons[name] || null}
    </svg>
  );
};

// --- STYLES ---
export const CSS_STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@700;800&display=swap');

:root {
  /* Quiet Luxury Palette */
  --navy:        #1F1F24;
  --navy-glow:   #2F2F38;
  --navy-light:  #3A3A45;
  --navy-mid:    #F8F6F2;
  --teal:        #6B5F4A; /* Brass / Accent Start */
  --teal-dark:   #544A3A;
  --teal-soft:   rgba(107, 95, 74, 0.12);
  --gold:        #D4C7A8; /* Light Brass / Accent End */
  --gold-soft:   rgba(212, 199, 168, 0.15);
  --gold-light:  #F8F6F2;
  --rose-gold:   #EAD1C8;
  
  --text-dark:   #1F1F24;
  --text-mid:    #2F2F38;
  --text-muted:  #6b6b78; /* Adjusted for light backgrounds */
  --text-light:  #F8F6F2;
  --text-white:  #FFFFFF;
  --white:       #F7F3F1; /* Soft Stone Cream (Most Premium & Calm) */
  
  --glass-bg:    rgba(255, 255, 255, 0.05);
  --glass-border: rgba(255, 255, 255, 0.1);
  
  --shadow-sm:   0 2px 8px rgba(31, 31, 36, 0.1);
  --shadow-md:   0 8px 32px rgba(31, 31, 36, 0.15);
  --shadow-lg:   0 24px 64px rgba(31, 31, 36, 0.2);
  --shadow-xl:   0 40px 100px rgba(31, 31, 36, 0.25);
  
  --radius-sm:   12px;
  --radius-md:   24px;
  --radius-lg:   40px;
  --radius-xl:   64px;
  --radius-full: 9999px;
  
  --font-serif:  'Playfair Display', Georgia, serif;
  --font-sans:   'Inter', -apple-system, sans-serif;
  
  --transition-fast:   0.15s ease;
  --transition-base:   0.3s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-smooth: 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: var(--font-sans); background: var(--navy); color: var(--text-light); overflow-x: hidden; -webkit-font-smoothing: antialiased; }
h1, h2, h3, h4 { font-family: var(--font-serif); line-height: 1.1; color: var(--text-dark); }
.hero h1, .cta-banner h2 { color: var(--text-light) !important; }
section:not(.hero):not(.stats-band):not(.cta-banner):not(footer) h2 { color: var(--text-dark); }
h1 { font-size: clamp(2.8rem, 5vw, 5rem); font-weight: 800; letter-spacing: -0.02em; }
h2 { font-size: clamp(2rem, 5vw, 3.2rem); font-weight: 800; letter-spacing: -0.02em; }
p { line-height: 1.7; color: var(--text-muted); }

.gradient-text { 
  background: linear-gradient(135deg, var(--teal) 0%, var(--gold) 100%); 
  -webkit-background-clip: text; 
  -webkit-text-fill-color: transparent; 
  background-clip: text; 
  display: inline-block; 
}

.container { max-width: 1280px; margin: 0 auto; padding: 0 clamp(1.5rem, 5vw, 4rem); }
.section { padding: clamp(4rem, 8vw, 6.5rem) 0; }
.section--light { background: var(--white); }
.flex { display: flex; }
.flex-b { display: flex; align-items: center; justify-content: space-between; }

.pill { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.4rem 1.1rem; border-radius: var(--radius-full); font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; }
.pill--gold { background: var(--gold-soft); color: var(--gold); border: 1px solid var(--glass-border); }

.btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.6rem; padding: 0.9rem 2rem; border-radius: var(--radius-full); font-family: var(--font-sans); font-size: 0.95rem; font-weight: 600; cursor: pointer; border: none; transition: all var(--transition-base); position: relative; overflow: hidden; white-space: nowrap; text-decoration: none; }
.btn--primary { background: linear-gradient(90deg, var(--teal), var(--gold)); color: var(--text-dark); box-shadow: var(--shadow-sm); font-weight: 800; }
.btn--primary:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
.btn--ghost { background: transparent; color: var(--gold); border: 1.5px solid var(--gold); backdrop-filter: blur(12px); }
.btn--ghost:hover { background: var(--gold-soft); transform: translateY(-2px); }
.btn--lg { padding: 1.1rem 2.5rem; font-size: 1rem; }
.btn--sm { padding: 0.65rem 1.5rem; font-size: 0.85rem; }

.card { background: #2D2D35; border: 1px solid rgba(255, 255, 255, 0.05); border-radius: var(--radius-lg); padding: clamp(1.4rem, 2.8vw, 2.5rem); transition: all var(--transition-smooth); position: relative; overflow: hidden; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15); color: var(--text-light); }
.card:hover { border-color: var(--gold); transform: translateY(-8px); box-shadow: 0 20px 60px rgba(31, 31, 36, 0.12); }

.section-label { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem; }
.label-text { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text-dark); }

.reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1); }
.reveal.visible { opacity: 1; transform: translateY(0); }

.stat-number { font-family: var(--font-serif); font-size: clamp(2.5rem, 5vw, 4rem); font-weight: 800; color: var(--text-dark); line-height: 1; }
.stats-band .stat-number { color: var(--text-light); }
.icon-box { width: 3.5rem; height: 3.5rem; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; background: rgba(107, 95, 74, 0.08); border: 1px solid rgba(107, 95, 74, 0.2); color: var(--teal); }

.accordion-item { border: 1px solid rgba(107, 95, 74, 0.20); border-radius: var(--radius-md); overflow: hidden; margin-bottom: 0.75rem; background: #fff; }
.accordion-header { width: 100%; background: transparent; border: none; padding: 1.25rem 1.5rem; display: flex; align-items: center; justify-content: space-between; cursor: pointer; color: var(--text-dark); font-weight: 700; font-size: 1.1rem; }
.form-input { width: 100%; padding: 0.9rem 1.1rem; border-radius: var(--radius-sm); border: 1px solid var(--glass-border); background: rgba(0,0,0,0.05); }

.hero { min-height: 100vh; position: relative; overflow: hidden; display: flex; align-items: center; padding: 6rem 0; background: linear-gradient(135deg, var(--navy) 0%, var(--navy-glow) 100%); }
.nav { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; padding: 1.25rem 0; transition: all 0.3s ease; }
.nav.scrolled { background: rgba(31, 31, 36, 0.96); backdrop-filter: blur(20px); padding: 0.85rem 0; border-bottom: 1px solid rgba(255,255,255,0.05); }
.nav-logo { font-family: var(--font-serif); font-size: 1.5rem; font-weight: 700; color: var(--text-light); }
.nav-links { display: flex; gap: 2rem; list-style: none; }
.nav-link { font-size: 0.9rem; color: var(--text-light); cursor: pointer; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; }

.mobile-menu { display: none; position: fixed; inset: 0; background: var(--navy); z-index: 999; flex-direction: column; align-items: center; justify-content: center; gap: 2rem; }
.mobile-menu.open { display: flex; }

.sticky-cta { position: fixed; bottom: 2rem; right: 2rem; z-index: 900; opacity: 0; transform: translateY(50px); transition: all 0.4s ease; }
.sticky-cta.visible { opacity: 1; transform: translateY(0); }

@media (max-width: 768px) { h1 { font-size: 2.4rem; } .nav-links { display: none; } }

/* Animations */
.delay-10 { transition-delay: 1000ms; }

/* Section Dividers */
.wave-divider {
  position: absolute;
  left: 0;
  width: 100%;
  overflow: hidden;
  line-height: 0;
  z-index: 5;
}
.wave-divider svg {
  position: relative;
  display: block;
  width: calc(100% + 1.3px);
  height: 60px;
}
.wave-divider--top { top: -1px; transform: rotate(180deg); }
.wave-divider--bottom { bottom: -1px; }

section { position: relative; }
`;

export function useScrollReveal() {
  useEffect(() => {
    const observe = () => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px -50px 0px' });
      
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
      return observer;
    };

    const observer = observe();
    return () => observer.disconnect();
  }, []);
}

export function WaveDivider({ className = '', fill = 'var(--navy-mid)' }) {
  return (
    <div className={`wave-divider ${className}`}>
      <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ position: 'relative' }}>
        <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5,73.84-4.36,147.54,16.88,218.2,35.26,69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" style={{ fill: fill, opacity: 0.1 }} />
        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" style={{ fill }} />
      </svg>
    </div>
  );
}

export function StatCard({ label, value, suffix = '', prefix = '', delay = 0 }) {
  return (
    <div className="text-center reveal" style={{ transitionDelay: `${delay}ms` }}>
      <div className="stat-number">{prefix}{value}{suffix}</div>
      <p style={{ fontSize: '0.88rem', color: 'inherit', opacity: 0.8, marginTop: '0.4rem', fontWeight: 500 }}>{label}</p>
    </div>
  );
}

export function Nav({ content: navContent, brand }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };
  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container flex-b">
          <div className="nav-logo">{brand.name}<span>{brand.suffix}</span><span style={{ fontSize: '0.6rem', background: 'var(--gold)', color: '#1F1F24', borderRadius: 4, padding: '1px 5px', marginLeft: 8, fontWeight: 800 }}>{brand.badge}</span></div>
          <ul className="nav-links">{navContent.links.map((l) => <li key={l.id}><span className="nav-link" onClick={() => scrollTo(l.id)}>{l.label}</span></li>)}</ul>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="btn btn--primary btn--sm" onClick={() => scrollTo('contact')}>{navContent.cta}</button>
            <div className="hamburger" onClick={() => setMenuOpen(true)} style={{ display: 'flex', flexDirection: 'column', gap: 4, cursor: 'pointer' }}>
              <span style={{ width: 20, height: 2, background: '#fff' }} />
              <span style={{ width: 20, height: 2, background: '#fff' }} />
              <span style={{ width: 20, height: 2, background: '#fff' }} />
            </div>
          </div>
        </div>
      </nav>
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <button onClick={() => setMenuOpen(false)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', color: '#fff' }}><Icon name="X" size={28} /></button>
        {navContent.links.map((l) => <span key={l.id} className="nav-link" style={{ fontSize: '1.5rem' }} onClick={() => scrollTo(l.id)}>{l.label}</span>)}
        <button className="btn btn--primary btn--lg" onClick={() => scrollTo('contact')}>{navContent.cta}</button>
      </div>
    </>
  );
}

export function Hero({ content: heroContent }) {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const subtitleParts = heroContent.subtitle.split(' ');
  const subtitleFirstWord = subtitleParts[0] || '';
  const subtitleRest = subtitleParts.slice(1).join(' ');
  return (
    <section className="hero" id="home">
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Beams
          beamWidth={3}
          beamHeight={30}
          beamNumber={20}
          lightColor="#ffffff"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={30}
        />
      </div>
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="hero-main" style={{ maxWidth: '840px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div className="reveal mb-lg" style={{ marginBottom: '2rem' }}><div className="pill pill--gold"><Icon name="CheckCircle" size={14} /> {heroContent.pill}</div></div>
          <h1 className="reveal delay-1 mb-md" style={{ fontSize: 'clamp(1.75rem, 4.8vw, 3.8rem)', textAlign: 'center', color: '#F5F0E8' }}>{heroContent.title} {subtitleFirstWord}<br />{subtitleRest}{' '}<span style={{ color: 'var(--gold)', position: 'relative' }}>{heroContent.highlight}</span></h1>
          <p className="reveal delay-2 mb-xl" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.25rem)', color: 'var(--text-light)', opacity: 0.9, maxWidth: '680px', marginBottom: '2.5rem', marginTop: '1rem' }}>{heroContent.description}</p>
          <div className="reveal delay-3 flex gap-md" style={{ justifyContent: 'center', gap: '1rem' }}>
            <button className="btn btn--primary btn--lg" onClick={() => scrollTo('contact')}>{heroContent.ctaPrimary} <Icon name="ArrowRight" size={20} /></button>
            <button className="btn btn--ghost btn--lg" onClick={() => scrollTo('process')}><Icon name="Search" size={18} /> {heroContent.ctaSecondary}</button>
          </div>
          <div className="reveal delay-5 mt-lg" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', marginTop: '2.5rem' }}>
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {heroContent.trustBar.map((item, i) => <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: 0.8, fontSize: '0.9rem', color: 'var(--text-light)' }}><Icon name={item.icon} size={16} style={{ color: 'var(--gold)' }} /> {item.label}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatsBand({ content }) {
  return (
    <section className="stats-band" style={{ background: 'var(--navy)', padding: '5rem 0' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2rem' }}>
          {content.map((s, i) => <StatCard key={i} {...s} delay={i * 100} />)}
        </div>
      </div>
    </section>
  );
}

export function Services({ content }) {
  return (
    <section className="section section--light" id="services" style={{ background: 'var(--white)' }}>
      <div className="container">
        <div className="text-center mb-xl reveal" style={{ marginBottom: '4rem' }}>
          <div className="section-label" style={{ justifyContent: 'center' }}><span className="label-text">{content.label}</span></div>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)' }}>{content.title} <span className="gradient-text">{content.titleGradient}</span></h2>
          <p style={{ maxWidth: 540, margin: '1rem auto' }}>{content.description}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {content.groups.map((group, i) => (
            <div key={i} className="card reveal">
              <h3 style={{ marginBottom: '.5rem', color: 'var(--white)' }}>{group.title}</h3>
              <p style={{ fontSize: '0.85rem', marginBottom: '1.5rem', color: 'var(--gold)' }}>{group.audience}</p>
              <ul style={{ paddingLeft: '1.2rem', marginBottom: '2rem', color: 'var(--text-light)', opacity: 0.9 }}>
                {group.items.map((item, j) => <li key={j} style={{ marginBottom: 8 }}>{item}</li>)}
              </ul>
              <button className="btn btn--ghost btn--sm" style={{ width: '100%', position: 'absolute', bottom: '1.5rem', left: '1.5rem', width: 'calc(100% - 3rem)' }} onClick={() => document.getElementById('contact')?.scrollIntoView()}>Request Service</button>
              <div style={{ height: '3rem' }}></div>
            </div>
          ))}
        </div>
      </div>
      <WaveDivider className="wave-divider--bottom" fill="var(--navy)" />
    </section>
  );
}

export function WhyUs({ content }) {
  return (
    <section className="section" id="why-us" style={{ background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-glow) 100%)', color: 'var(--text-light)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div className="reveal">
            <h2 style={{ color: 'var(--text-light)' }}>{content.title} <span className="gradient-text">{content.titleAccent}</span><br />{content.subtitle}</h2>
            <p style={{ marginTop: '1.5rem', fontSize: '1.1rem', color: 'var(--text-light)', opacity: 0.9 }}>{content.description}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {content.benefits.map((benefit, i) => (
              <div key={i} className="card reveal" style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderColor: 'rgba(255,255,255,0.1)', color: 'var(--text-light)' }}>
                <div className="icon-box" style={{ marginBottom: '1rem', background: 'rgba(212, 199, 168, 0.1)', borderColor: 'var(--gold-soft)', color: 'var(--gold)' }}><Icon name={benefit.icon} size={24} /></div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '.5rem', color: 'var(--white)' }}>{benefit.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', opacity: 0.8 }}>{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <WaveDivider className="wave-divider--bottom" fill="var(--white)" />
    </section>
  );
}

export function Process({ content }) {
  return (
    <section className="section" id="process" style={{ background: 'var(--white)' }}>
      <div className="container">
        <div className="text-center mb-xl reveal" style={{ marginBottom: '4rem' }}>
          <div className="section-label" style={{ justifyContent: 'center' }}><span className="label-text">{content.label}</span></div>
          <h2 style={{ color: 'var(--text-dark)' }}>{content.title} <span className="gradient-text">{content.titleGradient}</span></h2>
          <p style={{ margin: '1rem auto' }}>{content.description}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
          {content.steps.map((step, i) => (
            <div key={i} className="card reveal">
              <div style={{ display: 'flex', gap: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, var(--teal), var(--gold))', color: 'var(--navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', flexShrink: 0, fontSize: '1.25rem', boxShadow: '0 4px 12px rgba(212, 199, 168, 0.3)' }}>{step.n}</div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: 8, color: 'var(--white)' }}>{step.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', opacity: 0.8 }}>{step.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <WaveDivider className="wave-divider--bottom" fill="var(--white)" />
    </section>
  );
}

export function FAQ({ content }) {
  const [activeFaq, setActiveFaq] = useState(null);
  return (
    <section className="section" id="faq" style={{ background: 'var(--white)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="text-center mb-xl reveal" style={{ marginBottom: '3rem' }}>
          <div className="section-label" style={{ justifyContent: 'center' }}><span className="label-text">{content.label}</span></div>
          <h2>{content.title} <span className="gradient-text">{content.titleAccent}</span></h2>
        </div>
        <div className="reveal">
          {content.items.map((item, i) => (
            <div key={i} className="accordion-item" style={{ background: '#2D2D35', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '1.25rem', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
              <button 
                className="accordion-header" 
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                style={{ color: 'var(--text-light)', padding: '1.5rem 2rem' }}
              >
                <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>{item.q}</span>
                <div style={{ transform: activeFaq === i ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'all 0.3s ease', color: 'var(--gold)' }}>
                  <Icon name="ChevronDown" size={20} />
                </div>
              </button>
              {activeFaq === i && (
                <div className="accordion-content" style={{ padding: '0 2rem 1.5rem 2rem', color: 'rgba(248, 246, 242, 0.7)', lineHeight: '1.7', borderTop: 'none' }}>
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <WaveDivider className="wave-divider--bottom" fill="var(--navy)" />
    </section>
  );
}

export function Contact({ content }) {
  return (
    <section className="section" id="contact" style={{ background: 'var(--navy)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
          <div className="reveal">
            <div className="section-label"><span className="label-text">{content.label}</span></div>
            <h2 style={{ color: '#fff' }}>{content.title} <span className="gradient-text">{content.titleGradient}</span>{content.titleSuffix}</h2>
            <p style={{ margin: '1rem 0 2rem', color: 'var(--text-light)' }}>{content.description}</p>
            {content.items.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
                <div className="icon-box" style={{ width: 44, height: 44, background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)', color: 'var(--gold)' }}><Icon name={item.icon} size={20} /></div>
                <div style={{ color: '#fff' }}>
                  <div style={{ fontSize: '0.75rem', opacity: 0.6 }}>{item.label}</div>
                  <div style={{ fontWeight: '600' }}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="card reveal" style={{ background: 'var(--navy-glow)', color: '#fff', borderColor: 'transparent', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
            <h3 style={{ color: '#fff', marginBottom: 20 }}>{content.form.title}</h3>
            <form onSubmit={e => { e.preventDefault(); alert(content.form.successMsg); }}>
              <input className="form-input" placeholder={content.form.placeholders.name} style={{ marginBottom: 12, background: 'rgba(255,255,255,0.05)', color: '#fff', borderColor: 'rgba(255,255,255,0.1)' }} />
              <input className="form-input" placeholder={content.form.placeholders.phone} style={{ marginBottom: 12, background: 'rgba(255,255,255,0.05)', color: '#fff', borderColor: 'rgba(255,255,255,0.1)' }} />
              <input className="form-input" placeholder={content.form.placeholders.email} style={{ marginBottom: 20, background: 'rgba(255,255,255,0.05)', color: '#fff', borderColor: 'rgba(255,255,255,0.1)' }} />
              <button className="btn btn--primary" style={{ width: '100%' }}>{content.form.cta}</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ content, brand }) {
  return (
    <footer style={{ background: '#111', color: '#fff', padding: '4rem 0' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
          <div>
            <div className="nav-logo" style={{ marginBottom: 16 }}>{brand.name}<span>{brand.suffix}</span></div>
            <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>{content.description}</p>
          </div>
          <div>
            <h4 style={{ color: 'var(--gold)', marginBottom: 16, fontSize: '0.9rem' }}>Services</h4>
            {content.links.services.map((s, i) => <div key={i} style={{ fontSize: '0.85rem', marginBottom: 8, opacity: 0.7 }}>{s}</div>)}
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '3rem', paddingTop: '1.5rem', fontSize: '0.75rem', opacity: 0.5 }}>
          {content.disclaimer}
        </div>
      </div>
    </footer>
  );
}

export function StickyCTA({ navContent }) {
  const [stickyVisible, setStickyVisible] = useState(false);
  useEffect(() => {
    const handleScroll = () => setStickyVisible(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <div className={`sticky-cta ${stickyVisible ? 'visible' : ''}`}>
      <button className="btn btn--primary" onClick={() => document.getElementById('contact')?.scrollIntoView()}>{navContent.cta}</button>
    </div>
  );
}
