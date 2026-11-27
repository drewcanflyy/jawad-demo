import React, { useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { WHATSAPP_RAW } from '../data/circuits';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backgroundColor: 'rgba(251, 248, 243, 0.94)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--color-border)',
      transition: 'all 0.3s ease'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '72px'
      }}>
        {/* Brand — real logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', textDecoration: 'none', color: 'inherit' }}>
          <img
            src="/logo-jawad-atlas.jpg"
            alt="Jawad Atlas"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '10px',
              objectFit: 'cover'
            }}
          />
          <div style={{ lineHeight: 1.2 }}>
            <div style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: '1.1rem',
              letterSpacing: '0.03em',
              color: 'var(--color-dark)'
            }}>
              JAWAD ATLAS
            </div>
            <div style={{
              fontSize: '0.7rem',
              color: 'var(--color-muted)',
              fontWeight: 500,
              letterSpacing: '0.04em'
            }}>
              Guide de Montagne · Telouet
            </div>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav style={{ display: 'none', alignItems: 'center', gap: '1.75rem' }} className="desktop-nav">
          <a href="#circuits" style={navLinkStyle}>Circuits</a>
          <a href="#calculateur" style={navLinkStyle}>Devis</a>
          <a href="#jawad" style={navLinkStyle}>Jawad</a>
          <a href="#avis" style={navLinkStyle}>Avis</a>
          <a href="#faq" style={navLinkStyle}>FAQ</a>
        </nav>

        {/* WhatsApp CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <a
            href={`https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent("Bonjour Jawad, je visite votre site. J'aimerais organiser un trek.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="header-wa-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.55rem 1.15rem',
              backgroundColor: '#25d366',
              color: '#fff',
              borderRadius: '10px',
              fontSize: '0.85rem',
              fontWeight: 600,
              textDecoration: 'none',
              transition: 'background-color 0.2s ease',
              border: 'none'
            }}
          >
            {/* WhatsApp icon — real SVG */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            <span className="btn-label-desktop">WhatsApp</span>
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'none',
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              padding: '0.45rem',
              cursor: 'pointer',
              display: 'none',
              color: 'var(--color-dark)'
            }}
            className="mobile-toggle"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div style={{
          backgroundColor: 'var(--color-sand)',
          borderBottom: '1px solid var(--color-border)',
          padding: '1.25rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <a href="#circuits" onClick={() => setMobileMenuOpen(false)} style={mobileNavLinkStyle}>Circuits & Treks</a>
          <a href="#calculateur" onClick={() => setMobileMenuOpen(false)} style={mobileNavLinkStyle}>Devis Gratuit</a>
          <a href="#jawad" onClick={() => setMobileMenuOpen(false)} style={mobileNavLinkStyle}>Qui est Jawad ?</a>
          <a href="#avis" onClick={() => setMobileMenuOpen(false)} style={mobileNavLinkStyle}>Avis</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)} style={mobileNavLinkStyle}>FAQ</a>
          <div style={{ paddingTop: '0.5rem', borderTop: '1px solid var(--color-border)' }}>
            <a href="tel:+212668741160" style={{ color: 'var(--color-terracotta)', fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.92rem' }}>
              <Phone size={15} /> +212 668-741160
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 900px) {
          .desktop-nav { display: flex !important; }
        }
        @media (max-width: 899px) {
          .mobile-toggle { display: block !important; }
        }
        @media (max-width: 480px) {
          .btn-label-desktop { display: none; }
        }
      `}</style>
    </header>
  );
}

const navLinkStyle = {
  textDecoration: 'none',
  color: 'var(--color-dark)',
  fontWeight: 500,
  fontSize: '0.9rem',
  transition: 'color 0.2s'
};

const mobileNavLinkStyle = {
  textDecoration: 'none',
  color: 'var(--color-dark)',
  fontWeight: 600,
  fontSize: '1rem',
  padding: '0.25rem 0'
};
