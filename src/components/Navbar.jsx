import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import AuthModal from './AuthModal'

export default function Navbar() {
  const [user, setUser] = useState(null)
  const [showAuth, setShowAuth] = useState(false)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  async function handleLogout() {
    await supabase.auth.signOut()
  }

  return (
    <>
      <nav style={{ background: '#1E4035', padding: '1rem 2rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to='/' style={{ color: 'white', fontWeight: 700,
          fontSize: '1.2rem', textDecoration: 'none' }}>Onisona</Link>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <Link to='/directory' style={{ color: 'white', textDecoration: 'none' }}>
            Find Artisans</Link>
          {user ? (
            <>
              <Link to='/dashboard' style={{ color: 'white', textDecoration: 'none' }}>
                Dashboard</Link>
              <button onClick={handleLogout}
                style={{ background: 'transparent', color: 'white',
                  border: '1px solid white', borderRadius: 6,
                  padding: '0.4rem 1rem', cursor: 'pointer' }}>
                Log Out
              </button>
            </>
          ) : (
            <button onClick={() => setShowAuth(true)}
              style={{ background: 'white', color: '#1E4035',
                border: 'none', borderRadius: 6,
                padding: '0.4rem 1rem', cursor: 'pointer', fontWeight: 700 }}>
              Log In
            </button>
          )}
        </div>
      </nav>
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </>
  )
}