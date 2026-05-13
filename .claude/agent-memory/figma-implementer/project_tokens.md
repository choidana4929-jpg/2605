---
name: project-tokens
description: 토큰 파일 위치 및 주요 토큰 참조 경로
metadata:
  type: project
---

토큰 CSS 파일: src/tokens/index.css (colors.css + spacing.css import)
토큰 매핑 문서: docs/design-tokens.md
Code Connect: figma-code-connect.json (현재 mappings 비어있음)

주요 파일:

- src/tokens/colors.css — 색상 primitive + semantic 변수
- src/tokens/spacing.css — spacing, radius, typography, shadow 변수

**How to apply:** 새 컴포넌트 구현 시 docs/design-tokens.md의 매핑 테이블로 Figma 색상 → CSS 변수 변환.
