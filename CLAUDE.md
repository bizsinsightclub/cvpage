# CLAUDE.md

> Claude Code가 이 저장소에서 작업할 때 참조하는 프로젝트 컨텍스트 문서.
> 코드 작성, 파일 구조, 톤·문체, 의사결정 기준이 모두 여기서 정의된다.

---

## 1. 프로젝트 개요

**프로젝트명**: Minseok Kim Portfolio (가칭 `mskim-portfolio`)

**목적**: 김민석(Michael Kim)의 2026 개인 포트폴리오 웹사이트. 이력서/포트폴리오 PDF에 분산되어 있는 브랜드 전략·복합개발·AI 워크플로우 작업물을 단일 도메인에서 일관된 톤으로 보여주는 인터랙티브 1페이지(또는 1+α 페이지) 사이트.

**디자인·프론트엔드 특징**:
- 다크 단일 테마, 변수 산세리프 폰트 1쌍 기반의 미니멀 타이포그래피.
- 1페이지 스크롤 구조 + 섹션별 카드 그리드. 섹션 사이 큰 음각 공간(120~200px).
- 섹션 타이틀은 영문 명사구 + 마침표 패턴으로 통일 (예: `Selected works.`).
- 컬러는 흑·백·그레이 스케일에 단일 액센트 1색만 추가. 화면당 2회 이하로 제한.
- 모션은 진입 페이드업과 호버 시 화살표 슬라이드 정도로 절제. 스케일·로테이트 금지.
- 그라디언트, 글래스모피즘, 네온 글로우, 일러스트레이션 같은 장식 요소 일체 배제.
- 카드는 투명 배경 + 1px 외곽선이 기본. 호버 시에만 배경·테두리가 미세하게 변한다.
- 정보 위계는 라인·박스·아이콘이 아니라 타이포그래피의 크기·굵기·간격으로만 만든다.

**기술 스택 (확정)**:
- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS 4** + CSS Variables 기반 토큰
- **Framer Motion** (스크롤·호버 모션)
- **next/font** (Inter + Pretendard 변수 폰트)
- 정적 빌드 후 **Vercel** 배포 가정
- 콘텐츠는 별도 CMS 없이 `/content/*.ts` 또는 MDX로 관리

**빌드/실행 명령어**:
```bash
pnpm install
pnpm dev          # 로컬 개발 서버 (http://localhost:3000)
pnpm build        # 프로덕션 빌드
pnpm lint         # ESLint
pnpm typecheck    # tsc --noEmit
```

---

## 2. 작업자에 대한 컨텍스트

이 저장소를 직접 수정하는 사람은 **개발 전문가가 아니다**. 김민석은 DL이앤씨 브랜드 전략 실무자이며, 코드는 업무 자동화·생산성 향상 목적으로 학습·활용하는 수준이다. 따라서 Claude Code는 다음을 전제로 작업한다.

- **모든 답변·커밋 메시지·코드 주석은 한국어**로 작성한다.
- 파일/변수/함수명은 영문(camelCase, kebab-case 컨벤션)을 유지한다.
- 코드 변경 시에는 **무엇을 왜 바꿨는지를 한국어로 짧게 설명**한다. "이 파일에 X를 추가했고, 이는 Y 때문" 한두 문장이면 충분하다.
- 추측으로 패키지를 설치하지 않는다. 새 의존성이 필요하면 먼저 제안하고 승인 후 추가한다.
- 가상환경/패키지매니저 규칙: **pnpm 사용**. npm/yarn 명령은 쓰지 않는다.

---

## 3. 디렉토리 구조

```
mskim-portfolio/
├── CLAUDE.md                 # 본 문서
├── DESIGN.md                 # 디자인 토큰·컴포넌트 규칙
├── README.md                 # 사용자/배포자용 간단 안내
├── public/
│   ├── images/
│   │   ├── projects/         # 프로젝트 썸네일·내부 이미지
│   │   ├── awards/           # Red Dot·iF·IDEA 로고
│   │   └── og/               # OG 이미지
│   ├── pdf/
│   │   └── portfolio_2026_kim_minseok.pdf
│   └── favicon/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # 루트 레이아웃 (폰트, 메타, 다크 테마)
│   │   ├── page.tsx          # 홈 (모든 섹션 조립)
│   │   ├── projects/
│   │   │   └── [slug]/page.tsx  # 개별 프로젝트 상세 (선택적)
│   │   └── globals.css       # CSS 변수, base 레이어
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Nav.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Writing.tsx
│   │   │   ├── Fragments.tsx
│   │   │   ├── Education.tsx
│   │   │   ├── Experience.tsx
│   │   │   └── Awards.tsx
│   │   └── ui/
│   │       ├── ProjectCard.tsx
│   │       ├── SectionTitle.tsx
│   │       ├── ArrowLink.tsx
│   │       └── Badge.tsx
│   ├── content/
│   │   ├── profile.ts        # 이름, 한 줄 소개, 현재 직책
│   │   ├── projects.ts       # 6개 핵심 프로젝트 + Extra
│   │   ├── writing.ts        # BIC Notion 포스트 메타
│   │   ├── fragments.ts      # 'Fragments of me' 카드 데이터
│   │   ├── education.ts
│   │   ├── experience.ts
│   │   └── awards.ts
│   ├── lib/
│   │   ├── motion.ts         # 공용 애니메이션 variants
│   │   └── cn.ts             # className 머지 유틸
│   └── styles/
│       └── tokens.css        # DESIGN.md와 1:1 매칭되는 토큰
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
└── package.json
```

