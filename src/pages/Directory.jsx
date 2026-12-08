export default function ArtisanCard({ artisan, onClick }) {
  return (
    <div onClick={onClick}
      style={{ background: 'white', borderRadius: 12,
        boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        overflow: 'hidden', cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s' }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)'
      }}>
      <div style={{ background: '#1E4035', padding: '1.5rem',
        display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ background: 'rgba(255,255,255,0.2)',
          borderRadius: '50%', width: 50, height: 50,
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ color: 'white', fontWeight: 700, fontSize: '1.2rem' }}>
            {artisan.full_name.slice(0,2).toUpperCase()}
          </span>
        </div>
        <div>
          <h3 style={{ color: 'white', margin: 0 }}>{artisan.full_name}</h3>
          <p style={{ color: '#a8d5c2', margin: 0, fontSize: '0.9rem' }}>
            {artisan.trade}</p>
        </div>
      </div>
      <div style={{ padding: '1.25rem' }}>
        <p style={{ color: '#666', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
          📍 {artisan.location}</p>
        <p style={{ color: '#333', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
          {artisan.bio?.slice(0, 80)}...</p>
        <div style={{ display: 'flex', justifyContent: 'space-between',
          alignItems: 'center' }}>
          <span style={{ color: '#f59e0b', fontWeight: 700 }}>
            ⭐ {artisan.avg_rating}
            <span style={{ color: '#999', fontWeight: 400, fontSize: '0.85rem' }}>
              ({artisan.total_reviews} reviews)</span>
          </span>
          {artisan.is_verified && (
            <span style={{ background: '#d1fae5', color: '#065f46',
              padding: '0.2rem 0.6rem', borderRadius: 20, fontSize: '0.8rem',
              fontWeight: 600 }}>✓ Verified</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ArtisanCard({ artisan, onClick }) {
  return (
    <div onClick={onClick}
      style={{ background: 'white', borderRadius: 12,
        boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        overflow: 'hidden', cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s' }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)'
      }}>
      <div style={{ background: '#1E4035', padding: '1.5rem',
        display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ background: 'rgba(255,255,255,0.2)',
          borderRadius: '50%', width: 50, height: 50,
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ color: 'white', fontWeight: 700, fontSize: '1.2rem' }}>
            {artisan.full_name.slice(0,2).toUpperCase()}
          </span>
        </div>
        <div>
          <h3 style={{ color: 'white', margin: 0 }}>{artisan.full_name}</h3>
          <p style={{ color: '#a8d5c2', margin: 0, fontSize: '0.9rem' }}>
            {artisan.trade}</p>
        </div>
      </div>
      <div style={{ padding: '1.25rem' }}>
        <p style={{ color: '#666', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
          📍 {artisan.location}</p>
        <p style={{ color: '#333', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
          {artisan.bio?.slice(0, 80)}...</p>
        <div style={{ display: 'flex', justifyContent: 'space-between',
          alignItems: 'center' }}>
          <span style={{ color: '#f59e0b', fontWeight: 700 }}>
            ⭐ {artisan.avg_rating}
            <span style={{ color: '#999', fontWeight: 400, fontSize: '0.85rem' }}>
              ({artisan.total_reviews} reviews)</span>
          </span>
          {artisan.is_verified && (
            <span style={{ background: '#d1fae5', color: '#065f46',
              padding: '0.2rem 0.6rem', borderRadius: 20, fontSize: '0.8rem',
              fontWeight: 600 }}>✓ Verified</span>
          )}
        </div>
      </div>
    </div>
  )
}

  