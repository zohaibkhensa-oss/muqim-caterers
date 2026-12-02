import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Phone, X, Video, User, Calendar, Check } from 'lucide-react'
import { CONTACT } from '@/data/mock'
import { useT } from '@/lib/i18n'

export default function Landing() {
  const t = useT()
  const navigate = useNavigate()
  const [dialog, setDialog] = useState(false)
  const [resumeMode, setResumeMode] = useState(false)
  const [form, setForm] = useState({ mobile: '', guests: '', date: '' })

  const submit = () => {
    if (!form.mobile || !form.guests || !form.date) return
    localStorage.setItem('mq_guest_info', JSON.stringify({ ...form, name: t('Guest') }))
    navigate('/welcome')
    setDialog(false)
  }

  const contactWhatsApp = () => {
    window.open(`https://wa.me/${CONTACT.phones[0].replace(/\D/g, '')}`, '_blank')
  }

  return (
    <div>
      {/* ── Hero banner with new slogan ── */}
      <section className="relative overflow-hidden bg-teal-950 text-cream-50">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,162,39,0.12),transparent_55%)]" />
        <div className="max-w-5xl mx-auto px-4 py-10 md:py-14 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-5xl font-semibold leading-tight mb-3"
          >
            {t('Mehmaannawazi Ab Humari Zimedari')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg text-cream-200/80 max-w-2xl mx-auto"
          >
            {t('Muqim Caterers — Hazratganj, Lucknow')}
          </motion.p>
        </div>
      </section>

      {/* ── Catering Video Side Show ── */}
      <section className="bg-cream-50 border-y border-cream-200">
        <div className="max-w-5xl mx-auto px-4 py-12 md:py-16">
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-teal-900 text-center mb-8">
            {t('Catering Video Side Show')}
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="aspect-video bg-teal-900 rounded-2xl overflow-hidden flex items-center justify-center text-cream-200">
              <Video size={48} className="text-cream-300/50" />
              <p className="text-sm mt-2">{t('Video coming soon')}</p>
            </div>
            <div className="text-center md:text-left">
              <img src="/logo.jpeg" alt="Muqim Chef" className="h-48 md:h-56 mx-auto md:mx-0 rounded-2xl bg-white shadow-sm mb-4" />
              <p className="text-stone-600 text-sm leading-relaxed">
                {t('Watch our team in action — live counters, tandoor setups, and the care we put into every dish.')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Two CTA buttons ── */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => setDialog(true)}
            className="flex-1 max-w-xs rounded-xl bg-teal-700 text-cream-50 px-6 py-4 font-display font-semibold text-lg hover:bg-teal-600 transition-colors flex items-center justify-center gap-2"
          >
            {t('Create Menu')}
          </button>
          <button
            onClick={contactWhatsApp}
            className="flex-1 max-w-xs rounded-xl bg-green-600 text-white px-6 py-4 font-display font-semibold text-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
          >
            <Phone size={20} /> {t('Contact Us')}
          </button>
        </div>
      </section>

      {/* ── Dialog: Create Menu ── */}
      {dialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl w-full max-w-md p-6 relative"
          >
            <button onClick={() => setDialog(false)} className="absolute top-4 right-4 text-stone-400 hover:text-stone-600">
              <X size={20} />
            </button>
            <h3 className="font-display text-xl font-semibold text-teal-900 mb-6">{t('Create Menu')}</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">{t('Mobile No')}</label>
                <input
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  placeholder="+91 …"
                  className="w-full rounded-lg border border-cream-200 px-3 py-2 text-sm outline-none focus:border-teal-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">{t('No. of Guests')}</label>
                <input
                  type="number"
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  placeholder="e.g. 100"
                  className="w-full rounded-lg border border-cream-200 px-3 py-2 text-sm outline-none focus:border-teal-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">{t('Date of Occasion')}</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  min={new Date().toISOString().slice(0, 10)}
                  className="w-full rounded-lg border border-cream-200 px-3 py-2 text-sm outline-none focus:border-teal-400"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="resume"
                  checked={resumeMode}
                  onChange={(e) => setResumeMode(e.target.checked)}
                  className="rounded border-stone-300"
                />
                <label htmlFor="resume" className="text-sm text-stone-600">
                  {t('Continue making an old menu (paused earlier)')}
                </label>
              </div>
            </div>

            <button
              onClick={submit}
              disabled={!form.mobile || !form.guests || !form.date}
              className="mt-6 w-full rounded-lg bg-teal-700 text-cream-50 py-2.5 font-semibold hover:bg-teal-600 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {t('Continue')}
            </button>
          </motion.div>
        </div>
      )}
    </div>
  )
}
