import { Badge } from "../Badge";
import { Icon } from "../Icon";
import type { IconName } from "../Icon/Icon";
import "./CardItem.css";

export type CardItemLayout = "vertical" | "horizontal";
export type CardItemState = "default" | "hover";
export type CardItemPlatform = "desktop" | "mobile";

export interface CardItemProps {
  name: string;
  category: string;
  imageSrc: string;
  imageAlt: string;
  layout?: CardItemLayout;
  state?: CardItemState;
  showUpdateBadge?: boolean;
  platforms?: CardItemPlatform[];
  onClick?: () => void;
  className?: string;
}

export function CardItem({
  name,
  category,
  imageSrc,
  imageAlt,
  layout = "vertical",
  state = "default",
  showUpdateBadge = true,
  platforms = ["desktop", "mobile"],
  onClick,
  className,
}: CardItemProps) {
  const Component = onClick ? "button" : "div";

  const classes = [
    "card-item",
    `card-item--${layout}`,
    state === "hover" ? "card-item--hover" : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={classes}
    >
      <div className="card-item__image-zone">
        <img className="card-item__image" src={imageSrc} alt={imageAlt} />
      </div>
      <div className="card-item__info">
        <div className="card-item__title">
          <span className="card-item__name">{name}</span>
          <span className="card-item__category">{category}</span>
        </div>
        <div className="card-item__deco">
          {showUpdateBadge && <Badge type="update" />}
          <div className="card-item__devices">
            {platforms.map((platform) => (
              <Icon
                key={platform}
                name={platform as IconName}
                size={24}
                aria-label={platform}
                style={{ color: "var(--color-icon-light-grey)" }}
              />
            ))}
          </div>
        </div>
      </div>
    </Component>
  );
}
