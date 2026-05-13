import { Banner } from "../components/ui/Banner";
import { Button } from "../components/ui/Button";
import { CardItem } from "../components/ui/CardItem";
import { FilterChip } from "../components/ui/FilterChip";
import { Footer } from "../components/ui/Footer";
import { GnbBar } from "../components/ui/GnbBar";
import { Icon } from "../components/ui/Icon";
import { RecommendItem } from "../components/ui/RecommendItem";
import { SearchBar } from "../components/ui/SearchBar";

const RECOMMEND_ITEMS = [
  { src: "/images/showcase/recommend-01.png", name: "Game name" },
  { src: "/images/showcase/recommend-02.png", name: "Game name" },
  { src: "/images/showcase/recommend-03.png", name: "Game name" },
  { src: "/images/showcase/recommend-04.png", name: "Game name" },
  { src: "/images/showcase/recommend-05.png", name: "Game name" },
];

const CARD_ITEMS = Array.from({ length: 8 }, (_, i) => ({
  src: `/images/showcase/card-${String(i + 1).padStart(2, "0")}.png`,
  name: "game name",
  category: "game category",
}));

const FILTER_ROW_1 = [
  "ALL",
  "ACTION",
  "RPG",
  "MMORPG",
  "FPS",
  "RACING",
  "PUZZLE",
  "SPORTS",
  "STRATEGY",
  "ARCADE",
  "SIMULATION",
  "ADVENTURE",
  "CASUAL",
  "BOARD",
];

const FILTER_ROW_2 = ["INDIE", "MUSIC", "EDUCATION", "TRIVIA", "WORD"];

