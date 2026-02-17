const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';
pres.title = 'AI 시대의 Phase 3: 에이전틱 AI의 부상';
pres.author = 'PPT Generator';

// ─── 색상 팔레트 ───────────────────────────────────────────
const C = {
  primary:   '065A82',  // deep ocean blue
  secondary: '1C7293',  // teal
  accent:    '02C39A',  // mint/electric
  white:     'FFFFFF',
  light:     'F0F8FF',  // alice blue (content bg)
  gray:      '64748B',
  darkText:  '1E3A4A',
};
const HFONT = 'Cambria';
const BFONT = 'Calibri';

// ─── 헬퍼: 콘텐츠 슬라이드 좌측 accent 세로선 (모티프) ───
function addMotif(slide) {
  slide.addShape(pres.ShapeType.rect, {
    x: 0, y: 0, w: 0.08, h: 5.625,
    fill: { color: C.accent },
    line: { type: 'none' },
  });
}

// ─── 슬라이드 1: 타이틀 ──────────────────────────────────
const s1 = pres.addSlide();
s1.background = { color: C.primary };

// 우측 장식 도형 (반투명)
s1.addShape(pres.ShapeType.rect, {
  x: 7.2, y: 0, w: 2.8, h: 5.625,
  fill: { color: C.accent, transparency: 88 },
  line: { type: 'none' },
});
s1.addShape(pres.ShapeType.rect, {
  x: 8.5, y: 0, w: 1.5, h: 5.625,
  fill: { color: C.secondary, transparency: 75 },
  line: { type: 'none' },
});

// 상단 작은 레이블
s1.addText('AI ERA', {
  x: 0.5, y: 0.5, w: 5, h: 0.4,
  fontSize: 11, fontFace: BFONT, bold: true,
  color: C.accent, align: 'left', charSpacing: 5, margin: 0,
});

// 메인 타이틀
s1.addText('AI 시대의\nPhase 3', {
  x: 0.5, y: 1.0, w: 8, h: 2.2,
  fontSize: 52, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', valign: 'top', margin: 0,
});

// 서브타이틀
s1.addText('에이전틱 AI의 부상과 비즈니스 패러다임 전환', {
  x: 0.5, y: 3.4, w: 7.5, h: 0.7,
  fontSize: 19, fontFace: BFONT,
  color: 'CADCFC', align: 'left', margin: 0,
});

// 하단 연도
s1.addText('2025', {
  x: 0.5, y: 4.8, w: 2, h: 0.4,
  fontSize: 12, fontFace: BFONT,
  color: C.accent, align: 'left', margin: 0,
});

// ─── 슬라이드 2: 스탯 강조 ──────────────────────────────
const s2 = pres.addSlide();
s2.background = { color: C.light };
addMotif(s2);

s2.addText('AI가 창출할 경제적 가치', {
  x: 0.5, y: 0.5, w: 9, h: 0.5,
  fontSize: 13, fontFace: BFONT, bold: true,
  color: C.secondary, align: 'center', charSpacing: 3, margin: 0,
});
s2.addText('$15.7', {
  x: 0.5, y: 1.0, w: 9, h: 2.3,
  fontSize: 108, fontFace: HFONT, bold: true,
  color: C.primary, align: 'center', margin: 0,
});
s2.addText('조 달러', {
  x: 0.5, y: 3.2, w: 9, h: 0.6,
  fontSize: 28, fontFace: HFONT, bold: true,
  color: C.secondary, align: 'center', margin: 0,
});
s2.addText('2030년까지 글로벌 GDP에 AI가 기여할 추정치  (출처: McKinsey Global Institute, 2023)', {
  x: 1.0, y: 4.0, w: 8, h: 0.8,
  fontSize: 13, fontFace: BFONT,
  color: C.gray, align: 'center', margin: 0,
});

// ─── 슬라이드 3: 섹션 구분 01 ────────────────────────────
const s3 = pres.addSlide();
s3.background = { color: C.secondary };

s3.addText('01', {
  x: 0.3, y: 0.1, w: 5, h: 2.8,
  fontSize: 130, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', transparency: 25, margin: 0,
});
s3.addText('AI의 3단계 진화', {
  x: 0.5, y: 2.9, w: 9, h: 1.0,
  fontSize: 38, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', margin: 0,
});
s3.addText('Narrow AI → Generative AI → Agentic AI', {
  x: 0.5, y: 4.0, w: 9, h: 0.6,
  fontSize: 17, fontFace: BFONT,
  color: 'CADCFC', align: 'left', margin: 0,
});

