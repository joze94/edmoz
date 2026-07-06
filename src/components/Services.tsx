const services = [
  {
    tag: "01",
    title: "Construction",
    img: "/images/construction.jpg",
    summary:
      "Residential, commercial and civil works — from concept drawings to handed-over keys.",
    points: [
      "Residential & commercial builds",
      "Renovations & fit-outs",
      "Civil & infrastructure works",
      "Project management",
    ],
  },
  {
    tag: "02",
    title: "Consultancy",
    img: "/images/consultancy.jpg",
    summary:
      "Strategic advisory, feasibility studies and management consulting for public and private clients.",
    points: [
      "Business & strategy advisory",
      "Feasibility & market studies",
      "Procurement & contract support",
      "Monitoring & evaluation",
    ],
  },
  {
    tag: "03",
    title: "Agriculture",
    img: "/images/agriculture.jpg",
    summary:
      "Commercial farming, agro-processing partnerships and sustainable value-chain development.",
    points: [
      "Commercial crop production",
      "Farm setup & operations",
      "Agro-processing & supply",
      "Sustainable farming practices",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-forest-800 py-24 text-cream md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-500">
              — What We Do
            </div>
            <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
              Integrated services built around{" "}
              <span className="italic text-brand-200">real needs</span>.
            </h2>
          </div>
          <p className="max-w-md text-cream/70">
            Each pillar reinforces the others — our consultancy informs our
            construction; our agriculture keeps us rooted in the land.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="group flex flex-col overflow-hidden rounded-3xl bg-forest-900 transition hover:bg-forest-700"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-xs font-bold tracking-wider text-forest-800">
                  {s.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-8">
                <h3 className="font-display text-3xl font-bold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/70">
                  {s.summary}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        className="mt-0.5 flex-shrink-0 text-brand-500"
                      >
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                      <span className="text-cream/85">{p}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-200 transition group-hover:text-brand-500"
                >
                  Discuss a project
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
