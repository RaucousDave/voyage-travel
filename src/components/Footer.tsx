import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
    setTimeout(() => {
      setEmail('')
      setSubscribed(false)
    }, 3000)
  }

  return (
    <footer className="bg-[#F3F4F6] border-t border-gray-200 text-gray-600 text-sm py-16 mt-auto">
      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 text-xl font-serif font-bold text-[#0D3B36] mb-3">
            <span className="w-7 h-7 rounded-full bg-[#0D3B36]/10 text-[#0D3B36] flex items-center justify-center text-sm">
              <span className="material-symbols-outlined text-base">explore</span>
            </span>
            Voyage
          </div>
          <p className="text-gray-500 text-xs leading-relaxed max-w-xs">
            Curating exceptional journeys for the modern explorer. Discover the world with purpose.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-xs text-gray-900 uppercase tracking-wider mb-4">COMPANY</h4>
          <ul className="space-y-2.5 text-xs text-gray-600">
            <li><a href="/explore" className="hover:text-[#0D3B36]">About Us</a></li>
            <li><a href="/explore" className="hover:text-[#0D3B36]">Press</a></li>
            <li><a href="/explore" className="hover:text-[#0D3B36]">Careers</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-xs text-gray-900 uppercase tracking-wider mb-4">SUPPORT</h4>
          <ul className="space-y-2.5 text-xs text-gray-600">
            <li><a href="/refer" className="hover:text-[#0D3B36]">Help Center</a></li>
            <li><a href="/refund" className="hover:text-[#0D3B36]">Privacy Policy</a></li>
            <li><a href="/refund" className="hover:text-[#0D3B36]">Terms of Service</a></li>
            <li><a href="/refund" className="hover:text-[#0D3B36]">Cookie Preferences</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-xs text-gray-900 uppercase tracking-wider mb-2">NEWSLETTER</h4>
          <p className="text-xs text-gray-500 mb-3">Inspiring destinations delivered weekly.</p>

          {subscribed ? (
            <div className="bg-[#0D3B36]/10 text-[#0D3B36] p-2.5 rounded-lg text-xs font-semibold text-center">
              ✓ Subscribed successfully!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs w-full focus:outline-none focus:border-[#0D3B36]"
              />
              <button
                type="submit"
                className="bg-[#0D3B36] text-white p-2 rounded-lg hover:bg-[#082824] transition-colors flex items-center justify-center shrink-0"
              >
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 mt-12 pt-6 border-t border-gray-200 text-xs text-gray-400">
        © {new Date().getFullYear()} Voyage Curated Travel. All rights reserved.
      </div>
    </footer>
  )
}


