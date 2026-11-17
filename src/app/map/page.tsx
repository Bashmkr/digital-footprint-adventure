import type { Metadata } from "next";
import { MapScreen } from "@/components/screens/MapScreen";

export const metadata: Metadata = { title: "Adventure Map · Digital Footprint Adventure" };

export default function MapPage() {
  return <MapScreen />;
}
