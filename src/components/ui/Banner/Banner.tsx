import { CSSProperties } from "react";

export interface BannerProps {
  /** 배너 이미지 URL (필수) */
  src: string;
  /** 접근성 대체 텍스트 (필수) */
  alt: string;
  /** 클릭 시 이동할 링크. 지정 시 a 태그로 감싸짐 */
  href?: string;
  /** 추가 클래스 */
  className?: string;
}

const containerStyle: CSSProperties = {
  width: "100%",
  aspectRatio: "1920 / 560",
  overflow: "hidden",
  display: "block",
};

const imageStyle: CSSProperties = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  display: "block",
};

export function Banner({ src, alt, href, className }: BannerProps) {
  const image = <img src={src} alt={alt} style={imageStyle} />;

  if (href) {
    return (
      <a
        href={href}
        className={["banner", className].filter(Boolean).join(" ")}
        style={containerStyle}
        data-component="banner"
      >
        {image}
      </a>
    );
  }

  return (
    <div
      className={["banner", className].filter(Boolean).join(" ")}
      style={containerStyle}
      data-component="banner"
    >
      {image}
    </div>
  );
}