**규칙**:
- 컴포넌트는 `src/components/sections/*` 와 `src/components/ui/*` 두 계층만 둔다. 깊게 중첩하지 않는다.
- 콘텐츠(글·프로젝트 메타)는 반드시 `src/content/*.ts`에 분리한다. 컴포넌트 파일에 하드코딩하지 않는다.
- 이미지는 `public/images/` 아래 카테고리 폴더로 정리한다. `next/image`로 로드한다.

---

## 4. 사이트 정보 구조 (IS)

김민석 포트폴리오 PDF의 콘텐츠를 다음 섹션 순서로 1페이지에 배치한다.

| # | 섹션 ID | 제목 | 콘텐츠 출처 |
|---|--------|------|------------|
| 1 | `hero` | Hi there, I am Minseok. | profile.ts |
| 2 | `projects` | Selected works. | projects.ts (Brand Renewal / Our Creed / Flagship Space / Material & Contents / Branding / AI Workflow) |
| 3 | `writing` | Writing. | writing.ts (BIC Notion 포스트 — LLM Wiki, AI 번아웃, Auto-Research 등) |
| 4 | `fragments` | Fragments of me. | fragments.ts (110,000명 갤러리 방문객, 3,562개 가이드라인 항목, Red Dot/iF/IDEA, AI 콘텐츠 비용 25%↓ 기간 50%↓ 등) |
| 5 | `experience` | Experience. | experience.ts (DL이앤씨 2018~ / Mesh Korea 이전) |
| 6 | `education` | Education. | education.ts (KAIST PMBA, UIUC Economics) |
| 7 | `awards` | Awards & features. | awards.ts (Red Dot 2023, iF 2024 Lifestyle Builder, IDEA 등) |
| 8 | `footer` | — | profile.ts |

**섹션 간 분리**: 섹션 사이에 큰 여백(120~200px)을 둔다. 섹션 시작은 항상 `<SectionTitle>` 컴포넌트로 통일한다. 제목은 마침표로 끝낸다 — `Selected works.`, `Writing.`, `Fragments of me.` (의도된 디자인 시그니처).

---

## 5. 콘텐츠 작성 톤 규칙

김민석의 글 선호는 **컨설팅 보고서 톤이 아니라, 자연스러운 수필체 산문**이다. 사이트 전반에 다음을 적용한다.

**Do**:
- 한국어 본문은 평서체. 문장은 짧고 단정적이게.
- 영문 헤드라인은 간결한 명사구 + 마침표 (예: `Selected works.`)
- 프로젝트 설명은 "무엇을 했는가 → 어떤 결과로 이어졌는가" 2문장 구조 권장.
- 숫자는 그대로 노출 (3,562개 가이드라인 / 누적 11만 명 / 5년 연속 1위 / 12,000건 DB).

**Don't**:
- "혁신적인", "차별화된", "최고의", "선도적인" 같은 빈 형용사 남발 금지.
- 이모지·느낌표·과장된 카피 금지.
- 영문/한글 혼용 시 어색한 띄어쓰기 (예: `e편한세상 의 리뉴얼`) 금지. 조사는 한글 단어에 붙인다.
- 회사 기밀에 해당할 수 있는 내부 수치(미공개 매출·계약가 등)는 표기하지 않는다. PDF에 이미 공개된 수치만 사용한다.

---

## 6. 브랜드 운영 규칙 (절대 위반 금지)

이 사이트는 **개인 포트폴리오**이지만, 김민석이 DL이앤씨 브랜드 관리자라는 직무 특성상 다음 회사 브랜드 운영 원칙을 사이트 표기에 그대로 반영한다.

- **타사 브랜드 병기 불가**: "by DL이앤씨", "powered by ACRO" 같은 표현은 어디에도 쓰지 않는다.
- **e편한세상·ACRO 표기**: 정확한 표기를 유지한다. `e편한세상`(소문자 e), `ACRO`(전부 대문자). `아크로`로 한글 병기 가능하지만 같은 문장 내 혼용 금지.
- **DL이앤씨**: 띄어쓰기 없이 한 단어. `DL E&C`는 영문 표기 시에만 사용.