// ─── 슬라이드 4: 2열 — AI 3단계 비교 ────────────────────
const s4 = pres.addSlide();
s4.background = { color: C.light };
addMotif(s4);

s4.addText('AI 진화의 세 단계', {
  x: 0.5, y: 0.3, w: 9, h: 0.6,
  fontSize: 28, fontFace: HFONT, bold: true,
  color: C.primary, align: 'left', margin: 0,
});

// 3단계 박스
const phases = [
  { label: 'Phase 1', title: '협소 AI', period: '2000s~2010s', desc: '단일 작업 특화\n이미지 분류, 번역, 추천\n알고리즘 기반 패턴 인식', col: C.gray },
  { label: 'Phase 2', title: '생성형 AI', period: '2020~2024', desc: 'LLM 기반 창작\nGPT, Claude, Gemini\n텍스트·이미지 생성', col: C.secondary },
  { label: 'Phase 3', title: '에이전틱 AI', period: '2025~', desc: '자율 계획·실행\n멀티에이전트 협업\n물리 세계 연동', col: C.accent },
];

phases.forEach((p, i) => {
  const x = 0.25 + i * 3.2;
  // 박스 배경
  s4.addShape(pres.ShapeType.roundRect, {
    x: x, y: 1.1, w: 3.0, h: 4.1,
    fill: { color: p.col, transparency: i === 2 ? 0 : 82 },
    line: { color: p.col, pt: 1.5 },
    rectRadius: 0.1,
  });
  // 레이블
  s4.addText(p.label, {
    x: x + 0.1, y: 1.2, w: 2.8, h: 0.35,
    fontSize: 11, fontFace: BFONT, bold: true,
    color: i === 2 ? C.white : p.col, align: 'left', charSpacing: 2, margin: 0,
  });
  // 제목
  s4.addText(p.title, {
    x: x + 0.1, y: 1.6, w: 2.8, h: 0.55,
    fontSize: 20, fontFace: HFONT, bold: true,
    color: i === 2 ? C.white : C.darkText, align: 'left', margin: 0,
  });
  // 기간
  s4.addText(p.period, {
    x: x + 0.1, y: 2.2, w: 2.8, h: 0.35,
    fontSize: 12, fontFace: BFONT,
    color: i === 2 ? 'CADCFC' : C.gray, align: 'left', margin: 0,
  });
  // 설명
  s4.addText(p.desc, {
    x: x + 0.1, y: 2.65, w: 2.8, h: 2.3,
    fontSize: 13, fontFace: BFONT,
    color: i === 2 ? C.white : C.darkText, align: 'left', valign: 'top', margin: 0,
  });
});

// ─── 슬라이드 5: 차트 — AI 시장 성장 ────────────────────
const s5 = pres.addSlide();
s5.background = { color: C.white };
addMotif(s5);

s5.addText('글로벌 AI 시장 규모 성장 추이', {
  x: 0.5, y: 0.25, w: 9, h: 0.55,
  fontSize: 26, fontFace: HFONT, bold: true,
  color: C.primary, align: 'left', margin: 0,
});
s5.addText('단위: 십억 달러 (USD Billion)  |  출처: IDC, Statista 2024', {
  x: 0.5, y: 0.85, w: 9, h: 0.35,
  fontSize: 11, fontFace: BFONT,
  color: C.gray, align: 'left', margin: 0,
});

const chartData5 = [{
  name: 'AI 시장 규모',
  labels: ['2020', '2021', '2022', '2023', '2024', '2025(E)', '2026(E)', '2027(E)'],
  values: [58, 93, 136, 197, 299, 432, 621, 891],
}];

s5.addChart(pres.ChartType.bar, chartData5, {
  x: 0.5, y: 1.3, w: 9, h: 4.0,
  chartColors: [C.primary],
  showValue: true,
  dataLabelFontSize: 10,
  dataLabelColor: C.white,
  valAxisLabelFontSize: 10,
  catAxisLabelFontSize: 11,
  valAxisLabelColor: C.gray,
  catAxisLabelColor: C.gray,
  plotAreaBkgndColor: C.white,
  chartArea: { fill: { color: C.white } },
});

