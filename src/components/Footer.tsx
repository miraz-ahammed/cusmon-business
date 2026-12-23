import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-coffee text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="font-display text-xl">{site.name}</p>
          <p className="mt-2 text-cream/80">{site.tagline}</p>
        </div>
        <div>
          <p className="font-semibold">Visit</p>
          <p className="mt-2 text-cream/80">{site.address}</p>
          <p className="text-cream/80">{site.phone}</p>
        </div>
        <div>
          <p className="font-semibold">Hours</p>
          {site.hours.map((h) => (
            <p key={h.days} className="mt-2 text-cream/80">{h.days}: {h.time}</p>
          ))}
        </div>
      </div>
      <p className="border-t border-cream/15 py-4 text-center text-sm text-cream/70">
        Concept project. Not a real business.
      </p>
    </footer>
  );
}