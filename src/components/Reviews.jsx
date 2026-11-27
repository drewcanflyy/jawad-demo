import React from 'react';
import { TESTIMONIALS_DATA } from '../data/circuits';
import { Star } from 'lucide-react';

export default function Reviews() {
  return (
    <section id="avis" className="section-padding" style={{ backgroundColor: 'var(--color-cream)', borderTop: '1px solid var(--color-border)' }}>
      <div className="container">
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: 'var(--color-dark)', marginBottom: '0.5rem' }}>
            Avis de randonneurs
          </h2>
          <p style={{ color: 'var(--color-muted)', fontSize: '0.95rem' }}>
            Ce qu'ils disent après avoir marché avec Jawad.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          {TESTIMONIALS_DATA.map((t, idx) => (
            <div key={idx} className="card-glass" style={{
              padding: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
              backgroundColor: '#ffffff'
            }}>
              <div style={{ display: 'flex', gap: '0.15rem', marginBottom: '1rem' }}>
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={15} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>

              <p style={{
                fontSize: '0.92rem',
                lineHeight: 1.6,
                color: '#374040',
                marginBottom: '1.25rem',
                flex: 1
              }}>
                « {t.text} »
              </p>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.7rem',
                borderTop: '1px solid var(--color-border)',
                paddingTop: '0.85rem'
              }}>
                <img
                  src={t.avatar}
                  alt={t.name}
                  style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-dark)' }}>{t.name}</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--color-muted)' }}>{t.origin} · {t.trek}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
