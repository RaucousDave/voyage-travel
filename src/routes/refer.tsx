import { createFileRoute } from '@tanstack/react-router'
import { referralEntries } from '../data'
import { useState } from 'react'


export const Route = createFileRoute('/refer')({
  component: ReferPage,
})

function ReferPage() {
  const [copied, setCopied] = useState(false)
  const code = 'VOYAGE-ALEX24'

  const handleCopy = () => {
    navigator.clipboard.writeText(`https://voyage.travel/invite/${code}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const handleWhatsApp = () => {
    const text = encodeURIComponent(`Use my code ${code} to get $200 off your first curated journey on Voyage: https://voyage.travel/invite/${code}`)
    window.open(`https://wa.me/?text=${text}`, '_blank')
  }

  return (
    <main className="bg-[#F8F9FA] min-h-screen py-12">
      <div className="max-w-[1280px] mx-auto px-6 space-y-12">
        {/* Split Hero */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
              Invite & Earn
            </h1>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-lg">
              Share the curated travel experience with friends. When they book their first premium stay, you both receive a $200 travel credit toward your next journey.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-gray-100">
            <img
              src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1000&q=80"
              alt="Friends enjoying travel drinks"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Referral Code */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-gray-900 mb-1">Your Referral Code</h3>
              <p className="text-xs text-gray-500 mb-4">Share this unique link with your network.</p>

              <div
                onClick={handleCopy}
                className="bg-gray-100/80 rounded-xl p-3 flex items-center justify-between text-xs font-mono font-bold text-gray-800 border border-gray-200/60 mb-3 cursor-pointer hover:bg-gray-200/60 transition-colors"
              >
                <span>{code}</span>
                <span className="material-symbols-outlined text-gray-400 text-base">
                  {copied ? 'check' : 'content_copy'}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={handleCopy}
                className="w-full bg-[#0D3B36] text-white py-2.5 rounded-xl font-medium text-xs hover:bg-[#082824] transition-colors flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm">{copied ? 'check' : 'link'}</span>
                {copied ? 'Copied Link!' : 'Copy Link'}
              </button>
              <button
                type="button"
                onClick={handleWhatsApp}
                className="w-full bg-white border border-gray-200 text-gray-700 py-2.5 rounded-xl font-medium text-xs hover:bg-gray-50 transition-colors flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm">chat_bubble</span>
                Share to WhatsApp
              </button>
            </div>
          </div>


          {/* Card 2: 1. Invite */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm flex flex-col justify-start space-y-4">
            <div className="w-10 h-10 rounded-full bg-[#FDF4F0] text-[#A85526] flex items-center justify-center border border-[#A85526]/10">
              <span className="material-symbols-outlined text-lg">send</span>
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-gray-900 mb-2">1. Invite</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Send your unique referral link to friends seeking elevated travel experiences.
              </p>
            </div>
          </div>

          {/* Card 3: 2. They Book */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm flex flex-col justify-start space-y-4">
            <div className="w-10 h-10 rounded-full bg-[#FDF4F0] text-[#A85526] flex items-center justify-center border border-[#A85526]/10">
              <span className="material-symbols-[#A85526] material-symbols-outlined text-lg">confirmation_number</span>
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-gray-900 mb-2">2. They Book</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Your friend books their first qualifying stay or flight using your link.
              </p>
            </div>
          </div>

          {/* Card 4: 3. Earn */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm flex flex-col justify-start space-y-4">
            <div className="w-10 h-10 rounded-full bg-[#FDF4F0] text-[#A85526] flex items-center justify-center border border-[#A85526]/10">
              <span className="material-symbols-outlined text-lg">account_balance_wallet</span>
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-gray-900 mb-2">3. Earn</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Once their trip is completed, a $200 credit is applied to both your accounts.
              </p>
            </div>
          </div>
        </div>

        {/* Referral Status Table Card */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-sm space-y-6">
          <h2 className="font-serif text-2xl font-bold text-gray-900">Referral Status</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-gray-100 text-gray-400 font-semibold bg-gray-50/50">
                  <th className="py-3 px-4 rounded-l-lg">Contact</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Date Sent</th>
                  <th className="py-3 px-4 rounded-r-lg">Reward</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {referralEntries.map((entry, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-4 font-semibold text-gray-900">{entry.contact}</td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-[10px] font-medium ${
                          entry.status === 'Rewarded'
                            ? 'bg-gray-100 text-gray-700'
                            : entry.status === 'Joined'
                            ? 'bg-[#FDF4F0] text-[#A85526]'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {entry.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-gray-500">{entry.dateSent}</td>
                    <td className="py-4 px-4">
                      <span
                        className={
                          entry.reward.startsWith('+')
                            ? 'font-bold text-gray-900'
                            : 'italic text-gray-400'
                        }
                      >
                        {entry.reward}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  )
}

