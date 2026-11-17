import { Sparkle } from "@/components/game/Sparkle";
import styles from "./AdventureBackdrop.module.css";

/** Fixed positions so server and client render the same sparkles. */
const SPARKLES: { x: string; y: string; size: number; color: string; delay: string }[] = [
  { x: "6%", y: "18%", size: 14, color: "#FFFFFF", delay: "0s" },
  { x: "14%", y: "62%", size: 10, color: "#00CEFA", delay: "1.2s" },
  { x: "31%", y: "9%", size: 12, color: "#FECC56", delay: "2.1s" },
  { x: "46%", y: "24%", size: 9, color: "#FFFFFF", delay: "0.6s" },
  { x: "58%", y: "8%", size: 16, color: "#FFFFFF", delay: "1.8s" },
  { x: "71%", y: "30%", size: 10, color: "#02D576", delay: "2.7s" },
  { x: "88%", y: "14%", size: 14, color: "#FECC56", delay: "0.9s" },
  { x: "94%", y: "48%", size: 10, color: "#FFFFFF", delay: "2.4s" },
  { x: "38%", y: "52%", size: 8, color: "#FFFFFF", delay: "3.1s" },
];

/**
 * Layered CSS background for the landing page (no new artwork):
 * palette gradients, soft aurora lights, a star field, sparkles,
 * faint circuit traces and a glowing cyber grid floor.
 */
export function AdventureBackdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.aurora} />
      <div className={styles.stars} />
      <svg className={styles.circuitLeft} viewBox="0 0 220 320" fill="none">
        <path d="M0 40h70l30 30v90l40 40h80" />
        <path d="M0 120h40l20 20v120" />
        <path d="M0 220h90l30-30" />
        <circle cx="220" cy="200" r="5" />
        <circle cx="60" cy="260" r="5" />
        <circle cx="120" cy="190" r="5" />
      </svg>
      <svg className={styles.circuitRight} viewBox="0 0 220 320" fill="none">
        <path d="M220 60h-60l-30 30v70l-40 40H0" />
        <path d="M220 150h-30l-20 20v110" />
        <circle cx="0" cy="200" r="5" />
        <circle cx="170" cy="280" r="5" />
      </svg>
      {SPARKLES.map((s, i) => (
        <Sparkle
          key={i}
          size={s.size}
          color={s.color}
          className={styles.sparkle}
          style={{ left: s.x, top: s.y, animationDelay: s.delay }}
        />
      ))}
      <div className={styles.floor} />
      <div className={styles.vignette} />
    </div>
  );
}
