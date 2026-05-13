---
name: project-stack
description: 프로젝트 기술 스택 및 주요 빌드 명령어
metadata:
  type: project
---

React 19 + TypeScript 5.x, Tailwind v4 + CSS custom properties, Vite 6, Storybook 8, Vitest.

빌드: `npm run build` (tsc -b && vite build)
타입체크: `npm run build` (typecheck 스크립트 없음, build가 tsc 포함)
토큰 빌드: `npm run build:tokens`
스토리북: `npm run storybook`

**Why:** typecheck 스크립트가 package.json에 없으므로 `npm run typecheck` 대신 `npm run build`로 타입 검증.

**How to apply:** 5단계 검증 시 typecheck 대신 build 명령 사용.
