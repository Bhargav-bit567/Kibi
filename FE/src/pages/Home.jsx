import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="antialiased">
      <section className="relative min-h-[800px] lg:h-[900px] w-full flex flex-col overflow-hidden hero-bg">
        <Navbar />
        <div className="relative z-20 flex flex-col items-center justify-start pt-16 lg:pt-20 text-center px-4 w-full max-w-4xl mx-auto flex-grow">
          <div className="relative inline-block mb-1">
            <svg className="absolute -top-3 -left-5 w-4 h-4 text-white/90" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0l1.5 5.5L15 7l-5.5 1.5L8 14l-1.5-5.5L1 7l5.5-1.5z"/></svg>
            <svg className="absolute -top-1 -right-4 w-3 h-3 text-white/90" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0l1.5 5.5L15 7l-5.5 1.5L8 14l-1.5-5.5L1 7l5.5-1.5z"/></svg>
            <p className="text-white text-4xl md:text-5xl font-script tracking-wide">Let AI create your</p>
          </div>
          <h1 className="text-6xl md:text-8xl lg:text-[8.5rem] font-bold text-white mb-2 tracking-tighter leading-none">Journey</h1>
          <p className="text-white text-base md:text-lg max-w-2xl mb-6 leading-relaxed font-semibold">From cozy stays and iconic restaurants to hidden local spots, our AI curates a complete travel package based on your needs.</p>
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <Link to="/plan" className="bg-white text-brand-blue font-bold py-2.5 px-6 rounded-full shadow-2xl hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center gap-2 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16"><path d="M4 11H2v3h2v-3zm5-4H7v7h2V7zm5-5v12h-2V2h2zm-2-1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1h-2zM6 7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7zm-5 4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-3z"/></svg>
              Start the trip
            </Link>
            <Link to="/discover" className="bg-white/10 border-[1.5px] border-white text-white font-bold py-2.5 px-6 rounded-full hover:bg-white/20 shadow-xl transition-colors flex items-center gap-2 backdrop-blur-lg text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16"><path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849Z"/></svg>
              Destinations
            </Link>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <p className="text-brand-blue font-semibold text-xs md:text-sm uppercase tracking-wider mb-2">How Kibi Plans</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Your Perfect Journey</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative">
            {[
              { icon:'fa-list-check', color:'bg-red-50 text-red-500', title:'Tell Us What You Like', desc:"Pick your travel style, mood, interests, and answer a few questions. We'll handle the rest." },
              { icon:'fa-microchip', color:'bg-blue-50 text-brand-blue', title:'Let AI Curate', desc:'Our AI blends nostalgia with your taste to build a journey that feels just right.' },
              { icon:'fa-users', color:'bg-emerald-50 text-emerald-500', title:'Connect & Share', desc:"See who's going, join groups, or invite friends for a shared adventure." },
              { icon:'fa-plane-departure', color:'bg-purple-50 text-purple-500', title:'Go & Feel It', desc:'Rediscover the magic of travel: personalized, emotional, and unforgettable.' },
            ].map((c, i) => (
              <div key={c.title} className={"bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col items-center text-center group hover:-translate-y-2 transition duration-300 " + (i%2===1 ? 'md:translate-y-6' : '')}>
                <div className={"w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-inner group-hover:scale-110 transition " + c.color}><i className={"fa-solid " + c.icon}></i></div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{c.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-brand-blue font-semibold text-xs uppercase tracking-wider mb-2">Plan smarter</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Your trip, beautifully organized</h2>
            <p className="text-slate-600 mb-6">Discover destinations, build an itinerary, save trips, and manage everything from one place. Kibi keeps the same experience you love, now in React.</p>
            <div className="flex gap-3 flex-wrap">
              <Link to="/discover" className="bg-[#0F1419] text-white font-semibold py-3 px-6 rounded-full hover:bg-slate-800 transition">Explore destinations</Link>
              <Link to="/plan" className="bg-white text-slate-800 font-semibold py-3 px-6 rounded-full border border-slate-200 hover:bg-slate-50 transition">Plan a trip</Link>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-card border border-white">
            <img src="/map.png" alt="Kibi map preview" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-brand-blue font-semibold text-xs uppercase tracking-wider mb-2">Ready?</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Start planning your next adventure</h2>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">From idea to itinerary, Kibi helps you plan faster and travel better.</p>
          <Link to="/signup" className="inline-flex items-center gap-2 bg-brand-blue text-white font-bold py-3 px-8 rounded-full shadow-lg hover:opacity-95 transition">Create your account <i className="fa-solid fa-arrow-right text-sm"></i></Link>
        </div>
      </section>
      <Footer />
    </div>
  )
}
