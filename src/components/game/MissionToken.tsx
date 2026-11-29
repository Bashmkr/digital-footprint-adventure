import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/components/ui/iconPaths";
import type { TokenKind } from "@/lib/missions/types";
import { Footprint } from "./Footprint";

const ICON: Record<Exclude<TokenKind, "footprint">, { icon: IconName; color: string }> = {
  shield: { icon: "shield", color: "#844FC7" },
  key: { icon: "key", color: "#FECC56" },
  bolt: { icon: "bolt", color: "#00CEFA" },
};

/**
 * One collected piece in a mission counter: a glowing footprint (World 01),
 * a shield piece (World 02), a key (World 03) or a city light (World 04).
 * "faint" is a piece not found yet.
 */
export function MissionToken({ kind = "footprint", size = 36, on, flip = false, className }: { kind?: TokenKind; size?: number; on: boolean; flip?: boolean; className?: string }) {
  if (kind === "footprint") return <Footprint size={size} state={on ? "glow" : "faint"} flip={flip} className={className} />;
  const { icon, color } = ICON[kind];
  return (
    <span
      className={className}
      aria-hidden="true"
      style={{
        display: "inline-grid",
        placeItems: "center",
        width: size,
        height: size,
        borderRadius: "50%",
        border: `2.5px solid ${on ? "#073D4B" : "rgb(7 61 75 / 0.35)"}`,
        background: on ? color : "rgb(255 255 255 / 0.55)",
        color: on ? (kind === "key" ? "#073D4B" : "#FFFFFF") : "rgb(7 61 75 / 0.35)",
      }}
    >
      <Icon name={icon} size={Math.round(size * 0.62)} />
    </span>
  );
}
