# 디자인 토큰 매핑 테이블

> Figma 파일: 넥슨 디자인시스템 (yxmrxOO9ehhDzEOKkOVUcp, node 3:1036)
> Claude Code가 Figma 디자인 구현 시 이 문서를 참조합니다.
> 토큰 추가/변경 시 이 문서도 업데이트하세요.

## 네이밍 규칙

- Figma `/` → CSS `-`
- 공백 → `-`
- 대문자 → 소문자
- 예: `text/footer link` → `--color-text-footer-link`

## Claude용 규칙

1. Figma MCP가 hex 색상 반환 → 이 테이블에서 찾아서 `var(--color-*)` 사용
2. Figma가 스페이싱 숫자 반환 → `var(--spacing-*)` 매핑
3. 테이블에 없는 값 → 새 변수 만들지 말고 `/* ⚠️ 누락된 토큰 */` 플래그

---

## 색상 — Primitive

### Primary

| Figma 변수    | CSS Property          | 값        |
| ------------- | --------------------- | --------- |
| `primary/50`  | `--color-primary-50`  | `#e6f1ff` |
| `primary/100` | `--color-primary-100` | `#b1d5ff` |
| `primary/200` | `--color-primary-200` | `#8bc0ff` |
| `primary/300` | `--color-primary-300` | `#55a4ff` |
| `primary/400` | `--color-primary-400` | `#3592ff` |
| `primary/500` | `--color-primary-500` | `#0277ff` |
| `primary/600` | `--color-primary-600` | `#026ce8` |
| `primary/700` | `--color-primary-700` | `#0154b5` |
| `primary/800` | `--color-primary-800` | `#01418c` |
| `primary/900` | `--color-primary-900` | `#01326b` |

### Yellow

| Figma 변수   | CSS Property         | 값        |
| ------------ | -------------------- | --------- |
| `yellow/50`  | `--color-yellow-50`  | `#fdf2e9` |
| `yellow/100` | `--color-yellow-100` | `#f9d6bc` |
| `yellow/200` | `--color-yellow-200` | `#f7c29c` |
| `yellow/300` | `--color-yellow-300` | `#f3a66e` |
| `yellow/400` | `--color-yellow-400` | `#f19552` |
| `yellow/500` | `--color-yellow-500` | `#ed7a27` |
| `yellow/600` | `--color-yellow-600` | `#d86f23` |
| `yellow/700` | `--color-yellow-700` | `#a8571c` |
| `yellow/800` | `--color-yellow-800` | `#824315` |
| `yellow/900` | `--color-yellow-900` | `#643310` |

### Blue (Teal)

| Figma 변수 | CSS Property       | 값        |
| ---------- | ------------------ | --------- |
| `blue/50`  | `--color-blue-50`  | `#e6fbfb` |
| `blue/100` | `--color-blue-100` | `#b0f4f1` |
| `blue/200` | `--color-blue-200` | `#8aeeeb` |
| `blue/300` | `--color-blue-300` | `#54e7e2` |
| `blue/400` | `--color-blue-400` | `#33e2dc` |
| `blue/500` | `--color-blue-500` | `#00dbd3` |
| `blue/600` | `--color-blue-600` | `#00c7c0` |
| `blue/700` | `--color-blue-700` | `#009b96` |
| `blue/800` | `--color-blue-800` | `#007874` |
| `blue/900` | `--color-blue-900` | `#005c59` |

### Green

| Figma 변수  | CSS Property        | 값        |
| ----------- | ------------------- | --------- |
| `green/50`  | `--color-green-50`  | `#eafbf2` |
| `green/100` | `--color-green-100` | `#bef3d6` |
| `green/200` | `--color-green-200` | `#9eedc3` |
| `green/300` | `--color-green-300` | `#72e4a7` |
| `green/400` | `--color-green-400` | `#56df96` |
| `green/500` | `--color-green-500` | `#2cd77c` |
| `green/600` | `--color-green-600` | `#28c471` |
| `green/700` | `--color-green-700` | `#1f9958` |
| `green/800` | `--color-green-800` | `#187644` |
| `green/900` | `--color-green-900` | `#125a34` |

### Grey

| Figma 변수 | CSS Property       | 값        |
| ---------- | ------------------ | --------- |
| `grey/50`  | `--color-grey-50`  | `#f9f9f9` |
| `grey/100` | `--color-grey-100` | `#f2f2f2` |
| `grey/200` | `--color-grey-200` | `#dddddd` |
| `grey/300` | `--color-grey-300` | `#bbbbbb` |
| `grey/400` | `--color-grey-400` | `#999999` |
| `grey/500` | `--color-grey-500` | `#888888` |
| `grey/600` | `--color-grey-600` | `#666666` |
| `grey/700` | `--color-grey-700` | `#505050` |
| `grey/800` | `--color-grey-800` | `#333333` |
| `grey/900` | `--color-grey-900` | `#1a1a1a` |

