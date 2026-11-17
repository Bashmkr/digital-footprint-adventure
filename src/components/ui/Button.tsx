import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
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

  if (props.href !== undefined) {
    return (
      <Link href={props.href} className={classes(variant, size, fullWidth, props.className)} aria-label={props["aria-label"]}>
        <Content icon={icon} iconPosition={iconPosition}>
          {children}
        </Content>
      </Link>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _v, size: _s, icon: _i, iconPosition: _p, fullWidth: _f, className, type, ...rest } = props;
  return (
    <button type={type ?? "button"} className={classes(variant, size, fullWidth, className)} {...rest}>
      <Content icon={icon} iconPosition={iconPosition}>
        {children}
      </Content>
    </button>
  );
}
