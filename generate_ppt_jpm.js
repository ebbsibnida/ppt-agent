const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';
pres.title = 'JP Morgan AI Phase 3 유망 투자주식';
pres.author = 'PPT Generator — Based on JP Morgan Research';

const C = {
  primary:   '990011',  // cherry red
  secondary: '2F3C7E',  // navy
  accent:    'C9A84C',  // gold accent
  white:     'FFFFFF',
  offwhite:  'FCF6F5',
  light:     'F8F4F4',
  gray:      '64748B',
  darkText:  '1A1A2E',
};
const HFONT = 'Cambria';
const BFONT = 'Calibri';

function addMotif(slide) {
  slide.addShape(pres.ShapeType.rect, {
    x: 0, y: 0, w: 0.07, h: 5.625,
    fill: { color: C.secondary },
    line: { type: 'none' },
  });
}

// ─── 슬라이드 1: 타이틀 ──────────────────────────────────
const s1 = pres.addSlide();
s1.background = { color: C.primary };

s1.addShape(pres.ShapeType.rect, {
  x: 0, y: 4.8, w: 10, h: 0.825,
  fill: { color: C.secondary }, line: { type: 'none' },
});
s1.addShape(pres.ShapeType.rect, {
  x: 8.5, y: 0, w: 1.5, h: 5.625,
  fill: { color: C.accent, transparency: 80 }, line: { type: 'none' },
});

s1.addText('J.P. MORGAN RESEARCH', {
  x: 0.5, y: 0.45, w: 7, h: 0.4,
  fontSize: 11, fontFace: BFONT, bold: true,
  color: C.accent, align: 'left', charSpacing: 5, margin: 0,
});
s1.addText('AI 시대의 Phase 3', {
  x: 0.5, y: 0.95, w: 8.5, h: 1.4,
  fontSize: 52, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', margin: 0,
});
s1.addText('유망 투자 주식 가이드', {
  x: 0.5, y: 2.45, w: 8, h: 0.8,
  fontSize: 30, fontFace: HFONT,
  color: 'F5C6C6', align: 'left', margin: 0,
});
s1.addText('"Services as Software" — $3~5조 달러의 기회', {
  x: 0.5, y: 3.4, w: 8, h: 0.55,
  fontSize: 16, fontFace: BFONT,
  color: 'F5C6C6', align: 'left', margin: 0,
});
s1.addText('출처: Eye on the Market (Michael Cembalest) | JP Morgan Private Bank | JP Morgan Asset Management | 2024~2026', {
  x: 0.5, y: 4.85, w: 9, h: 0.4,
  fontSize: 10, fontFace: BFONT,
  color: 'CADCFC', align: 'left', margin: 0,
});

// ─── 슬라이드 2: 섹션 01 ─────────────────────────────────
const s2 = pres.addSlide();
s2.background = { color: C.secondary };

s2.addText('01', {
  x: 0.3, y: 0.05, w: 6, h: 2.8,
  fontSize: 130, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', transparency: 20, margin: 0,
});
s2.addText('AI 3단계 진화 구조', {
  x: 0.5, y: 2.85, w: 9, h: 1.0,
  fontSize: 38, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', margin: 0,
});
s2.addText('JP Morgan의 공식 AI 투자 프레임워크', {
  x: 0.5, y: 3.95, w: 9, h: 0.6,
  fontSize: 18, fontFace: BFONT,
  color: C.accent, align: 'left', margin: 0,
});

// ─── 슬라이드 3: 2열 — Phase 정의 ───────────────────────
const s3 = pres.addSlide();
s3.background = { color: C.light };
addMotif(s3);

