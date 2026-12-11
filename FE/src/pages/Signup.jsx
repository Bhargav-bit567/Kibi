import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Signup() {
  const { signup } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({ name:'', email:'', password:'', confirm:'' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault(); setError('')
    if (form.password !== form.confirm) return setError('Passwords do not match')
    setLoading(true)
    try { await signup(form.name, form.email, form.password); nav('/onboarding') }
    catch (err) { setError(err.message || 'Signup failed') }
    finally { setLoading(false) }
  }

  return (
    <main className="min-h-screen flex w-full bg-white text-[#1a1c1e]">
      <div className="hidden lg:flex lg:w-1/2 relative bg-cover bg-center" style={{backgroundImage:"url('/assets/images/login-travel.jpg')"}}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur border border-white/30 text-sm mb-6">Start your journey</span>
          <h2 className="text-4xl font-bold mb-3 max-w-lg" style={{fontFamily:'Outfit, sans-serif'}}>Travel planning, made personal.</h2>
          <p className="text-white/90 max-w-md">Create an account and let Kibi build trips around your style.</p>
        </div>
      </div>
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-12">
        <div className="w-full max-w-[420px] mx-auto">
          <div className="mb-12"><Link to="/" className="text-2xl font-bold text-[#005da7]" style={{fontFamily:'Outfit, sans-serif'}}>Kibi</Link></div>
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-1" style={{fontFamily:'Outfit, sans-serif'}}>Create your account</h1>
            <p className="text-[#414751]">Start planning trips that feel like you.</p>
          </div>
          <form onSubmit={submit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold mb-1">Full Name</label>
              <input required placeholder="Your name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full px-4 py-3 rounded-xl border border-[#c1c7d3] bg-white focus:border-[#005da7] focus:ring-2 focus:ring-[#005da7]/20 outline-none transition"/>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Email Address</label>
              <input type="email" required placeholder="hello@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="w-full px-4 py-3 rounded-xl border border-[#c1c7d3] bg-white focus:border-[#005da7] focus:ring-2 focus:ring-[#005da7]/20 outline-none transition"/>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Password</label>
              <input type="password" required placeholder="Create a password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} className="w-full px-4 py-3 rounded-xl border border-[#c1c7d3] bg-white focus:border-[#005da7] focus:ring-2 focus:ring-[#005da7]/20 outline-none transition"/>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Confirm Password</label>
              <input type="password" required placeholder="Confirm password" value={form.confirm} onChange={e=>setForm({...form,confirm:e.target.value})} className="w-full px-4 py-3 rounded-xl border border-[#c1c7d3] bg-white focus:border-[#005da7] focus:ring-2 focus:ring-[#005da7]/20 outline-none transition"/>
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button type="submit" disabled={loading} className="w-full py-3.5 rounded-full bg-[#005da7] text-white font-semibold hover:bg-[#2976c7] hover:shadow-lg transition-all duration-200 mt-2 disabled:opacity-60">
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>
          <p className="mt-8 text-sm text-[#414751]">Already have an account? <Link to="/login" className="text-[#005da7] font-semibold hover:underline">Log in</Link></p>
        </div>
      </div>
    </main>
  )
}
