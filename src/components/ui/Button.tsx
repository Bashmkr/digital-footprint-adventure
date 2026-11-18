"use client";

import Link from "next/link";
import { useState } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { useSound } from "@/lib/sound";
import type { SfxId } from "@/lib/sfx";
import { Icon } from "./Icon";
import type { IconName } from "./iconPaths";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "reward";
type Size = "md" | "lg" | "xl";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  iconPosition?: "start" | "end";
  fullWidth?: boolean;
  /** UI sound on tap (default "press"; "back" for Back buttons; null for none). */
  sound?: SfxId | null;
  children: React.ReactNode;
};

type ButtonAsButton = CommonProps & ComponentPropsWithoutRef<"button"> & { href?: undefined };
type ButtonAsLink = CommonProps & { href: string; className?: string; "aria-label"?: string };

function classes(variant: Variant, size: Size, fullWidth: boolean, extra?: string) {
  return [styles.button, styles[variant], styles[size], fullWidth ? styles.fullWidth : "", extra ?? ""]
    .filter(Boolean)
    .join(" ");
}

function Content({ icon, iconPosition, children }: Pick<CommonProps, "icon" | "iconPosition" | "children">) {
  return (
    <>
      {icon && iconPosition === "start" && <Icon name={icon} className={styles.icon} />}
      <span className={styles.label}>{children}</span>
      {icon && iconPosition === "end" && <Icon name={icon} className={styles.icon} />}
    </>
  );
}

/** Primary / secondary / reward buttons (design system §7.1). Renders a link when `href` is given. */
export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = "primary", size = "md", icon, iconPosition = "start", fullWidth = false, children } = props;
  const [nudges, setNudges] = useState(0);
  const { play } = useSound();
  const tapSound = props.sound === undefined ? (icon === "back" ? "back" : "press") : props.sound;

  if (props.href !== undefined) {
    return (
      <Link
        href={props.href}
        className={classes(variant, size, fullWidth, props.className)}
        aria-label={props["aria-label"]}
        onClick={() => tapSound && play(tapSound)}
      >
        <Content icon={icon} iconPosition={iconPosition}>
          {children}
        </Content>
      </Link>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _v, size: _s, icon: _i, iconPosition: _p, fullWidth: _f, sound: _snd, className, type, disabled, onClick, ...rest } = props;
  // A disabled button stays tappable so a child gets feedback ("not yet")
  // instead of nothing happening; it never runs its action.
  const nudge = nudges === 0 ? "" : nudges % 2 ? styles.nudgeA : styles.nudgeB;
  return (
    <button
      type={type ?? "button"}
      className={classes(variant, size, fullWidth, [className, disabled ? styles.disabled : "", nudge].filter(Boolean).join(" "))}
      aria-disabled={disabled || undefined}
      onClick={(e) => {
        if (disabled) {
          e.preventDefault();
          setNudges((n) => n + 1);
          play("nope");
          return;
        }
        if (tapSound) play(tapSound);
        onClick?.(e);
      }}
      {...rest}
    >
      <Content icon={icon} iconPosition={iconPosition}>
        {children}
      </Content>
    </button>
  );
}
