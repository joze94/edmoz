export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden">
      <img
        src="/images/hero.jpg"
        alt="Kampala cityscape"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-900/80 via-forest-900/60 to-forest-900/90" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-6 pb-20 pt-40">
        <div className="max-w-4xl animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cream/30 bg-cream/10 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-brand-500" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cream">
              Building Uganda's Future
            </span>
          </div>

          <h1 className="font-display text-5xl font-bold leading-[1.05] text-cream sm:text-6xl md:text-7xl lg:text-8xl">
            Constructing <span className="italic text-brand-200">prosperity</span>,
            <br />
            cultivating growth.
          </h1>

          <p className="mt-8 max-w-2xl text-lg text-cream/80 md:text-xl">
            Edomoz is a Kampala-based firm shaping East Africa through trusted
            construction, strategic consultancy, and sustainable agriculture —
            one project, one harvest, one partnership at a time.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-forest-900 transition hover:bg-brand-200"
            >
              Explore Our Services
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-7 py-3.5 text-sm font-semibold text-cream transition hover:bg-cream/10"
            >
              View Projects
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-cream/80">
            <span className="text-cream/60">Or talk to us directly:</span>
            <a
              href="tel:+256779308350"
              className="inline-flex items-center gap-2 rounded-full border border-brand-500/60 bg-brand-500/10 px-4 py-2 text-cream hover:bg-brand-500/20"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z" />
              </svg>
              +256 779 308 350
            </a>
            <a
              href="https://wa.me/256779308350?text=Hello%20Edomoz%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 font-semibold text-white hover:bg-[#1ebe5b]"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.464 3.488" />
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-8 border-t border-cream/20 pt-8 md:grid-cols-4">
          {[
            { n: "15+", l: "Years of Experience" },
            { n: "120+", l: "Projects Delivered" },
            { n: "3", l: "Sectors Served" },
            { n: "40+", l: "Trusted Clients" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-3xl font-bold text-cream md:text-4xl">
                {s.n}
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-cream/70">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 right-6 hidden text-xs uppercase tracking-[0.3em] text-cream/60 md:block">
        Scroll ↓
      </div>
    </section>
  );
}
