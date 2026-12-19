import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { HowWeWorkSection } from "@/components/home/HowWeWorkSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { LocalSeoSection } from "@/components/home/LocalSeoSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { PackagesSection } from "@/components/home/PackagesSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ClientsSection } from "@/components/home/ClientsSection";

export const metadata: Metadata = {
  title: { absolute: "Digital Marketing Agency in Morena | Black Cardinal" },
  description: "Black Cardinal is a digital marketing agency in Morena helping businesses grow with SEO, social media marketing, Google Ads, website development and result-driven digital strategies.",
  keywords: [
    "Digital Marketing Agency in Morena",
    "Best Digital Marketing Agency in Morena",
    "Digital Marketing Company in Morena",
    "SEO Company in Morena",
    "SEO Services in Morena",
    "Website Development Company in Morena",
    "Social Media Marketing Agency in Morena",
    "Google Ads Agency in Morena",
    "Affordable Digital Marketing Agency in Morena",
    "Branding Agency in Morena",
  ],
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ClientsSection />
      <PackagesSection />
      <HowWeWorkSection />
      <WhyChooseUsSection />
      <LocalSeoSection />
      <ServicesSection />
      <FaqSection />
    </>
  );
}
