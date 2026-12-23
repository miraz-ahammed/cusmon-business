import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ReservationForm from "@/components/ReservationForm";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact and Reservations" text="Send us your booking request and we will call to confirm." />
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 pb-16 md:grid-cols-2">
        <ReservationForm />
        <div>
          <p className="font-semibold">{site.address}</p>
          <p>{site.phone}</p>
          <iframe
            title="Map showing our location"
            src="https://www.google.com/maps?q=Dhanmondi+Lake,+Dhaka&output=embed"
            loading="lazy"
            className="mt-4 h-80 w-full rounded-2xl border-0"
          />
        </div>
      </div>
    </>
  );
}