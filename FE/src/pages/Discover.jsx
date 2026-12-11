import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { get } from '../api'

const FALLBACK = [
  { id: 'f1', name: 'Goa', country: 'India', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80', description: 'Beaches, nightlife, and Portuguese heritage.', tags: ['beach','party','relax'] },
  { id: 'f2', name: 'Manali', country: 'India', image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80', description: 'Mountain views, snow, and adventure sports.', tags: ['mountain','adventure','snow'] },
  { id: 'f3', name: 'Kasol', country: 'India', image: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?w=800&q=80', description: 'Parvati valley, cafes, and scenic treks.', tags: ['mountain','nature','chill'] },
  { id: 'f4', name: 'Rishikesh', country: 'India', image: 'https://images.unsplash.com/photo-1609766857326-18c204c2cf31?w=800&q=80', description: 'Yoga capital with rafting and Ganga aarti.', tags: ['spiritual','adventure','river'] },
  { id: 'f5', name: 'Jaipur', country: 'India', image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80', description: 'The Pink City of forts, palaces, and bazaars.', tags: ['culture','history','food'] },
  { id: 'f6', name: 'Kerala', country: 'India', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80', description: 'Backwaters, tea hills, and slow coastal mornings.', tags: ['nature','relax','food'] },
]

export default function Discover() {
  const [destinations, setDestinations] = useState(FALLBACK)
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState('all')
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let mounted = true
    get('/destinations')
      .then((data) => { if (mounted) setDestinations(Array.isArray(data) && data.length ? data : FALLBACK) })
      .catch(() => { if (mounted) { setDestinations(FALLBACK); setNotice('Showing sample destinations (API not reachable).') } })
      .finally(() => { if (mounted) setLoading(false) })
    return () => { mounted = false }
  }, [])

  const tags = useMemo(() => {
    const t = new Set()
    destinations.forEach((d) => (d.tags || []).forEach((x) => t.add(x)))
    return ['all', ...Array.from(t)]
  }, [destinations])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return destinations.filter((d) => {
      const hay = `${d.name||''} ${d.country||''} ${d.description||''}`.toLowerCase()
      return (!q || hay.includes(q)) && (activeTag === 'all' || (d.tags||[]).includes(activeTag))
    })
  }, [destinations, query, activeTag])

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="mb-10">
          <p className="text-brand-blue font-semibold text-xs uppercase tracking-wider mb-2">Discover</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">Where to next?</h1>
          <p className="text-slate-600 max-w-2xl">Pick a place that matches your mood. Then let Kibi shape the plan.</p>
        </div>

        <div className="flex flex-col gap-4 mb-8">
          <input className="w-full max-w-md px-4 py-3 rounded-xl border border-slate-200 bg-white outline-none focus:border-[#5C9CE6] focus:ring-2 focus:ring-[#5C9CE6]/20" placeholder="Search destinations..." value={query} onChange={(e)=>setQuery(e.target.value)} />
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <button key={t} onClick={()=>setActiveTag(t)} className={"px-4 py-2 rounded-full text-sm border transition " + (activeTag===t ? "bg-[#0F1419] text-white border-[#0F1419]" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50")}>{t}</button>
            ))}
          </div>
        </div>

        {notice && <p className="mb-4 text-sm text-amber-700 bg-amber-50 border border-amber-100 rounded-lg px-4 py-3">{notice}</p>}
        {loading && <p className="text-slate-500 mb-4">Loading destinations...</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((d) => (
            <div key={d.id || d.name} className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden hover:-translate-y-1 transition duration-300">
              <div className="h-56 bg-slate-100 overflow-hidden">
                <img src={d.image || '/assets/images/hero-mountain.jpg'} alt={d.name} className="w-full h-full object-cover" onError={(e)=>{e.currentTarget.src='https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80'}} />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{d.name}</h3>
                    <p className="text-sm text-slate-500">{d.country || 'India'}</p>
                  </div>
                  {d.rating && <span className="text-sm font-semibold text-slate-700">★ {d.rating}</span>}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{d.description}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {(d.tags || []).slice(0,4).map((t)=>(<span key={t} className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs">{t}</span>))}
                </div>
                <Link to={`/plan?destination=${encodeURIComponent(d.name||'')}`} className="inline-flex items-center gap-2 bg-[#0F1419] text-white font-semibold py-2.5 px-5 rounded-full hover:bg-slate-800 transition text-sm">
                  Plan this trip <i className="fa-solid fa-arrow-right text-xs"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>
        {!loading && !filtered.length && <p className="text-slate-500 mt-6">No destinations match your search.</p>}
      </div>
    </div>
  )
}
