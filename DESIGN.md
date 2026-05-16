# DESIGN.md

> Minseok Kim Portfolio의 시각 시스템 문서.
> 토큰·타이포그래피·그리드·컴포넌트 패턴이 모두 여기에 정의된다.
> CLAUDE.md와 충돌 시 본 문서가 우선한다.

---

## 1. 디자인 원칙

**한 줄 컨셉**: *Quiet, structural, monochromatic.*

1. **여백이 콘텐츠다.** 모든 섹션은 충분한 음각 공간을 가진다. 가득 채우지 않는다.
2. **흑백 + 단일 액센트.** 컬러는 의미를 가질 때만 등장한다. 두 개 이상의 액센트 컬러를 쓰지 않는다.
3. **타이포그래피가 위계를 만든다.** 라인·박스·아이콘으로 위계를 만들지 않는다. 크기·굵기·간격으로만 만든다.
4. **모션은 보조다.** 모션이 콘텐츠 가독성을 방해하면 즉시 제거한다.
5. **장식 금지.** 그라디언트 텍스트, 글래스모피즘, 네온 글로우, 3D 셰이프, 일러스트레이션 사용 금지. 단 한 번의 예외도 두지 않는다.

게이미피케이션 요소(픽셀 폰트, 터미널 카피, 배경 게임, 방문자 카운터)는 사이트 어디에도 도입하지 않는다. 단정한 정보 전달이 우선이다.

---

## 2. 컬러 토큰

CSS 변수는 `src/app/globals.css`의 `:root` 에 선언하고, Tailwind는 `tailwind.config.ts`에서 이 변수를 참조한다.

### 2.1 기본 팔레트 (Dark — 기본값)

| 토큰 | HEX | 용도 |
|------|-----|------|
| `--color-bg` | `#0A0A0A` | 페이지 배경 |
| `--color-bg-elevated` | `#111111` | 카드, 섹션 박스 배경 |
| `--color-bg-hover` | `#161616` | 카드 호버 배경 |
| `--color-border` | `#1F1F1F` | 카드 테두리, 디바이더 |
| `--color-border-strong` | `#2A2A2A` | 호버 시 테두리 |
| `--color-text` | `#F5F5F5` | 본문 기본 |
| `--color-text-muted` | `#A1A1A1` | 캡션, 메타, 보조 텍스트 |
| `--color-text-subtle` | `#6B6B6B` | 비활성, 푸터 보조 |
| `--color-accent` | `#FF4D2E` | 단일 액센트 (호버 화살표, 강조 점) |
| `--color-focus` | `#5B8DEF` | 키보드 포커스 링 |

### 2.2 액센트 사용 규칙

- `--color-accent`는 **페이지 전체에서 화면당 1~2회만** 등장한다.
- 사용처: ① 히어로의 강조 점·언더라인 ② 카드 호버 시 화살표(↗) 색.
- 본문·헤딩·로고에 액센트를 적용하지 않는다.
- ACRO(검정) / e편한세상(주황)의 회사 브랜드 컬러를 사이트에 그대로 가져오지 않는다. `--color-accent`는 회사 브랜드와 무관한 개인 식별 컬러다.

### 2.3 라이트 모드

Phase 1에서는 **다크 모드 단일**. 라이트 모드는 Phase 3 이후에 검토. `prefers-color-scheme` 미디어 쿼리 미적용.

---

## 3. 타이포그래피

### 3.1 폰트 스택

| 역할 | 폰트 | 비고 |
|------|------|------|
| 영문 헤딩·본문 | **Inter Variable** | `next/font/google` |
| 한글 헤딩·본문 | **Pretendard Variable** | 셀프 호스팅, `public/fonts/` |
| Mono (코드 표기) | **JetBrains Mono** | 코드 블록·메트릭 숫자 강조 시 선택적 |

`font-family`는 한 번에 함께 선언한다:
```css
--font-sans: "Inter", "Pretendard Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
--font-mono: "JetBrains Mono", ui-monospace, "SF Mono", monospace;
```

세리프 폰트는 사용하지 않는다.

### 3.2 타입 스케일