s3.addText('JP Morgan AI 투자 3단계 정의', {
  x: 0.4, y: 0.25, w: 9.2, h: 0.55,
  fontSize: 26, fontFace: HFONT, bold: true,
  color: C.primary, align: 'left', margin: 0,
});
s3.addText('출처: JP Morgan Private Bank "A New Wave of AI-Led Disruption" / JP Morgan Research "The Rise of Generative AI"', {
  x: 0.4, y: 0.85, w: 9.2, h: 0.3,
  fontSize: 9, fontFace: BFONT, color: C.gray, align: 'left', margin: 0,
});

const phases = [
  {
    phase: 'Phase 1',
    title: 'LLM 등장',
    period: '2022~2023',
    desc: '대규모 언어 모델 훈련 수요 집중\nChatGPT 출시로 AI 붐 시작\n수혜: NVIDIA, TSMC, AMD',
    status: '✅ 완료 — 초과수익 실현',
    bg: C.gray,
  },
  {
    phase: 'Phase 2',
    title: '인프라 구축',
    period: '2023~2024',
    desc: '칩·클라우드·데이터센터 확장\n하이퍼스케일러 AI CapEx 급증\n수혜: Microsoft, Alphabet, Amazon',
    status: '✅ 완료 — 초과수익 실현',
    bg: C.secondary,
  },
  {
    phase: 'Phase 3',
    title: 'Services as Software',
    period: '2025~ (현재)',
    desc: '전통 비즈니스 서비스를 AI 소프트웨어로 대체\n금융·HR·고객지원·보안 자동화\n수혜: SaaS·사이버보안·데이터 기업',
    status: '🚀 진행 중 — $3~5조 기회',
    bg: C.primary,
  },
];

phases.forEach((p, i) => {
  const x = 0.22 + i * 3.22;
  s3.addShape(pres.ShapeType.roundRect, {
    x: x, y: 1.25, w: 3.05, h: 4.1,
    fill: { color: p.bg, transparency: i < 2 ? 88 : 0 },
    line: { color: p.bg, pt: 1.5 },
    rectRadius: 0.08,
  });
  s3.addText(p.phase, {
    x: x + 0.12, y: 1.35, w: 2.8, h: 0.38,
    fontSize: 11, fontFace: BFONT, bold: true, charSpacing: 2,
    color: i === 2 ? C.accent : p.bg, margin: 0,
  });
  s3.addText(p.title, {
    x: x + 0.12, y: 1.75, w: 2.8, h: 0.52,
    fontSize: 19, fontFace: HFONT, bold: true,
    color: i === 2 ? C.white : C.darkText, margin: 0,
  });
  s3.addText(p.period, {
    x: x + 0.12, y: 2.3, w: 2.8, h: 0.35,
    fontSize: 11, fontFace: BFONT,
    color: i === 2 ? 'F5C6C6' : C.gray, margin: 0,
  });
  s3.addText(p.desc, {
    x: x + 0.12, y: 2.7, w: 2.8, h: 1.9,
    fontSize: 12, fontFace: BFONT,
    color: i === 2 ? C.white : C.darkText,
    align: 'left', valign: 'top', margin: 0,
  });
  s3.addShape(pres.ShapeType.roundRect, {
    x: x + 0.08, y: 4.7, w: 2.88, h: 0.5,
    fill: { color: i === 2 ? C.accent : C.gray, transparency: i < 2 ? 80 : 0 },
    line: { type: 'none' },
    rectRadius: 0.05,
  });
  s3.addText(p.status, {
    x: x + 0.08, y: 4.7, w: 2.88, h: 0.5,
    fontSize: 10, fontFace: BFONT, bold: true,
    color: i === 2 ? C.secondary : C.gray,
    align: 'center', valign: 'middle', margin: 0,
  });
});

// ─── 슬라이드 4: 스탯 — Phase 3 시장 규모 ───────────────
const s4 = pres.addSlide();
s4.background = { color: C.offwhite };
addMotif(s4);

