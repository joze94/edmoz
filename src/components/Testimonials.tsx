const testimonials = [
  {
    quote:
      "Edomoz delivered our commercial complex on schedule and below budget. Their site management is world-class.",
    name: "Sarah N.",
    role: "Property Developer, Kampala",
  },
  {
    quote:
      "Their consultancy team gave us a feasibility study that actually changed the direction of our investment — for the better.",
    name: "David M.",
    role: "Managing Director, SME Client",
  },
  {
    quote:
      "Our maize yields doubled after Edomoz introduced modern farming practices. They care about outcomes, not just contracts.",
    name: "Grace A.",
    role: "Cooperative Chair, Mubende",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-forest-800 py-24 text-cream md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 max-w-2xl">
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-500">
            — Client Voices
          </div>
          <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
            Trusted by developers, farmers and{" "}
            <span className="italic text-brand-200">institutions</span>.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col justify-between rounded-3xl bg-forest-900 p-8"
            >
              <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor" className="text-brand-500">
                <path d="M7 7h4v4H8c0 2 1 3 3 3v3c-4 0-6-2-6-6V7zm9 0h4v4h-3c0 2 1 3 3 3v3c-4 0-6-2-6-6V7z" />
              </svg>
              <blockquote className="mt-6 text-lg leading-relaxed text-cream/90">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 border-t border-cream/10 pt-4">
                <div className="font-semibold text-brand-200">{t.name}</div>
                <div className="text-xs uppercase tracking-wider text-cream/60">
                  {t.role}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
