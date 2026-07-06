import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import { Link } from "react-router-dom";

const timeline = [
  { year: "2009", title: "Founded in Kampala", body: "Started as a small construction outfit with 6 team members and a vision." },
  { year: "2013", title: "Consultancy arm launched", body: "Expanded into strategic advisory for SMEs and development partners." },
  { year: "2016", title: "Agriculture division", body: "Began commercial farming operations in the Central and Western regions." },
  { year: "2020", title: "100th project milestone", body: "Delivered our 100th project across construction and consultancy." },
  { year: "2024", title: "Regional expansion", body: "Now serving clients across Uganda, Rwanda, and South Sudan." },
];

const team = [
  {
    name: "Lotee Emmanuel",
    role: "Founder & CEO",
    bio: "Founder and Chief Executive Officer. Leads Edomoz with deep experience in construction and business development across East Africa. Direct line: +256 779 308 350.",
    img: "/images/ceo.jpg",
  },
  {
    name: "Katalikawe Joseph",
    role: "Head of Consultancy",
    bio: "Leads our strategy and advisory practice, bringing deep expertise in feasibility studies, public-sector engagement, and growth advisory across East Africa.",
    img: "/images/katalikawe.jpg",
  },
  { name: "Okello David", role: "Director of Agriculture", bio: "Agronomist specialising in sustainable value chains.", img: null },
  { name: "Akello Grace", role: "Head of Construction", bio: "Architect and project manager with 80+ builds delivered.", img: null },
];

export default function About() {
  return (
    <Layout>
      <PageHero
        eyebrow="About Us"
        title="Rooted in Kampala. Reaching across East Africa."
        subtitle="For over fifteen years, Edomoz has grown from a small construction firm into an integrated company spanning construction, consultancy, and agriculture — guided by one purpose: to build prosperity that lasts."
        image="/images/hero.jpg"
        crumbs={[{ label: "About Us" }]}
      />

      {/* Mission / Vision / Values */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { h: "Our Mission", body: "To deliver world-class construction, consultancy, and agricultural services that elevate Ugandan communities and enterprises." },
              { h: "Our Vision", body: "To be East Africa's most trusted integrated firm — the partner of choice for projects that shape the region's future." },
              { h: "Our Promise", body: "Transparent pricing, measurable outcomes, and relationships that outlast any single contract." },
            ].map((v) => (
              <div key={v.h} className="rounded-3xl border border-brand-100 bg-white p-8">
                <div className="mb-3 h-1 w-10 rounded-full bg-brand-500" />
                <h3 className="font-display text-2xl font-bold text-forest-800">{v.h}</h3>
                <p className="mt-3 text-sm leading-relaxed text-forest-900/70">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-brand-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-600">— Our Story</div>
              <h2 className="font-display text-4xl font-bold leading-tight text-forest-800 md:text-5xl">
                From one site to three disciplines.
              </h2>
            </div>
            <div className="md:col-span-7 space-y-5 text-base leading-relaxed text-forest-900/80">
              <p>
                Edomoz began in 2009 with a single residential build in Ntinda.
                What started as a founder's commitment to craftsmanship quickly
                attracted repeat clients — and bigger briefs.
              </p>
              <p>
                By 2013, those clients were asking us for advice beyond the
                build: feasibility studies, procurement strategy, operations
                planning. We launched our consultancy division to serve them
                properly.
              </p>
              <p>
                Three years later, we added agriculture — both because Uganda's
                fertile land deserves better stewardship and because many of our
                construction and consultancy clients were also farmers, traders,
                and processors. Today, the three divisions work as one team,
                sharing standards, systems, and values.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 max-w-2xl">
            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-600">— Milestones</div>
            <h2 className="font-display text-4xl font-bold leading-tight text-forest-800 md:text-5xl">
              The journey so far.
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-4 top-0 h-full w-0.5 bg-brand-200 md:left-1/2 md:-translate-x-1/2" />
            <div className="space-y-10">
              {timeline.map((t, i) => (
                <div
                  key={t.year}
                  className={`relative grid gap-4 md:grid-cols-2 md:gap-12 ${
                    i % 2 === 0 ? "" : "md:[direction:rtl]"
                  }`}
                >
                  <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-right" : "md:[direction:ltr]"}`}>
                    <div className="font-display text-2xl font-bold text-brand-600">{t.year}</div>
                    <h3 className="mt-1 font-display text-xl font-semibold text-forest-800">{t.title}</h3>
                    <p className="mt-2 text-sm text-forest-900/70">{t.body}</p>
                  </div>
                  <div className="hidden md:block" />
                  <span className="absolute left-4 top-2 h-3 w-3 -translate-x-1/2 rounded-full border-4 border-cream bg-brand-500 md:left-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-forest-800 py-20 text-cream md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 max-w-2xl">
            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-500">— Leadership</div>
            <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
              The people behind <span className="italic text-brand-200">Edomoz</span>.
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <div key={m.name} className="rounded-3xl bg-forest-900 p-6">
                <div className="grid aspect-square place-items-center overflow-hidden rounded-2xl bg-brand-500">
                  {m.img ? (
                    <img src={m.img} alt={m.name} className="h-full w-full object-cover" />
                  ) : (
                    <span className="font-display text-5xl font-bold text-forest-900">
                      {m.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  )}
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">{m.name}</h3>
                <div className="text-xs uppercase tracking-wider text-brand-200">{m.role}</div>
                <p className="mt-3 text-sm text-cream/70">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-display text-4xl font-bold text-forest-800 md:text-5xl">
            Ready to work with us?
          </h2>
          <p className="mt-4 text-lg text-forest-900/70">
            Tell us about your project and we'll be in touch within one business day.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest-800 px-8 py-4 text-sm font-semibold text-cream transition hover:bg-forest-700"
          >
            Start a conversation
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
