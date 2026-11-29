import type { Metadata } from "next";
import { CyberHeroScreen } from "@/components/screens/CyberHeroScreen";

export const metadata: Metadata = { title: "Cyber Hero · Digital Footprint Adventure" };

export default function HeroPage() {
  return <CyberHeroScreen />;
}
