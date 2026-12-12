import { MISSIONS } from "@/lib/content";
import { MissionArena } from "./mission-arena";

export function generateStaticParams() {
  return MISSIONS.map((mission) => ({ id: mission.id }));
}

export default async function MissionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <MissionArena missionId={id} />;
}