s4.addText('Phase 3 "Services as Software" 시장 규모', {
  x: 0.4, y: 0.45, w: 9.2, h: 0.5,
  fontSize: 13, fontFace: BFONT, bold: true,
  color: C.secondary, align: 'center', charSpacing: 2, margin: 0,
});
s4.addText('$3~5', {
  x: 0.5, y: 0.95, w: 9, h: 2.3,
  fontSize: 108, fontFace: HFONT, bold: true,
  color: C.primary, align: 'center', margin: 0,
});
s4.addText('조 달러의 투자 기회', {
  x: 0.5, y: 3.2, w: 9, h: 0.7,
  fontSize: 28, fontFace: HFONT, bold: true,
  color: C.secondary, align: 'center', margin: 0,
});
s4.addText('전통 비즈니스 서비스(금융·HR·고객지원·법무)가 AI 소프트웨어 플랫폼으로 대체되는 시장 규모 추정치', {
  x: 1.2, y: 4.05, w: 7.6, h: 0.55,
  fontSize: 13, fontFace: BFONT,
  color: C.gray, align: 'center', margin: 0,
});
s4.addText('출처: JP Morgan Private Bank, "A New Wave of AI-Led Disruption" (2024~2025)', {
  x: 1.2, y: 4.65, w: 7.6, h: 0.4,
  fontSize: 10, fontFace: BFONT,
  color: C.gray, align: 'center', margin: 0,
});

// ─── 슬라이드 5: 섹션 02 ─────────────────────────────────
const s5 = pres.addSlide();
s5.background = { color: C.primary };

s5.addText('02', {
  x: 0.3, y: 0.05, w: 6, h: 2.8,
  fontSize: 130, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', transparency: 20, margin: 0,
});
s5.addText('Phase 3 핵심 투자 섹터', {
  x: 0.5, y: 2.85, w: 9, h: 1.0,
  fontSize: 38, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', margin: 0,
});
s5.addText('AI를 실제 수익으로 전환하는 4대 영역', {
  x: 0.5, y: 3.95, w: 9, h: 0.6,
  fontSize: 18, fontFace: BFONT,
  color: C.accent, align: 'left', margin: 0,
});

// ─── 슬라이드 6: 아이콘 그리드 — 4대 섹터 ──────────────
const s6 = pres.addSlide();
s6.background = { color: C.light };
addMotif(s6);

s6.addText('Phase 3 유망 4대 투자 섹터', {
  x: 0.4, y: 0.25, w: 9.2, h: 0.55,
  fontSize: 26, fontFace: HFONT, bold: true,
  color: C.primary, align: 'left', margin: 0,
});

const sectors = [
  {
    icon: '🛡️',
    title: '사이버보안',
    stocks: 'PANW · CRWD · ZS · CHKP · S',
    desc: 'AI 네이티브 보안 플랫폼. AI 시대 공격 증가로 보안 지출 필수재化. JPMorgan 19개 방어주 중 5개 포함.',
  },
  {
    icon: '☁️',
    title: '엔터프라이즈 SaaS',
    stocks: 'NOW · VEEV · GWRE · TYL · QTWO',
    desc: '워크플로 자동화 선두 기업. 높은 고객 Lock-in과 경쟁 해자. AI 에이전트 통합으로 ARR 성장 가속.',
  },
  {
    icon: '📊',
    title: '데이터 플랫폼',
    stocks: 'SNOW · DDOG · FROG · SAIL',
    desc: 'AI 워크로드의 데이터 인프라. AI 인프라 모니터링·관측성 수요 직접 수혜. Phase 3의 파이프라인.',
  },
  {
    icon: '🤖',
    title: 'AI 플랫폼/응용',
    stocks: 'PLTR · APP · TWLO · OKTA',
    desc: '실제 수익화 검증 완료 기업 포함. Palantir·AppLovin은 Cembalest가 직접 Phase 3 실증 사례로 언급.',
  },
];

const gPos = [
  { x: 0.22, y: 1.0 }, { x: 5.1, y: 1.0 },
  { x: 0.22, y: 3.2 }, { x: 5.1, y: 3.2 },
];

