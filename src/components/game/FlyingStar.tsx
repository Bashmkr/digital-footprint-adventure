"use client";

import { useEffect, useRef } from "react";
import { CyberStar } from "./CyberStar";
import styles from "./RewardOverlay.module.css";

type FlyingStarProps = {
  from: DOMRect;
  /** Called when the star reaches the Cyber Stars counter. */
  onLand: () => void;
};

const SIZE = 96;

/** A Cyber Star that flies in an arc from the reward to the HUD counter. */
export function FlyingStar({ from, onLand }: FlyingStarProps) {
  const el = useRef<HTMLDivElement>(null);
  const landed = useRef(onLand);

  useEffect(() => {
    landed.current = onLand;
  }, [onLand]);

  useEffect(() => {
    const node = el.current;
    const target = document.querySelector("[data-star-target]")?.getBoundingClientRect();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!node || !target || reduce || !node.animate) {
      landed.current();
      return;
    }
    const x0 = from.left + from.width / 2 - SIZE / 2;
    const y0 = from.top + from.height / 2 - SIZE / 2;
    const x1 = target.left + target.width / 2 - SIZE / 2;
    const y1 = target.top + target.height / 2 - SIZE / 2;
    const midX = (x0 + x1) / 2;
    const midY = Math.min(y0, y1) - 80;
    const anim = node.animate(
      [
        { transform: `translate(${x0}px, ${y0}px) scale(1) rotate(0deg)` },
        { transform: `translate(${midX}px, ${midY}px) scale(0.85) rotate(180deg)`, offset: 0.5 },
        { transform: `translate(${x1}px, ${y1}px) scale(0.42) rotate(360deg)` },
      ],
      { duration: 850, easing: "cubic-bezier(0.45, 0, 0.3, 1)", fill: "forwards" },
    );
    anim.onfinish = () => landed.current();
    return () => anim.cancel();
  }, [from]);

  return (
    <div ref={el} className={styles.flyer} aria-hidden="true">
      <CyberStar size={SIZE} />
    </div>
  );
}
