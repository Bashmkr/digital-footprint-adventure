import { DIGI } from "@/lib/assets";
import { CharacterImage } from "./CharacterImage";
import styles from "./Digi.module.css";

type DigiProps = {
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** One gentle bounce when Digi appears (no looping animation, §6.6). */
  greet?: boolean;
};

/** Digi, the main mascot (design system §10.1). Always the approved standing pose. */
export function Digi({ className, sizes, priority, greet = false }: DigiProps) {
  return (
    <div className={[styles.digi, greet ? styles.greet : "", className ?? ""].join(" ")}>
      <CharacterImage image={DIGI.image} alt={DIGI.alt} sizes={sizes} priority={priority} className={styles.img} />
      <span className={styles.shadow} aria-hidden="true" />
    </div>
  );
}
