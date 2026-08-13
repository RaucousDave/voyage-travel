import { createFileRoute } from "@tanstack/react-router";
import { flightResults, priceTrends } from "../data";
import { useState } from "react";


export const Route = createFileRoute("/flights")({
  component: FlightsPage,
});

function FlightsPage() {
  const [selectedFlight, setSelectedFlight] = useState<number | null>(null)
  const [showModifySearch, setShowModifySearch] = useState(false)
  const [activeDateIndex, setActiveDateIndex] = useState(2)

  return (
    <main className="bg-[#F8F9FA] min-h-screen pb-16">
      {/* Top Search Bar */}
      <div className="bg-white border-b border-gray-200/80 sticky top-18 z-40">
        <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
              <span className="material-symbols-outlined text-lg">search</span>
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold text-gray-900 leading-tight">
                NYC → LHR
              </h1>
              <p className="text-xs text-gray-500">
                Oct 12 — Oct 26 · 2 Adults, Economy
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowModifySearch(!showModifySearch)}
            className="border border-gray-300 text-gray-800 text-xs font-semibold px-5 py-2.5 rounded-full hover:bg-gray-50 transition-colors cursor-pointer"
          >
            Modify Search
          </button>
        </div>

        {/* Modify Search Drawer */}
        {showModifySearch && (
          <div className="bg-gray-50 border-t border-gray-200 px-6 py-4 max-w-[1280px] mx-auto flex flex-wrap gap-4 items-center">
            <input type="text" defaultValue="NYC" className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium w-28" />
            <span className="text-gray-400">→</span>
            <input type="text" defaultValue="LHR" className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium w-28" />
            <input type="text" defaultValue="Oct 12 - Oct 26" className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium w-40" />
            <button
              onClick={() => setShowModifySearch(false)}
              className="bg-[#0D3B36] text-white text-xs px-4 py-2 rounded-xl font-semibold hover:bg-[#082824]"
            >
              Update Results
            </button>
          </div>
        )}
      </div>

      <div className="max-w-[1280px] mx-auto px-6 py-8 flex flex-col md:flex-row gap-8">
        {/* Left Filters Sidebar */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm space-y-6">
            {/* Stops */}
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-3">
                STOPS
              </h3>
              <div className="space-y-2 text-xs text-gray-700">
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded accent-[#0D3B36]" />
                    <span className="font-medium">Nonstop</span>
                  </span>
                  <span className="text-gray-400">$850+</span>
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded accent-[#0D3B36]" />
                    <span className="font-medium">1 Stop</span>
                  </span>
                  <span className="text-gray-400">$620+</span>
                </label>
              </div>
            </div>

            {/* Airlines */}
            <div className="pt-4 border-t border-gray-100">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-3">
                AIRLINES
              </h3>
              <div className="space-y-2 text-xs text-gray-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded accent-[#0D3B36]" />
                  <span>British Airways</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded accent-[#0D3B36]" />
                  <span className="font-semibold text-gray-900">Virgin Atlantic</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded accent-[#0D3B36]" />
                  <span>Delta</span>
                </label>
              </div>
            </div>

            {/* Price Range */}
            <div className="pt-4 border-t border-gray-100">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-3">
                PRICE RANGE
              </h3>
              <div className="relative py-2">
                <div className="h-1 bg-gray-200 rounded-full relative">
                  <div className="absolute left-1/4 right-1/4 h-full bg-[#A85526] rounded-full" />
                </div>
                <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-[#A85526] shadow cursor-pointer" />
                <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-[#A85526] shadow cursor-pointer" />
              </div>
              <div className="flex justify-between text-xs text-gray-500 font-medium mt-1">
                <span>$500</span>
                <span>$1,200</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Main Content */}
        <div className="flex-1 space-y-6">
          {/* Price Trends Chart Card */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-xl font-bold text-gray-900">Price trends</h2>
              <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                Based on your dates
              </span>
            </div>

            <div className="flex items-end justify-between h-28 gap-2 pt-4 px-2">
              {priceTrends.map((trend, index) => {
                const isSelected = activeDateIndex === index
                return (
                  <div
                    key={trend.date}
                    onClick={() => setActiveDateIndex(index)}
                    className="flex-1 flex flex-col items-center gap-2 group cursor-pointer"
                  >
                    <div className="w-full max-w-[40px] bg-gray-100 rounded-t-lg relative flex flex-col justify-end" style={{ height: `${(trend.price / 800) * 100}%` }}>
                      <div
                        className={`w-full h-full rounded-t-lg transition-colors ${
                          isSelected ? 'bg-[#A85526]' : 'bg-gray-200 group-hover:bg-gray-300'
                        }`}
                      />
                      {isSelected && (
                        <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                          ${trend.price}
                        </div>
                      )}
                    </div>
                    <span className={`text-[10px] ${isSelected ? 'font-bold text-gray-900' : 'text-gray-400'}`}>
                      {trend.date}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Results Header */}
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-600 font-medium">Showing 142 results</span>
            <div className="flex items-center gap-1.5 text-gray-500">
              <span>Sort by:</span>
              <select className="bg-transparent font-semibold text-gray-900 focus:outline-none cursor-pointer">
                <option>Recommended</option>
                <option>Price (Lowest)</option>
                <option>Duration (Shortest)</option>
              </select>
            </div>
          </div>

          {/* Flight Results Cards */}
          <div className="space-y-4">
            {flightResults.map((flight, idx) => {
              const isSelected = selectedFlight === idx
              return (
                <div
                  key={idx}
                  className={`bg-white rounded-2xl p-6 border transition-colors shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6 ${
                    isSelected ? 'border-[#0D3B36] ring-1 ring-[#0D3B36]' : 'border-gray-200/80'
                  }`}
                >
                  {/* Airline & Times */}
                  <div className="flex items-center gap-4 min-w-[140px]">
                    <div className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-lg text-gray-600 bg-gray-50">
                      ✈
                    </div>
                    <div>
                      <div className="font-serif text-2xl font-bold text-gray-900 leading-none mb-1">
                        {flight.departureTime}
                      </div>
                      <div className="text-xs text-gray-400">{flight.departureAirport}</div>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="flex-1 flex flex-col items-center">
                    <span className="text-xs text-gray-400 mb-1">{flight.duration}</span>
                    <div className="w-full flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full border border-gray-400 bg-white" />
                      <div className="flex-1 h-[1px] bg-gray-300 relative flex items-center justify-center">
                        <span className="material-symbols-outlined text-gray-400 text-xs bg-white px-1">
                          flight_takeoff
                        </span>
                      </div>
                      <div className="w-2 h-2 rounded-full border border-gray-400 bg-white" />
                    </div>
                    <span className="text-xs text-gray-500 mt-1">
                      {flight.stops === 0 ? 'Nonstop' : `${flight.stops} Stop (${flight.stopCity})`}
                    </span>
                  </div>

                  {/* Arrival */}
                  <div className="min-w-[100px]">
                    <div className="font-serif text-2xl font-bold text-gray-900 leading-none mb-1 flex items-start">
                      {flight.arrivalTime}
                      {flight.nextDay && <span className="text-xs text-[#A85526] font-sans font-bold ml-0.5">+1</span>}
                    </div>
                    <div className="text-xs text-gray-400">{flight.arrivalAirport}</div>
                  </div>

                  {/* Pricing & CTA */}
                  <div className="sm:border-l sm:border-gray-100 sm:pl-6 text-right flex flex-col items-end shrink-0">
                    {flight.originalPrice && (
                      <span className="text-xs text-gray-400 line-through mb-0.5">{flight.originalPrice}</span>
                    )}
                    <span className="font-serif text-3xl font-bold text-gray-900 leading-none mb-1">
                      {flight.price}
                    </span>
                    <span className="text-[10px] text-gray-400 mb-3">Round trip / person</span>
                    <button
                      type="button"
                      onClick={() => setSelectedFlight(isSelected ? null : idx)}
                      className={`w-full sm:w-28 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#A85526] text-white'
                          : idx === 0
                          ? 'bg-[#0D3B36] text-white hover:bg-[#082824]'
                          : 'border border-gray-300 text-gray-800 hover:bg-gray-50'
                      }`}
                    >
                      {isSelected ? 'Selected ✓' : 'Select'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Loading Section */}
          <div className="text-center pt-6 space-y-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-sm animate-spin">refresh</span>
              LOADING MORE OPTIONS...
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 opacity-60 flex items-center justify-between gap-4">
              <div className="w-10 h-10 rounded-xl bg-gray-100" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-100 rounded w-1/3 mx-auto" />
                <div className="h-2 bg-gray-100 rounded w-full" />
              </div>
              <div className="w-24 h-8 bg-gray-100 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}


