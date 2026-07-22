import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
      <h1 style={{ fontSize: '3rem', color: '#1E4035' }}>
        Find Skilled Artisans in Lagos</h1>
      <p style={{ fontSize: '1.2rem', color: '#666', margin: '1rem 0 2rem' }}>
        Verified tradespeople. Real reviews. Trusted work.</p>
      <Link to='/directory'>
        <button style={{ background: '#1E4035', color: 'white',
          padding: '1rem 2rem', borderRadius: 8, border: 'none',
          fontSize: '1rem', cursor: 'pointer' }}>
          Browse Artisans
        </button>
      </Link>
    </div>
  )
}