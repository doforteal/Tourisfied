import React from 'react'

export default function ProviderCard({ p, showCity }) {
  return (
    <article className="provider-card">
      <div className="provider-img">
        <img src={p.img} alt={p.name} loading="lazy" />
        <span className="badge">✓ Verified</span>
      </div>
      <div className="provider-body">
        {showCity && <p className="eyebrow">{p.city}</p>}
        <h3>{p.name}</h3>
        <p className="muted">{p.tagline}</p>
        <div className="links">
          <a href={p.website} target="_blank" rel="noreferrer">Website →</a>
          <a href={p.instagram} target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </div>
    </article>
  )
}