// ─── 슬라이드 6: 섹션 구분 02 ────────────────────────────
const s6 = pres.addSlide();
s6.background = { color: C.primary };

s6.addText('02', {
  x: 0.3, y: 0.1, w: 5, h: 2.8,
  fontSize: 130, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', transparency: 25, margin: 0,
});
s6.addText('Phase 3 핵심 기술', {
  x: 0.5, y: 2.9, w: 9, h: 1.0,
  fontSize: 38, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', margin: 0,
});
s6.addText('지금 당장 주목해야 할 4가지 기술 트렌드', {
  x: 0.5, y: 4.0, w: 9, h: 0.6,
  fontSize: 17, fontFace: BFONT,
  color: C.accent, align: 'left', margin: 0,
});

// ─── 슬라이드 7: 아이콘 그리드 ──────────────────────────
const s7 = pres.addSlide();
s7.background = { color: C.light };
addMotif(s7);

s7.addText('Phase 3를 이끄는 4대 핵심 기술', {
  x: 0.5, y: 0.25, w: 9, h: 0.55,
  fontSize: 26, fontFace: HFONT, bold: true,
  color: C.primary, align: 'left', margin: 0,
});

const gridItems = [
  { icon: '🤖', title: '에이전틱 AI', desc: '목표를 받아 스스로 계획·실행·검증하는 자율 AI. 반복 작업 완전 자동화 가능.' },
  { icon: '🦾', title: '물리적 AI', desc: '로봇·드론과 결합된 AI. 제조·물류·의료 현장에서 실제 작업 수행.' },
  { icon: '🧠', title: '멀티에이전트', desc: '전문화된 AI 에이전트가 협업하여 복잡한 프로젝트를 병렬 처리.' },
  { icon: '🔮', title: '추론 특화 AI', desc: 'OpenAI o1, Claude 3.5처럼 단계별 추론으로 복잡한 문제 해결.' },
];

const gPos = [
  { x: 0.3, y: 1.0 }, { x: 5.1, y: 1.0 },
  { x: 0.3, y: 3.15 }, { x: 5.1, y: 3.15 },
];

gridItems.forEach((item, i) => {
  const p = gPos[i];
  s7.addShape(pres.ShapeType.roundRect, {
    x: p.x, y: p.y, w: 4.55, h: 1.9,
    fill: { color: C.white },
    line: { color: 'D1E8F0', pt: 1 },
    rectRadius: 0.08,
  });
  // 아이콘 원형 배경 (모티프 변형)
  s7.addShape(pres.ShapeType.ellipse, {
    x: p.x + 0.15, y: p.y + 0.2, w: 0.65, h: 0.65,
    fill: { color: C.primary, transparency: 88 },
    line: { type: 'none' },
  });
  s7.addText(item.icon, {
    x: p.x + 0.15, y: p.y + 0.2, w: 0.65, h: 0.65,
    fontSize: 22, align: 'center', valign: 'middle', margin: 0,
  });
  s7.addText(item.title, {
    x: p.x + 0.9, y: p.y + 0.2, w: 3.5, h: 0.45,
    fontSize: 16, fontFace: HFONT, bold: true,
    color: C.primary, margin: 0,
  });
  s7.addText(item.desc, {
    x: p.x + 0.9, y: p.y + 0.68, w: 3.5, h: 1.05,
    fontSize: 12, fontFace: BFONT,
    color: C.darkText, align: 'left', valign: 'top', margin: 0,
  });
});

// ─── 슬라이드 8: 2열 — 에이전틱 AI 특성 ─────────────────
const s8 = pres.addSlide();
s8.background = { color: C.white };
addMotif(s8);

s8.addText('에이전틱 AI: 무엇이 다른가', {
  x: 0.5, y: 0.25, w: 9, h: 0.55,
  fontSize: 26, fontFace: HFONT, bold: true,
  color: C.primary, align: 'left', margin: 0,
});

