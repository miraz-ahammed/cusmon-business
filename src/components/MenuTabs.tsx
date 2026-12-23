"use client";

import { Tabs } from "@heroui/react";
import MenuCard from "@/components/MenuCard";
import { menu, type Category } from "@/data/menu";

const categories: Category[] = ["Coffee", "Breakfast", "Dessert"];

export default function MenuTabs() {
  return (
    <Tabs defaultSelectedKey="Coffee">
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

      {categories.map((category) => (
        <Tabs.Panel key={category} id={category}>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {menu
              .filter((item) => item.category === category)
              .map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
          </div>
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}