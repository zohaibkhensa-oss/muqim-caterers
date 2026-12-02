// Simple Groq AI chat service for Muqim assistant
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'

export async function chatWithMuqim(messages, context = {}) {
  if (!GROQ_API_KEY) {
    return { role: 'assistant', content: 'Groq API key not configured. Please add VITE_GROQ_API_KEY to .env.local' }
  }

  const systemPrompt = `You are Muqim, a helpful catering assistant for Muqim Caterers in Hazratganj, Lucknow. You help customers with:

- Menu selection (Normal ₹650/head, Standard ₹800/head, VIP ₹1250/head)
- Package details and dish options
- Booking inquiries (date, venue, guest count)
- Event types (weddings, nikkah, walima, corporate, social events)
- General questions about Lucknowi/Awadhi cuisine
- Contact info: +91 80042 08938, +91 78007 25696, hello@muqimcaterers.in

Be friendly, concise, and helpful. Use Hindi/English Hinglish when appropriate. Do not make up prices or policies you don't know.

Context: ${JSON.stringify(context)}`

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages,
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('Groq API error:', error)
      return { role: 'assistant', content: 'Sorry, I am having trouble connecting right now. Please try again or call us directly.' }
    }

    const data = await response.json()
    return data.choices[0].message
  } catch (err) {
    console.error('Groq chat error:', err)
    return { role: 'assistant', content: 'Something went wrong. Please call us at +91 80042 08938 for immediate help.' }
  }
}