// 좌측 텍스트
s8.addText([
  { text: '자율적 목표 추구', options: { bullet: true, breakLine: true, bold: true, color: C.primary } },
  { text: '지시 없이 스스로 하위 작업을 분해하고 실행합니다.', options: { breakLine: true, color: C.darkText } },
  { text: ' ', options: { breakLine: true } },
  { text: '툴 사용 능력', options: { bullet: true, breakLine: true, bold: true, color: C.primary } },
  { text: '웹 검색, 코드 실행, API 호출, 파일 조작을 자율 수행합니다.', options: { breakLine: true, color: C.darkText } },
  { text: ' ', options: { breakLine: true } },
  { text: '자기 수정 루프', options: { bullet: true, breakLine: true, bold: true, color: C.primary } },
  { text: '결과를 검증하고 오류 시 스스로 재시도합니다.', options: { color: C.darkText } },
], {
  x: 0.4, y: 1.05, w: 5.0, h: 4.3,
  fontSize: 14, fontFace: BFONT, align: 'left', valign: 'top',
});

// 우측 강조 박스
const examples = [
  { label: 'Devin', desc: '코드 작성·테스트·배포까지 자율 수행하는 AI 소프트웨어 엔지니어' },
  { label: 'AutoGen', desc: 'MS 멀티에이전트 협업 프레임워크. 에이전트가 서로 대화하며 문제 해결' },
  { label: 'Claude\nComputer Use', desc: '컴퓨터 화면을 보고 마우스·키보드를 직접 제어하는 에이전트' },
];

examples.forEach((ex, i) => {
  const y = 1.05 + i * 1.5;
  s8.addShape(pres.ShapeType.roundRect, {
    x: 5.7, y: y, w: 3.9, h: 1.3,
    fill: { color: C.primary, transparency: i === 0 ? 0 : 88 },
    line: { color: C.primary, pt: 1 },
    rectRadius: 0.08,
  });
  s8.addText(ex.label, {
    x: 5.85, y: y + 0.1, w: 3.6, h: 0.4,
    fontSize: 14, fontFace: HFONT, bold: true,
    color: i === 0 ? C.accent : C.primary, margin: 0,
  });
  s8.addText(ex.desc, {
    x: 5.85, y: y + 0.5, w: 3.6, h: 0.7,
    fontSize: 12, fontFace: BFONT,
    color: i === 0 ? 'D0EAF5' : C.darkText, align: 'left', margin: 0,
  });
});

// ─── 슬라이드 9: 스탯 강조 2 ─────────────────────────────
const s9 = pres.addSlide();
s9.background = { color: C.light };
addMotif(s9);

s9.addText('기업 AI 에이전트 도입 계획', {
  x: 0.5, y: 0.5, w: 9, h: 0.5,
  fontSize: 13, fontFace: BFONT, bold: true,
  color: C.secondary, align: 'center', charSpacing: 3, margin: 0,
});
s9.addText('82%', {
  x: 0.5, y: 1.0, w: 9, h: 2.3,
  fontSize: 108, fontFace: HFONT, bold: true,
  color: C.primary, align: 'center', margin: 0,
});
s9.addText('2025년까지 AI 에이전트 도입 계획을 가진 기업 비율', {
  x: 1.5, y: 3.3, w: 7, h: 0.65,
  fontSize: 18, fontFace: HFONT,
  color: C.secondary, align: 'center', margin: 0,
});
s9.addText('(출처: Salesforce State of AI Report, 2024)', {
  x: 1.5, y: 4.1, w: 7, h: 0.4,
  fontSize: 12, fontFace: BFONT,
  color: C.gray, align: 'center', margin: 0,
});

// ─── 슬라이드 10: 섹션 구분 03 ───────────────────────────
const s10 = pres.addSlide();
s10.background = { color: C.secondary };

s10.addText('03', {
  x: 0.3, y: 0.1, w: 5, h: 2.8,
  fontSize: 130, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', transparency: 25, margin: 0,
});
s10.addText('비즈니스 전략', {
  x: 0.5, y: 2.9, w: 9, h: 1.0,
  fontSize: 38, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', margin: 0,
});
s10.addText('Phase 3 시대, 기업이 지금 해야 할 것', {
  x: 0.5, y: 4.0, w: 9, h: 0.6,
  fontSize: 17, fontFace: BFONT,
  color: 'CADCFC', align: 'left', margin: 0,
});

// ─── 슬라이드 11: 2열 — 산업별 임팩트 ───────────────────
const s11 = pres.addSlide();
s11.background = { color: C.white };
addMotif(s11);

