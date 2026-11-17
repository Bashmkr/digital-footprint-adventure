import type { CharacterImage as CharacterImageData } from "@/lib/assets";

type Props = {
  image: CharacterImageData;
  alt: string;
  className?: string;
  /** CSS `sizes` hint for the browser. */
  sizes?: string;
  priority?: boolean;
  style?: React.CSSProperties;
};

/** A transparent character cut-out with two responsive sources. */
export function CharacterImage({ image, alt, className, sizes = "(max-width: 900px) 40vw, 30vw", priority, style }: Props) {
  return (
    <img
      className={className}
      src={image.small}
      srcSet={`${image.small} ${image.smallWidth ?? 512}w, ${image.large} ${image.largeWidth ?? 1024}w`}
      style={style}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      draggable={false}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
