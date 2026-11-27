import React, { useState } from 'react';
import { WHATSAPP_RAW } from '../data/circuits';

export default function TrekCalculator() {
  const [circuit, setCircuit] = useState('toubkal');
  const [groupSize, setGroupSize] = useState('2-3');
  const [season, setSeason] = useState('Printemps (Mars - Mai)');
  const [comfort, setComfort] = useState('Refuge & Gîte');

  const basePrices = {
    toubkal: { '1': 2400, '2-3': 1600, '4-6': 1350, '7+': 1150 },
    ounila: { '1': 1300, '2-3': 850, '4-6': 700, '7+': 600 },
    villages: { '1': 4200, '2-3': 2900, '4-6': 2400, '7+': 2000 },
    mgoun: { '1': 6500, '2-3': 4600, '4-6': 3900, '7+': 3400 }
  };

  const circuitNames = {
    toubkal: "Mont Toubkal (2-3 jours)",
    ounila: "Ounila & Telouet (1-2 jours)",
    villages: "Villages Berbères (4-5 jours)",
    mgoun: "Traversée M'Goun (6 jours)"
  };

  const price = basePrices[circuit][groupSize];

  const msg = `Bonjour Jawad, j'utilise le calculateur du site :
- Circuit : ${circuitNames[circuit]}
- Groupe : ${groupSize} personne(s)
- Période : ${season}
- Hébergement : ${comfort}
Pouvez-vous confirmer le prix et les disponibilités ?`;

  return (
    <section id="calculateur" className="section-padding" style={{
      backgroundColor: 'var(--color-cream)',
      borderTop: '1px solid var(--color-border)',
      borderBottom: '1px solid var(--color-border)'
    }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: 'var(--color-dark)', marginBottom: '0.4rem' }}>
          Estimez votre trek
        </h2>
        <p style={{ color: 'var(--color-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
          Choisissez vos options, puis envoyez le tout à Jawad en un clic.
        </p>

        <div className="card-glass" style={{ padding: '2rem', backgroundColor: '#fff' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
            <div>
              <label style={labelStyle}>Circuit</label>
              <select value={circuit} onChange={e => setCircuit(e.target.value)} style={selectStyle}>
                <option value="toubkal">Toubkal (4 167 m) — 2-3 jours</option>
                <option value="ounila">Ounila & Telouet — 1-2 jours</option>
                <option value="villages">Villages Berbères — 4-5 jours</option>
                <option value="mgoun">M'Goun (4 068 m) — 6 jours</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Personnes</label>
              <select value={groupSize} onChange={e => setGroupSize(e.target.value)} style={selectStyle}>
                <option value="1">Seul</option>
                <option value="2-3">2–3 personnes</option>
                <option value="4-6">4–6 personnes</option>
                <option value="7+">7+ personnes</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Période</label>
              <select value={season} onChange={e => setSeason(e.target.value)} style={selectStyle}>
                <option>Printemps (Mars - Mai)</option>
                <option>Été (Juin - Août)</option>
                <option>Automne (Sept - Nov)</option>
                <option>Hiver (Déc - Fév)</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Hébergement</label>
              <select value={comfort} onChange={e => setComfort(e.target.value)} style={selectStyle}>
                <option>Refuge & Gîte</option>
                <option>Riad de charme</option>
                <option>Bivouac</option>
              </select>
            </div>
          </div>

          {/* Result */}
          <div style={{
            backgroundColor: 'var(--color-terracotta-soft)',
            border: '1px solid rgba(194,94,46,0.2)',
            borderRadius: '12px',
            padding: '1.25rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem'
          }}>
            <div>
              <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-terracotta-dark)', fontWeight: 600 }}>
                Estimation
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem', marginTop: '0.1rem' }}>
                <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-dark)', fontFamily: 'var(--font-serif)' }}>
                  ~{price} DH
                </span>
                <span style={{ color: 'var(--color-muted)', fontSize: '0.88rem' }}>/ personne</span>
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--color-muted)', marginTop: '0.15rem' }}>
                Guide, repas, logement, transferts inclus
              </div>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent(msg)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.4rem',
                backgroundColor: '#25d366',
                color: '#fff',
                borderRadius: '10px',
                fontSize: '0.9rem',
                fontWeight: 600,
                textDecoration: 'none',
                whiteSpace: 'nowrap'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Envoyer à Jawad
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: '0.82rem',
  fontWeight: 600,
  color: 'var(--color-dark)',
  marginBottom: '0.35rem'
};

const selectStyle = {
  width: '100%',
  padding: '0.65rem 0.85rem',
  borderRadius: '8px',
  border: '1px solid var(--color-border)',
  backgroundColor: 'var(--color-sand)',
  fontSize: '0.88rem',
  color: 'var(--color-dark)',
  fontWeight: 500,
  outline: 'none',
  cursor: 'pointer'
};
