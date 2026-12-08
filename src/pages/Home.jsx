
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <div style={{ background: 'linear-gradient(135deg, #1E4035 0%, #2E6B52 100%)',
        padding: '5rem 2rem', textAlign: 'center', color: 'white' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 800 }}>
          Find Skilled Artisans in Lagos</h1>
        <p style={{ fontSize: '1.25rem', opacity: 0.9, marginBottom: '2.5rem' }}>
          Verified tradespeople. Real reviews. Trusted work.</p>
        <Link to='/directory'>
          <button style={{ background: 'white', color: '#1E4035',
            padding: '1rem 2.5rem', borderRadius: 50, border: 'none',
            fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>
            Browse Artisans →
          </button>
        </Link>
      </div>

      <div style={{ maxWidth: 1000, margin: '4rem auto', padding: '0 2rem' }}>
        <h2 style={{ textAlign: 'center', color: '#1E4035',
          marginBottom: '3rem' }}>Why Choose Onisona?</h2>
        <div style={{ display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem' }}>
          {[
            { icon: '✓', title: 'Verified Artisans',
              desc: 'Every artisan is verified before listing' },
            { icon: '⭐', title: 'Real Reviews',
              desc: 'Honest reviews from real customers' },
            { icon: '📍', title: 'Lagos Based',
              desc: 'Local artisans across all Lagos areas' }
          ].map(item => (
            <div key={item.title} style={{ textAlign: 'center',
              padding: '2rem', background: 'white',
              borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                {item.icon}</div>
              <h3 style={{ color: '#1E4035', marginBottom: '0.5rem' }}>
                {item.title}</h3>
              <p style={{ color: '#666' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
   )
}