sectors.forEach((sec, i) => {
  const p = gPos[i];
  s6.addShape(pres.ShapeType.roundRect, {
    x: p.x, y: p.y, w: 4.6, h: 2.0,
    fill: { color: C.white },
    line: { color: 'E8D5D5', pt: 1 },
    rectRadius: 0.08,
  });
  s6.addShape(pres.ShapeType.rect, {
    x: p.x, y: p.y, w: 0.05, h: 2.0,
    fill: { color: C.primary }, line: { type: 'none' },
  });
  s6.addText(sec.icon, {
    x: p.x + 0.15, y: p.y + 0.15, w: 0.65, h: 0.65,
    fontSize: 26, align: 'center', valign: 'middle', margin: 0,
  });
  s6.addText(sec.title, {
    x: p.x + 0.9, y: p.y + 0.12, w: 3.55, h: 0.42,
    fontSize: 16, fontFace: HFONT, bold: true,
    color: C.primary, margin: 0,
  });
  s6.addText(sec.stocks, {
    x: p.x + 0.9, y: p.y + 0.55, w: 3.55, h: 0.32,
    fontSize: 11, fontFace: BFONT, bold: true,
    color: C.secondary, margin: 0,
  });
  s6.addText(sec.desc, {
    x: p.x + 0.15, y: p.y + 1.0, w: 4.3, h: 0.88,
    fontSize: 11, fontFace: BFONT,
    color: C.darkText, align: 'left', valign: 'top', margin: 0,
  });
});

// ─── 슬라이드 7: 2열 — 19개 AI방어주 목록 ───────────────
const s7 = pres.addSlide();
s7.background = { color: C.offwhite };
addMotif(s7);

s7.addText('JPMorgan 추천 19개 AI 방어 소프트웨어 주식', {
  x: 0.4, y: 0.22, w: 9.2, h: 0.52,
  fontSize: 24, fontFace: HFONT, bold: true,
  color: C.primary, align: 'left', margin: 0,
});
s7.addText('소프트웨어 섹터 역사적 낙폭(S&P 500 비중 12%→8.4%) 매수 기회  |  출처: Benzinga, 2026년 2월', {
  x: 0.4, y: 0.8, w: 9.2, h: 0.3,
  fontSize: 9, fontFace: BFONT, color: C.gray, align: 'left', margin: 0,
});

const col1 = [
  ['NOW', 'ServiceNow', '엔터프라이즈 AI 워크플로'],
  ['PANW', 'Palo Alto Networks', 'AI 보안 플랫폼'],
  ['CRWD', 'CrowdStrike', 'AI 네이티브 EDR'],
  ['ZS', 'Zscaler', '제로트러스트 보안'],
  ['SNOW', 'Snowflake', 'AI 데이터 클라우드'],
  ['DDOG', 'Datadog', 'AI 인프라 모니터링'],
  ['PLTR', 'Palantir', 'AI 플랫폼 수익화 검증'],
  ['OKTA', 'Okta', 'AI 시대 아이덴티티'],
  ['TWLO', 'Twilio', 'AI 에이전트 통신 API'],
  ['VEEV', 'Veeva Systems', '헬스케어 SaaS'],
];

const col2 = [
  ['GWRE', 'Guidewire', '보험 버티컬 AI'],
  ['CSGP', 'CoStar Group', '부동산 데이터 독점'],
  ['TYL', 'Tyler Technologies', '공공 소프트웨어'],
  ['FROG', 'JFrog', 'AI 모델 배포 파이프라인'],
  ['SAIL', 'SailPoint', '아이덴티티 거버넌스'],
  ['QTWO', 'Q2 Holdings', '핀테크 SaaS'],
  ['CHKP', 'Check Point', 'AI 사이버보안'],
  ['S', 'SentinelOne', 'AI 자율 보안'],
  ['NTSK', 'Netskope', 'SASE 클라우드 보안'],
];

