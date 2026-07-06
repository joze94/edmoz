import { Link } from "react-router-dom";

type Props = {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  crumbs?: { label: string; to?: string }[];
};

export default function PageHero({ eyebrow, title, subtitle, image, crumbs }: Props) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-900/80 via-forest-900/60 to-forest-900/90" />

      <div className="relative mx-auto max-w-7xl px-6">
        {crumbs && crumbs.length > 0 && (
          <nav className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cream/60">
            <Link to="/" className="hover:text-brand-200">Home</Link>
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-2">
                <span>/</span>
                {c.to ? (
                  <Link to={c.to} className="hover:text-brand-200">{c.label}</Link>
                ) : (
                  <span className="text-brand-200">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cream/30 bg-cream/10 px-4 py-1.5 backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-brand-500" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cream">
            {eyebrow}
          </span>
        </div>

        <h1 className="max-w-4xl font-display text-5xl font-bold leading-[1.05] text-cream md:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-cream/80 md:text-xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
