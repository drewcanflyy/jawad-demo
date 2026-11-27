import React from 'react';
import { MapPin, Phone, MessageCircle } from 'lucide-react';
import { WHATSAPP_RAW } from '../data/circuits';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--color-dark)',
      color: '#ffffff',
      paddingTop: '3.5rem',
      paddingBottom: '2.5rem'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '2.5rem',
          marginBottom: '2.5rem'
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
              <img
                src="/logo-jawad-atlas.jpg"
                alt="Jawad Atlas"
                style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }}
              />
              <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.1rem', letterSpacing: '0.03em' }}>
                JAWAD ATLAS
              </div>
            </div>
            <p style={{ color: '#8a9890', fontSize: '0.88rem', lineHeight: 1.6 }}>
              Guide de montagne, natif de Telouet. Treks dans le Haut Atlas depuis plus de 30 ans.
            </p>
          </div>

          {/* Circuits */}
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-terracotta-light)', marginBottom: '1rem' }}>
              Circuits
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <li><a href="#circuits" style={linkStyle}>Mont Toubkal (4 167 m)</a></li>
              <li><a href="#circuits" style={linkStyle}>Vallée d'Ounila & Telouet</a></li>
              <li><a href="#circuits" style={linkStyle}>Villages Berbères</a></li>
              <li><a href="#circuits" style={linkStyle}>Traversée du M'Goun</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-terracotta-light)', marginBottom: '1rem' }}>
              Contact
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <MapPin size={16} color="var(--color-terracotta-light)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <a
                  href="https://www.google.fr/maps/place//data=!4m2!3m1!1s0xdbad1cffdc76d17:0xa47425d22f9e4025?sa=X&ved=1t:8290&hl=fr-FR&ictx=111"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={linkStyle}
                >
                  Telouet 45252, Maroc
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Phone size={16} color="var(--color-terracotta-light)" style={{ flexShrink: 0 }} />
                <a href="tel:+212668741160" style={linkStyle}>+212 668-741160</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--color-whatsapp)">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <a
                  href={`https://wa.me/${WHATSAPP_RAW}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={linkStyle}
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-terracotta-light)', marginBottom: '1rem' }}>
              Réseaux
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                {/* Instagram SVG */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e1306c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                </svg>
                <a
                  href="https://instagram.com/jawadatlas"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={linkStyle}
                >
                  @JAWADATLAS
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                {/* Facebook SVG */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#1877f2">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <a
                  href="https://facebook.com/jawadatlas"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={linkStyle}
                >
                  @JAWADATLAS
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{
          borderTop: '1px solid var(--color-dark-border)',
          paddingTop: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          fontSize: '0.8rem',
          color: '#5e6e66'
        }}>
          <div>© {new Date().getFullYear()} Jawad Atlas Maroc</div>
          <div>Telouet, Haut Atlas</div>
        </div>
      </div>
    </footer>
  );
}

const linkStyle = {
  color: '#c5cfc9',
  textDecoration: 'none',
  transition: 'color 0.15s'
};
