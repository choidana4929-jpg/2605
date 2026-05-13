import { Badge } from "../Badge";
import { ItemThumbnail } from "../ItemThumbnail";
import type { BadgeProps } from "../Badge";
import "./RecommendItem.css";

export interface RecommendItemProps {
  imageSrc: string;
  imageAlt: string;
  name: string;
  badge?: BadgeProps["type"] | null;
  onClick?: () => void;
  className?: string;
}

export function RecommendItem({
  imageSrc,
  imageAlt,
  name,
  badge = "pick",
  onClick,
  className,
}: RecommendItemProps) {
  const Component = onClick ? "button" : "div";

  return (
    <Component
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={className ? `recommend-item ${className}` : "recommend-item"}
    >
      <div className="recommend-item__image-zone">
        <ItemThumbnail
          src={imageSrc}
          alt={imageAlt}
          width={153}
          height={192}
          className="recommend-item__thumbnail"
        />
      </div>
      <div className="recommend-item__info">
        {badge && <Badge type={badge} />}
        <span className="recommend-item__name">{name}</span>
      </div>
    </Component>
  );
}
