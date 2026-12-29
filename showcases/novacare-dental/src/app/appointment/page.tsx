import type { Metadata } from "next";
import { AppointmentForm } from "@/components/appointment-form";

export const metadata: Metadata = { title: "Book an appointment", description: "Request an appointment in four short steps." };

export default function Appointment() {
  return <div className="wrap max-w-[980px]! py-12 lg:py-16"><h1 className="h-page">Request an appointment</h1><p className="lead mt-4 mb-9">Four short steps. We confirm by phone, usually the same day.</p><AppointmentForm /></div>;
}