col1.forEach((item, i) => {
  const y = 1.18 + i * 0.42;
  s7.addShape(pres.ShapeType.roundRect, {
    x: 0.22, y: y, w: 0.68, h: 0.32,
    fill: { color: C.primary, transparency: i % 2 === 0 ? 0 : 80 },
    line: { type: 'none' }, rectRadius: 0.04,
  });
  s7.addText(item[0], {
    x: 0.22, y: y, w: 0.68, h: 0.32,
    fontSize: 9, fontFace: BFONT, bold: true,
    color: i % 2 === 0 ? C.white : C.primary,
    align: 'center', valign: 'middle', margin: 0,
  });
  s7.addText(item[1], {
    x: 0.95, y: y, w: 2.3, h: 0.32,
    fontSize: 11, fontFace: BFONT, bold: true,
    color: C.darkText, align: 'left', valign: 'middle', margin: 0,
  });
  s7.addText(item[2], {
    x: 3.3, y: y, w: 1.4, h: 0.32,
    fontSize: 9, fontFace: BFONT,
    color: C.gray, align: 'left', valign: 'middle', margin: 0,
  });
});

col2.forEach((item, i) => {
  const y = 1.18 + i * 0.44;
  s7.addShape(pres.ShapeType.roundRect, {
    x: 5.1, y: y, w: 0.68, h: 0.32,
    fill: { color: C.secondary, transparency: i % 2 === 0 ? 0 : 80 },
    line: { type: 'none' }, rectRadius: 0.04,
  });
  s7.addText(item[0], {
    x: 5.1, y: y, w: 0.68, h: 0.32,
    fontSize: 9, fontFace: BFONT, bold: true,
    color: i % 2 === 0 ? C.white : C.secondary,
    align: 'center', valign: 'middle', margin: 0,
  });
  s7.addText(item[1], {
    x: 5.82, y: y, w: 2.3, h: 0.32,
    fontSize: 11, fontFace: BFONT, bold: true,
    color: C.darkText, align: 'left', valign: 'middle', margin: 0,
  });
  s7.addText(item[2], {
    x: 8.15, y: y, w: 1.6, h: 0.32,
    fontSize: 9, fontFace: BFONT,
    color: C.gray, align: 'left', valign: 'middle', margin: 0,
  });
});

// ─── 슬라이드 8: 차트 — AI CapEx 성장 ───────────────────
const s8 = pres.addSlide();
s8.background = { color: C.white };
addMotif(s8);

s8.addText('하이퍼스케일러 AI 인프라 지출 급증', {
  x: 0.4, y: 0.22, w: 9.2, h: 0.52,
  fontSize: 26, fontFace: HFONT, bold: true,
  color: C.primary, align: 'left', margin: 0,
});
s8.addText('AI CapEx 비중 (전체 IT 투자 대비)  |  출처: Eye on the Market "Smothering Heights" (Cembalest, 2026)', {
  x: 0.4, y: 0.8, w: 9.2, h: 0.3,
  fontSize: 9, fontFace: BFONT, color: C.gray, align: 'left', margin: 0,
});

const chartData8 = [{
  name: 'AI CapEx 비중 (%)',
  labels: ['2023', '2024', '2025(E)'],
  values: [40, 55, 70],
}];

s8.addChart(pres.ChartType.bar, chartData8, {
  x: 0.4, y: 1.15, w: 5.8, h: 4.15,
  chartColors: [C.primary],
  showValue: true,
  dataLabelFontSize: 14,
  dataLabelColor: C.white,
  valAxisLabelFontSize: 11,
  catAxisLabelFontSize: 14,
  valAxisLabelColor: C.gray,
  catAxisLabelColor: C.darkText,
  valAxisMaxVal: 100,
  chartArea: { fill: { color: C.white } },
  plotAreaBkgndColor: C.white,
});

