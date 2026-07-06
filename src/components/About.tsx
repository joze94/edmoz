export default function About() {
  return (
    <section id="about" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-600">
              — About Edomoz
            </div>
            <h2 className="font-display text-4xl font-bold leading-tight text-forest-800 md:text-5xl">
              Three disciplines.
              <br />
              <span className="italic text-brand-600">One vision</span> for Uganda.
            </h2>
          </div>

          <div className="md:col-span-7">
            <p className="text-lg leading-relaxed text-forest-900/80">
              Founded in the heart of Kampala, Edomoz brings together three
              interlocking pillars — <strong>construction</strong>,
              <strong> consultancy</strong>, and <strong>agriculture</strong> —
              under one committed team. We believe infrastructure, expertise
              and food security are the foundations of any thriving nation, and
              we work tirelessly to strengthen all three across East Africa.
            </p>
            <p className="mt-5 text-base leading-relaxed text-forest-900/70">
              From commercial buildings in Kololo to advisory work for regional
              development agencies and commercial farms across the Central and
              Western regions, our work is defined by integrity, craftsmanship,
              and a deep respect for the land and people we serve.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {[
                {
                  title: "Integrity",
                  body: "Transparent pricing, honest timelines, accountable teams on every site.",
                },
                {
                  title: "Craftsmanship",
                  body: "International standards applied with deep local understanding.",
                },
                {
                  title: "Sustainability",
                  body: "Materials, methods and crops that respect Uganda's future.",
                },
              ].map((v) => (
                <div
                  key={v.title}
                  className="rounded-2xl border border-brand-100 bg-white p-6"
                >
                  <div className="font-display text-xl font-semibold text-forest-800">
                    {v.title}
                  </div>
                  <p className="mt-2 text-sm text-forest-900/70">{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
