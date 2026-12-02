import { ChefHat, MessageCircle } from 'lucide-react'
import { useT } from '@/lib/i18n'
import { useState } from 'react'

// Floating chef/khadim avatar — always visible on all pages per the sketch.
export default function ChefAvatar() {
  const t = useT()
  const [chatOpen, setChatOpen] = useState(false)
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
              <div className="flex gap-2">
                <div className="w-6 h-6 rounded-full bg-teal-700 shrink-0 overflow-hidden">
                  <img src="/logo.jpeg" alt="Muqim" className="w-full h-full object-cover" />
                </div>
                <div className="bg-white rounded-lg px-3 py-2 text-xs text-stone-700 shadow-sm max-w-[220px]">
                  {t('Namaste! I am Muqim. How can I help you with your catering enquiry?')}
                </div>
              </div>
            </div>
            <div className="p-3 border-t border-cream-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder={t('Type your message...')}
                  className="flex-1 rounded-full border border-cream-200 px-3 py-2 text-xs outline-none focus:border-teal-400"
                />
                <button className="w-8 h-8 rounded-full bg-teal-700 text-cream-50 flex items-center justify-center hover:bg-teal-600">
                  <MessageCircle size={14} />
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
