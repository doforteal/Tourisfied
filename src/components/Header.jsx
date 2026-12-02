import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className={'nav' + (solid ? ' nav-solid' : '')}>
      <Link to="/" className="brand">Touris<span>fied</span></Link>
      <div className="nav-links">
        <a href="/#destinations">Destinations</a>
        <a href="/#featured">Providers</a>
        <a href="/#why">Why Tourisfied</a>
        <a href="/#join" className="btn btn-small">Join as provider</a>
      </div>
    </nav>
  )
}
