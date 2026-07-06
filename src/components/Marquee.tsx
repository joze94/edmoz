export default function Marquee() {
  const items = [
    "Construction",
    "Consultancy",
    "Agriculture",
    "Kampala",
    "East Africa",
    "Sustainable",
    "Integrity",
    "Craftsmanship",
  ];
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden bg-brand-500 py-5">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {loop.map((t, i) => (
          <span
            key={i}
            className="font-display text-2xl font-bold text-forest-900 md:text-3xl"
          >
            {t} <span className="mx-4 text-forest-800/40">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
