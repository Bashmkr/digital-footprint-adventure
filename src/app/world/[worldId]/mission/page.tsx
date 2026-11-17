import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MissionSoonScreen } from "@/components/screens/MissionSoonScreen";
import { WORLDS, type WorldId } from "@/lib/assets";

type Params = { params: Promise<{ worldId: string }> };

const find = (id: string) => WORLDS.find((w) => w.id === id);

export function generateStaticParams() {
  return WORLDS.map((w) => ({ worldId: w.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const world = find((await params).worldId);
  return { title: `${world?.name ?? "World"} mission · Digital Footprint Adventure` };
}

export default async function MissionPage({ params }: Params) {
  const world = find((await params).worldId);
  if (!world) notFound();
  return <MissionSoonScreen worldId={world.id as WorldId} />;
}