s11.addText('산업별 Phase 3 임팩트와 대응 전략', {
  x: 0.5, y: 0.25, w: 9, h: 0.55,
  fontSize: 24, fontFace: HFONT, bold: true,
  color: C.primary, align: 'left', margin: 0,
});

// 좌측: 산업별 임팩트
const industries = [
  { name: '제조업', impact: '자율 로봇 + AI 품질 관리 → 생산성 40% 향상' },
  { name: '금융', impact: '에이전트 기반 리스크 분석·거래 자동화' },
  { name: '의료', impact: '진단 보조 AI + 신약 개발 가속 (임상 기간 40% 단축)' },
  { name: '소프트웨어', impact: 'AI 에이전트가 코딩·테스트·배포 자동화' },
];

industries.forEach((ind, i) => {
  const y = 1.05 + i * 1.1;
  s11.addShape(pres.ShapeType.rect, {
    x: 0.4, y: y, w: 0.04, h: 0.85,
    fill: { color: C.accent }, line: { type: 'none' },
  });
  s11.addText(ind.name, {
    x: 0.6, y: y, w: 4.7, h: 0.38,
    fontSize: 14, fontFace: HFONT, bold: true,
    color: C.primary, margin: 0,
  });
  s11.addText(ind.impact, {
    x: 0.6, y: y + 0.4, w: 4.7, h: 0.45,
    fontSize: 12, fontFace: BFONT,
    color: C.darkText, margin: 0,
  });
});

// 우측: 전략 박스
s11.addShape(pres.ShapeType.roundRect, {
  x: 5.7, y: 1.0, w: 4.0, h: 4.3,
  fill: { color: C.primary },
  line: { type: 'none' },
  rectRadius: 0.1,
});
s11.addText('지금 당장 시작하는\n3가지 실행 전략', {
  x: 5.85, y: 1.15, w: 3.7, h: 0.9,
  fontSize: 16, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', margin: 0,
});
const strategies = [
  '① AI 에이전트 파일럿 프로젝트 1개 선정 및 즉시 착수',
  '② 내부 데이터를 AI가 활용 가능한 구조로 전환',
  '③ AI 리터러시 교육으로 전 직원 역량 확보',
];
strategies.forEach((str, i) => {
  s11.addText(str, {
    x: 5.85, y: 2.2 + i * 0.95, w: 3.7, h: 0.8,
    fontSize: 13, fontFace: BFONT,
    color: 'CADCFC', align: 'left', valign: 'top', margin: 0,
  });
});

// ─── 슬라이드 12: 결론 ───────────────────────────────────
const s12 = pres.addSlide();
s12.background = { color: C.primary };

// 장식 도형
s12.addShape(pres.ShapeType.rect, {
  x: 0, y: 0, w: 0.5, h: 5.625,
  fill: { color: C.accent }, line: { type: 'none' },
});
s12.addShape(pres.ShapeType.rect, {
  x: 8.0, y: 2.5, w: 2.0, h: 3.125,
  fill: { color: C.secondary, transparency: 75 }, line: { type: 'none' },
});

s12.addText('Phase 3는 이미 시작됐다', {
  x: 0.8, y: 0.9, w: 8.5, h: 1.4,
  fontSize: 44, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', valign: 'top', margin: 0,
});
s12.addText('에이전틱 AI를 먼저 내재화한 기업이\n다음 10년의 시장을 지배한다.', {
  x: 0.8, y: 2.5, w: 8, h: 1.0,
  fontSize: 18, fontFace: BFONT,
  color: 'CADCFC', align: 'left', margin: 0,
});

// 하단 CTA
s12.addShape(pres.ShapeType.roundRect, {
  x: 0.8, y: 3.9, w: 3.5, h: 0.7,
  fill: { color: C.accent }, line: { type: 'none' }, rectRadius: 0.06,
});
s12.addText('지금 파일럿 프로젝트 시작 →', {
  x: 0.8, y: 3.9, w: 3.5, h: 0.7,
  fontSize: 14, fontFace: HFONT, bold: true,
  color: C.primary, align: 'center', valign: 'middle', margin: 0,
});

// ─── 파일 저장 ────────────────────────────────────────────
pres.writeFile({ fileName: "presentation.pptx" })
  .then(() => console.log("✅ presentation.pptx 생성 완료!"))
  .catch(err => console.error("❌ 오류:", err));
