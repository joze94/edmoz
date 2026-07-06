import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import { Link } from "react-router-dom";

const services = [
  {
    id: "construction",
    tag: "01",
    title: "Construction",
    img: "/images/construction.jpg",
    summary:
      "End-to-end building services — from architectural concept and permits, through construction, to handover and aftercare.",
    capabilities: [
      "Residential builds (villas, apartments, estates)",
      "Commercial & mixed-use developments",
      "Renovations, extensions & interior fit-outs",
      "Civil works: roads, drainage, utilities",
      "Turnkey project delivery",
      "Design-build partnerships",
    ],
    process: [
      { step: "01", t: "Brief & Site Visit", d: "We meet, listen, and walk the site together." },
      { step: "02", t: "Design & Costing", d: "Drawings, bill of quantities, transparent quote." },
      { step: "03", t: "Mobilisation", d: "Permits, site setup, materials procurement." },
      { step: "04", t: "Construction", d: "Weekly progress reports, quality checkpoints." },
      { step: "05", t: "Handover", d: "Snagging, documentation, defects-liability period." },
    ],
  },
  {
    id: "consultancy",
    tag: "02",
    title: "Consultancy",
    img: "/images/consultancy.jpg",
    summary:
      "Strategic advisory, feasibility analysis, and operational consulting for private businesses, public agencies, and development partners.",
    capabilities: [
      "Business strategy & growth advisory",
      "Feasibility studies & market research",
      "Procurement & contract management",
      "Monitoring, evaluation & learning (MEL)",
      "Governance & institutional strengthening",
      "Sector diagnostics (agriculture, infrastructure)",
    ],
    process: [
      { step: "01", t: "Discovery", d: "Stakeholder interviews and desktop research." },
      { step: "02", t: "Analysis", d: "Data collection, modelling, benchmarking." },
      { step: "03", t: "Recommendations", d: "Prioritised action plan with clear owners." },
      { step: "04", t: "Implementation Support", d: "Embedded advisors, monthly check-ins." },
    ],
  },
  {
    id: "agriculture",
    tag: "03",
    title: "Agriculture",
    img: "/images/agriculture.jpg",
    summary:
      "Commercial farming, agro-processing partnerships, and sustainable value-chain development — focused on Uganda's staple and export crops.",
    capabilities: [
      "Commercial crop production (maize, coffee, beans)",
      "Farm setup: land prep, irrigation, mechanisation",
      "Outgrower schemes & cooperative partnerships",
      "Post-harvest handling & agro-processing",
      "Export compliance & certification",
      "Sustainable & regenerative practices",
    ],
    process: [
      { step: "01", t: "Land & Soil Assessment", d: "Agronomic baseline and suitability." },
      { step: "02", t: "Farm Plan", d: "Crop rotation, inputs, staffing, budget." },
      { step: "03", t: "Operations", d: "Planting, crop management, harvest logistics." },
      { step: "04", t: "Market Linkages", d: "Buyers, processors, and export channels." },
    ],
  },
];

export default function Services() {
  return (
    <Layout>
      <PageHero
        eyebrow="Our Services"
        title="Three disciplines, one integrated team."
        subtitle="Whether you need a building raised, a strategy sharpened, or a farm scaled — our specialists collaborate under one roof to deliver measurable outcomes."
        image="/images/consultancy.jpg"
        crumbs={[{ label: "Services" }]}
      />

      {/* Service list */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 space-y-28">
          {services.map((s, idx) => (
            <div
              key={s.id}
              id={s.id}
              className={`grid gap-12 md:grid-cols-12 ${idx % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""}`}
            >
              <div className="md:col-span-5">
                <div className="overflow-hidden rounded-3xl">
                  <img src={s.img} alt={s.title} className="h-full w-full object-cover aspect-[4/5]" />
                </div>
              </div>

              <div className="md:col-span-7">
                <div className="flex items-center gap-4">
                  <span className="font-display text-5xl font-bold text-brand-600">{s.tag}</span>
                  <span className="h-px flex-1 bg-brand-200" />
                </div>
                <h2 className="mt-4 font-display text-4xl font-bold text-forest-800 md:text-5xl">
                  {s.title}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-forest-900/80">{s.summary}</p>

                <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
                  Capabilities
                </h3>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {s.capabilities.map((c) => (
                    <li key={c} className="flex items-start gap-3 text-sm text-forest-900/80">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mt-0.5 flex-shrink-0 text-brand-600">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                      {c}
                    </li>
                  ))}
                </ul>

                <h3 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
                  Our Process
                </h3>
                <ol className="mt-4 space-y-4">
                  {s.process.map((p) => (
                    <li key={p.step} className="flex gap-4 rounded-2xl border border-brand-100 bg-white p-4">
                      <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-forest-800 font-display text-sm font-bold text-cream">
                        {p.step}
                      </span>
                      <div>
                        <div className="font-semibold text-forest-800">{p.t}</div>
                        <div className="mt-0.5 text-sm text-forest-900/70">{p.d}</div>
                      </div>
                    </li>
                  ))}
                </ol>

                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest-800 px-6 py-3 text-sm font-semibold text-cream transition hover:bg-forest-700"
                >
                  Discuss your project
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cross-sell */}
      <section className="bg-brand-500 py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-forest-900 md:text-4xl">
            Not sure which service you need?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-forest-900/80">
            Most clients benefit from a combination. Book a free scoping call and we'll map out the right approach.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest-800 px-7 py-3.5 text-sm font-semibold text-cream hover:bg-forest-700"
          >
            Book a free call
          </Link>
        </div>
      </section>
    </Layout>
  );
}
