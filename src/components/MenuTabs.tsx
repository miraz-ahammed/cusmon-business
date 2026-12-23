"use client";

import { Tabs } from "@heroui/react";
import { useState } from "react";
import MenuCard from "@/components/MenuCard";
import { menu, type Category } from "@/data/menu";

const categories: Category[] = ["Coffee", "Breakfast", "Dessert"];

export default function MenuTabs() {
  const [query, setQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [spicyOnly, setSpicyOnly] = useState(false);

  const filtered = menu.filter(
    (item) =>
      item.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (!vegOnly || item.veg) &&
      (!spicyOnly || item.spicy),
  );

  return (
    <Tabs defaultSelectedKey="Coffee">
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search this category"
          aria-label="Search this category"
          className="w-full rounded-full border border-coffee/20 bg-white px-5 py-2 sm:w-72"
        />
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} className="size-4 accent-accent" />
          Veg
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={spicyOnly} onChange={(e) => setSpicyOnly(e.target.checked)} className="size-4 accent-accent" />
          Spicy
        </label>
      </div>

      <Tabs.ListContainer>
        <Tabs.List aria-label="Menu categories" className="max-w-md">
          {categories.map((category) => (
            <Tabs.Tab key={category} id={category}>
              {category}
              <Tabs.Indicator />
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs.ListContainer>

      {categories.map((category) => {
        const items = filtered.filter((item) => item.category === category);

        return (
          <Tabs.Panel key={category} id={category}>
            {items.length === 0 ? (
              <p className="mt-6 text-coffee/70">No items found. Try another search or filter.</p>
            ) : (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </Tabs.Panel>
        );
      })}
    </Tabs>
  );
}