import { DIGI } from "@/lib/assets";
import styles from "./DigiHeadshot.module.css";

/** Circular Digi headshot cropped in the browser (design system §10.1). */
export function DigiHeadshot({ size = 120 }: { size?: number }) {
  return (
    <span
      className={styles.headshot}
      style={{ width: size, height: size, backgroundImage: `url(${DIGI.image.small})` }}
      aria-hidden="true"
    />
  );
}
