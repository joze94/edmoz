import { useState } from "react";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import { Link } from "react-router-dom";

type Category = "All" | "Construction" | "Consultancy" | "Agriculture";

const projects = [
  { title: "Ntinda Commercial Complex", category: "Construction" as const, location: "Kampala", year: "2024", size: "3,200 m²", img: "/images/construction.jpg" },
  { title: "Central Region Coffee Cooperative", category: "Agriculture" as const, location: "Mubende", year: "2023", size: "120 hectares", img: "/images/agriculture.jpg" },
  { title: "KCCA Urban Infrastructure Review", category: "Consultancy" as const, location: "Kampala", year: "2024", size: "City-wide study", img: "/images/consultancy.jpg" },
  { title: "Kololo Residential Estate", category: "Construction" as const, location: "Kampala", year: "2023", size: "18 townhouses", img: "/images/construction.jpg" },
  { title: "Maize Value-Chain Programme", category: "Agriculture" as const, location: "Western Uganda", year: "2022", size: "4,000 farmers", img: "/images/agriculture.jpg" },
  { title: "SME Growth Advisory", category: "Consultancy" as const, location: "East Africa", year: "2024", size: "24 clients", img: "/images/consultancy.jpg" },
  { title: "Muyenga Office Tower", category: "Construction" as const, location: "Kampala", year: "2022", size: "7 floors", img: "/images/construction.jpg" },
  { title: "Vanilla Outgrower Scheme", category: "Agriculture" as const, location: "Mukono", year: "2023", size: "500 outgrowers", img: "/images/agriculture.jpg" },
  { title: "Health Sector Procurement Review", category: "Consultancy" as const, location: "Uganda", year: "2023", size: "National", img: "/images/consultancy.jpg" },
];

const categories: Category[] = ["All", "Construction", "Consultancy", "Agriculture"];

export default function Projects() {
  const [filter, setFilter] = useState<Category>("All");

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <Layout>
      <PageHero
        eyebrow="Our Projects"
        title="Work we're proud to put our name on."
        subtitle="A selection of recent projects across our three disciplines — from buildings in Kampala to farms in the west and advisory engagements across the region."
        image="/images/construction.jpg"
        crumbs={[{ label: "Projects" }]}
      />

      {/* Stats */}
      <section className="bg-cream py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
          {[
            { n: "120+", l: "Projects Delivered" },
            { n: "15+", l: "Years Operating" },
            { n: "40+", l: "Repeat Clients" },
            { n: "8", l: "Districts Served" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <div className="font-display text-4xl font-bold text-forest-800 md:text-5xl">{s.n}</div>
              <div className="mt-2 text-xs uppercase tracking-wider text-forest-900/60">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="bg-cream pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex flex-wrap gap-3">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  filter === c
                    ? "bg-forest-800 text-cream"
                    : "border border-brand-200 bg-white text-forest-800 hover:bg-brand-50"
                }`}
              >
                {c}
                {c !== "All" && (
                  <span className="ml-2 text-xs opacity-60">
                    ({projects.filter((p) => p.category === c).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <article key={p.title} className="group relative overflow-hidden rounded-3xl bg-forest-800">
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
                  <div className="mt-2 flex items-center justify-between text-sm text-cream/70">
                    <span>📍 {p.location}</span>
                    <span className="rounded-full border border-cream/30 px-3 py-0.5 text-xs">
                      {p.size}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center text-forest-900/60">
              No projects in this category yet.
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-forest-800 py-20 text-cream">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Want your project to be next?
          </h2>
          <p className="mt-4 text-lg text-cream/70">
            We'd love to hear about what you're building, planning, or growing.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-500 px-8 py-4 text-sm font-semibold text-forest-900 transition hover:bg-brand-200"
          >
            Start a project
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
