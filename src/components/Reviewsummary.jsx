import { useState } from 'react'
import { summariseReviews } from '../lib/aiHelper'

export default function ReviewSummary({ artisanId, userId }) {
  const [summary, setSummary] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleClick() {
    setLoading(true)
    const result = await summariseReviews(artisanId, userId)
    setSummary(result.text || result.error)
    setLoading(false)
  }

  return (
    <div>
      <button onClick={handleClick} disabled={loading}>
        {loading ? 'Summarising...' : 'Summarise Reviews with AI'}
      </button>
      {summary && <p>{summary}</p>}
    </div>
  )
}