import React from 'react'
import { Link, useParams } from 'react-router-dom'
import providers from '../data/providers'
import cities from '../data/cities'
import ProviderCard from './ProviderCard'

export default function CityPage() {
  const { city } = useParams()
  const info = cities.find(c => c.name.toLowerCase() === city.toLowerCase())
  const name = info ? info.name : city
  const list = providers.filter(p => p.city.toLowerCase().includes(city.toLowerCase()))

  return (
    <>
      <header className="page-hero" style={{ backgroundImage: `url(/assets/${name.toLowerCase()}.jpg)` }}>
        <div className="hero-overlay" />
        <div className="hero-inner">
          <Link to="/" className="back">← All destinations</Link>
          <h1>{name}</h1>
          {info && <p className="hero-sub">{info.blurb}</p>}
        </div>
      </header>
      <section className="section">
        <div className="section-head">
          <p className="eyebrow">{list.length} provider{list.length === 1 ? '' : 's'}</p>
          <h2>Verified tour providers in {name}</h2>
        </div>
        <div className="provider-grid">
          {list.map(p => <ProviderCard key={p.name} p={p} />)}
        </div>
        {list.length === 0 && (
          <p className="empty">We’re still vetting providers in {name}. <a href="/#join">Are you one?</a></p>
        )}
      </section>
    </>
  )
}
