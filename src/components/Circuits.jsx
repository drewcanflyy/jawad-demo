import React, { useState } from 'react';
import { CIRCUITS_DATA, WHATSAPP_RAW } from '../data/circuits';
import { Clock, Mountain, ChevronDown, ChevronUp, CheckCircle } from 'lucide-react';

export default function Circuits() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  const filteredCircuits = activeFilter === 'all'
    ? CIRCUITS_DATA
    : CIRCUITS_DATA.filter(c => c.category === activeFilter);

  return (
    <section id="circuits" className="section-padding" style={{ backgroundColor: 'var(--color-sand)' }}>
      <div className="container">
        {/* Heading */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', marginBottom: '0.5rem', color: 'var(--color-dark)' }}>
            Nos circuits
          </h2>
          <p style={{ color: 'var(--color-muted)', fontSize: '0.95rem', maxWidth: '550px' }}>
            Chaque itinéraire s'adapte à votre rythme et à votre groupe. Pas de départ groupé imposé.
          </p>

          {/* Filters */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '1.5rem' }}>
            {[
              { id: 'all', label: 'Tous' },
              { id: 'sommet', label: 'Sommets' },
              { id: 'culture', label: 'Culture' },
              { id: 'immersion', label: 'Immersion' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                style={{
                  padding: '0.45rem 1rem',
                  borderRadius: '8px',
                  border: '1px solid',
                  borderColor: activeFilter === tab.id ? 'var(--color-terracotta)' : 'var(--color-border)',
                  backgroundColor: activeFilter === tab.id ? 'var(--color-terracotta)' : '#fff',
                  color: activeFilter === tab.id ? '#fff' : 'var(--color-dark)',
                  fontWeight: 500,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem'
        }}>
          {filteredCircuits.map(circuit => {
            const isExpanded = expandedId === circuit.id;
            return (
              <div
                key={circuit.id}
                className="card-glass"
                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              >
                {/* Image */}
                <div style={{ position: 'relative', height: '210px', overflow: 'hidden' }}>
                  <img
                    src={circuit.image}
                    alt={circuit.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '0.75rem',
                    left: '0.75rem'
                  }}>
                    <span className={`badge ${circuit.difficultyColor}`} style={{ fontSize: '0.72rem' }}>
                      {circuit.difficulty}
                    </span>
                  </div>
                  <div style={{
                    position: 'absolute',
                    bottom: '0.75rem',
                    right: '0.75rem',
                    backgroundColor: 'rgba(18,24,21,0.8)',
                    color: '#fff',
                    padding: '0.3rem 0.7rem',
                    borderRadius: '6px',
                    fontSize: '0.78rem',
                    fontWeight: 600
                  }}>
                    {circuit.priceIndicative}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.82rem', color: 'var(--color-muted)', marginBottom: '0.6rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Clock size={14} /> {circuit.duration}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Mountain size={14} /> {circuit.altitude}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.4rem', lineHeight: 1.3, color: 'var(--color-dark)' }}>
                    {circuit.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--color-muted)', marginBottom: '1rem', lineHeight: 1.5 }}>
                    {circuit.subtitle}
                  </p>

                  {/* Highlights */}
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.3rem', marginBottom: '1rem', flex: 1 }}>
                    {circuit.highlights.map((h, i) => (
                      <li key={i} style={{ fontSize: '0.84rem', display: 'flex', alignItems: 'flex-start', gap: '0.4rem' }}>
                        <CheckCircle size={14} color="var(--color-terracotta)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Accordion */}
                  <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '0.75rem', marginBottom: '1rem' }}>
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : circuit.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: 'var(--color-dark)',
                        cursor: 'pointer',
                        padding: '0.2rem 0'
                      }}
                    >
                      Programme jour par jour
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>

                    {isExpanded && (
                      <div style={{ marginTop: '0.6rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', backgroundColor: 'var(--color-sand)', padding: '0.75rem', borderRadius: '8px' }}>
                        {circuit.itinerary.map((it, idx) => (
                          <div key={idx} style={{ fontSize: '0.82rem' }}>
                            <div style={{ fontWeight: 700, color: 'var(--color-terracotta-dark)', marginBottom: '0.15rem' }}>
                              {it.day} — {it.title}
                            </div>
                            <div style={{ color: 'var(--color-muted)', lineHeight: 1.4 }}>{it.desc}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* WhatsApp CTA */}
                  <a
                    href={`https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent(circuit.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      padding: '0.7rem',
                      backgroundColor: '#25d366',
                      color: '#fff',
                      borderRadius: '10px',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      textDecoration: 'none',
                      transition: 'background-color 0.2s'
                    }}
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Demander un devis
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
