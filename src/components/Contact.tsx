import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="overflow-hidden rounded-[2rem] bg-forest-800 text-cream shadow-2xl">
          <div className="grid md:grid-cols-2">
            <div className="p-10 md:p-14">
              <div className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-500">
                — Get in Touch
              </div>
              <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
                Let's build <span className="italic text-brand-200">together</span>.
              </h2>
              <p className="mt-5 max-w-md text-cream/75">
                Whether you're planning a build, need strategic advice, or want
                to partner on an agricultural venture — our Kampala team is
                ready to talk.
              </p>

              <div className="mt-10 space-y-6 text-sm">
                <div className="flex items-start gap-4">
                  <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-forest-700">
                    📍
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-cream/60">
                      Office
                    </div>
                    <div className="mt-0.5 text-cream">
                      Plot 14, Kampala Road
                      <br />
                      Kampala, Uganda
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-forest-700">
                    ✉️
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-cream/60">
                      Email
                    </div>
                    <a
                      href="mailto:hello@edomoz.co.ug"
                      className="mt-0.5 block text-cream hover:text-brand-200"
                    >
                      hello@edomoz.co.ug
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-forest-700">
                    📞
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-cream/60">
                      Call
                    </div>
                    <a
                      href="tel:+256779308350"
                      className="mt-0.5 block text-cream hover:text-brand-200"
                    >
                      +256 779 308 350
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-forest-700">
                    💬
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-cream/60">
                      WhatsApp
                    </div>
                    <a
                      href="https://wa.me/256779308350"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-cream hover:text-brand-200"
                    >
                      +256 779 308 350
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-forest-700">
                    🕒
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-cream/60">
                      Hours
                    </div>
                    <div className="mt-0.5 text-cream">
                      Mon – Fri · 8:00 AM – 6:00 PM
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="bg-cream p-10 text-forest-800 md:p-14"
            >
              <h3 className="font-display text-2xl font-bold">
                Send us a message
              </h3>
              <p className="mt-1 text-sm text-forest-900/60">
                We'll reply within one business day.
              </p>

              <div className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-semibold uppercase tracking-wider text-forest-800/70">
                      Name
                    </span>
                    <input
                      required
                      type="text"
                      className="mt-1.5 w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-800"
                      placeholder="Your full name"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold uppercase tracking-wider text-forest-800/70">
                      Email
                    </span>
                    <input
                      required
                      type="email"
                      className="mt-1.5 w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-800"
                      placeholder="you@company.com"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-wider text-forest-800/70">
                    Service of Interest
                  </span>
                  <select className="mt-1.5 w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-800">
                    <option>Construction</option>
                    <option>Consultancy</option>
                    <option>Agriculture</option>
                    <option>General Inquiry</option>
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-wider text-forest-800/70">
                    Message
                  </span>
                  <textarea
                    required
                    rows={4}
                    className="mt-1.5 w-full resize-none rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-800"
                    placeholder="Tell us about your project…"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-800 px-6 py-3.5 text-sm font-semibold text-cream transition hover:bg-forest-700"
                >
                  {submitted ? "✓ Message Sent" : "Send Message"}
                  {!submitted && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
