
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function ArtisanProfile() {
  const { id } = useParams()
  const [artisan, setArtisan] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('artisans')
        .select('*').eq('id', id).single()
      setArtisan(data)
      setLoading(false)
    }
    load()
  }, [id])

  if (loading) return <p style={{padding:'2rem'}}>Loading...</p>
  if (!artisan) return <p style={{padding:'2rem'}}>Artisan not found.</p>

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ background: '#1E4035', padding: '2rem', borderRadius: 12 }}>
        <h1 style={{ color: 'white' }}>{artisan.full_name}</h1>
        <p style={{ color: '#ccc' }}>{artisan.trade} — {artisan.location}</p>
        <p style={{ color: 'white' }}>⭐ {artisan.avg_rating} ({artisan.total_reviews} reviews)</p>
      </div>
      <div style={{ marginTop: '2rem' }}>
        <h2>About</h2>
        <p>{artisan.bio || 'No bio yet.'}</p>
      </div>
    </div>
  )
}