---

## 7. 페이지 단위 구현 가이드

### 7.1 Hero
- 다크 배경에 흰색 대형 타이포그래피.
- Pretendard Variable 폰트로 한 줄씩 처리한다.
- 텍스트:
  ```
  Hi there,
  I am Minseok.
  ```
- 서브카피: `Designing brands since 2018` / `Currently, Brand Strategy at DL E&C →` (DL이앤씨 사이트로 외부 링크).
- 우상단 메타: `Based in Seoul, Korea` / 빌드 날짜.
- 진입 시 0.6s ease-out fade-up. 스크롤 인디케이터는 두지 않는다.

### 7.2 Projects (Selected works.)
- 2열 그리드, 모바일 1열.
- 카드 구성: 썸네일(16:10 또는 4:3) → 짧은 라벨(`#01 Brand Renewal`) → 한 줄 제목 → 한 문장 설명.
- 호버 시 우상단 화살표(↗) 슬라이드 인.
- 카드 클릭 시 `/projects/[slug]` 상세 페이지로 이동 (선택 구현 — Phase 2). **Phase 1에서는 외부 링크 또는 모달이 없는 정적 카드로 두고, 상세 콘텐츠는 후속 작업**.

PDF의 6개 핵심 프로젝트 + AI 워크플로우 1건을 다음 슬러그로 정리한다:

| slug | 제목 (영문) | 제목 (한글) |
|------|------------|------------|
| `our-creed` | Our Creed | 브랜드 가이드라인 시스템 |
| `brand-renewal` | Brand Renewal | e편한세상·ACRO 리뉴얼 |
| `flagship-space` | Flagship Space | 드림하우스·아크로 갤러리 |
| `material-contents` | Material & Contents | 브랜드 머터리얼 디렉팅 |
| `new-branding` | New Branding | 신규 브랜드 개발 |
| `ai-workflow` | AI Workflow | AI 기반 업무 생산성 시스템 |

### 7.3 Writing
- 외부 글 카드 형태. BIC(BizInsight Club) Notion 포스트로 구성한다.
- 카드 3개 (LLM Wiki, AI 번아웃, Auto-Research 등 김민석이 BIC Notion에 올린 포스트 중 선별), 각 카드에 외부 링크.
- 마지막 슬롯은 "More on BIC Notion →" 카드.

### 7.4 Fragments of me.
- 작은 메트릭 카드 + 큰 사진/스토리 블록을 섞어 그리드로 배치한다.
- **메트릭 카드 후보**: `110,000+ visitors at flagship galleries`, `12,000+ qualified leads`, `3,562 brand guidelines`, `25% content cost ↓ via AI`, `50% lead time ↓`, `5년 연속 하이엔드 1위 (ACRO)`.
- **스토리 블록 후보**: KAIST MBA 재학, BIC 운영(50~60명), Red Dot/iF/IDEA 수상, AX/DX TF.
- 각 블록은 짧은 헤드라인 + 1~2문장 본문.

### 7.5 Experience
- 좌측 회사명/기간, 우측 역할/불릿 리스트 — 좌우 분할 타임라인.
- 회사 로고는 사용하지 않는다 (DL이앤씨 CI 무단 사용 회피).
- 항목:
  1. **DL이앤씨** (2018~Currently) · 브랜드 전략, 콘텐츠플래닝팀
  2. **Mesh Korea / Vroong** (이전) · B2B 마케팅 — 짧게.

### 7.6 Education
- 단순 2열 리스트. 좌측 학교/과정명, 우측 연도.
- KAIST Professional MBA (2024.03~) / UIUC Economics (2010.08~2016.05).
- 추가 인증 과정이 있다면 동일 포맷으로 추가 가능.

### 7.7 Awards & features.
- 다단 리스트. 좌측에 작은 로고(또는 대체 텍스트 박스), 가운데 카테고리, 우측 연도.
- 항목: Red Dot 2023, iF 2024 (Lifestyle Builder), IDEA, 그 외 사내 수상 등.

### 7.8 Footer
- 좌측: 도메인 + 슬로건 (`Brand strategy, content & systems by Minseok Kim.`).
- 우측: LinkedIn / Notion(BIC) / 이메일 외부 링크.
- 하단 메타 행: `v1.0 — 2026`, last updated 일자, 빌드 스택 시그니처.

---

## 8. 모션·인터랙션 원칙

