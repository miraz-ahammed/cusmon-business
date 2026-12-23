import Link from "next/link";
import MenuCard from "@/components/MenuCard";
import { menu } from "@/data/menu";
import { site } from "@/data/site";

export default function Home() {
  const popular = menu.filter((item) => item.popular);

  return (
    <>
      <section className="flex min-h-[75vh] items-center bg-linear-to-br from-coffee to-accent text-cream">
        <div className="mx-auto w-full max-w-6xl px-4">
          <h1 className="font-display text-4xl font-semibold md:text-6xl">{site.tagline}</h1>
          <p className="mt-4 max-w-md text-cream/85">Coffee, breakfast and dessert, made fresh every day.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/menu" className="rounded-full bg-cream px-6 py-3 font-semibold text-coffee">View Menu</Link>
            <Link href="/contact" className="rounded-full border border-cream px-6 py-3 font-semibold">Book a Table</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl font-semibold">Popular Picks</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </>
  );
}