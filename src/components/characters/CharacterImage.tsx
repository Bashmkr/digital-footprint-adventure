import type { CharacterImage as CharacterImageData } from "@/lib/assets";

type Props = {
  image: CharacterImageData;
  alt: string;
  className?: string;
  /** CSS `sizes` hint for the browser. */
  sizes?: string;
  priority?: boolean;
};

/** A transparent character cut-out with 512/1024 responsive sources. */
export function CharacterImage({ image, alt, className, sizes = "(max-width: 900px) 40vw, 30vw", priority }: Props) {
  return (
    <img
      className={className}
      src={image.small}
      srcSet={`${image.small} 512w, ${image.large} 1024w`}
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
