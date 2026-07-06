const reasons = [
  {
    icon: "🏗️",
    title: "Local Expertise",
    body: "Deep Kampala roots with a network spanning every region of Uganda.",
  },
  {
    icon: "📐",
    title: "International Standards",
    body: "Certified processes, transparent reporting, and auditable quality.",
  },
  {
    icon: "🤝",
    title: "One-Stop Partnership",
    body: "Construction, consultancy and agriculture — under one roof, one team.",
  },
  {
    icon: "🌱",
    title: "Sustainable by Design",
    body: "Eco-conscious materials, crop practices and procurement decisions.",
  },
  {
    icon: "⏱️",
    title: "On Time, On Budget",
    body: "Proactive project controls that keep milestones and margins intact.",
  },
  {
    icon: "🇺🇬",
    title: "Made for East Africa",
    body: "Solutions designed for our climate, economy and communities.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="bg-brand-50 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 max-w-2xl">
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-600">
            — Why Edomoz
          </div>
          <h2 className="font-display text-4xl font-bold leading-tight text-forest-800 md:text-5xl">
            A partner that delivers —{" "}
            <span className="italic text-brand-600">every time</span>.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="rounded-3xl border border-brand-100 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="text-4xl">{r.icon}</div>
              <h3 className="mt-5 font-display text-xl font-bold text-forest-800">
                {r.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-forest-900/70">
                {r.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