| 토큰 | 크기 | 라인하이트 | 트래킹 | 사용처 |
|------|------|----------|--------|-------|
| `text-display` | `clamp(3.5rem, 8vw, 6.5rem)` | 0.95 | -0.04em | 히어로 메인 |
| `text-h1` | `clamp(2.25rem, 4.5vw, 3.5rem)` | 1.05 | -0.03em | 섹션 타이틀 (`Selected works.`) |
| `text-h2` | `clamp(1.5rem, 2.4vw, 2rem)` | 1.15 | -0.02em | 카드 제목, 프로젝트 타이틀 |
| `text-h3` | `1.125rem` | 1.4 | -0.01em | 카드 부제, Experience 역할 |
| `text-body` | `1rem` | 1.65 | 0 | 본문 단락 |
| `text-body-sm` | `0.875rem` | 1.6 | 0 | 카드 설명, 보조 본문 |
| `text-meta` | `0.8125rem` | 1.4 | 0.02em | 메타데이터, 라벨, 캡션 |
| `text-micro` | `0.6875rem` | 1.3 | 0.08em | 우상단 메타, 푸터 카피라이트 (uppercase) |

한국어 본문은 `font-feature-settings: "kern", "ss01"`을 켜고, `word-break: keep-all`을 적용해 단어 단위 줄바꿈을 강제한다.

### 3.3 굵기

- 본문: **400**
- 강조: **500** (semi-bold 대신 medium만 사용)
- 헤딩: **600**
- 디스플레이 헤딩: **700** (히어로에서만)

`font-weight: 800/900`은 한글에서 가독성을 떨어뜨리므로 사용하지 않는다.

### 3.4 헤딩 마침표 규칙

영문 명사구 + 마침표를 사이트 전체의 시그니처 패턴으로 사용한다.

- 영문 섹션 타이틀은 **마침표로 끝낸다**: `Selected works.`, `Writing.`, `Awards & features.`
- 한글 섹션 타이틀에는 마침표를 붙이지 않는다.
- 1페이지 내 섹션 타이틀은 모두 **영문**으로 통일한다 (한글 본문과 시각적 콘트라스트를 만들기 위해).

---

## 4. 그리드와 레이아웃

### 4.1 컨테이너

| 토큰 | 값 |
|------|---|
| `--container-max` | `1280px` |
| `--container-padding-mobile` | `20px` |
| `--container-padding-tablet` | `40px` |
| `--container-padding-desktop` | `64px` |

페이지 좌우 패딩은 `clamp(20px, 5vw, 64px)`로 단일화한다.

### 4.2 그리드

12 컬럼 그리드, gutter `24px`(데스크탑) / `16px`(모바일).

| 콘텐츠 | 데스크탑 | 태블릿 | 모바일 |
|--------|--------|-------|-------|
| Hero 텍스트 블록 | 8 col | 10 col | 12 col |
| Projects 카드 | 6 col × 2열 | 6 col × 2열 | 12 col × 1열 |
| Writing 카드 | 4 col × 3열 | 6 col × 2열 | 12 col × 1열 |
| Fragments | 4 col × 3열 (혼합) | 6 col × 2열 | 12 col × 1열 |
| Experience | 좌 4 / 우 8 | 좌 4 / 우 8 | 12 col 스택 |
| Education | 6 col × 2열 | 12 col × 1열 | 12 col × 1열 |
| Awards | 12 col 단일 행 리스트 | 동일 | 동일 (텍스트 줄바꿈 허용) |

### 4.3 섹션 간격

| 토큰 | 데스크탑 | 모바일 |
|------|--------|-------|
| `--space-section-y` | `160px` | `96px` |
| `--space-section-title-mb` | `64px` | `40px` |

---

## 5. 스페이싱 토큰

Tailwind의 기본 스케일을 사용하되, 다음 시맨틱 토큰을 추가한다.

| 토큰 | 값 | 용도 |
|------|---|------|
| `--space-1` | `4px` | 인라인 마이크로 갭 |
| `--space-2` | `8px` | 라벨 ↔ 값 |
| `--space-3` | `12px` | 카드 내부 요소 간 |
| `--space-4` | `16px` | 카드 패딩 (소) |
| `--space-5` | `24px` | 카드 패딩 (기본) |
| `--space-6` | `32px` | 그룹 사이 |
| `--space-8` | `48px` | 섹션 내부 블록 사이 |
| `--space-12` | `96px` | 섹션 내 큰 단위 |
| `--space-16` | `160px` | 섹션 사이 |