### White / Black (opacity steps)

| Figma 변수         | CSS Property        | 값          |
| ------------------ | ------------------- | ----------- |
| `white/White 100%` | `--color-white-100` | `#ffffff`   |
| `white/White 90%`  | `--color-white-90`  | `#ffffffe5` |
| `white/White 80%`  | `--color-white-80`  | `#ffffffcc` |
| `white/White 70%`  | `--color-white-70`  | `#ffffffb2` |
| `white/White 60%`  | `--color-white-60`  | `#ffffff99` |
| `white/White 50%`  | `--color-white-50`  | `#ffffff80` |
| `white/White 40%`  | `--color-white-40`  | `#ffffff66` |
| `white/White 30%`  | `--color-white-30`  | `#ffffff4d` |
| `white/White 20%`  | `--color-white-20`  | `#ffffff33` |
| `white/White 10%`  | `--color-white-10`  | `#ffffff1a` |
| `black/Black 100%` | `--color-black-100` | `#000000`   |
| `black/Black 90%`  | `--color-black-90`  | `#000000e5` |
| `black/Black 80%`  | `--color-black-80`  | `#000000cc` |
| `black/Black 70%`  | `--color-black-70`  | `#000000b2` |
| `black/Black 60%`  | `--color-black-60`  | `#00000099` |
| `black/Black 50%`  | `--color-black-50`  | `#00000080` |
| `black/Black 40%`  | `--color-black-40`  | `#00000066` |
| `black/Black 30%`  | `--color-black-30`  | `#0000004d` |
| `black/Black 20%`  | `--color-black-20`  | `#00000033` |
| `black/Black 10%`  | `--color-black-10`  | `#0000001a` |

---

## 색상 — Semantic

### Text

| Figma 변수            | CSS Property                  | Primitive 참조      | hex         |
| --------------------- | ----------------------------- | ------------------- | ----------- |
| `text/primary`        | `--color-text-primary`        | `--color-grey-900`  | `#1a1a1a`   |
| `text/secondary`      | `--color-text-secondary`      | `--color-grey-600`  | `#666666`   |
| `text/grey`           | `--color-text-grey`           | `--color-grey-400`  | `#999999`   |
| `text/inverse`        | `--color-text-inverse`        | `--color-white-100` | `#ffffff`   |
| `text/recommend`      | `--color-text-recommend`      | `--color-blue-500`  | `#00dbd3`   |
| `text/footer link`    | `--color-text-footer-link`    | `--color-white-60`  | `#ffffff99` |
| `text/footer caption` | `--color-text-footer-caption` | `--color-white-50`  | `#ffffff80` |

### Background

| Figma 변수                 | CSS Property                       | Primitive 참조        | hex         |
| -------------------------- | ---------------------------------- | --------------------- | ----------- |
| `background/white`         | `--color-background-white`         | `--color-white-100`   | `#ffffff`   |
| `background/grey`          | `--color-background-grey`          | `--color-grey-50`     | `#f9f9f9`   |
| `background/active`        | `--color-background-active`        | `--color-primary-500` | `#0277ff`   |
| `background/pressed`       | `--color-background-pressed`       | `--color-primary-700` | `#0154b5`   |
| `background/recommend`     | `--color-background-recommend`     | `--color-blue-500`    | `#00dbd3`   |
| `background/pick`          | `--color-background-pick`          | `--color-yellow-500`  | `#ed7a27`   |
| `background/update`        | `--color-background-update`        | `--color-green-500`   | `#2cd77c`   |
| `background/primary btn`   | `--color-background-primary-btn`   | `--color-grey-900`    | `#1a1a1a`   |
| `background/secondary btn` | `--color-background-secondary-btn` | `--color-grey-700`    | `#505050`   |
| `background/footer`        | `--color-background-footer`        | `--color-grey-800`    | `#333333`   |
| `background/divider`       | `--color-background-divider`       | `--color-white-20`    | `#ffffff33` |
| `background/pagenation`    | `--color-background-pagenation`    | `--color-white-10`    | `#ffffff1a` |

### Border

