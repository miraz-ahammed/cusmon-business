import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Us" text="A small neighbourhood café with big care for every cup." />
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 pb-16 md:grid-cols-2">
        <section>
          <h2 className="font-display text-2xl font-semibold">Our Story</h2>
          <p className="mt-4 text-coffee/80">
            Brew &amp; Bite started with a simple idea: a quiet place where good coffee is never rushed.
          </p>
          <p className="mt-3 text-coffee/80">
            Today we serve fresh breakfast, homemade desserts and carefully brewed coffee, all day long.
          </p>
          <Link href="/contact" className="mt-6 inline-block rounded-full bg-accent px-6 py-3 font-semibold text-cream">
            Book a Table
          </Link>
        </section>

        <section className="h-fit rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="font-display text-2xl font-semibold">Opening Hours</h2>
          <dl className="mt-4 divide-y divide-coffee/10">
            {site.hours.map((h) => (
              <div key={h.days} className="flex flex-wrap justify-between gap-2 py-3">
                <dt className="font-semibold">{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}