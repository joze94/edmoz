import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-cream font-display text-xl font-bold text-forest-800">
                E
              </span>
              <span className="font-display text-2xl font-bold">Edomoz</span>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/60">
              A Kampala-based firm delivering excellence across construction,
              consultancy and agriculture — building Uganda's future, today.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {["LinkedIn", "Twitter", "Facebook", "Instagram"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="rounded-full border border-cream/20 px-4 py-1.5 text-xs text-cream/80 transition hover:bg-cream/10"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-brand-200">
              Contact
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-cream/70">
              <li><a href="tel:+256779308350" className="hover:text-brand-200">📞 +256 779 308 350</a></li>
              <li><a href="https://wa.me/256779308350" target="_blank" rel="noopener noreferrer" className="hover:text-brand-200">💬 WhatsApp</a></li>
              <li><a href="mailto:hello@edomoz.co.ug" className="hover:text-brand-200">✉️ hello@edomoz.co.ug</a></li>
              <li>📍 Plot 14, Kampala Road</li>
            </ul>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-brand-200 mt-8">
              Explore
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-cream/70">
              <li><Link to="/about" className="hover:text-brand-200">About Us</Link></li>
              <li><Link to="/services" className="hover:text-brand-200">Services</Link></li>
              <li><Link to="/projects" className="hover:text-brand-200">Projects</Link></li>
              <li><Link to="/contact" className="hover:text-brand-200">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-brand-200">
              Services
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-cream/70">
              <li><Link to="/services#construction" className="hover:text-brand-200">Construction</Link></li>
              <li><Link to="/services#consultancy" className="hover:text-brand-200">Consultancy</Link></li>
              <li><Link to="/services#agriculture" className="hover:text-brand-200">Agriculture</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/50 md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} Edomoz Ltd. All rights reserved.</div>
          <div>Plot 14, Kampala Road · Kampala, Uganda</div>
        </div>
      </div>
    </footer>
  );
}