| Figma 변수         | CSS Property               | Primitive 참조        | hex       |
| ------------------ | -------------------------- | --------------------- | --------- |
| `border/primary`   | `--color-border-primary`   | `--color-grey-900`    | `#1a1a1a` |
| `border/secondary` | `--color-border-secondary` | `--color-grey-300`    | `#bbbbbb` |
| `border/focus`     | `--color-border-focus`     | `--color-primary-600` | `#026ce8` |

### Icon

| Figma 변수        | CSS Property              | Primitive 참조     | hex       |
| ----------------- | ------------------------- | ------------------ | --------- |
| `icon/grey`       | `--color-icon-grey`       | `--color-grey-800` | `#333333` |
| `icon/light-grey` | `--color-icon-light-grey` | `--color-grey-300` | `#bbbbbb` |

---

## 스페이싱

| Figma 변수             | CSS Property     | 값     |
| ---------------------- | ---------------- | ------ |
| `Spacing/spacing-none` | `--spacing-none` | `0px`  |
| `Spacing/spacing-3xs`  | `--spacing-3xs`  | `2px`  |
| `Spacing/spacing-xxs`  | `--spacing-xxs`  | `4px`  |
| `Spacing/spacing-xs`   | `--spacing-xs`   | `8px`  |
| `Spacing/spacing-sm`   | `--spacing-sm`   | `12px` |
| `Spacing/spacing-md`   | `--spacing-md`   | `16px` |
| `Spacing/spacing-lg`   | `--spacing-lg`   | `20px` |
| `Spacing/spacing-xl`   | `--spacing-xl`   | `24px` |
| `Spacing/spacing-2xl`  | `--spacing-2xl`  | `32px` |
| `Spacing/spacing-3xl`  | `--spacing-3xl`  | `40px` |

## 라디우스

| Figma 변수           | CSS Property    | 값     |
| -------------------- | --------------- | ------ |
| `Radius/radius-none` | `--radius-none` | `0px`  |
| `Radius/radius-xxs`  | `--radius-xxs`  | `2px`  |
| `Radius/radius-xs`   | `--radius-xs`   | `4px`  |
| `Radius/radius-sm`   | `--radius-sm`   | `8px`  |
| `Radius/radius-md`   | `--radius-md`   | `12px` |
| `Radius/radius-lg`   | `--radius-lg`   | `16px` |
| `Radius/radius-xl`   | `--radius-xl`   | `24px` |

---

## 타이포그래피 — Semantic Type Scale

| Figma 변수        | CSS 변수 접두사 | size             | line-height        | weight                  | letter-spacing |
| ----------------- | --------------- | ---------------- | ------------------ | ----------------------- | -------------- |
| `Type/H1Headline` | `--type-h1-*`   | `--font-size-28` | `--line-height-32` | `--font-weight-bold`    | —              |
| `Type/H2Headline` | `--type-h2-*`   | `--font-size-24` | `--line-height-28` | `--font-weight-bold`    | —              |
| `Type/S1Subtitle` | `--type-s1-*`   | `--font-size-18` | `--line-height-20` | `--font-weight-bold`    | —              |
| `Type/S2Subtitle` | `--type-s2-*`   | `--font-size-16` | `--line-height-20` | `--font-weight-bold`    | —              |
| `Type/B1Body`     | `--type-b1-*`   | `--font-size-15` | `--line-height-18` | `--font-weight-bold`    | —              |
| `Type/B2Body`     | `--type-b2-*`   | `--font-size-14` | `--line-height-16` | `--font-weight-regular` | —              |
| `Type/B3Body`     | `--type-b3-*`   | `--font-size-14` | `--line-height-16` | `--font-weight-bold`    | —              |
| `Type/B4Body`     | `--type-b4-*`   | `--font-size-13` | `--line-height-16` | `--font-weight-bold`    | —              |
| `Type/B5Body`     | `--type-b5-*`   | `--font-size-12` | `--line-height-14` | `--font-weight-regular` | —              |
| `Type/C1Caption`  | `--type-c1-*`   | `--font-size-11` | `--line-height-16` | `--font-weight-regular` | `-0.3px`       |
| `Type/C2Caption`  | `--type-c2-*`   | `--font-size-10` | `--line-height-16` | `--font-weight-regular` | `-0.3px`       |

---

## 그림자

| Figma 변수  | CSS Property  | 값                                                                  |
| ----------- | ------------- | ------------------------------------------------------------------- |
| `shadow/sm` | `--shadow-sm` | `0px 0px var(--spacing-sm) 0px var(--color-black-10)`               |
| `shadow/lg` | `--shadow-lg` | `0px var(--spacing-xs) var(--spacing-xl) 0px var(--color-black-10)` |
