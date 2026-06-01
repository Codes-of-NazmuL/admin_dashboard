import React, { useEffect, useState, useRef } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LogIn, Menu, X, ChevronDown, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/* ── Custom Cursor ──────────────────────────────────────────────────────────── */
function PremiumCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    const onMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
    };
    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.12;
      pos.current.y += (target.current.y - pos.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = `${pos.current.x}px`;
        ringRef.current.style.top = `${pos.current.y}px`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    const onOver = (e) => {
      const el = e.target.closest('a, button, [data-magnetic]');
      setHovering(!!el);
    };
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className={`pub-cursor-dot  ${hovering ? 'hovering' : ''} ${clicking ? 'clicking' : ''}`} />
      <div ref={ringRef} className={`pub-cursor-ring ${hovering ? 'hovering' : ''} ${clicking ? 'clicking' : ''}`} />
    </>
  );
}

/* ── Nav Data ───────────────────────────────────────────────────────────────── */
const NAV_MENU = [
  { label: 'nav.home', to: '/' },
  {
    label: 'nav.about',
    links: [
      { to: '/about/glance', label: 'nav.atGlance' },
      { to: '/about/faculty', label: 'nav.faculty' },
      { to: '/about/officers', label: 'nav.admin' }
    ]
  },
  {
    label: 'nav.academics',
    links: [
      { to: '/academics/departments', label: 'nav.departments' }
    ]
  },
  { label: 'nav.contact', to: '/contact' }
];