// 우측 텍스트
const stats = [
  { val: '~$3,500억', label: '2025년 하이퍼스케일러\nAI 인프라 투자 규모' },
  { val: '+60%', label: '전년 대비\n증가율' },
  { val: '$1,400억', label: '2024년 AI 관련\n프라이빗 딜 규모' },
];

stats.forEach((s, i) => {
  const y = 1.3 + i * 1.45;
  s8.addShape(pres.ShapeType.roundRect, {
    x: 6.5, y: y, w: 3.2, h: 1.25,
    fill: { color: i === 0 ? C.primary : C.light },
    line: { color: i === 0 ? C.primary : 'E8D5D5', pt: 1 },
    rectRadius: 0.08,
  });
  s8.addText(s.val, {
    x: 6.6, y: y + 0.1, w: 3.0, h: 0.55,
    fontSize: 28, fontFace: HFONT, bold: true,
    color: i === 0 ? C.accent : C.primary, margin: 0,
  });
  s8.addText(s.label, {
    x: 6.6, y: y + 0.65, w: 3.0, h: 0.5,
    fontSize: 12, fontFace: BFONT,
    color: i === 0 ? 'F5C6C6' : C.gray, margin: 0,
  });
});

// ─── 슬라이드 9: 섹션 03 ─────────────────────────────────
const s9 = pres.addSlide();
s9.background = { color: C.secondary };

s9.addText('03', {
  x: 0.3, y: 0.05, w: 6, h: 2.8,
  fontSize: 130, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', transparency: 20, margin: 0,
});
s9.addText('Phase 3 수익화 실증 사례', {
  x: 0.5, y: 2.85, w: 9, h: 1.0,
  fontSize: 36, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', margin: 0,
});
s9.addText('Cembalest가 직접 언급한 4개 기업 — "AI ROI 검증 완료"', {
  x: 0.5, y: 3.95, w: 9, h: 0.6,
  fontSize: 17, fontFace: BFONT,
  color: C.accent, align: 'left', margin: 0,
});

// ─── 슬라이드 10: 2열 — Phase 3 실증 사례 ───────────────
const s10 = pres.addSlide();
s10.background = { color: C.light };
addMotif(s10);

s10.addText('AI ROI 검증 완료 기업 — Cembalest 선정', {
  x: 0.4, y: 0.22, w: 9.2, h: 0.52,
  fontSize: 24, fontFace: HFONT, bold: true,
  color: C.primary, align: 'left', margin: 0,
});
s10.addText('출처: Eye on the Market "Smothering Heights" — Michael Cembalest, JP Morgan Asset Management (2026)', {
  x: 0.4, y: 0.8, w: 9.2, h: 0.3,
  fontSize: 9, fontFace: BFONT, color: C.gray, align: 'left', margin: 0,
});

const cases = [
  {
    ticker: 'PLTR',
    name: 'Palantir Technologies',
    sector: 'AI 플랫폼',
    point: 'AI를 워크플로에 완전 내재화하여 실제 수익 성장 달성. 정부·기업 모두에서 AI 매출 고성장. Phase 3 "Services as Software"의 최전선 기업.',
    highlight: true,
  },
  {
    ticker: 'APP',
    name: 'AppLovin',
    sector: 'AI 광고 타겟팅',
    point: 'AI 광고 최적화로 주가·수익이 동시에 급등. 광고 플랫폼에 AI를 접목해 ROI를 수치로 입증한 실증 사례.',
    highlight: false,
  },
  {
    ticker: 'MRTN',
    name: 'Mr. Cooper Group',
    sector: '모기지 서비스',
    point: 'AI 도입으로 모기지 서비스 프로세스 효율성 대폭 개선. 금융 서비스 AI 도입의 성공 사례로 언급.',
    highlight: false,
  },
  {
    ticker: 'CHRW',
    name: 'CH Robinson',
    sector: '물류·공급망',
    point: 'AI 기반 물류 최적화로 수익 개선 증명. 공급망 관리에 AI를 접목한 산업 응용 Phase 3 사례.',
    highlight: false,
  },
];

