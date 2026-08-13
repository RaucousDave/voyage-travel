import { Link, createFileRoute } from '@tanstack/react-router'
import { experiences, heroImage } from '../data'
import { useState } from 'react'


export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const [activeTheme, setActiveTheme] = useState('All Themes')
  const [showPromise, setShowPromise] = useState(false)

  const filteredExperiences = activeTheme === 'All Themes'
    ? experiences
    : experiences.filter(exp => exp.tags.includes(activeTheme) || (activeTheme === 'Road Trips' && exp.tags.includes('Road Trip')))

  return (
    <main className="bg-[#F8F9FA] text-gray-800 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[460px] md:min-h-[520px] flex items-center justify-center text-white text-center px-6 py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center brightness-[0.78]"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-4 tracking-tight">
            Experience a journey someone has truly lived
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-xl mb-10 leading-relaxed font-light">
            Curated itineraries by modern explorers, designed for your next unforgettable adventure.
          </p>

          {/* Search Card Overlay */}
          <div className="w-full max-w-4xl bg-white text-gray-800 rounded-2xl p-3 sm:p-4 shadow-xl border border-gray-100 flex flex-col md:flex-row items-center gap-3">
            <div className="flex-1 w-full bg-gray-50 rounded-xl px-4 py-3 flex items-center gap-3">
              <span className="material-symbols-outlined text-gray-400 text-xl">search</span>
              <input
                type="text"
                placeholder="Where to?"
                className="bg-transparent text-sm w-full focus:outline-none placeholder-gray-400"
              />
            </div>

            <div className="flex-1 w-full bg-gray-50 rounded-xl px-4 py-3 flex items-center gap-3">
              <span className="material-symbols-outlined text-gray-400 text-xl">calendar_today</span>
              <input
                type="text"
                placeholder="Dates"
                className="bg-transparent text-sm w-full focus:outline-none placeholder-gray-400"
              />
            </div>

            <div className="flex-1 w-full bg-gray-50 rounded-xl px-4 py-3 flex items-center gap-3">
              <span className="material-symbols-outlined text-gray-400 text-xl">person</span>
              <select className="bg-transparent text-sm w-full focus:outline-none text-gray-700 cursor-pointer">
                <option>2 Travelers</option>
                <option>1 Traveler</option>
                <option>3+ Travelers</option>
              </select>
            </div>

            <Link
              to="/explore"
              style={{color: 'white'}}
              className="w-full md:w-auto bg-[#0D3B36] text-white px-7 py-3.5 rounded-xl font-medium text-sm hover:bg-[#082824] transition-colors flex items-center justify-center gap-2 shrink-0"
            >
              Explore <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-6 border-b border-gray-200/60 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-wrap items-center justify-center md:justify-between gap-6 text-xs text-gray-600 font-medium">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#0D3B36] text-lg">check_circle</span>
            Curated Experts
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#0D3B36] text-lg">support_agent</span>
            24/7 Concierge
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#0D3B36] text-lg">hotel</span>
            Premium Stays
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#0D3B36] text-lg">verified_user</span>
            Secure Booking
          </div>
        </div>
      </section>

      {/* How Voyage Works */}
      <section className="max-w-[1280px] mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-2">How Voyage Works</h2>
          <p className="text-gray-500 text-sm">A seamless journey from inspiration to destination.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm relative overflow-hidden flex flex-col justify-between h-64">
            <span className="text-5xl font-serif font-light text-gray-200">01</span>
            <div>
              <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-[#0D3B36] mb-4">
                <span className="material-symbols-outlined text-xl">travel_explore</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">Discover</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Browse authentic itineraries crafted by seasoned travelers who know the hidden gems.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm relative overflow-hidden flex flex-col justify-between h-64">
            <span className="text-5xl font-serif font-light text-gray-200">02</span>
            <div>
              <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-[#0D3B36] mb-4">
                <span className="material-symbols-outlined text-xl">tune</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">Customize</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Tailor the journey to your pace. Adjust dates, upgrade stays, and add personalized experiences.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm relative overflow-hidden flex flex-col justify-between h-64">
            <span className="text-5xl font-serif font-light text-gray-200">03</span>
            <div>
              <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-[#0D3B36] mb-4">
                <span className="material-symbols-outlined text-xl">flight_takeoff</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">Experience</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Pack your bags. We handle the logistics so you can immerse yourself in the moment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Experiences */}
      <section className="max-w-[1280px] mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-2">Curated Experiences</h2>
            <p className="text-gray-500 text-sm">Find a journey that matches your style.</p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-medium">
            {['All Themes', 'Coastal', 'Safari', 'Road Trips', 'Luxury'].map((theme) => (
              <button
                key={theme}
                type="button"
                onClick={() => setActiveTheme(theme)}
                className={`px-4 py-2 rounded-full transition-colors ${
                  activeTheme === theme
                    ? 'bg-[#FDF4F0] text-[#A85526] border border-[#A85526]/20 font-semibold'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300'
                }`}
              >
                {theme}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredExperiences.map((exp) => (
            <Link
              key={exp.title}
              to="/itineraries/$slug"
              params={{ slug: exp.slug }}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow group flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {exp.tags[0]}
                </span>
                {exp.rating && (
                  <span className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md text-gray-900 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    ★ {exp.rating}
                  </span>
                )}
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-gray-900 mb-2 group-hover:text-[#0D3B36] transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2 mb-6 leading-relaxed">
                    Experience curated travel around {exp.region} with handpicked stays and expert local guides.
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-100">
                  <span>🕒 {exp.duration}</span>
                  <span className="font-semibold text-gray-900">From {exp.price}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* The Voyage Standard */}
      <section className="max-w-[1280px] mx-auto px-6 py-16">
        <div className="bg-[#F5F2EB] rounded-3xl p-10 md:p-16 text-center max-w-4xl mx-auto flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-[#0D3B36] mb-6">
            <span className="material-symbols-outlined text-2xl">verified</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-4">The Voyage Standard</h2>
          <p className="text-gray-600 text-sm leading-relaxed max-w-2xl mb-8">
            We believe travel should be transformative, not transactional. Every itinerary is vetted for authenticity, quality, and sustainable impact. If your experience falls short of our premium standards, our global concierge team will make it right, immediately.
          </p>
          <button
            className="bg-white border border-gray-300 text-gray-800 font-semibold px-6 py-3 rounded-full text-xs hover:bg-gray-50 transition-colors cursor-pointer"
            type="button"
            onClick={() => setShowPromise(true)}
          >
            Read Our Promise
          </button>
        </div>
      </section>

      {/* Promise Modal */}
      {showPromise && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6" onClick={() => setShowPromise(false)}>
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <h3 className="font-serif font-bold text-gray-900 text-xl">The Voyage Promise</h3>
              <button type="button" onClick={() => setShowPromise(false)} className="text-gray-400 hover:text-gray-600">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="text-xs text-gray-600 space-y-3 leading-relaxed">
              <p>1. <strong>100% Vetted Local Guides:</strong> Every itinerary is built alongside verified local experts.</p>
              <p>2. <strong>Transparent Pricing:</strong> No hidden booking surcharges or surprises.</p>
              <p>3. <strong>24/7 Dedicated Concierge:</strong> Full support before, during, and after your trip.</p>
            </div>
            <button
              onClick={() => setShowPromise(false)}
              className="w-full bg-[#0D3B36] text-white py-3 rounded-xl font-semibold text-xs mt-4"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
