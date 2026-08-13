import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/explore')({
  component: ExplorePage,
})

const cards = [
  {
    slug: 'kyoto-quiet-season',
    tags: ['Japan'],
    duration: '12 Days',
    route: 'Tokyo • Kyoto • Hakone',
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
    route: 'Florence • Siena • Chianti',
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
    route: 'Arenal • Monteverde • Manuel Antonio',
    title: 'Pura Vida Retreat: Cloud Forests & Coastlines',
    price: '$2,950',
    favorite: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAg_2xkh6T26SeSqleRnKCDZ9ij3tvgJqtlwHzf2-suqWt-paQPsv6cs8Y3kqbee78cDQPJfmIbdiEKu7-3_ovGp-XO04StLNy1pZ9K5_j6XocSNDUxHKuRrnYm5w3J5broIH0BLfg8Juw7KaCpD4OMD0T8TE7-lciuikuHMCzChpIpL7BFNvd75EsRBmLJvFOPTNCxQDsy19AfI36nwfgU3Qy25xC0G3kDft4tMHviffPaDW1nIio',
  },
]

function ExplorePage() {
  return (
    <main className="flex-grow flex flex-col md:flex-row w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-md gap-gutter">
      <aside className="w-full md:w-64 flex-shrink-0 mb-stack-md md:mb-0 sticky top-[100px] h-fit hidden md:block">
        <div className="bg-surface-container-lowest rounded-[20px] p-6 shadow-ambient border border-outline-variant/20">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Filters</h2>
            <button className="text-secondary text-sm hover:underline font-label-md" type="button">
              Clear All
            </button>
          </div>

          <div className="mb-6 border-b border-outline-variant/30 pb-6">
            <h3 className="font-headline-md text-[18px] mb-4 text-primary">Region</h3>
            <div className="space-y-3">
              <FilterInput type="checkbox" label="Europe" />
              <FilterInput type="checkbox" label="Asia" checked />
              <FilterInput type="checkbox" label="Americas" />
              <FilterInput type="checkbox" label="Africa" />
            </div>
          </div>

          <div className="mb-6 border-b border-outline-variant/30 pb-6">
            <h3 className="font-headline-md text-[18px] mb-4 text-primary">Duration</h3>
            <div className="space-y-3">
              <FilterInput type="radio" name="duration" label="1-3 Days" />
              <FilterInput type="radio" name="duration" label="4-7 Days" checked />
              <FilterInput type="radio" name="duration" label="8-14 Days" />
              <FilterInput type="radio" name="duration" label="14+ Days" />
            </div>
          </div>

          <div>
            <h3 className="font-headline-md text-[18px] mb-4 text-primary">Theme</h3>
            <div className="flex flex-wrap gap-2">
              <button className="px-4 py-2 rounded-full border border-outline-variant text-on-surface-variant font-label-md hover:border-primary hover:text-primary transition-all" type="button">
                Cultural
              </button>
              <button className="px-4 py-2 rounded-full bg-secondary-container/20 text-secondary border border-secondary/30 font-label-md transition-all" type="button">
                Luxury
              </button>
              <button className="px-4 py-2 rounded-full border border-outline-variant text-on-surface-variant font-label-md hover:border-primary hover:text-primary transition-all" type="button">
                Adventure
              </button>
              <button className="px-4 py-2 rounded-full border border-outline-variant text-on-surface-variant font-label-md hover:border-primary hover:text-primary transition-all" type="button">
                Nature
              </button>
              <button className="px-4 py-2 rounded-full border border-outline-variant text-on-surface-variant font-label-md hover:border-primary hover:text-primary transition-all" type="button">
                Culinary
              </button>
            </div>
          </div>

          <button className="w-full mt-8 bg-primary-container text-white font-label-md py-3 rounded-xl hover:bg-primary transition-colors" type="button">
            Apply Filters
          </button>
        </div>
      </aside>

      <div className="flex-grow flex flex-col">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-stack-md gap-4">
          <div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-primary mb-1">Curated Itineraries</h1>
            <p className="font-body-md text-on-surface-variant">24 exceptional journeys found for your criteria.</p>
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto">
            <button className="md:hidden flex items-center gap-2 px-4 py-2 border border-outline-variant rounded-xl font-label-md text-primary" type="button">
              <span className="material-symbols-outlined text-[20px]">tune</span>
              Filters
            </button>

            <div className="relative w-full sm:w-auto flex-grow sm:flex-grow-0">
              <select className="appearance-none w-full bg-surface-container-lowest border border-outline-variant rounded-xl pl-4 pr-10 py-2.5 font-label-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm cursor-pointer" defaultValue="Recommended">
                <option>Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Duration: Short to Long</option>
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
            </div>

            <div className="hidden sm:flex bg-surface-container-high rounded-xl p-1 shadow-inner border border-outline-variant/30">
              <button aria-label="Grid View" className="p-1.5 rounded-lg bg-surface-container-lowest text-primary shadow-sm transition-all" type="button">
                <span className="material-symbols-outlined text-[20px]">grid_view</span>
              </button>
              <button aria-label="Map View" className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary transition-all" type="button">
                <span className="material-symbols-outlined text-[20px]">map</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {cards.map((card) => (
            <ItineraryCard key={card.title} {...card} />
          ))}
          <SkeletonCard />
          <SkeletonCard className="hidden sm:flex" />
          <SkeletonCard className="hidden lg:flex" />
        </div>

        <div className="mt-stack-lg flex justify-center">
          <button className="px-8 py-3 border-2 border-outline-variant text-primary font-label-md rounded-xl hover:border-primary transition-colors flex items-center gap-2" type="button">
            Load More Journeys
            <span className="material-symbols-outlined text-[20px]">expand_more</span>
          </button>
        </div>
      </div>
    </main>
  )
}

