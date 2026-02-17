# ppt-agent

Claude Code 에이전트 팀 기반 프레젠테이션 자동 생성 시스템입니다.
리서치 → 구조화 → PPT 생성까지 전체 파이프라인을 에이전트가 처리합니다.

## 구성

```
ppt-agent/
├── .claude/agents/
│   ├── ppt-researcher.md   # 웹 리서치 전문 에이전트
│   └── ppt-organizer.md    # 콘텐츠 구조화 전문 에이전트
├── generate_ppt.js         # AI Phase 3 발표 (예시 출력물)
├── generate_ppt_jpm.js     # JP Morgan AI 투자 보고서 (예시 출력물)
└── package.json            # pptxgenjs 의존성
```

## 에이전트 설명

| 에이전트 | 역할 | 출력 |
|---------|------|------|
| `ppt-researcher` | 주제를 4-6개 하위 테마로 분해, 테마별 웹 검색 수행, 통계·인용·출처 수집 | `research-report.md` |
| `ppt-organizer` | 리서치 결과를 슬라이드 내러티브로 재구성, 색상 팔레트·폰트·시각 요소 결정 | `presentation-brief.md` |

## 슬라이드 스킬

Claude Code 전역 스킬로 설치하면 어느 프로젝트에서도 사용 가능합니다.

| 스킬 | 명령어 | 출력 |
|------|--------|------|
| PPT 생성 파이프라인 | `/pptgen` | research-report.md → presentation-brief.md → 파일 생성 |
| HTML 프레젠테이션 | `/ppt-design` | `presentation.html` (키보드 네비게이션, Chart.js) |
| PowerPoint 파일 | `/ppt-creator` | `presentation.pptx` (pptxgenjs 기반) |

## 사용 방법

### 1. 의존성 설치

```bash
npm install
```

### 2. 에이전트 설치 (전역)

```bash
cp .claude/agents/*.md ~/.claude/agents/
```

### 3. 예시 PPT 생성

```bash
node generate_ppt.js          # AI Phase 3 일반 발표
node generate_ppt_jpm.js      # JP Morgan AI 투자 보고서
```

### 4. 전체 파이프라인 실행 (Claude Code 필요)

Claude Code에서 `/pptgen` 명령어 실행:

```
/pptgen AI 시대의 투자 전략에 대해 12장 분량의 PPT를 만들어줘
```

## 예시 출력물

- **AI Phase 3** — `generate_ppt.js` 기반, Ocean Gradient 팔레트 (065A82 / 1C7293 / 02C39A)
- **JP Morgan AI 투자 보고서** — `generate_ppt_jpm.js` 기반, Cherry Bold 팔레트 (990011 / 2F3C7E / C9A84C)
  - JP Morgan Phase 3 "Services as Software" ($3~5T 시장 규모)
  - AI 투자 유망 소프트웨어 주식 19종 (NOW, PANW, PLTR, SNOW 등)
  - AI CapEx 비중: 40% (2023) → 55% (2024) → 70% (2025E)

## 기술 스택

- [pptxgenjs](https://gitbrent.github.io/PptxGenJS/) — PowerPoint 파일 생성
- [Claude Code](https://claude.ai/code) — 에이전트 오케스트레이션
- markitdown — QA용 PPTX 텍스트 추출 (선택)
