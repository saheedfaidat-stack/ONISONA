import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function AuthModal({ onClose }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLogin, setIsLogin] = useState(true)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit() {
    setLoading(true)
    setMessage('')
    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setMessage(error.message)
      else { setMessage('Logged in!'); onClose() }
    } else {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) setMessage(error.message)
      else setMessage('Check your email to confirm your account!')
    }
    setLoading(false)
  }

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.5)', display: 'flex',
      alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: 'white', padding: '2rem', borderRadius: 12,
        width: '90%', maxWidth: 400 }}>
        <h2 style={{ color: '#1E4035', marginBottom: '1rem' }}>
          {isLogin ? 'Log In' : 'Sign Up'}</h2>
        <input
          type='email'
          placeholder='Email'
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem',
            borderRadius: 8, border: '1px solid #ccc', boxSizing: 'border-box' }}
        />
        <input
          type='password'
          placeholder='Password'
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem',
            borderRadius: 8, border: '1px solid #ccc', boxSizing: 'border-box' }}
        />
        <button onClick={handleSubmit} disabled={loading}
          style={{ width: '100%', padding: '0.75rem', background: '#1E4035',
            color: 'white', border: 'none', borderRadius: 8,
            fontSize: '1rem', cursor: 'pointer', marginBottom: '1rem' }}>
          {loading ? 'Please wait...' : isLogin ? 'Log In' : 'Sign Up'}
        </button>
        {message && <p style={{ color: 'green', textAlign: 'center' }}>{message}</p>}
        <p style={{ textAlign: 'center', cursor: 'pointer', color: '#1E4035' }}
          onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'No account? Sign up' : 'Have account? Log in'}
        </p>
        <p style={{ textAlign: 'center', cursor: 'pointer', color: '#999' }}
          onClick={onClose}>Close</p>
      </div>
    </div>
  )
}