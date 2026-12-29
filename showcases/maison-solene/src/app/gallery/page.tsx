import type { Metadata } from "next";
import { Gallery } from "@/components/gallery";

export const metadata: Metadata = { title: "Gallery", description: "Photographs of Maison Soléne from dawn to midnight." };

export default function GalleryPage() {
  return <div className="wrap pt-16 pb-28 md:pt-24 md:pb-44"><h1 className="d-page mb-14 text-champagne md:mb-20">From dawn to midnight</h1><Gallery /></div>;
}
