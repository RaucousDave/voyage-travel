import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'


export const Route = createFileRoute('/explore')({
  component: ExplorePage,
})

const cards = [
  {
    slug: 'kyoto-quiet-season',
    tags: ['Japan'],
    duration: '12 Days',
    route: 'Tokyo · Kyoto · Hakone',
    title: 'The Zen Route: Modern & Traditional Japan',
    price: '$4,250',
    favorite: false,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBl3ibaJEUc2eqAE_EcjCeMZyIxpFfEdpLDGOjYLva0So3j8Z74dmlYWGy7LLnF53641Y2tSnH5tJxGQFvZhlvi1v20SEu6u_KJCsa05SvYQ1JnnRRlmf5cz27CJOC-FbWXoQ5pI5Fje4jEqIbIc5wuHcX3b7dSKZOyd9y0Pmzyf3xmQaM06pwqZgnhfK_9nGS8cicXOiWvOOxMUHhJYnlst9xQ8rFjd4Diy09OJM8tPxIDpnd-yiY',
  },
  {
    slug: 'amalfi-dream',
    tags: ['Italy', 'Culinary'],
    duration: '8 Days',
    route: 'Florence · Siena · Chianti',
    title: 'Tuscan Harvest: A Culinary Journey',
    price: '$3,800',
    favorite: false,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDPTGIMCGq34jX5h9weXNv4jEJEwjB4sHIDZ7z61ReuylG08tKSUhpoRKz0UeiVMyjmUJtgm9hddVhbU17gkAPh66ks3k-HoCBQ530saPBhzP9J64Da_88MXzQlpNIsswYmlhF_2nIFtIlFJImkEd2WwCACR5VbwGFi9njp7Mn0q5fG-9uMsKh0AS-Wi_HlJKRk--eOMrjulEG6tebX_hecF08sXQ40IwYQmv_7JCatHJk7wRNlZQA',
  },
  {
    slug: 'marrakech-dusk',
    tags: ['Costa Rica'],
    duration: '10 Days',
    route: 'Arenal · Monteverde · Manuel Antonio',
    title: 'Pura Vida Retreat: Cloud Forests & Coastlines',
    price: '$2,950',
    favorite: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAg_2xkh6T26SeSqleRnKCDZ9ij3tvgJqtlwHzf2-suqWt-paQPsv6cs8Y3kqbee78cDQPJfmIbdiEKu7-3_ovGp-XO04StLNy1pZ9K5_j6XocSNDUxHKuRrnYm5w3J5broIH0BLfg8Juw7KaCpD4OMD0T8TE7-lciuikuHMCzChpIpL7BFNvd75EsRBmLJvFOPTNCxQDsy19AfI36nwfgU3Qy25xC0G3kDft4tMHviffPaDW1nIio',
  },
]

