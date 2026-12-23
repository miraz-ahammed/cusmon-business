import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <>
      <PageHeader title="Gallery" text="A look inside the café. Click any photo to see it larger." />
      <div className="mx-auto w-full max-w-6xl px-4 pb-16">
        <Gallery />
      </div>
    </>
  );
}