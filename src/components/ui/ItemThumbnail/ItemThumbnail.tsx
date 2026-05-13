interface ItemThumbnailProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

export function ItemThumbnail({
  src,
  alt,
  width = 153,
  height = 192,
  className,
}: ItemThumbnailProps) {
  return (
    <div
      className={className}
      style={{ width, height, position: "relative", overflow: "hidden" }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
