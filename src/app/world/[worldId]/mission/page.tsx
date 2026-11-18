import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MissionSoonScreen } from "@/components/screens/MissionSoonScreen";
import { WorldMissionScreen } from "@/components/screens/WorldMissionScreen";
import { WORLD_MISSIONS } from "@/lib/missions";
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
  const id = world.id as WorldId;
  const content = WORLD_MISSIONS[id];
  return content ? <WorldMissionScreen worldId={id} content={content} /> : <MissionSoonScreen worldId={id} />;
}
