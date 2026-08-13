export type NavItem = {
  label: string
  href: string
}

export type Experience = {
  title: string
  region: string
  duration: string
  price: string
  image: string
  slug: string
  tags: string[]
}

export const navItems: NavItem[] = [
  { label: 'Explore', href: '/explore' },
  { label: 'Flights', href: '/flights' },
  { label: 'Stays', href: '/stays' },
  { label: 'How it works', href: '/#how-it-works' },
]

export const heroImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCEEhLvYhwWHNqacKjjRAunDjRKLnTkUaC8I5ZujxvqZrxHU5g1-h3si_SIwK-jm8XGYhRuQeWuOcXcIlmKavlBP_HRV32OGpHLS6xbaexNuriSRMf3gqlFlwDzAh2IcJfBmoYanfr4rKI-rWypKZlzaoBrpVjsIZqTmsPZq0kQzjA5YXALu5Yg8QExLOVnTfA7lPT_2InG9xEbHj4yPpXQXujgtl-qGXs-VReZAE-rRXvXlz1Kq6k'

export const experiences: Experience[] = [
  {
    title: 'The Amalfi Dream',
    region: 'Italy',
    duration: '8 days',
    price: '$4,820',
    slug: 'amalfi-dream',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBmtvMiIWjlx102Dz7sx6dF94e5H2edV1xEt9FfcoYMLAMdskoZkSDuv9kqXV7oPZ31Vyfgk-LhYYjbcU5HWXY_ZAWKbxPTi5xWPdhHz3BNGONOfkbdsb76JIznmaaq3cFO10TEQHoJaRO5MyOQkrcWPlvUXGnGDYtunHr1nBreDwZ3ecKUgMwMM_lw2fcMXRvDwTslDgC3NlFWac5daAzuwfARKZdD3TJZiSFT4f1SFC9CqOVxfb0',
    tags: ['Coastal', 'Gastronomy', 'Luxury'],
  },
  {
    title: 'Marrakech at Dusk',
    region: 'Morocco',
    duration: '6 days',
    price: '$3,140',
    slug: 'marrakech-dusk',
    image:
      'https://images.unsplash.com/photo-1539650116574-75c0c6d72b04?auto=format&fit=crop&w=1200&q=80',
    tags: ['Desert', 'Design', 'Culture'],
  },
  {
    title: 'Kyoto in Quiet Season',
    region: 'Japan',
    duration: '7 days',
    price: '$4,090',
    slug: 'kyoto-quiet-season',
    image:
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
    tags: ['Cultural', 'Garden', 'Cuisine'],
  },
]
