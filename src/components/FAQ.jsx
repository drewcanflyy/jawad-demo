import React, { useState } from 'react';
import { FAQS_DATA } from '../data/circuits';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="section-padding" style={{
      backgroundColor: 'var(--color-sand)',
      borderTop: '1px solid var(--color-border)'
    }}>
      <div className="container" style={{ maxWidth: '760px' }}>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: 'var(--color-dark)', marginBottom: '0.4rem' }}>
          Questions fréquentes
        </h2>
        <p style={{ color: 'var(--color-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
          L'essentiel avant de partir.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {FAQS_DATA.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="card-glass"
                style={{ backgroundColor: '#fff', padding: '1rem 1.25rem', cursor: 'pointer' }}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}>
                  <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--color-dark)' }}>
                    {item.q}
                  </span>
                  {isOpen ? <ChevronUp size={17} color="var(--color-terracotta)" /> : <ChevronDown size={17} />}
                </div>

                {isOpen && (
                  <div style={{
                    marginTop: '0.75rem',
                    paddingTop: '0.75rem',
                    borderTop: '1px solid var(--color-border)',
                    color: 'var(--color-muted)',
                    fontSize: '0.9rem',
                    lineHeight: 1.6
                  }}>
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
