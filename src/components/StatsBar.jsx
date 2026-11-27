import React from 'react';

export default function StatsBar() {
  return (
    <section style={{
      backgroundColor: 'var(--color-cream)',
      borderBottom: '1px solid var(--color-border)',
      padding: '1.5rem 0'
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '1.75rem',
          fontSize: '0.88rem',
          color: 'var(--color-muted)',
          textAlign: 'center'
        }}>
          <span>🏔️ Toubkal · 4 167 m</span>
          <span style={{ color: 'var(--color-border)' }}>|</span>
          <span>📍 Basé à Telouet</span>
          <span style={{ color: 'var(--color-border)' }}>|</span>
          <span>🧭 30 ans de terrain</span>
          <span style={{ color: 'var(--color-border)' }}>|</span>
          <span>🤝 Sans intermédiaire</span>
        </div>
      </div>
    </section>
  );
}
