import type { Metadata } from "next";
import { HeroSection } from "@/components/studio/home/hero-section/hero-section";
import { HomeExperience } from "@/components/studio/home/home-experience";
import { Preloader, TravellingDot } from "@/components/studio/home/opening/preloader";
import { OrderSection } from "@/components/studio/home/order-section/order-section";
import { Story } from "@/components/studio/home/story/story";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <HomeExperience>
      <div>
        <HeroSection />
        <OrderSection />
      </div>
      <Story />
      <Preloader />
      <TravellingDot />
    </HomeExperience>
  );
}