cases.forEach((c, i) => {
  const x = i < 2 ? 0.22 : 5.1;
  const y = i < 2 ? (i === 0 ? 1.15 : 3.3) : (i === 2 ? 1.15 : 3.3);

  s10.addShape(pres.ShapeType.roundRect, {
    x: x, y: y, w: 4.6, h: 1.95,
    fill: { color: c.highlight ? C.primary : C.white },
    line: { color: c.highlight ? C.primary : 'E8D5D5', pt: 1 },
    rectRadius: 0.08,
  });
  s10.addShape(pres.ShapeType.roundRect, {
    x: x + 0.12, y: y + 0.12, w: 0.75, h: 0.38,
    fill: { color: c.highlight ? C.accent : C.primary, transparency: c.highlight ? 0 : 88 },
    line: { type: 'none' }, rectRadius: 0.04,
  });
  s10.addText(c.ticker, {
    x: x + 0.12, y: y + 0.12, w: 0.75, h: 0.38,
    fontSize: 10, fontFace: BFONT, bold: true,
    color: c.highlight ? C.secondary : C.primary,
    align: 'center', valign: 'middle', margin: 0,
  });
  s10.addText(c.name, {
    x: x + 0.95, y: y + 0.12, w: 3.5, h: 0.38,
    fontSize: 14, fontFace: HFONT, bold: true,
    color: c.highlight ? C.white : C.darkText, margin: 0,
  });
  s10.addText(`📍 ${c.sector}`, {
    x: x + 0.95, y: y + 0.52, w: 3.5, h: 0.28,
    fontSize: 10, fontFace: BFONT,
    color: c.highlight ? C.accent : C.secondary, margin: 0,
  });
  s10.addText(c.point, {
    x: x + 0.15, y: y + 0.88, w: 4.3, h: 0.95,
    fontSize: 11, fontFace: BFONT,
    color: c.highlight ? 'F5C6C6' : C.darkText,
    align: 'left', valign: 'top', margin: 0,
  });
});

// ─── 슬라이드 11: 2열 — 투자 전략 ───────────────────────
const s11 = pres.addSlide();
s11.background = { color: C.white };
addMotif(s11);

s11.addText('Phase 3 투자 전략: 소프트웨어 낙폭 매수', {
  x: 0.4, y: 0.22, w: 9.2, h: 0.52,
  fontSize: 24, fontFace: HFONT, bold: true,
  color: C.primary, align: 'left', margin: 0,
});
s11.addText('JPMorgan의 현재 전술적 포지션  |  출처: JPMorgan Software Research, 2026년 2월', {
  x: 0.4, y: 0.8, w: 9.2, h: 0.3,
  fontSize: 9, fontFace: BFONT, color: C.gray, align: 'left', margin: 0,
});

// 좌측: 매수 논거
const bullArgs = [
  { title: '역사적 낙폭', detail: '소프트웨어 섹터 S&P 500 비중 12%→8.4%. 비리세션 사상 최대 하락. 역사적 매수 구간.' },
  { title: '$2조 시총 손실', detail: '피크 대비 $2조 달러 하락. 과도한 AI 공포 할인 적용으로 밸류에이션 매력 극대화.' },
  { title: 'AI 방어력 확인', detail: '19개 AI-Resilient 기업은 AI로 대체되기보다 AI를 활용해 성장하는 구조. 해자 강화 중.' },
  { title: 'Phase 3 수혜 시작', detail: '기업의 42% AI 에이전트 도입 계획 → SaaS·보안 기업 ARR 성장 재가속 예상.' },
];

