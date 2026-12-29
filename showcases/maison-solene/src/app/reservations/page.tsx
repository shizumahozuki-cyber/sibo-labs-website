import type { Metadata } from "next";
import { Reservation } from "@/components/reservation";

export const metadata: Metadata = { title: "Reservations", description: "Request dates at Maison Soléne." };

export default function Reservations() {
  return (
    <div className="paper pt-16 pb-28 md:pt-24 md:pb-44">
      <div className="wrap"><h1 className="d-page max-w-[12ch]">Write to us about your stay</h1><p className="i-lg mt-6 mb-16 max-w-[40ch] md:mb-24">Choose your dates and your villa. The letter writes itself, and a person reads it.</p><Reservation /></div>
    </div>
  );
}
