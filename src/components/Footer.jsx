import React from 'react'
import { Link } from 'react-router-dom'
import cities from '../data/cities'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <div className="brand brand-light">Touris<span>fied</span></div>
          <p>Handpicked, family-run and verified local tour providers across Europe.</p>
        </div>
        <div>
          <h4>Destinations</h4>
          {cities.map(c => <Link key={c.name} to={'/city/' + c.name}>{c.name}</Link>)}
        </div>
        <div>
          <h4>Providers</h4>
          <a href="/#join">Join Tourisfied</a>
          <Link to="/admin">Admin</Link>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Tourisfied. All rights reserved.</div>
    </footer>
  )
}