function ExplorePage() {
  const [selectedTheme, setSelectedTheme] = useState('Luxury')
  const [favorites, setFavorites] = useState<Record<string, boolean>>({ 'marrakech-dusk': true })
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid')
  const [journeyCount, setJourneyCount] = useState(3)
  const [filterRegion, setFilterRegion] = useState({ Europe: false, Asia: true, Americas: false, Africa: false })
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  const toggleFavorite = (slug: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setFavorites(prev => ({ ...prev, [slug]: !prev[slug] }))
  }

  const handleClearAll = () => {
    setSelectedTheme('')
    setFilterRegion({ Europe: false, Asia: false, Americas: false, Africa: false })
  }

  const displayCards = cards.slice(0, journeyCount)

  return (
    <main className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className={`w-full md:w-64 shrink-0 ${showMobileFilters ? 'block' : 'hidden md:block'}`}>
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-700">FILTERS</h2>
              <button onClick={handleClearAll} className="text-xs text-[#A85526] hover:underline" type="button">
                Clear All
              </button>
            </div>

            {/* Region */}
            <div className="border-b border-gray-100 pb-6">
              <h3 className="font-serif font-bold text-gray-900 mb-3 text-base">Region</h3>
              <div className="space-y-2.5 text-xs text-gray-600">
                {(['Europe', 'Asia', 'Americas', 'Africa'] as const).map((reg) => (
                  <label key={reg} className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filterRegion[reg]}
                      onChange={(e) => setFilterRegion({ ...filterRegion, [reg]: e.target.checked })}
                      className="rounded accent-[#0D3B36]"
                    />
                    <span className={filterRegion[reg] ? 'font-semibold text-gray-900' : ''}>{reg}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div className="border-b border-gray-100 pb-6">
              <h3 className="font-serif font-bold text-gray-900 mb-3 text-base">Duration</h3>
              <div className="space-y-2.5 text-xs text-gray-600">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="radio" name="duration" className="accent-[#0D3B36]" />
                  <span>1-3 Days</span>
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="radio" name="duration" defaultChecked className="accent-[#0D3B36]" />
                  <span className="font-semibold text-gray-900">4-7 Days</span>
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="radio" name="duration" className="accent-[#0D3B36]" />
                  <span>8-14 Days</span>
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="radio" name="duration" className="accent-[#0D3B36]" />
                  <span>14+ Days</span>
                </label>
              </div>
            </div>

            {/* Theme */}
            <div>
              <h3 className="font-serif font-bold text-gray-900 mb-3 text-base">Theme</h3>
              <div className="flex flex-wrap gap-2 text-xs">
                {['Cultural', 'Luxury', 'Adventure', 'Nature', 'Culinary'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedTheme(selectedTheme === t ? '' : t)}
                    className={`px-3 py-1.5 rounded-full border transition-colors ${
                      selectedTheme === t
                        ? 'bg-[#FDF4F0] text-[#A85526] border-[#A85526]/20 font-medium'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setShowMobileFilters(false)}
              className="w-full bg-[#0D3B36] text-white py-3 rounded-xl font-medium text-xs hover:bg-[#082824] transition-colors"
              type="button"
            >
              Apply Filters
            </button>
          </div>
        </aside>

        {/* Right Content */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
              <h1 className="text-[#0D3B36] font-normal text-xs mb-1">Curated Itineraries</h1>
              <p className="text-gray-600 text-sm font-light">24 exceptional journeys found for your criteria.</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="md:hidden flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-2 rounded-xl text-xs text-gray-700"
                type="button"
              >
                <span className="material-symbols-outlined text-base">tune</span>
                Filters
              </button>

              <div className="relative">
                <select className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-xs font-medium text-gray-700 appearance-none pr-8 cursor-pointer focus:outline-none">
                  <option>Recommended</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
                <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-base pointer-events-none">
                  expand_more
                </span>
              </div>

              <div className="flex bg-white border border-gray-200 rounded-xl p-1">
                <button
                  aria-label="Grid view"
                  onClick={() => setViewMode('grid')}
                  className={`p-1 rounded transition-colors ${viewMode === 'grid' ? 'text-gray-900 bg-gray-100' : 'text-gray-400'}`}
                  type="button"
                >
                  <span className="material-symbols-outlined text-lg">grid_view</span>
                </button>
                <button
                  aria-label="Map view"
                  onClick={() => setViewMode('map')}
                  className={`p-1 rounded transition-colors ${viewMode === 'map' ? 'text-gray-900 bg-gray-100' : 'text-gray-400'}`}
                  type="button"
                >
                  <span className="material-symbols-outlined text-lg">map</span>
                </button>
              </div>
            </div>
          </div>

          {/* Grid vs Map View */}
          {viewMode === 'map' ? (
            <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center text-gray-500 space-y-3 mb-8">
              <span className="material-symbols-outlined text-4xl text-[#0D3B36]">map</span>
              <h3 className="font-serif text-lg font-bold text-gray-900">Interactive Map Preview</h3>
              <p className="text-xs">Showing 24 locations across Japan, Italy, Morocco and Costa Rica.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {displayCards.map((card) => (
                <Link
                  key={card.title}
                  to="/itineraries/$slug"
                  params={{ slug: card.slug }}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow group flex flex-col relative"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-white/90 backdrop-blur-md text-gray-800 text-[10px] font-semibold px-2.5 py-1 rounded-full shadow-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => toggleFavorite(card.slug, e)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-gray-700 hover:text-red-500 transition-colors"
                    >
                      <span className={`material-symbols-outlined text-base ${favorites[card.slug] ? 'text-red-500' : ''}`}>
                        favorite
                      </span>
                    </button>
                  </div>

                  <div className="p-5 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="text-[11px] text-gray-400 font-medium mb-1.5 flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">schedule</span>
                        {card.duration} · {card.route}
                      </div>
                      <h3 className="font-serif text-base font-bold text-gray-900 leading-snug mb-4 group-hover:text-[#0D3B36] transition-colors">
                        {card.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-xs">
                      <div>
                        <span className="text-[10px] text-gray-400 block">From</span>
                        <span className="font-bold text-gray-900 text-sm">{card.price}</span>
                      </div>
                      <span className="text-[#0D3B36] font-medium flex items-center gap-1 text-[11px] group-hover:translate-x-0.5 transition-transform">
                        View Details <span className="material-symbols-outlined text-xs">arrow_forward</span>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Load More */}
          <div className="flex justify-center">
            <button
              onClick={() => setJourneyCount(prev => Math.min(prev + 3, cards.length))}
              className="bg-white border border-gray-300 text-gray-700 px-6 py-2.5 rounded-xl text-xs font-semibold hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
              type="button"
            >
              Load More Journeys <span className="material-symbols-outlined text-sm">expand_more</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}


