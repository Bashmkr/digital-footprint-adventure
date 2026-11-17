type SparkleProps = {
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
};

/** Four-point twinkle used as background decoration only. */
export function Sparkle({ size = 18, color = "#FFFFFF", className, style }: SparkleProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path
        d="M12 1.5c.6 4.9 2.4 7.4 5.6 8.6 1.4.5 3 .8 4.9 1.1v1.6c-1.9.3-3.5.6-4.9 1.1-3.2 1.2-5 3.7-5.6 8.6h-1.6c-.6-4.9-2.4-7.4-5.6-8.6-1.4-.5-3-.8-4.9-1.1v-1.6c1.9-.3 3.5-.6 4.9-1.1 3.2-1.2 5-3.7 5.6-8.6z"
        fill={color}
      />
    </svg>
  );
}
