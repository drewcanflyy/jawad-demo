import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { WHATSAPP_RAW } from '../data/circuits';

export default function AboutJawad() {
  return (
    <section id="jawad" className="section-padding" style={{ backgroundColor: 'var(--color-sand)', borderTop: '1px solid var(--color-border)' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3rem',
          alignItems: 'center'
        }}>
          {/* Photo */}
          <div>
            <div style={{
              borderRadius: '1.25rem',
              overflow: 'hidden',
              position: 'relative'
            }}>
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/1/1e/T%C3%A9louet.JPG"
                alt="Jawad dans le Haut Atlas à Telouet"
                style={{ width: '100%', height: '440px', objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '1.5rem',
                background: 'linear-gradient(to top, rgba(18,24,21,0.9), transparent)',
                color: '#fff'
              }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', fontWeight: 700 }}>Jawad</div>
                <div style={{ fontSize: '0.82rem', color: '#d4bfae' }}>Natif de Telouet · Guide diplômé</div>
              </div>
            </div>
          </div>

          {/* Story */}
          <div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', marginBottom: '1rem', color: 'var(--color-dark)', lineHeight: 1.25 }}>
              Qui est Jawad ?
            </h2>
            <p style={{ color: 'var(--color-muted)', fontSize: '1rem', lineHeight: 1.65, marginBottom: '1rem' }}>
              Je suis né à Telouet, au pied de la Kasbah du Glaoui. J'ai grandi dans ces montagnes. Depuis 30 ans, je guide des randonneurs de partout dans le monde sur les sentiers du Haut Atlas.
            </p>
            <p style={{ color: 'var(--color-muted)', fontSize: '1rem', lineHeight: 1.65, marginBottom: '1.75rem' }}>
              Pour moi, guider c'est partager ma région telle qu'elle est : le thé préparé sur la braise, le pain du four communal, les nuits étoilées en altitude. Pas de formule packagée — chaque trek s'adapte à vous.
            </p>

            {/* Key points — simple, not AI-sounding */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '2rem' }}>
              {[
                "Équipe locale de Telouet (muletiers, cuisinier)",
                "Rythme adapté, pas de course",
                "Repas frais cuisinés chaque jour sur le sentier",
                "Matériel de sécurité et pharmacie de montagne"
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.92rem' }}>
                  <CheckCircle2 size={17} color="var(--color-terracotta)" style={{ flexShrink: 0 }} />
                  <span style={{ color: 'var(--color-dark)' }}>{item}</span>
                </div>
              ))}
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent("Bonjour Jawad, j'aimerais discuter d'un trek.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ fontSize: '0.92rem' }}
            >
              Discuter avec Jawad
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
