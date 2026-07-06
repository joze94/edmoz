const projects = [
  {
    title: "Ntinda Commercial Complex",
    category: "Construction",
    location: "Kampala",
    year: "2024",
    img: "/images/construction.jpg",
  },
  {
    title: "Central Region Coffee Cooperative",
    category: "Agriculture",
    location: "Mubende",
    year: "2023",
    img: "/images/agriculture.jpg",
  },
  {
    title: "KCCA Urban Infrastructure Review",
    category: "Consultancy",
    location: "Kampala",
    year: "2024",
    img: "/images/consultancy.jpg",
  },
  {
    title: "Kololo Residential Estate",
    category: "Construction",
    location: "Kampala",
    year: "2023",
    img: "/images/construction.jpg",
  },
  {
    title: "Maize Value-Chain Programme",
    category: "Agriculture",
    location: "Western Uganda",
    year: "2022",
    img: "/images/agriculture.jpg",
  },
  {
    title: "SME Growth Advisory",
    category: "Consultancy",
    location: "East Africa",
    year: "2024",
    img: "/images/consultancy.jpg",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-600">
              — Selected Work
            </div>
            <h2 className="font-display text-4xl font-bold leading-tight text-forest-800 md:text-5xl">
              Projects that shape{" "}
              <span className="italic text-brand-600">communities</span>.
            </h2>
          </div>
          <a
            href="#contact"
            className="text-sm font-semibold text-forest-800 underline decoration-brand-500 decoration-2 underline-offset-4 hover:text-brand-600"
          >
            Start your project →
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group relative overflow-hidden rounded-3xl bg-forest-800"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="mb-2 flex items-center gap-2 text-xs">
                  <span className="rounded-full bg-brand-500 px-3 py-1 font-semibold text-forest-900">
                    {p.category}
                  </span>
                  <span className="text-cream/70">{p.year}</span>
                </div>
                <h3 className="font-display text-2xl font-bold leading-tight text-cream">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm text-cream/70">{p.location}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
