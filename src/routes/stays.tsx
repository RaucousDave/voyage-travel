import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/stays')({
  component: StaysPage,
})

const stays = [
  {
    name: 'Aman Kyoto',
    place: 'Kyoto, Japan',
    tone: 'Forest retreat',
    price: '$980',
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Villa Treville',
    place: 'Positano, Italy',
    tone: 'Cliffside suite',
    price: '$1,420',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Riad Yasmine',
    place: 'Marrakech, Morocco',
    tone: 'Courtyard riad',
    price: '$360',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
  },
]

function StaysPage() {
  return (
    <main className="bg-[#F8F9FA] min-h-screen py-12">
      <div className="max-w-[1280px] mx-auto px-6 space-y-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#A85526] bg-[#FDF4F0] px-3 py-1 rounded-full mb-3 inline-block">
              CURATED STAYS
            </span>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Premium Places to Pause
            </h1>
            <p className="text-sm text-gray-500 max-w-xl">
              Editorially selected hotels, villas, and retreats matched to Voyage itineraries.
            </p>
          </div>

          <div className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-sm min-w-[260px]">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">
              SEARCH STAYS
            </span>
            <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-3 py-2 bg-gray-50 text-xs text-gray-600">
              <span className="material-symbols-outlined text-base text-gray-400">hotel</span>
              <span>Any destination</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stays.map((stay) => (
            <article
              key={stay.name}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow group flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src={stay.image}
                  alt={stay.name}
                />
                <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {stay.tone}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h2 className="font-serif text-xl font-bold text-gray-900 mb-1 group-hover:text-[#0D3B36] transition-colors">
                    {stay.name}
                  </h2>
                  <p className="text-xs text-gray-400 mb-6">{stay.place}</p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-xs">
                  <div>
                    <span className="text-[10px] text-gray-400 block">From</span>
                    <span className="font-bold text-gray-900 text-sm">{stay.price} <span className="text-[10px] font-normal text-gray-400">/ night</span></span>
                  </div>
                  <button className="text-[#0D3B36] font-semibold flex items-center gap-1 hover:underline text-xs" type="button">
                    View Stay <span className="material-symbols-outlined text-xs">arrow_forward</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}

