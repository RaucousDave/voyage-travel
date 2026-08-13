import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/register')({
  component: RegisterPage,
})

function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      navigate({ to: '/' })
    }, 1200)
  }

  return (
    <main className="bg-[#F8F9FA] min-h-[calc(100vh-140px)] flex items-center justify-center py-12 px-6">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-gray-200/80 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0D3B36]/10 text-[#0D3B36] mb-2">
            <span className="material-symbols-outlined text-2xl">explore</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-gray-900">Create an Account</h1>
          <p className="text-xs text-gray-500">Join Voyage to access curated itineraries and member perks</p>
        </div>

        {submitted ? (
          <div className="bg-[#0D3B36]/10 text-[#0D3B36] p-4 rounded-xl text-center text-xs font-semibold animate-pulse">
            Account created successfully! Welcome to Voyage...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                FULL NAME
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-gray-800 focus:outline-none focus:border-[#0D3B36]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-gray-800 focus:outline-none focus:border-[#0D3B36]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                PASSWORD
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-gray-800 focus:outline-none focus:border-[#0D3B36]"
              />
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" required id="terms" className="rounded accent-[#0D3B36]" />
              <label htmlFor="terms" className="text-gray-600 cursor-pointer">
                I agree to the <a href="#" className="text-[#A85526] underline">Terms of Service</a> & <a href="#" className="text-[#A85526] underline">Privacy Policy</a>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-[#0D3B36] text-white py-3.5 rounded-xl font-semibold text-xs hover:bg-[#082824] transition-colors shadow-sm mt-2"
            >
              Create Account
            </button>
          </form>
        )}

        <div className="text-center text-xs text-gray-500 pt-4 border-t border-gray-100">
          Already have an account?{' '}
          <Link to="/login" className="text-[#A85526] font-semibold hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </main>
  )
}
