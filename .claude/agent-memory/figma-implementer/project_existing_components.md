---
name: project-existing-components
description: src/components/ui/ 에 존재하는 기존 UI 컴포넌트 목록
metadata:
  type: project
---

2026-05-13 기준 src/components/ui/ 하위 컴포넌트:

- **Badge** — type: 'pick' | 'recommend' | 'update'. 32×16px 뱃지.
- **Button** — variant: 'primary' | 'secondary' | 'outline', size: 'lg' | 'md' | 'sm', disabled.
- **Icon** — name: 'location' | 'search' | 'chevronLeft' | 'chevronRight' | 'menu' | 'newpage' | 'desktop' | 'mobile' | 'card'. SVG 아이콘.
- **Logo** — img 태그, src=/logo-nexon.png.
- **FilterChip** — label: string, isActive?: boolean, disabled?: boolean. 필터 탭 칩. (2026-05-13 신규 생성)

**How to apply:** 새 컴포넌트 구현 전 이 목록 확인. 재사용 가능하면 신규 생성 금지.