---

## 6. 컴포넌트 패턴

### 6.1 SectionTitle

```
[Section #]      Selected works.
                 ───────────────
                 (선택) 짧은 한 줄 부제
```

- 좌측에 작은 메타 라벨 (`§ 02 / Projects`) — `text-meta`, `--color-text-subtle`.
- 우측 또는 하단에 영문 H1 — `text-h1`, `--color-text`, 마침표 포함.
- 부제는 `text-body-sm`, `--color-text-muted`. 옵션.
- 하단에 `1px` 디바이더 (`--color-border`). 디바이더는 풀 컨테이너 너비.

### 6.2 ProjectCard

```
┌─────────────────────────┐
│  [Thumbnail 16:10]      │
│                         │
└─────────────────────────┘
  #01 · Brand System         ↗ (호버 시 아래에서 페이드인)
  Our Creed.
  국내 건설사 최초 Red Dot 브랜드 가이드라인 수상.
```

- 카드 자체 배경: `--color-bg-elevated`. 기본은 배경색 = 페이지 배경(투명 카드)으로 두고, 호버 시에만 `--color-bg-hover`를 사용한다.
- 테두리: `1px solid --color-border` → 호버 `--color-border-strong`.
- 모서리: `border-radius: 12px`.
- 썸네일 영역은 `aspect-ratio: 16/10`. `next/image`, `object-fit: cover`.
- 호버 시 화살표(↗): `--color-accent` 색, 4px 우상단 이동.

### 6.3 MetricCard (Fragments 섹션)

```
$1B raised   →   3,562
              guidelines
                        Brand system at scale.
```

- 큰 메트릭 숫자: `text-display`의 70% 크기 (`clamp(2.5rem, 5vw, 4rem)`), `font-weight: 600`, 트래킹 `-0.03em`.
- 단위/설명: `text-body-sm`, `--color-text-muted`.
- 카드는 `--color-border` 1px 외곽선만. 배경 색상 변경 없음.

### 6.4 ArrowLink

인라인 외부 링크 패턴.
```
Currently, Brand Strategy at DL E&C ↗
```
- 텍스트와 화살표 사이 `--space-2`.
- 호버 시 화살표만 4px 우상단 이동, 텍스트 underline은 `text-underline-offset: 4px`.

### 6.5 ExperienceRow

```
DL E&C                Brand Strategy
2018 — Currently      ─────────────
                      · 한 줄 책임/성과
                      · 한 줄 책임/성과
```

- 좌측: 회사명(`text-h3`) + 기간(`text-meta`, muted).
- 우측: 역할 제목 + 불릿 리스트.
- 좌우는 그리드 12 col 기준 `4 / 8` 분할.
- 행 사이 `1px` 디바이더 (`--color-border`).

---

## 7. 모션 사양

### 7.1 표준 트랜지션

```ts
// src/lib/motion.ts
export const ease = [0.22, 1, 0.36, 1] as const;
export const duration = { fast: 0.2, base: 0.4, slow: 0.6 };
```

### 7.2 섹션 진입

```ts
const sectionVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};
```

`viewport={{ once: true, margin: "-10%" }}` 로 한 번만 실행.

### 7.3 카드 진입

부모에서 `staggerChildren: 0.08`, 카드는 `y: 12 → 0`, `opacity: 0 → 1`, `duration: 0.4`.

### 7.4 호버

- 카드: `border-color`, `background-color` transition `0.2s`.
- 화살표: `transform` transition `0.3s`.
- 버튼·링크: `text-decoration` transition `0.2s`.
- 스케일·로테이트 트랜스폼은 사용하지 않는다.

### 7.5 reduced-motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 8. 이미지 처리 가이드

### 8.1 톤 통일

포트폴리오 PDF의 이미지는 출처가 다양하다 (실내·옥외·인쇄물 사진, CG, 스크린샷 등). 사이트 전체 톤을 맞추기 위해:

1. **모노톤 통일은 강요하지 않는다.** 단, 채도가 강한 이미지(예: 한남동 드림하우스 갤러리의 강렬한 코랄)는 살짝 채도를 낮춰 사이트 다크 톤과 충돌하지 않게 한다.
2. **카드 썸네일은 항상 어두운 영역이 60% 이상**이도록 크롭한다. 흰 배경의 인쇄물 컷은 짙은 배경 위에 합성하거나 작게 매팅한다.
3. **섬네일 위 텍스트 오버레이는 사용하지 않는다.** 텍스트는 카드 하단에 별도로 둔다.

### 8.2 포맷·사이즈

- 사진: AVIF 우선, WebP 차선, JPG 폴백 (`next/image`가 자동 처리).
- 로고/심볼: SVG.
- 썸네일 원본 해상도: 최소 1600px 너비.

### 8.3 OG 이미지

- 1200×630, 다크 배경, 좌측 큰 흰색 타이포 (`Minseok Kim` / `Brand Strategy & Systems`), 우측 하단에 `2026` 메타.
- 이미지·로고 없이 타입만으로 구성.

---

## 9. 아이콘

- 아이콘은 **Lucide** 또는 **Phosphor**(둘 중 하나만 선택, 혼용 금지). 권장: **Lucide**.
- 아이콘 굵기: stroke `1.5px`.
- 크기: `16` / `20` / `24` 세 가지만 사용.
- 컬러: 항상 `currentColor`. 직접 색 지정 금지.

---

## 10. 폼·인터랙티브 요소

Phase 1에서는 **연락처 폼을 두지 않는다**. 대신 푸터의 이메일·LinkedIn 링크로 대체한다. Phase 3에서 검토.

연락 링크 포맷:
```
hello@kimminseok.com  ↗
LinkedIn  ↗
BIC Notion  ↗
```

---

## 11. 푸터 시그니처

```
kimminseok.com/                          LinkedIn ↗  Notion ↗  Email ↗
Brand strategy, content, and systems
by Minseok Kim.

────────────────────────────────────────────────────────

v1.0 — 2026                              Last updated · YYYY.MM.DD
Built with Next.js, Tailwind, Framer Motion.
```

- 좌측 카피: `text-body-sm`, `--color-text-muted`.
- 하단 메타 행: `text-meta`, `--color-text-subtle`, uppercase 적용 안 함.
- "Built with..." 줄은 자랑이 아니라 시그니처. 폰트 작게, 한 줄.

---

## 12. 디자인 QA 체크리스트

배포 전 또는 PR 리뷰 시 확인.

- [ ] 페이지 어디에도 **그라디언트 배경, 그라디언트 텍스트, 글래스모피즘**이 없다.
- [ ] 액센트 컬러가 한 화면(뷰포트)에서 **2회 이하**로만 등장한다.
- [ ] 모든 섹션 타이틀이 SectionTitle 컴포넌트를 사용한다.
- [ ] 본문 단락 어디에도 **이모지·느낌표 카피**가 없다.
- [ ] `e편한세상`, `ACRO`, `DL이앤씨` 표기가 정확하다.
- [ ] 카드 호버 시 스케일 트랜스폼이 없다.
- [ ] `prefers-reduced-motion: reduce` 환경에서 모든 모션이 즉시 종료된다.
- [ ] 키보드 Tab으로 모든 인터랙티브 요소에 접근 가능하다.
- [ ] 한국어 본문에 `word-break: keep-all`이 적용되어 있다.
- [ ] 모바일(375px)에서 가로 스크롤이 발생하지 않는다.
- [ ] 모든 외부 링크에 `target="_blank" rel="noopener noreferrer"`가 있다.

---

## 13. 변경 관리

- 이 문서의 토큰을 변경할 때는 PR 본문에 **변경 전/후 값과 사유**를 적는다.
- 새 컴포넌트를 추가할 때 본 문서의 §6에 패턴을 추가한다. 패턴 없는 신규 컴포넌트는 리뷰에서 막는다.
- 신규 색·폰트·아이콘 라이브러리를 도입하기 전, 기존 토큰으로 해결 가능한지 먼저 검토한다.