- 모션은 정보를 강화할 때만. 장식 모션 금지.
- 표준 트랜지션: `cubic-bezier(0.22, 1, 0.36, 1)`, duration `0.4s` (기본) / `0.6s` (히어로).
- 스크롤 진입 애니메이션: 섹션 단위로 `opacity 0→1` + `translateY 16px → 0`. Framer Motion `whileInView`, `viewport={{ once: true, margin: "-10%" }}` 사용.
- 호버 인터랙션: 카드는 `border-color` 변화 + 화살표 4px 이동만. 스케일 트랜스폼 금지.
- `prefers-reduced-motion: reduce` 사용자에게는 모든 모션을 즉시 완료 상태로 노출.

---

## 9. 접근성·SEO·성능 체크리스트

**접근성**:
- 모든 이미지에 의미 있는 `alt`. 장식 이미지는 `alt=""`.
- 색 대비: 본문 텍스트 vs 배경 4.5:1 이상 (DESIGN.md 토큰이 충족).
- 키보드 포커스 링은 절대 제거하지 않는다. 커스텀 스타일은 허용.
- `lang="ko"` 루트 설정. 영문 단락에는 `<span lang="en">` 필요 시 사용.

**SEO**:
- `<title>`: `Minseok Kim — Brand Strategy & Systems`
- `<meta name="description">`: 한국어 1문장.
- OG 이미지는 `public/images/og/og-default.png` (1200×630, 다크 배경 + 흰색 타이포).
- `app/sitemap.ts`, `app/robots.ts` 생성.

**성능 목표**:
- Lighthouse Performance / Accessibility / Best Practices / SEO 모두 95 이상.
- LCP 2.5s 이하. 히어로 이미지가 있다면 반드시 `priority` 속성.
- 폰트는 `display: swap` + variable font 1개로 통일.

---

## 10. Claude Code 작업 규칙

이 저장소에서 Claude Code가 수행해야 할 행동 규칙.

1. **읽기 우선**: 새 컴포넌트를 만들기 전에 `src/components/ui/*` 와 `DESIGN.md`를 먼저 확인한다. 기존 토큰·컴포넌트로 해결 가능하면 신규 생성하지 않는다.
2. **콘텐츠와 표현 분리**: 콘텐츠 데이터는 `src/content/*.ts`에만 둔다. JSX에 한국어 본문을 직접 박지 않는다. 단, 헤더/푸터의 고정 카피는 예외.
3. **타입**: 모든 콘텐츠 객체는 `src/content/types.ts`에서 정의한 인터페이스를 만족해야 한다. `any` 사용 금지.
4. **테스트·린트**: 변경 후 반드시 `pnpm typecheck && pnpm lint`를 실행하고, 실패 시 다음 단계로 진행하지 않는다.
5. **이미지 처리**: 사용자가 업로드한 이미지는 `public/images/<카테고리>/`에 배치하고 파일명을 kebab-case로 정규화한다 (예: `our-creed-cube.jpg`).
6. **커밋 메시지 (사용자가 git 사용 시)**:
   - 형식: `<scope>: <한국어 한 줄 요약>` (예: `hero: 서브 카피 줄바꿈 위치 조정`)
   - 영문 commit convention(`feat:`, `fix:`)은 사용하지 않는다.
7. **모르면 묻는다**: 콘텐츠 문구·이미지 선택·카피 톤이 애매하면 임의로 채우지 말고 사용자에게 한 번 묻는다. 다만 코드 구조·토큰 적용은 DESIGN.md 기준으로 자율 판단해도 된다.
8. **DESIGN.md 충돌 시**: 시각 표현에 대한 결정이 CLAUDE.md와 DESIGN.md에서 충돌하면 **DESIGN.md가 우선**한다.

---

## 11. 단계별 작업 로드맵

**Phase 1 — 정적 1페이지 (목표: 1주)**
- [ ] 프로젝트 부트스트랩 (Next.js + Tailwind + 폰트 + 토큰)
- [ ] 모든 섹션 컴포넌트 셸 + DESIGN.md 토큰 적용
- [ ] `src/content/*.ts` 채움 (PDF 정보 기반)
- [ ] 모션 적용
- [ ] OG 이미지·메타·favicon
- [ ] Vercel 배포

**Phase 2 — 프로젝트 상세 페이지**
- [ ] `/projects/[slug]` 라우트 (6~7개 케이스)
- [ ] 각 케이스의 이미지 갤러리, 챌린지/역할/성과 구조

**Phase 3 — 디테일 다듬기**
- [ ] 다국어 (ko/en 토글) 검토
- [ ] 비주얼 디테일(노이즈 텍스처, 미세 그라디언트)
- [ ] 비지터 카운터 또는 last-updated 자동화

각 Phase 시작 시 Claude Code는 사용자에게 진입 의사를 한 번 확인한다.