function FilterInput({
  type,
  label,
  checked = false,
  name,
}: {
  type: 'checkbox' | 'radio'
  label: string
  checked?: boolean
  name?: string
}) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <input
        className={`${type === 'checkbox' ? 'form-checkbox rounded' : 'form-radio'} h-5 w-5 text-primary border-outline focus:ring-primary focus:ring-offset-0 bg-surface-container-lowest`}
        defaultChecked={checked}
        name={name}
        type={type}
      />
      <span className="font-body-md text-on-surface-variant group-hover:text-primary transition-colors">{label}</span>
    </label>
  )
}

function ItineraryCard({
  slug,
  tags,
  duration,
  route,
  title,
  price,
  favorite,
  image,
}: {
  slug: string
  tags: string[]
  duration: string
  route: string
  title: string
  price: string
  favorite: boolean
  image: string
}) {
  return (
    <Link className="group bg-surface-container-lowest rounded-[20px] overflow-hidden shadow-ambient hover:shadow-lg transition-all duration-300 border border-outline-variant/10 flex flex-col h-full cursor-pointer relative" params={{ slug }} to="/itineraries/$slug">
      <div className="absolute top-4 left-4 z-10 flex gap-2">
        {tags.map((tag, index) => (
          <span key={tag} className={index === 1 ? 'bg-secondary-container/90 backdrop-blur-sm text-on-secondary-container font-label-md text-xs px-3 py-1.5 rounded-full border border-white/20 shadow-sm' : 'bg-surface-container-lowest/90 backdrop-blur-sm text-primary font-label-md text-xs px-3 py-1.5 rounded-full border border-white/20 shadow-sm'}>
            {tag}
          </span>
        ))}
      </div>

      <div className="absolute top-4 right-4 z-10">
        <button className={favorite ? 'bg-surface-container-lowest/80 backdrop-blur-md p-2 rounded-full text-error transition-colors shadow-sm' : 'bg-surface-container-lowest/80 backdrop-blur-md p-2 rounded-full text-on-surface-variant hover:text-error transition-colors shadow-sm'} type="button">
          <span className={favorite ? 'material-symbols-outlined text-[20px] icon-fill' : 'material-symbols-outlined text-[20px]'}>
            favorite
          </span>
        </button>
      </div>

      <div className="aspect-[4/3] w-full overflow-hidden">
        <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" src={image} alt={title} />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center gap-2 mb-2 text-on-surface-variant font-label-md text-[12px]">
          <span className="material-symbols-outlined text-[16px]">schedule</span>
          <span>{duration}</span>
          <span className="w-1 h-1 rounded-full bg-outline-variant mx-1" />
          <span>{route}</span>
        </div>
        <h3 className="font-headline-md text-primary mb-3 group-hover:text-secondary transition-colors line-clamp-2">{title}</h3>
        <div className="mt-auto flex items-end justify-between pt-4 border-t border-outline-variant/20">
          <div>
            <span className="block text-xs font-label-md text-on-surface-variant mb-1">From</span>
            <span className="font-headline-md text-secondary">{price}</span>
          </div>
          <span className="font-label-md text-primary group-hover:underline flex items-center gap-1">
            View Details <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </span>
        </div>
      </div>
    </Link>
  )
}

function SkeletonCard({ className = '' }: { className?: string }) {
  return (
    <article className={`bg-surface-container-lowest rounded-[20px] overflow-hidden shadow-ambient border border-outline-variant/10 flex flex-col h-full opacity-60 ${className}`}>
      <div className="aspect-[4/3] w-full skeleton-shimmer" />
      <div className="p-5 flex flex-col flex-grow">
        <div className="h-4 w-1/2 skeleton-shimmer rounded mb-3" />
        <div className="h-6 w-full skeleton-shimmer rounded mb-2" />
        <div className="h-6 w-3/4 skeleton-shimmer rounded mb-6" />
        <div className="mt-auto flex items-end justify-between pt-4 border-t border-outline-variant/20">
          <div className="h-8 w-20 skeleton-shimmer rounded" />
          <div className="h-4 w-24 skeleton-shimmer rounded" />
        </div>
      </div>
    </article>
  )
}
