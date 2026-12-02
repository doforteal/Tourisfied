import React, { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import providers from '../data/providers'
import cities from '../data/cities'
import ProviderCard from './ProviderCard'

const perks = [
  { icon: '✓', title: 'Verified locals', text: 'Every provider is checked in person before it appears on Tourisfied.' },
  { icon: '♥', title: 'Family-run', text: 'Small teams, honest prices and stories you will not find in a brochure.' },
  { icon: '★', title: 'Built for US travellers', text: 'English-speaking hosts, clear pricing and easy booking from the USA.' }
]

export default function Homepage() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')

  const matches = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s) return []
    const c = cities.filter(x => x.name.toLowerCase().includes(s)).map(x => ({ label: x.name, sub: x.country, to: '/city/' + x.name }))
    const p = providers.filter(x => x.name.toLowerCase().includes(s)).map(x => ({ label: x.name, sub: x.city, to: '/city/' + x.city.split(' ')[0] }))
    return [...c, ...p].slice(0, 5)
  }, [q])

  const submit = e => {
    e.preventDefault()
    if (matches[0]) navigate(matches[0].to)
  }

  return (
    <>
      <header className="hero">
        <div className="hero-overlay" />
        <div className="hero-inner">
          <p className="eyebrow eyebrow-light">Trusted local tours · Europe</p>
          <h1>Discover Europe’s most trusted local tour providers</h1>
          <p className="hero-sub">Handpicked, family-run and verified — designed for travellers from the USA.</p>
          <form className="search" onSubmit={submit} autoComplete="off">
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="Search a city or provider…"
              aria-label="Search city or provider"
            />
            <button className="btn" type="submit">Search</button>
            {q && (
              <ul className="suggest">
                {matches.length === 0 && <li className="suggest-empty">No results — try Naples, Rome, Barcelona or Santorini</li>}
                {matches.map(m => (
                  <li key={m.label}><Link to={m.to}><strong>{m.label}</strong><span>{m.sub}</span></Link></li>
                ))}
              </ul>
            )}
          </form>
        </div>
      </header>

      <section className="section" id="destinations">
        <div className="section-head">
          <p className="eyebrow">Destinations</p>
          <h2>Where do you want to go?</h2>
        </div>
        <div className="cities">
          {cities.map(c => (
            <Link key={c.name} to={'/city/' + c.name} className="city-card">
              <img src={'/assets/' + c.name.toLowerCase() + '.jpg'} alt={c.name} loading="lazy" />
              <div className="city-shade" />
              <div className="city-info">
                <span className="city-country">{c.country}</span>
                <h3>{c.name}</h3>
                <p>{c.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section-alt" id="why">
        <div className="section-head">
          <p className="eyebrow">Why Tourisfied</p>
          <h2>Travel with people you can trust</h2>
        </div>
        <div className="perks">
          {perks.map(p => (
            <div key={p.title} className="perk">
              <div className="perk-icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="featured">
        <div className="section-head">
          <p className="eyebrow">Featured</p>
          <h2>Providers travellers love</h2>
        </div>
        <div className="provider-grid">
          {providers.slice(0, 3).map(p => <ProviderCard key={p.name} p={p} showCity />)}
        </div>
      </section>

      <section className="cta" id="join">
        <h2>Run a local tour business?</h2>
        <p>Join Tourisfied and reach travellers who are looking for authentic, trusted experiences.</p>
        <a className="btn btn-light" href="mailto:info@tourisfied.com?subject=Join%20Tourisfied">Apply to join</a>
      </section>
    </>
  )
}
