import { ChefHat, MessageCircle, Send, Loader2 } from 'lucide-react'
import { useT } from '@/lib/i18n'
import { useState, useRef, useEffect } from 'react'
import { chatWithMuqim } from '@/lib/groq'

// Floating chef/khadim avatar — always visible on all pages per the sketch.
export default function ChefAvatar() {
  const t = useT()
  const [chatOpen, setChatOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: t('Namaste! I am Muqim. How can I help you with your catering enquiry?') }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async () => {
    console.log('sendMessage called', { input, loading })
    if (!input.trim() || loading) {
      console.log('Message not sent - empty or loading')
      return
    }
    const userMsg = { role: 'user', content: input }
    console.log('Adding user message:', userMsg)
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    const response = await chatWithMuqim([...messages, userMsg], {})
    setMessages((prev) => [...prev, response])
    setLoading(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <>
      <div className="fixed bottom-4 right-4 z-40">
        <div className="relative group">
          <div className="w-20 h-20 rounded-full bg-teal-950 border-4 border-cream-50 shadow-xl flex items-center justify-center overflow-hidden animate-bounce-slow">
            <img src="/logo.jpeg" alt="Muqim Chef" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-gold-500 text-teal-950 grid place-items-center shadow-md">
            <ChefHat size={14} />
          </div>
          <div className="absolute bottom-full right-0 mb-2 w-max px-2 py-1 bg-stone-900 text-cream-50 text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            {t('Chef is here to help')}
          </div>
        </div>
      </div>

      {/* Chatbot widget */}
      <div className="fixed bottom-28 right-4 z-50 w-80 bg-white rounded-2xl shadow-2xl border border-cream-200 overflow-hidden">
        {chatOpen ? (
          <div className="flex flex-col h-96">
            <div className="bg-teal-700 text-cream-50 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-cream-50 overflow-hidden">
                  <img src="/logo.jpeg" alt="Muqim" className="w-full h-full object-cover" />
                </div>
                <span className="font-semibold text-sm">Muqim Chat</span>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-cream-50/80 hover:text-cream-50">
                ✕
              </button>
            </div>
            <div className="flex-1 p-4 overflow-y-auto bg-cream-50 space-y-3">
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                  {msg.role === 'assistant' && (
                    <div className="w-6 h-6 rounded-full bg-teal-700 shrink-0 overflow-hidden">
                      <img src="/logo.jpeg" alt="Muqim" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className={`rounded-lg px-3 py-2 text-xs shadow-sm max-w-[220px] ${
                    msg.role === 'user'
                      ? 'bg-teal-700 text-cream-50'
                      : 'bg-white text-stone-700'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-full bg-teal-700 shrink-0 overflow-hidden">
                    <img src="/logo.jpeg" alt="Muqim" className="w-full h-full object-cover" />
                  </div>
                  <div className="bg-white rounded-lg px-3 py-2 text-xs text-stone-500 shadow-sm">
                    <Loader2 size={12} className="animate-spin" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            <div className="p-3 border-t border-cream-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t('Type your message...')}
                  className="flex-1 rounded-full border border-cream-200 px-3 py-2 text-xs outline-none focus:border-teal-400"
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim() || loading}
                  className="w-8 h-8 rounded-full bg-teal-700 text-cream-50 flex items-center justify-center hover:bg-teal-600 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {loading ? <Loader2 size={12} className="animate-spin" /> : <Send size={12} />}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setChatOpen(true)}
            className="w-14 h-14 rounded-full bg-green-600 text-white shadow-lg flex items-center justify-center hover:bg-green-700 transition-colors"
          >
            <MessageCircle size={24} />
          </button>
        )}
      </div>
    </>
  )
}
