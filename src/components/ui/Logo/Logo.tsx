interface LogoProps {
  width?: number;
  height?: number;
  alt?: string;
  className?: string;
}

export function Logo({
  width = 100,
  height = 24,
  alt = "NEXON",
  className,
}: LogoProps) {
  return (
    <img
      src="/logo-nexon.png"
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={{ display: "block" }}
    />
  );
}
