import { useState } from "react";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";

const faqs = [
  {
    q: "How quickly can you start a project?",
    a: "For consultancy and agriculture engagements, we typically kick off within 1–2 weeks. Construction projects depend on permits and site readiness, usually 4–8 weeks.",
  },
  {
    q: "Do you work outside Kampala?",
    a: "Yes. We've delivered projects across Uganda and have active engagements in Rwanda and South Sudan.",
  },
  {
    q: "How is pricing structured?",
    a: "Construction is quoted after a site visit and bill of quantities. Consultancy is either fixed-fee or time-based. Agriculture partnerships vary by crop and scale. All quotes are transparent with no hidden fees.",
  },
  {
    q: "Can you handle multi-discipline projects?",
    a: "Absolutely — that's our specialty. Many clients use our construction team for a build and our consultancy team for operations strategy.",
  },
  {
    q: "Do you offer site visits before engagement?",
    a: "Yes, the first site visit for construction projects is complimentary within greater Kampala.",
  },
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <Layout>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about your next move."
        subtitle="Whether you're planning a build, need strategic advice, or want to partner on an agricultural venture — our Kampala team is ready."
        image="/images/agriculture.jpg"
        crumbs={[{ label: "Contact" }]}
      />

      {/* Contact info + form */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Info */}
            <div className="lg:col-span-2">
              <div className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-600">
                — Reach Us
              </div>
              <h2 className="font-display text-4xl font-bold leading-tight text-forest-800 md:text-5xl">
                Visit, call or write.
              </h2>

              <div className="mt-10 space-y-6 text-sm">
                {[
                  { icon: "📍", label: "Office", value: "Plot 14, Kampala Road\nKampala, Uganda" },
                  { icon: "✉️", label: "Email", value: "hello@edomoz.co.ug", href: "mailto:hello@edomoz.co.ug" },
                  { icon: "📞", label: "Call", value: "+256 779 308 350", href: "tel:+256779308350" },
                  { icon: "💬", label: "WhatsApp", value: "+256 779 308 350", href: "https://wa.me/256779308350" },
                  { icon: "🕒", label: "Hours", value: "Mon – Fri · 8:00 AM – 6:00 PM\nSat · 9:00 AM – 1:00 PM" },
                ].map((c) => (
                  <div key={c.label} className="flex items-start gap-4 rounded-2xl border border-brand-100 bg-white p-5">
                    <div className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-full bg-brand-50 text-xl">
                      {c.icon}
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                        {c.label}
                      </div>
                      {c.href ? (
                        <a href={c.href} className="mt-1 block text-forest-800 hover:text-brand-600 whitespace-pre-line">
                          {c.value}
                        </a>
                      ) : (
                        <div className="mt-1 whitespace-pre-line text-forest-800">{c.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="mt-8 overflow-hidden rounded-2xl border border-brand-100">
                <iframe
                  title="Kampala Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=32.5700%2C0.3000%2C32.6100%2C0.3300&layer=mapnik&marker=0.3153%2C32.5822"
                  className="h-64 w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-forest-800 p-8 text-cream md:p-10 lg:col-span-3"
            >
              <h3 className="font-display text-2xl font-bold">Send us a message</h3>
              <p className="mt-1 text-sm text-cream/70">
                We reply to every enquiry within one business day.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-200">Full Name</span>
                  <input
                    required
                    type="text"
                    className="mt-1.5 w-full rounded-xl border border-forest-700 bg-forest-900 px-4 py-3 text-sm text-cream outline-none transition focus:border-brand-500"
                    placeholder="Jane Nantume"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-200">Email</span>
                  <input
                    required
                    type="email"
                    className="mt-1.5 w-full rounded-xl border border-forest-700 bg-forest-900 px-4 py-3 text-sm text-cream outline-none transition focus:border-brand-500"
                    placeholder="you@company.com"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-200">Phone</span>
                  <input
                    type="tel"
                    className="mt-1.5 w-full rounded-xl border border-forest-700 bg-forest-900 px-4 py-3 text-sm text-cream outline-none transition focus:border-brand-500"
                    placeholder="+256 ..."
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-200">Service</span>
                  <select className="mt-1.5 w-full rounded-xl border border-forest-700 bg-forest-900 px-4 py-3 text-sm text-cream outline-none transition focus:border-brand-500">
                    <option>Construction</option>
                    <option>Consultancy</option>
                    <option>Agriculture</option>
                    <option>Multiple / Not Sure</option>
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-200">Project Brief</span>
                  <textarea
                    required
                    rows={5}
                    className="mt-1.5 w-full resize-none rounded-xl border border-forest-700 bg-forest-900 px-4 py-3 text-sm text-cream outline-none transition focus:border-brand-500"
                    placeholder="Tell us what you're planning, your timeline, and budget range…"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 text-sm font-semibold text-forest-900 transition hover:bg-brand-200"
              >
                {submitted ? "✓ Thank you — we'll be in touch" : "Send Message"}
                {!submitted && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                )}
              </button>

              <p className="mt-4 text-xs text-cream/50">
                By submitting, you agree to be contacted about your enquiry. We never share your details.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-brand-50 py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-12 text-center">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-600">
              — Frequently Asked
            </div>
            <h2 className="font-display text-4xl font-bold text-forest-800 md:text-5xl">
              Common questions, straight answers.
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} className="overflow-hidden rounded-2xl border border-brand-100 bg-white">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="font-display text-lg font-semibold text-forest-800">{f.q}</span>
                  <span className={`grid h-8 w-8 flex-shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 transition-transform ${openFaq === i ? "rotate-45" : ""}`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-sm leading-relaxed text-forest-900/75">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
