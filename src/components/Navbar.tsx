"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/data/site";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-coffee/10 bg-cream/95 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-4 py-3">
        <Link href="/" onClick={() => setOpen(false)} className="font-display text-xl font-semibold">
          {site.name}
        </Link>
        <button
          type="button"
          className="rounded-md border border-coffee/30 px-3 py-2 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu ☰"}
        </button>
        <ul id="nav-links" className={`${open ? "flex" : "hidden"} w-full flex-col pt-3 md:flex md:w-auto md:flex-row md:gap-6 md:pt-0`}>
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === item.href ? "page" : undefined}
                className="block py-2 hover:text-accent aria-[current=page]:font-semibold aria-[current=page]:text-accent"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}