import Image from "next/image";

type AssetCropProps = {
  src: string;
  alt: string;
  position: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
};

export function AssetCrop({
  src,
  alt,
  position,
  className = "",
  imageClassName = "",
  priority = false
}: AssetCropProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 900px"
        className={`object-cover ${imageClassName}`}
        style={{ objectPosition: position }}
      />
    </div>
  );
}
