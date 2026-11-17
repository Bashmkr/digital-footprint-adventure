import { DIGI } from "@/lib/assets";
import styles from "./DigiHeadshot.module.css";

/** Circular Digi headshot (prepared crop of the standing pose, design system §10.1). */
export function DigiHeadshot({ size = 120 }: { size?: number }) {
  return (
    <span
      className={styles.headshot}
      style={{ width: size, height: size, backgroundImage: `image-set(url(${DIGI.headshot.small}) 1x, url(${DIGI.headshot.large}) 2x)` }}
      aria-hidden="true"
    />
  );
}
