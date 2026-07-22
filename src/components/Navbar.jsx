import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav style={{ background: '#1E4035', padding: '1rem 2rem',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link to='/' style={{ color: 'white', fontWeight: 700, fontSize: '1.2rem',
        textDecoration: 'none' }}>Onisona</Link>
      <div style={{ display: "flex", gap: "1.5rem" }}>
        <Link to='/directory' style={{ color: 'white', textDecoration: 'none' }}>
          Find Artisans</Link>
        <Link to='/dashboard' style={{ color: 'white', textDecoration: 'none' }}>
          Dashboard</Link>
      </div>
    </nav>
  )
}