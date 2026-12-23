import type { Metadata } from "next";
import MenuTabs from "@/components/MenuTabs";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Menu" };

export default function MenuPage() {
  return (
    <>
      <PageHeader title="Our Menu" text="Coffee, breakfast and dessert, made fresh every day." />
      <div className="mx-auto w-full max-w-6xl px-4 pb-16">
        <MenuTabs />
      </div>
    </>
  );
}