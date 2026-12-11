import type { Metadata } from "next";
import { services } from "@/config/services";
import { ServicesPageClient } from "@/components/services/ServicesPageClient";

export const metadata: Metadata = {
  title: "Digital Marketing Services in Morena | Black Cardinal",
  description:
    "Explore SEO, social media marketing, Google Ads, website development, branding, lead generation and other digital marketing services in Morena from Black Cardinal.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <ServicesPageClient services={services} />;
}
