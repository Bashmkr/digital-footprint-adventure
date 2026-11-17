import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorldIntroScreen } from "@/components/screens/WorldIntroScreen";
import { WORLDS, type WorldId } from "@/lib/assets";

type Params = { params: Promise<{ worldId: string }> };

const find = (id: string) => WORLDS.find((w) => w.id === id);

export function generateStaticParams() {
  return WORLDS.map((w) => ({ worldId: w.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const world = find((await params).worldId);
  return { title: `${world?.name ?? "World"} · Digital Footprint Adventure` };
}

export default async function WorldPage({ params }: Params) {
  const world = find((await params).worldId);
  if (!world) notFound();
  return <WorldIntroScreen worldId={world.id as WorldId} />;
}
