import type { Metadata } from "next";
import { LobbyScreen } from "@/components/screens/LobbyScreen";

export const metadata: Metadata = { title: "Lobby · Digital Footprint Adventure" };

export default function LobbyPage() {
  return <LobbyScreen />;
}