bullArgs.forEach((arg, i) => {
  const y = 1.18 + i * 1.05;
  s11.addShape(pres.ShapeType.rect, {
    x: 0.22, y: y + 0.05, w: 0.04, h: 0.85,
    fill: { color: C.primary }, line: { type: 'none' },
  });
  s11.addText(arg.title, {
    x: 0.38, y: y, w: 4.4, h: 0.38,
    fontSize: 14, fontFace: HFONT, bold: true,
    color: C.primary, margin: 0,
  });
  s11.addText(arg.detail, {
    x: 0.38, y: y + 0.4, w: 4.4, h: 0.58,
    fontSize: 11, fontFace: BFONT,
    color: C.darkText, align: 'left', valign: 'top', margin: 0,
  });
});

// 우측: JPMorgan 핵심 전략
s11.addShape(pres.ShapeType.roundRect, {
  x: 5.1, y: 1.1, w: 4.55, h: 4.25,
  fill: { color: C.secondary }, line: { type: 'none' }, rectRadius: 0.1,
});
s11.addText('JPMorgan\n핵심 포지셔닝', {
  x: 5.25, y: 1.2, w: 4.2, h: 0.85,
  fontSize: 18, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', margin: 0,
});
const jpmStrats = [
  '① 대형 AI 리더 비중 확대\n   (NVDA, MSFT, GOOG)',
  '② 물리적 공급망 우선\n   (칩·전력 인프라)',
  '③ 산업별 AI 수혜 기업 편입\n   (AI Adopters)',
  '④ 프라이빗 마켓으로\n   후기 응용 플레이',
];
jpmStrats.forEach((str, i) => {
  s11.addText(str, {
    x: 5.25, y: 2.15 + i * 0.82, w: 4.2, h: 0.7,
    fontSize: 12, fontFace: BFONT,
    color: i % 2 === 0 ? C.white : 'CADCFC',
    align: 'left', valign: 'top', margin: 0,
  });
});

// ─── 슬라이드 12: 결론 ───────────────────────────────────
const s12 = pres.addSlide();
s12.background = { color: C.primary };

s12.addShape(pres.ShapeType.rect, {
  x: 0, y: 0, w: 0.45, h: 5.625,
  fill: { color: C.accent }, line: { type: 'none' },
});
s12.addShape(pres.ShapeType.rect, {
  x: 0, y: 4.8, w: 10, h: 0.825,
  fill: { color: C.secondary }, line: { type: 'none' },
});

s12.addText('Phase 3는\n$3~5조의 기회다', {
  x: 0.7, y: 0.7, w: 9, h: 2.2,
  fontSize: 46, fontFace: HFONT, bold: true,
  color: C.white, align: 'left', valign: 'top', margin: 0,
});
s12.addText('Phase 1·2 인프라 투자는 이미 대규모 수익 실현.\n지금은 Phase 3 "Services as Software" 진입 시점.\n소프트웨어 섹터의 역사적 낙폭은 매수 기회다.', {
  x: 0.7, y: 3.05, w: 7.5, h: 1.1,
  fontSize: 16, fontFace: BFONT,
  color: 'F5C6C6', align: 'left', margin: 0,
});

s12.addShape(pres.ShapeType.roundRect, {
  x: 0.7, y: 4.85, w: 8.6, h: 0.45,
  fill: { color: C.secondary }, line: { type: 'none' }, rectRadius: 0,
});
s12.addText('본 자료는 JP Morgan Research 보고서를 기반으로 작성되었습니다. 투자 권유가 아니며, 투자 결정은 본인 판단 하에 이루어져야 합니다.', {
  x: 0.7, y: 4.87, w: 8.6, h: 0.4,
  fontSize: 8, fontFace: BFONT,
  color: 'CADCFC', align: 'center', margin: 0,
});

// ─── 파일 저장 ────────────────────────────────────────────
pres.writeFile({ fileName: "presentation_jpm_ai_phase3.pptx" })
  .then(() => console.log("✅ presentation_jpm_ai_phase3.pptx 생성 완료!"))
  .catch(err => console.error("❌ 오류:", err));
