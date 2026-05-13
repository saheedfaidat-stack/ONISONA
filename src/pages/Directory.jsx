import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import ArtisanCard from '../components/ArtisanCard'

export default function Directory() {
  const [artisans, setArtisans] = useState([])
  const [loading, setLoading] = useState(true)
  const [trade, _setTrade] = useState(null)

  useEffect(() => {
    async function load() {
      let query = supabase.from('artisans').select('*')
      if (trade) query = query.eq('trade', trade)
      const { data, error } = await query.order('avg_rating', {
        ascending: false
      })
      if (!error) setArtisans(data)
      setLoading(false)
    }
    load()
  }, [trade])

  if (loading) return <p>Loading artisans...</p>

  return (
    <div>
      {artisans.map(a => (
        <ArtisanCard key={a.id} artisan={a} />
      ))}
    </div>
  )
}