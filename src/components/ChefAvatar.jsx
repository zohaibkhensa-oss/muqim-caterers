import { ChefHat } from 'lucide-react'
import { useT } from '@/lib/i18n'

// Floating chef/khadim avatar — always visible on all pages per the sketch.
export default function ChefAvatar() {
  const t = useT()
  return (
    <div className="fixed bottom-4 right-4 z-40">
      <div className="relative group">
        <div className="w-16 h-16 rounded-full bg-teal-950 border-4 border-cream-50 shadow-lg flex items-center justify-center overflow-hidden">
          <img src="/logo.jpeg" alt="Muqim Chef" className="w-full h-full object-cover" />
        </div>
        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gold-500 text-teal-950 grid place-items-center shadow-md">
          <ChefHat size={12} />
        </div>
        <div className="absolute bottom-full right-0 mb-2 w-max px-2 py-1 bg-stone-900 text-cream-50 text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          {t('Chef is here to help')}
        </div>
      </div>
    </div>
  )
}
