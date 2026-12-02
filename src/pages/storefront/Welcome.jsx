import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, ChevronDown } from 'lucide-react'
import { fmtINR, PACKAGE_PICKS } from '@/data/mock'
import { ALL_DISHES } from '@/lib/procurement'
import { useT } from '@/lib/i18n'

// Category structure matching package cards
const MENU_SECTIONS = [
  { label: 'MUTTON', sections: ['Mutton — Main Course'] },
  { label: 'CHICKEN', sections: ['Chicken — Main Course'] },
  { label: 'FISH OR PRAWNS', sections: ['Fish & Prawns'] },
  { label: 'SHORBA', sections: ['Shorba'] },
  { label: 'BIRYANI OF RICE', sections: ['Biryani & Rice'] },
  { label: 'ROTI KI TOKRI', sections: ['Roti ki Tokri'] },
  { label: 'VEG MAIN COURSE', sections: ['Vegetarian — Main Course', 'Dal & Tawa', 'Soups'] },
  { label: 'VEG STARTERS', sections: ['Veg Starters & Snacks'] },
  { label: 'NON VEG STARTERS', sections: ['Non-Veg Starters', 'Zafraan Signature'] },
  { label: 'DESSERTS', sections: ['Desserts', 'After Dinner'] },
]

export default function Welcome() {
  const t = useT()
  const navigate = useNavigate()
  const guestInfo = JSON.parse(localStorage.getItem('mq_guest_info') || '{}')
  const packages = useSelector((s) => s.packages.list.filter((p) => p.active))
  const [selectedPkg, setSelectedPkg] = useState(null)
  const [dishes, setDishes] = useState([])

  const guestName = guestInfo.name || t('Guest')

  const toggleDish = (d) =>
    setDishes((prev) => (prev.some((x) => x.dish === d.dish) ? prev.filter((x) => x.dish !== d.dish) : [...prev, d]))

  const proceed = () => {
    if (!selectedPkg) return
    localStorage.setItem('mq_menu_draft', JSON.stringify({ packageId: selectedPkg.id, dishes }))
    navigate('/book')
  }

  // Left card dropdown rows (Veg Starters, Non-Veg Starters, etc.)
  function PickRow({ pick }) {
    const [open, setOpen] = useState(false)
    const pool = ALL_DISHES.filter((d) => pick.sections.includes(d.section))
    const picked = dishes.filter((d) => pick.sections.includes(d.section))
    const full = picked.length >= pick.count
    return (
      <div className="border-t border-cream-200">
        <button type="button" onClick={() => setOpen(!open)} className="w-full flex items-center justify-between gap-2 px-3 py-2 text-left hover:bg-cream-50">
          <span className="text-[11px] font-semibold text-teal-900 truncate">+ {t(pick.label)}</span>
          <span className="flex items-center gap-1.5 shrink-0">
            <span className={`text-[10px] font-bold rounded-full px-1.5 py-0.5 ${full ? 'bg-teal-700 text-cream-50' : 'bg-gold-300/50 text-teal-900'}`}>
              {picked.length}/{pick.count}
            </span>
            <ChevronDown size={12} className={`text-stone-400 transition-transform ${open ? 'rotate-180' : ''}`} />
          </span>
        </button>
        {open && (
          <div className="px-2 pb-2">
            <div className="max-h-40 overflow-y-auto space-y-0.5">
              {pool.map((d) => {
                const on = dishes.some((x) => x.dish === d.dish)
                const blocked = !on && full
                return (
                  <button
                    key={d.dish} type="button" disabled={blocked} onClick={() => toggleDish(d)}
                    className={`w-full flex items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11px] font-medium ${
                      on ? 'bg-teal-700 text-cream-50' : blocked ? 'text-stone-300 cursor-not-allowed' : 'text-stone-600 hover:bg-cream-100'
                    }`}
                  >
                    <span className={`w-3 h-3 rounded border grid place-items-center text-[8px] shrink-0 ${on ? 'bg-cream-50 border-cream-50 text-teal-800' : 'border-stone-300 bg-white'}`}>
                      {on ? '✓' : ''}
                    </span>
                    {d.dish}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>
    )
  }

  // Right panel checklist grouped by sub-headings (MUTTON, CHICKEN, etc.)
  function Checklist() {
    return (
      <div className="space-y-6">
        {MENU_SECTIONS.map((sec) => {
          const pool = ALL_DISHES.filter((d) => sec.sections.includes(d.section))
          if (!pool.length) return null
          return (
            <div key={sec.label}>
              <h3 className="text-sm font-bold uppercase tracking-wider text-teal-700 border-b border-teal-100 pb-1 mb-2">
                {t(sec.label)}
              </h3>
              <div className="space-y-1">
                {pool.map((d) => {
                  const on = dishes.some((x) => x.dish === d.dish)
                  return (
                    <button
                      key={d.dish} type="button" onClick={() => toggleDish(d)}
                      className={`w-full flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs font-medium ${
                        on ? 'bg-teal-700 text-cream-50' : 'text-stone-600 hover:bg-cream-100'
                      }`}
                    >
                      <span className={`w-3.5 h-3.5 rounded-sm border grid place-items-center text-[9px] shrink-0 ${on ? 'bg-cream-50 border-cream-50 text-teal-800' : 'border-stone-300 bg-white'}`}>
                        {on ? '✓' : ''}
                      </span>
                      • {d.dish}
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream-50 px-4 py-8 max-w-6xl mx-auto">
      <div className="bg-white rounded-2xl border border-cream-200 p-6 md:p-8 mb-6">
        <h1 className="font-display text-2xl md:text-3xl font-semibold text-teal-900 text-center mb-2">
          {t('Welcome')} {guestName}
        </h1>
        <p className="text-sm text-stone-500 text-center mb-6">
          {t('Select a package and choose dishes for your event')}
        </p>

        <div className="flex flex-col xl:flex-row gap-6 items-start">
          {/* Left: package card with dropdowns */}
          <div className="w-full xl:w-72 shrink-0">
            <div className="flex flex-col gap-4 items-center xl:items-start overflow-x-auto pb-2">
              {packages.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPkg(p)}
                  className={`w-56 shrink-0 rounded-2xl border-2 overflow-hidden text-left ${
                    selectedPkg?.id === p.id ? 'border-teal-600' : 'border-cream-200'
                  }`}
                >
                  <div className={`px-4 py-3 ${selectedPkg?.id === p.id ? 'bg-teal-700 text-cream-50' : 'bg-gradient-to-br ' + p.gradient + ' text-white'}`}>
                    <p className="font-display font-semibold">{p.name}</p>
                    <p className="text-[11px] opacity-85 mt-0.5">{fmtINR(p.pricePerHead)}{t(' /head')}</p>
                  </div>
                  {selectedPkg?.id === p.id && PACKAGE_PICKS[p.id] ? (
                    <div>
                      {PACKAGE_PICKS[p.id].map((pick) => <PickRow key={pick.label} pick={pick} />)}
                    </div>
                  ) : (
                    <div className="px-4 py-3 text-xs text-stone-400">{t('Tap to see categories')}</div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right: full checklist grouped by sub-headings */}
          <div className="flex-1 min-w-0 bg-cream-50 rounded-xl border border-cream-200 p-4 md:p-5 max-h-[500px] overflow-y-auto">
            <Checklist />
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 mt-4">
          <p className="text-xs text-stone-500">{dishes.length} {t('dishes selected')}</p>
          <button
            onClick={proceed}
            disabled={!selectedPkg}
            className="rounded-lg bg-teal-700 text-cream-50 px-6 py-2.5 text-sm font-semibold hover:bg-teal-600 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {t('Continue to finalise')}
          </button>
        </div>
      </div>
    </div>
  )
}
