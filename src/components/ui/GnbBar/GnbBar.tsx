import { Button } from "../Button";
import { Icon } from "../Icon";
import { Logo } from "../Logo";

export interface GnbBarProps {
  menuLabel?: string;
  signupLabel?: string;
  loginLabel?: string;
  onMenuClick?: () => void;
  onCardClick?: () => void;
  onLocationClick?: () => void;
  onSignupClick?: () => void;
  onLoginClick?: () => void;
  className?: string;
}

export function GnbBar({
  menuLabel = "메뉴",
  signupLabel = "회원가입",
  loginLabel = "로그인",
  onMenuClick,
  onCardClick,
  onLocationClick,
  onSignupClick,
  onLoginClick,
  className,
}: GnbBarProps) {
  return (
    <nav
      className={["gnb-bar", className].filter(Boolean).join(" ")}
      data-name="gnbBar"
      aria-label="Global navigation"
    >
      <style>{gnbBarStyles}</style>

      <div className="gnb-bar__group gnb-bar__group--left">
        <button
          type="button"
          className="gnb-bar__icon-btn"
          onClick={onMenuClick}
          aria-label={menuLabel}
        >
          <Icon name="menu" size={24} />
        </button>
        <span className="gnb-bar__menu-label">{menuLabel}</span>
      </div>

      <Logo width={100} height={24} />

      <div className="gnb-bar__group gnb-bar__group--right">
        <button
          type="button"
          className="gnb-bar__icon-btn"
          onClick={onCardClick}
          aria-label="결제 수단"
        >
          <Icon name="card" size={24} />
        </button>
        <button
          type="button"
          className="gnb-bar__icon-btn"
          onClick={onLocationClick}
          aria-label="매장 찾기"
        >
          <Icon name="location" size={24} />
        </button>
        <button
          type="button"
          className="gnb-bar__signup"
          onClick={onSignupClick}
        >
          {signupLabel}
        </button>
        <Button variant="outline" size="md" onClick={onLoginClick}>
          {loginLabel}
        </Button>
      </div>
    </nav>
  );
}

const gnbBarStyles = `
  .gnb-bar {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--spacing-md);
    background-color: var(--color-background-white);
    width: 100%;
    box-sizing: border-box;
    font-family: var(--font-family);
  }

  .gnb-bar__group {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    flex: 1 0 0;
    min-width: 0;
  }

  .gnb-bar__group--right {
    justify-content: flex-end;
  }

  .gnb-bar__icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    background: transparent;
    border: none;
    color: var(--color-icon-grey);
    cursor: pointer;
    flex-shrink: 0;
  }

  .gnb-bar__menu-label {
    color: var(--color-text-primary);
    font-size: var(--type-s2-size);
    line-height: var(--type-s2-line-height);
    font-weight: var(--type-s2-weight);
    white-space: nowrap;
  }

  .gnb-bar__signup {
    padding: 0;
    background: transparent;
    border: none;
    color: var(--color-text-primary);
    font-family: var(--font-family);
    font-size: var(--type-b3-size);
    line-height: var(--type-b3-line-height);
    font-weight: var(--type-b3-weight);
    white-space: nowrap;
    cursor: pointer;
  }
`;
