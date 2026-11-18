"use client";

import { Footprint } from "@/components/game/Footprint";
import { LockBadge } from "@/components/game/LockBadge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/components/ui/iconPaths";
import styles from "./MissionPanels.module.css";

/** The world's short story before the first mission. */
export function StoryCard({ title, text, onStart }: { title: string; text: string; onStart: () => void }) {
  return (
    <section className={[styles.panel, styles.story].join(" ")} aria-labelledby="story-title">
      <span className={styles.prints} aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <Footprint key={i} size={44} state="faint" flip={i % 2 === 1} />
        ))}
      </span>
      <h2 id="story-title" className={styles.title}>
        {title}
      </h2>
      <p className={styles.text}>{text}</p>
      <Button size="xl" icon="next" iconPosition="end" onClick={onStart} autoFocus>
        Let&apos;s go!
      </Button>
    </section>
  );
}

/** Between missions: the finished mission's footprint lights up on the trail. */
export function MissionComplete({ number, total, next, onNext }: { number: number; total: number; next: string; onNext: () => void }) {
  return (
    <section className={[styles.panel, styles.complete].join(" ")} aria-labelledby="done-title">
      <span className={styles.prints} aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <Footprint key={i} size={52} state={i < number ? "glow" : "faint"} flip={i % 2 === 1} className={i === number - 1 ? styles.newPrint : undefined} />
        ))}
      </span>
      <h2 id="done-title" className={styles.title}>
        Mission {number} complete!
      </h2>
      <p className={styles.text}>
        Next: <strong>{next}</strong>
      </p>
      <Button size="xl" icon="next" iconPosition="end" onClick={onNext} autoFocus>
        Next Mission
      </Button>
    </section>
  );
}

type NextChoiceProps = {
  /** e.g. "Privacy Castle"; null when this was the last world. */
  nextName: string | null;
  nextHref: string | null;
  nextIcon?: IconName;
  nextColor?: string;
  /** True right after the next world opened (its lock pops off). */
  justOpened: boolean;
};

/** After the reward: explore the map, or go straight on to the next world. */
export function NextChoice({ nextName, nextHref, nextIcon = "castle", nextColor = "var(--color-purple)", justOpened }: NextChoiceProps) {
  return (
    <section className={[styles.panel, styles.choice].join(" ")} aria-labelledby="next-title">
      {nextName && (
        <span className={styles.unlock} style={{ ["--next" as string]: nextColor }} aria-hidden="true">
          <Icon name={nextIcon} size={72} />
          {justOpened && (
            <span className={styles.lock}>
              <LockBadge size={56} />
            </span>
          )}
        </span>
      )}
      <h2 id="next-title" className={styles.title}>
        {nextName ? (justOpened ? `${nextName} is open!` : "Where to next?") : "You finished the adventure!"}
      </h2>
      <div className={styles.choices}>
        <Button size="xl" variant="secondary" icon="map" href="/map">
          Explore the Map
        </Button>
        {nextName && nextHref && (
          <Button size="xl" icon={nextIcon} href={nextHref}>
            {`Go to ${nextName}`}
          </Button>
        )}
      </div>
    </section>
  );
}
