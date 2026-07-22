import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      if (user) {
        const { data } = await supabase.from('artisans')
          .select('*').eq('user_id', user.id).single()
        setProfile(data)
      }
    }
    load()
  }, [])

  if (!user) return <p style={{padding:'2rem'}}>Please log in to view your dashboard.</p>

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ color: '#1E4035' }}>My Dashboard</h1>
      {profile ? (
        <div>
          <h2>{profile.full_name}</h2>
          <p>{profile.trade} — {profile.location}</p>
          <p>Rating: ⭐ {profile.avg_rating}</p>
        </div>
      ) : (
        <p>No artisan profile found. Create one to get started.</p>
      )}
    </div>
  )
}