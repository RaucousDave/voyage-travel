export default function Footer() {
  return (
    <footer className="bg-surface-container-low full-width py-stack-lg border-t border-outline-variant flat no shadows mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="flex flex-col gap-4">
          <div className="font-display-lg text-headline-md text-primary flex items-center gap-2">
            <span className="material-symbols-outlined text-[24px] text-secondary">explore</span>
            Voyage
          </div>
          <p className="font-body-md text-on-surface-variant max-w-xs">
            Curating exceptional journeys for the modern explorer. Discover the world with purpose.
          </p>
        </div>

        <FooterColumn title="Company" links={['About Us', 'Careers', 'Press']} />
        <FooterColumn title="Support" links={['Help Center', 'Privacy Policy', 'Terms of Service']} />

        <div className="flex flex-col gap-4">
          <h4 className="font-label-md text-on-surface uppercase tracking-wider mb-2">Newsletter</h4>
          <p className="font-body-md text-on-surface-variant text-sm">Inspiring destinations delivered weekly.</p>
          <div className="flex gap-2">
            <input className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2 font-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="Your email" type="email" />
            <button className="bg-primary-container text-white p-2 rounded-lg hover:bg-primary transition-colors" type="button">
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mt-stack-md pt-6 border-t border-outline-variant/30 text-center md:text-left">
        <p className="font-body-md  text-on-surface-variant text-sm">© {new Date().getFullYear()} Voyage Curated Travel. All rights reserved.</p>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="font-label-md text-on-surface uppercase tracking-wider mb-2">{title}</h4>
      {links.map((link) => (
        <a key={link} className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant hover:text-secondary dark:hover:text-secondary-fixed transition-colors Standard link hover transitions" href="#">
          {link}
        </a>
      ))}
    </div>
  )
}
