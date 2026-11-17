import type { Metadata } from "next";
import { JoinScreen } from "@/components/screens/JoinScreen";

export const metadata: Metadata = { title: "Join · Digital Footprint Adventure" };

export default function JoinPage() {
  return <JoinScreen />;
}
