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
    <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg">
      <div className="flex flex-col md:flex-row justify-between gap-gutter mb-stack-md">
        <div>
          <p className="font-label-md text-label-md text-secondary uppercase tracking-wider mb-3">Curated stays</p>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-primary mb-2">Premium places to pause</h1>
          <p className="font-body-md text-on-surface-variant max-w-2xl">
            Editorially selected hotels, villas, and retreats matched to Voyage itineraries.
          </p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-[20px] shadow-ambient p-5 h-fit min-w-64">
          <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-2">Search</p>
          <div className="flex items-center gap-3 border border-outline-variant rounded-xl px-4 py-3 bg-surface">
            <span className="material-symbols-outlined text-[20px] text-on-surface-variant">hotel</span>
            <span className="font-body-md text-on-surface-variant">Any destination</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {stays.map((stay) => (
          <article
            key={stay.name}
            className="group bg-surface-container-lowest rounded-[20px] overflow-hidden shadow-ambient hover:shadow-lg transition-all duration-300 border border-outline-variant/10"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                src={stay.image}
                alt={stay.name}
              />
            </div>
            <div className="p-5">
              <p className="font-label-md text-label-md text-secondary uppercase tracking-wider mb-2">{stay.tone}</p>
              <h2 className="font-headline-md text-primary mb-2">{stay.name}</h2>
              <p className="font-body-md text-on-surface-variant mb-5">{stay.place}</p>
              <div className="flex items-end justify-between pt-4 border-t border-outline-variant/20">
                <div>
                  <span className="block text-xs font-label-md text-on-surface-variant mb-1">From</span>
                  <span className="font-headline-md text-secondary">{stay.price}</span>
                </div>
                <button className="font-label-md text-primary hover:underline flex items-center gap-1" type="button">
                  View Stay <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