export function Showcase() {
  return (
    <div className="showcase" data-name="page-showcase">
      <style>{showcaseStyles}</style>

      <GnbBar />

      <Banner
        src="/images/showcase/banner-01.png"
        alt="넥슨 디자인 시스템 메인 배너"
      />

      <main className="showcase__main">
        {/* Section 1: 추천게임 + 로그인 */}
        <section className="showcase__section showcase__section--recommend">
          <div className="showcase__recommend-group">
            <header className="showcase__group-header">
              <h2 className="showcase__h1">추천게임</h2>
              <span className="showcase__caption">#최근에 많이 검색된</span>
            </header>
            <ul className="showcase__recommend-list">
              {RECOMMEND_ITEMS.map((item, idx) => (
                <li key={idx} className="showcase__recommend-item">
                  <RecommendItem
                    imageSrc={item.src}
                    imageAlt={item.name}
                    name={item.name}
                    badge="pick"
                  />
                </li>
              ))}
            </ul>
          </div>

          <aside className="showcase__login-box" aria-label="로그인">
            <Button
              variant="primary"
              size="lg"
              className="showcase__login-primary"
            >
              NEXON ID 로그인
            </Button>
            <div className="showcase__login-secondary">
              <Button variant="secondary" size="lg">
                일회용 로그인
              </Button>
              <Button variant="secondary" size="lg">
                QR 로그인
              </Button>
            </div>
            <ul className="showcase__login-links">
              <li>
                <a href="#" className="showcase__login-link">
                  넥슨 ID 찾기
                </a>
              </li>
              <li className="showcase__login-divider" aria-hidden="true" />
              <li>
                <a href="#" className="showcase__login-link">
                  비밀번호 찾기
                </a>
              </li>
              <li className="showcase__login-divider" aria-hidden="true" />
              <li>
                <a href="#" className="showcase__login-link">
                  회원가입
                </a>
              </li>
            </ul>
          </aside>
        </section>

        {/* Section 2: 전체 게임 */}
        <section className="showcase__section showcase__section--games">
          <header className="showcase__games-header">
            <div className="showcase__games-titles">
              <h1 className="showcase__h1">전체 게임</h1>
              <a href="#" className="showcase__games-sublink">
                <span>모바일게임 커뮤니티 모아보기</span>
                <Icon name="newpage" size={20} aria-label="새창" />
              </a>
            </div>
            <SearchBar width={300} placeholder="게임명 검색" />
          </header>

          <div className="showcase__filter-rows">
            <ul className="showcase__filter-row">
              {FILTER_ROW_1.map((label, idx) => (
                <li key={label}>
                  <FilterChip label={label} isActive={idx === 0} />
                </li>
              ))}
            </ul>
            <ul className="showcase__filter-row">
              {FILTER_ROW_2.map((label) => (
                <li key={label}>
                  <FilterChip label={label} />
                </li>
              ))}
            </ul>
          </div>

          <ul className="showcase__card-grid">
            {CARD_ITEMS.map((item, idx) => (
              <li key={idx}>
                <CardItem
                  name={item.name}
                  category={item.category}
                  imageSrc={item.src}
                  imageAlt={item.name}
                />
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  );
}

const showcaseStyles = `
  .showcase {
    width: 100%;
    min-height: 100vh;
    background-color: var(--color-background-white);
    font-family: var(--font-family);
    color: var(--color-text-primary);
  }

  .showcase__main {
    max-width: 1280px;
    margin: 0 auto;
    padding-top: calc(var(--spacing-3xl) * 2);
    padding-bottom: calc(var(--spacing-3xl) * 2);
    display: flex;
    flex-direction: column;
    gap: 60px;
    box-sizing: border-box;
  }

  .showcase__section {
    display: flex;
    width: 100%;
    box-sizing: border-box;
  }

  .showcase__h1 {
    margin: 0;
    font-size: var(--type-h1-size);
    line-height: var(--type-h1-line-height);
    font-weight: var(--type-h1-weight);
    color: var(--color-text-primary);
  }

  .showcase__caption {
    font-size: var(--type-s2-size);
    line-height: var(--type-s2-line-height);
    font-weight: var(--type-s2-weight);
    color: var(--color-text-recommend);
  }

  .showcase__section--recommend {
    flex-direction: row;
    align-items: stretch;
    gap: var(--spacing-lg);
  }

  .showcase__recommend-group {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xl);
    width: 797px;
    flex-shrink: 0;
  }

  .showcase__group-header {
    display: flex;
    align-items: baseline;
    gap: var(--spacing-sm);
  }

  .showcase__recommend-list {
    display: flex;
    gap: var(--spacing-xs);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .showcase__recommend-item {
    flex-shrink: 0;
  }

  .showcase__login-box {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--spacing-sm);
    width: 463px;
    flex-shrink: 0;
    padding: 60px var(--spacing-2xl);
    background-color: var(--color-background-white);
    box-sizing: border-box;
    border: 1px solid var(--color-border-secondary);
  }

  .showcase__login-primary {
    width: 100%;
  }

  .showcase__login-secondary {
    display: flex;
    gap: var(--spacing-xs);
  }

  .showcase__login-secondary > button {
    flex: 1 0 0;
    min-width: 0;
  }

  .showcase__login-links {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-sm);
    margin: var(--spacing-xs) 0 0;
    padding: 0;
    list-style: none;
  }

  .showcase__login-link {
    color: var(--color-text-secondary);
    font-size: var(--type-b5-size);
    line-height: var(--type-b5-line-height);
    font-weight: var(--type-b5-weight);
    text-decoration: none;
  }

  .showcase__login-link:hover {
    text-decoration: underline;
    color: var(--color-text-primary);
  }

  .showcase__login-divider {
    width: 1px;
    height: 12px;
    background-color: var(--color-border-secondary);
  }

  .showcase__section--games {
    flex-direction: column;
    gap: var(--spacing-2xl);
  }

  .showcase__games-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--spacing-lg);
  }

  .showcase__games-titles {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
  }

  .showcase__games-sublink {
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-xxs);
    color: var(--color-text-secondary);
    font-size: var(--type-b2-size);
    line-height: var(--type-b2-line-height);
    font-weight: var(--type-b2-weight);
    text-decoration: none;
  }

  .showcase__games-sublink:hover {
    color: var(--color-text-primary);
  }

  .showcase__filter-rows {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
  }

  .showcase__filter-row {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-xs);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .showcase__card-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    column-gap: var(--spacing-xl);
    row-gap: 50px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
`;