/* ── Layout Component ───────────────────────────────────────────────────────── */
export default function PublicLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language.startsWith('bn') ? 'en' : 'bn';
    i18n.changeLanguage(newLang);
  };

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <div className="pub-root" style={{ position: 'relative' }}>
      <PremiumCursor />

      {/* ── DESKTOP NAV ── */}
      <nav className={`pub-nav ${scrolled || !isHomePage ? 'scrolled' : ''}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <div style={{
            width: '38px', height: '38px', borderRadius: '10px',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden', transition: 'background 0.3s',
            flexShrink: 0,
          }}>
            <img src="/images/tpi_logo.png" alt="TPI" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
          </div>
          <div>
            <div className="pub-nav-logo-text-main">Connect Campus</div>
            <div className="pub-nav-logo-text-sub">Tangail Polytechnic Institute</div>
          </div>
        </Link>

        {/* Desktop Links (Mega Menu) */}
        <div className="desktop-menu" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {NAV_MENU.map((menu, idx) => (
            <div key={idx} className="nav-item-group">
              {menu.to ? (
                <Link to={menu.to} className={`pub-nav-link ${isActive(menu.to) ? 'active' : ''}`}>
                  {t(menu.label)}
                </Link>
              ) : (
                <div className="nav-dropdown-trigger">
                  <span className="pub-nav-link" style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                    {t(menu.label)} <ChevronDown size={14} className="dropdown-icon" />
                  </span>
                  <div className="nav-dropdown-menu">
                    {menu.links.map(link => (
                      <Link key={link.to} to={link.to} className="nav-dropdown-item">
                        {t(link.label)}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop CTA & Mobile Hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button 
            className="desktop-cta"
            onClick={toggleLanguage}
            style={{
              background: 'transparent', border: 'none', 
              color: scrolled || !isHomePage ? 'var(--p-text)' : '#ffffff',
              display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer',
              fontWeight: 600, fontSize: '0.9375rem', padding: 0, opacity: 0.9, transition: 'opacity 0.2s'
            }}
            onMouseOver={e => e.currentTarget.style.opacity = '1'}
            onMouseOut={e => e.currentTarget.style.opacity = '0.9'}
          >
            <Globe size={18} /> <span>{t('nav.language')}</span>
          </button>
          
          <button className="pub-nav-cta desktop-cta" onClick={() => navigate('/login')}>
            <LogIn size={15} /> {t('nav.login')}
          </button>
          
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* ── MOBILE MENU OVERLAY ── */}
      <div className={`mobile-menu-overlay ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img src="/images/tpi_logo.png" alt="TPI" style={{ width: '32px' }} />
            <span style={{ fontWeight: 600, fontSize: '1.125rem' }}>Menu</span>
          </div>
          <button className="close-btn" onClick={() => setMobileMenuOpen(false)}>
            <X size={28} />
          </button>
        </div>
        <div className="mobile-menu-content">
          {NAV_MENU.map((menu, idx) => (
            <div key={idx} className="mobile-accordion-item">
              {menu.to ? (
                <Link to={menu.to} className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                  {t(menu.label)}
                </Link>
              ) : (
                <>
                  <div 
                    className="mobile-accordion-header"
                    onClick={() => setActiveAccordion(activeAccordion === idx ? null : idx)}
                  >
                    {t(menu.label)}
                    <ChevronDown size={18} style={{ transform: activeAccordion === idx ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }} />
                  </div>
                  <div className={`mobile-accordion-body ${activeAccordion === idx ? 'open' : ''}`}>
                    {menu.links.map(link => (
                      <Link key={link.to} to={link.to} className="mobile-sub-link" onClick={() => setMobileMenuOpen(false)}>
                        {t(link.label)}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
          <button className="mobile-cta-btn" onClick={() => { setMobileMenuOpen(false); navigate('/login'); }}>
            <LogIn size={18} /> {t('nav.login')}
          </button>
        </div>
      </div>

      {/* ── MAIN ── */}
      <main>
        <Outlet />
      </main>

      {/* ── FOOTER ── */}
      <footer className="pub-footer">
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '5rem clamp(1.5rem,5vw,4rem) 2.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
            {/* Brand */}
            <div style={{ gridColumn: '1 / -1', '@media (minWidth: 768px)': { gridColumn: 'span 2' }}}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src="/images/tpi_logo.png" alt="TPI" style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
                </div>
                <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '0.9375rem', fontWeight: 700, color: 'var(--p-text)', letterSpacing: '-0.01em' }}>Connect Campus</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--p-muted)', lineHeight: 1.7, maxWidth: '30ch' }}>
                {t('footer.desc')}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <p style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--p-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>{t('footer.links')}</p>
              {[{ to: '/', label: 'nav.home' }, { to: '/about/history', label: 'nav.about' }, { to: '/academics/departments', label: 'nav.departments' }, { to: '/login', label: 'nav.login' }].map(l => (
                <Link key={l.to} to={l.to} className="pub-footer-link" style={{ marginBottom: '0.75rem' }}>{t(l.label)}</Link>
              ))}
            </div>

            {/* Departments */}
            <div>
              <p style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--p-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>{t('nav.departments')}</p>
              {['Computer', 'Electrical', 'Civil', 'Mechanical', 'Electronics', 'Telecommunication', 'Construction'].map(d => (
                <div key={d} style={{ fontSize: '0.875rem', color: 'var(--p-muted)', marginBottom: '0.625rem' }}>{d}</div>
              ))}
            </div>

            {/* Contact */}
            <div>
              <p style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--p-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>{t('footer.contact')}</p>
              {[
                t('footer.address'),
                '+880 29977 14014',
                'tangpoly1991@gmail.com',
              ].map(c => (
                <div key={c} style={{ fontSize: '0.875rem', color: 'var(--p-muted)', marginBottom: '0.625rem' }}>{c}</div>
              ))}
            </div>
          </div>

          <div className="pub-divider" />
          <div style={{ paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--p-muted)' }}>
              {t('footer.rights', { year: new Date().getFullYear() })}
            </span>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <a href="https://tangail.polytech.gov.bd" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.8125rem', color: 'var(--p-muted)', textDecoration: 'none', transition: 'color 0.3s' }}
                onMouseOver={e => e.currentTarget.style.color = 'var(--p-text-2)'}
                onMouseOut={e => e.currentTarget.style.color = 'var(--p-muted)'}>{t('nav.official')}</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ── STYLES ── */}
      <style>{`
        .desktop-menu { display: none; }
        .mobile-menu-btn { display: block; background: none; border: none; color: var(--p-text); cursor: pointer; padding: 8px; }
        .desktop-cta { display: none; }
        
        @media (min-width: 1024px) {
          .desktop-menu { display: flex; }
          .mobile-menu-btn { display: none; }
          .desktop-cta { display: flex; }
        }

        /* Dropdown Styles */
        .nav-item-group { position: relative; height: 100%; display: flex; alignItems: center; }
        .nav-dropdown-trigger { position: relative; height: 100%; display: flex; align-items: center; }
        .dropdown-icon { transition: transform 0.3s; }
        .nav-dropdown-trigger:hover .dropdown-icon { transform: rotate(180deg); }
        
        .nav-dropdown-menu {
          position: absolute; top: 100%; left: 50%; transform: translateX(-50%) translateY(10px);
          background: #ffffff; border: 1px solid var(--p-border);
          border-radius: 12px; padding: 0.5rem; min-width: 220px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.08);
          opacity: 0; visibility: hidden; transition: all 0.2s ease;
          display: flex; flex-direction: column;
        }
        .nav-dropdown-trigger:hover .nav-dropdown-menu {
          opacity: 1; visibility: visible; transform: translateX(-50%) translateY(0);
        }
        .nav-dropdown-item {
          padding: 0.75rem 1rem; color: var(--p-text-2); text-decoration: none;
          font-size: 0.9375rem; border-radius: 8px; transition: background 0.2s, color 0.2s;
        }
        .nav-dropdown-item:hover {
          background: var(--p-surface-2); color: var(--p-accent);
        }

        /* Mobile Menu */
        .mobile-menu-overlay {
          position: fixed; inset: 0; background: #ffffff; z-index: 9999;
          transform: translateX(100%); transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex; flex-direction: column; overflow-y: auto;
        }
        .mobile-menu-overlay.open { transform: translateX(0); }
        .mobile-menu-header {
          display: flex; justify-content: space-between; align-items: center;
          padding: 1.5rem 2rem; border-bottom: 1px solid var(--p-border);
        }
        .close-btn { background: none; border: none; cursor: pointer; color: var(--p-text); padding: 8px; }
        .mobile-menu-content { padding: 2rem; display: flex; flex-direction: column; gap: 1rem; }
        
        .mobile-nav-link, .mobile-accordion-header {
          display: flex; justify-content: space-between; align-items: center;
          padding: 1rem 0; font-size: 1.25rem; font-weight: 600; color: var(--p-text);
          text-decoration: none; border-bottom: 1px solid var(--p-border); cursor: pointer;
        }
        .mobile-accordion-body {
          display: flex; flex-direction: column; max-height: 0; overflow: hidden;
          transition: max-height 0.4s ease;
        }
        .mobile-accordion-body.open { max-height: 400px; }
        .mobile-sub-link {
          padding: 0.75rem 1rem; font-size: 1rem; color: var(--p-muted); text-decoration: none;
          border-left: 2px solid var(--p-border); margin-left: 0.5rem; margin-top: 0.5rem;
        }
        .mobile-sub-link:hover { color: var(--p-accent); border-color: var(--p-accent); }
        
        .mobile-cta-btn {
          margin-top: 2rem; padding: 1rem; display: flex; align-items: center; justify-content: center; gap: 8px;
          background: var(--p-accent); color: #fff; border: none; border-radius: 8px;
          font-size: 1.125rem; font-weight: 600;
        }
      `}</style>
    </div>
  );
}
