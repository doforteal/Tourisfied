import React, { useState } from 'react'
import config from '../config'
import providers from '../data/providers'

export default function Admin() {
  const [ok, setOk] = useState(false)
  const [pass, setPass] = useState('')

  if (!ok) {
    return (
      <div className="admin">
        <h2>Tourisfied — Admin</h2>
        <p>Enter password to view providers</p>
        <input type="password" value={pass} onChange={e => setPass(e.target.value)} />
        <button className="btn" onClick={() => { if (pass === config.ADMIN_PASSWORD) setOk(true); else alert('Wrong password') }}>Enter</button>
      </div>
    )
  }

  return (
    <div className="admin">
      <h2>Admin Panel</h2>
      <p>Providers are stored in src/data/providers.js. To add providers permanently, edit that file and redeploy.</p>
      <ul>{providers.map((p, i) => <li key={i}>{p.name} — {p.city}</li>)}</ul>
    </div>
  )
}
