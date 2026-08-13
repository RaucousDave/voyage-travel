import { createFileRoute, notFound } from '@tanstack/react-router'
import { itineraryDetails } from '../../data'
import { useState } from 'react'

export const Route = createFileRoute('/itineraries/$slug')({
  component: ItineraryDetailPage,
  loader: ({ params }) => {
    const detail = itineraryDetails[params.slug] || itineraryDetails['amalfi-dream']
    if (!detail) {
      throw notFound()
    }
    return detail
  },
})

function ItineraryDetailPage() {
  const detail = Route.useLoaderData()
  const [activeDay, setActiveDay] = useState(1)
  const [bookingConfirmed, setBookingConfirmed] = useState(false)
  const [showGallery, setShowGallery] = useState(false)

  const currentDay = detail.days.find((d) => d.dayNumber === activeDay) || detail.days[0]

  return (
    <main className="bg-[#F8F9FA] min-h-screen pb-20">
      <div className="max-w-[1280px] mx-auto px-6 py-6 space-y-8">
        {/* Top Cover Banner */}
        <div className="relative aspect-[21/9] sm:aspect-[2.4/1] rounded-3xl overflow-hidden shadow-sm">
          <img
            src={detail.image}
            alt={detail.fullTitle}
            className="w-full h-full object-cover cursor-pointer"
            onClick={() => setShowGallery(true)}
          />

          {/* Back Button */}
          <button
            onClick={() => window.history.back()}
            type="button"
            className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-gray-800 shadow-md hover:bg-white transition-colors"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
          </button>

          {/* Thumbnail Overlay */}
          <div
            className="absolute bottom-4 right-4 flex items-center gap-2 cursor-pointer"
            onClick={() => setShowGallery(true)}
          >
            {detail.galleryImages.slice(0, 2).map((img, i) => (
              <div key={i} className="w-14 h-10 rounded-lg overflow-hidden border-2 border-white shadow-sm">
                <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
              </div>
            ))}
            <div className="w-14 h-10 rounded-lg bg-black/60 backdrop-blur-md border-2 border-white text-white flex items-center justify-center text-xs font-bold shadow-sm hover:bg-black/80 transition-colors">
              +12
            </div>
          </div>
        </div>


        {/* Tags & Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-wider">
            {detail.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full bg-[#FDF4F0] text-[#A85526]">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            {detail.fullTitle}
          </h1>

          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            {detail.description}
          </p>

          {/* Curator Info */}
          <div className="flex items-center gap-3 pt-2">
            <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border border-gray-300">
              <img
                src={detail.curatorAvatar || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"}
                alt={detail.curatorName}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-900">Curated by {detail.curatorName}</div>
              <div className="text-[11px] text-gray-400">{detail.curatorRole}</div>
            </div>
          </div>
        </div>

        {/* Main Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 pt-6">
          {/* Left Timeline */}
          <div className="lg:col-span-2 flex flex-col sm:flex-row gap-8">
            {/* Vertical Days Switcher */}
            <div className="sm:w-48 shrink-0 flex sm:flex-col gap-1 border-b sm:border-b-0 sm:border-r border-gray-200/80 pb-4 sm:pb-0 pr-0 sm:pr-4">
              {detail.days.map((d) => {
                const isActive = activeDay === d.dayNumber
                return (
                  <button
                    key={d.dayNumber}
                    onClick={() => setActiveDay(d.dayNumber)}
                    className={`text-left px-3 py-2 text-xs font-medium rounded-lg transition-colors border-l-2 ${
                      isActive
                        ? 'border-[#A85526] text-gray-900 font-bold bg-[#FDF4F0]/50'
                        : 'border-transparent text-gray-500 hover:text-gray-800'
                    }`}
                    type="button"
                  >
                    {d.label}
                  </button>
                )
              })}
            </div>

            {/* Day Entries Timeline */}
            <div className="flex-1 space-y-8">
              <div className="text-xs text-gray-400 font-medium">Day {currentDay.dayNumber}</div>
              <h2 className="font-serif text-2xl font-bold text-gray-900 -mt-6">
                {currentDay.title}
              </h2>

              <div className="space-y-8">
                {currentDay.entries.map((entry, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm space-y-3">
                    <div className="flex items-center justify-between text-xs text-gray-400 font-mono">
                      <span className="flex items-center gap-2 text-gray-900 font-bold font-sans text-sm">
                        <span className="w-2.5 h-2.5 rounded-full border-2 border-[#0D3B36] bg-white inline-block" />
                        {entry.title}
                      </span>
                      <span>{entry.time}</span>
                    </div>

                    <p className="text-xs text-gray-600 leading-relaxed pl-4">
                      {entry.description}
                    </p>

                    {entry.image && (
                      <div className="pl-4 pt-2">
                        <img
                          src={entry.image}
                          alt={entry.title}
                          className="rounded-xl w-full max-h-48 object-cover shadow-sm border border-gray-100"
                        />
                      </div>
                    )}

                    {entry.curatorTip && (
                      <div className="ml-4 mt-4 bg-[#FDF4F0] border border-[#A85526]/10 rounded-xl p-4 flex items-start gap-3 text-xs text-gray-700">
                        <span className="material-symbols-outlined text-[#A85526] text-base shrink-0">
                          explore
                        </span>
                        <div>
                          <span className="font-bold text-gray-900 block mb-0.5">Curator's Tip</span>
                          <span className="text-gray-600 leading-relaxed">{entry.curatorTip}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Pricing / Booking Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm space-y-6 sticky top-24">
              <div>
                <div className="font-serif text-3xl font-bold text-gray-900">
                  {detail.price} <span className="text-xs font-sans text-gray-400 font-normal">/ person</span>
                </div>
                <div className="text-xs text-gray-400 mt-1">{detail.priceNote}</div>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                    SELECT DATES
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      readOnly
                      value="Sep 12 - Sep 18, 2024"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-xs text-gray-800 font-medium focus:outline-none"
                    />
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base">
                      calendar_today
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                    GUESTS
                  </label>
                  <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-gray-800 font-medium focus:outline-none cursor-pointer">
                    <option>2 Adults</option>
                    <option>1 Adult</option>
                    <option>3 Adults</option>
                  </select>
                </div>
              </div>

              {bookingConfirmed ? (
                <div className="bg-[#0D3B36]/10 text-[#0D3B36] p-4 rounded-xl text-center text-xs font-semibold space-y-1">
                  <div>✓ Booking Request Sent!</div>
                  <div className="text-[10px] text-gray-500 font-normal">Our concierge will contact you within 2 hours.</div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setBookingConfirmed(true)}
                  className="w-full bg-[#0D3B36] text-white py-3.5 rounded-xl font-semibold text-xs hover:bg-[#082824] transition-colors shadow-sm"
                >
                  Request to Book
                </button>
              )}

              <div className="text-center text-[11px] text-gray-400">
                You won't be charged yet.
              </div>
            </div>
          </aside>
        </div>

        {/* Gallery Lightbox Modal */}
        {showGallery && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6" onClick={() => setShowGallery(false)}>
            <div className="bg-white rounded-3xl max-w-3xl w-full p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                <h3 className="font-serif font-bold text-gray-900 text-lg">Photo Gallery</h3>
                <button type="button" onClick={() => setShowGallery(false)} className="text-gray-400 hover:text-gray-600">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto p-2">
                {[detail.image, ...detail.galleryImages].map((img, i) => (
                  <img key={i} src={img} alt="Gallery" className="rounded-xl aspect-[4/3] object-cover w-full shadow-sm" />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* What's Included */}

        <div className="pt-12 border-t border-gray-200/80 space-y-6">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">What's Included</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {detail.included.map((inc, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-[#0D3B36]">
                  <span className="material-symbols-outlined text-xl">{inc.icon}</span>
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-gray-900">{inc.title}</h4>
                  <p className="text-xs text-gray-500">{inc.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

