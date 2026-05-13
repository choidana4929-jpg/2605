export interface FooterLink {
  label: string;
  href?: string;
}

export interface FooterProps {
  linkGroups?: FooterLink[][];
  companyInfo?: string[];
  copyright?: string;
  className?: string;
}

const DEFAULT_LINK_GROUPS: FooterLink[][] = [
  [
    { label: "이용약관" },
    { label: "개인정보처리방침" },
    { label: "청소년보호정책" },
    { label: "게임IP사용가이드" },
    { label: "게임시간선택제" },
    { label: "고객센터" },
    { label: "전체서비스" },
  ],
  [
    { label: "회사소개" },
    { label: "채용안내" },
    { label: "윤리경영" },
    { label: "넥슨브랜드가이드" },
    { label: "광고문의" },
    { label: "넥슨PC방" },
    { label: "넥슨에센셜" },
  ],
];

const DEFAULT_COMPANY_INFO: string[] = [
  "㈜넥슨코리아 대표이사 강대현·김정욱 경기도 성남시 분당구 판교로 256번길 7 전화 : 1588-7701 팩스 : 0502-258-8322",
  "E-mail : contact-us@nexon.co.kr 사업자등록번호 : 220-87-17483호 통신판매업 신고번호 : 제2013-경기성남-1659호 사업자정보확인",
];

const DEFAULT_COPYRIGHT = "© NEXON Korea Corporation All Rights Reserved.";

export function Footer({
  linkGroups = DEFAULT_LINK_GROUPS,
  companyInfo = DEFAULT_COMPANY_INFO,
  copyright = DEFAULT_COPYRIGHT,
  className,
}: FooterProps) {
  return (
    <footer
      className={["footer", className].filter(Boolean).join(" ")}
      data-name="footer"
    >
      <style>{footerStyles}</style>

      {linkGroups.map((group, groupIdx) => (
        <ul className="footer__list" key={`footer-group-${groupIdx}`}>
          {group.map((link, linkIdx) => {
            const isLast = linkIdx === group.length - 1;
            return (
              <li
                className="footer__item"
                key={`footer-link-${groupIdx}-${linkIdx}`}
              >
                {link.href ? (
                  <a className="footer__link" href={link.href}>
                    {link.label}
                  </a>
                ) : (
                  <span className="footer__link">{link.label}</span>
                )}
                {!isLast && (
                  <span className="footer__divider" aria-hidden="true" />
                )}
              </li>
            );
          })}
        </ul>
      ))}

      <div className="footer__company-info">
        {companyInfo.map((line, idx) => (
          <p className="footer__company-line" key={`footer-info-${idx}`}>
            {line}
          </p>
        ))}
      </div>

      <p className="footer__copyright">{copyright}</p>
    </footer>
  );
}

const footerStyles = `
  .footer {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-md);
    width: 100%;
    padding: var(--spacing-2xl);
    background-color: var(--color-background-footer);
    font-family: var(--font-family);
    box-sizing: border-box;
  }

  .footer__list {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .footer__item {
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-sm);
  }

  .footer__link {
    color: var(--color-text-footer-link);
    font-size: var(--type-b5-size);
    line-height: var(--type-b5-line-height);
    font-weight: var(--type-b5-weight);
    text-transform: uppercase;
    text-decoration: none;
    white-space: nowrap;
  }

  a.footer__link:hover {
    text-decoration: underline;
  }

  .footer__divider {
    display: inline-block;
    width: 1px;
    height: 12px;
    background-color: var(--color-background-divider);
  }

  .footer__company-info {
    display: flex;
    flex-direction: column;
  }

  .footer__company-line {
    margin: 0;
    color: var(--color-text-footer-caption);
    font-size: var(--type-c1-size);
    line-height: var(--type-c1-line-height);
    font-weight: var(--type-c1-weight);
    letter-spacing: var(--type-c1-letter-spacing);
    white-space: nowrap;
  }

  .footer__copyright {
    margin: 0;
    color: var(--color-text-footer-caption);
    font-size: var(--type-c2-size);
    line-height: var(--type-c2-line-height);
    font-weight: var(--type-c2-weight);
    letter-spacing: var(--type-c2-letter-spacing);
    white-space: nowrap;
  }
`;
