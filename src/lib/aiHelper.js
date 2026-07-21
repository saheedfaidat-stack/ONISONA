import { supabase } from './supabase'

const DAILY_LIMIT = 5

async function checkRateLimit(userId, feature) {
  const today = new Date().toISOString().split('T')[0]
  const { count } = await supabase
    .from('ai_usage')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('feature', feature)
    .gte('used_at', today)
  return count < DAILY_LIMIT
}

async function logUsage(userId, feature) {
  await supabase.from('ai_usage').insert({ user_id: userId, feature })
}

export async function summariseReviews(artisanId, userId) {
  const allowed = await checkRateLimit(userId, 'summarise_reviews')
  if (!allowed) {
    return { error: 'Daily limit reached. Try again tomorrow.' }
  }
  const { data: reviews } = await supabase
    .from('reviews')
    .select('rating, body')
    .eq('artisan_id', artisanId)
    .limit(10)
  if (!reviews?.length) return { text: 'No reviews yet.' }
  const reviewText = reviews.map(r => `${r.rating}/5: ${r.body}`).join('\n')
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': import.meta.env.VITE_ANTHROPIC_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 200,
      messages: [{
        role: 'user',
        content: `Summarise these artisan reviews in 2 sentences.\n${reviewText}`
      }]
    })
  })
  const result = await response.json()
  await logUsage(userId, 'summarise_reviews')
  return { text: result.content[0].text}
}