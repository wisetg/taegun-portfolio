/* Shared language layer. English is the page's own markup (the source); KO and JA replace it.
   Korean copy follows fluent-korean (sentences end on a predicate, no em dash, few 「의」 chains);
   Japanese copy follows natural-japanese / humanize-ja (one claim a sentence, です・ます throughout). */
const I18N = {
 ko: {
  skip:'프로젝트로 건너뛰기', navProjects:'프로젝트', navProcess:'작업 방식', navAbout:'소개', navAwards:'수상', ctaMail:'이메일 보내기', ctaProjects:'프로젝트 보기',
  heroTitle:'게임 기획자 박태건',
  heroLead:'전투, 레벨, 게임 시스템을 기획하고 직접 만들어 검증합니다. 팀으로 만든 메트로배니아 Titanomachia로 2025년 교내 게임톤 최우수상을 받았습니다.',
  heroAlt:'Project SilverBullet 키 아트: 어두운 나무 탁자 위에 놓인 권총과 금색 십자가',
  gamesTitle:'게임 기획 프로젝트.', gamesSub:'기획을 이끈 게임 세 편입니다.',
  softTitle:'소프트웨어와 연구 프로젝트', softSub:'웹 서비스, 클라우드 배포, 생성 예술을 팀과 개인으로 작업했습니다.', softAlt:'FantasyDraft 홈 화면: 리그 설정을 반영한 NFL 선수 분석',
  processTitle:'기획하는 방식, 3단계',
  step1Title:'공간을 먼저 종이에 그립니다', step1Text:'아이디어는 메모와 노션에 먼저 정리하고, 플레이어가 오르고 떨어지고 싸우는 동선으로 옮깁니다.', step1Alt:'SilverBullet 튜토리얼 맵 구상도: 동선과 높낮이 변화',
  step2Title:'메커니즘을 만들어 직접 느껴 봅니다', step2Text:'총격이 너무 쉬워지는 문제를 손으로 확인하려고 SilverBullet의 회피 반격을 초반에 먼저 구현했습니다.', step2Alt:'SilverBullet: 공중에서 탄환을 피하고 포탑을 향해 반격하는 장면',
  step3Title:'숫자로 확인합니다', step3Text:'Film Room Football의 경기 엔진은 272경기 테스트에서 팀당 22.65–22.94점(실제 22.5점)이 나올 때까지 조정했습니다.', step3Alt:'Film Room Football 26: 쿼터별 득점과 승리 확률 그래프가 있는 경기 분석 화면',
  aboutTitle:'역량과 학력',
  aboutLead:'영화를 통해 장면을 보는 법을 배웠고, 게임을 만들며 선택과 흐름을 고민했습니다.',
  aboutText:'떠오르는 아이디어를 메모하고 노션에 체계화한 뒤, 플레이어가 직접 해 볼 수 있는 설계로 정리합니다. 팀 프로젝트에서는 스토리, 레벨, 전투 기획을 총괄하며 팀원 사이의 이견을 조율했습니다.',
  aboutAlt:'Film Room Football 26: 다음 경기, 지구 순위, 주목할 선수가 있는 헤드코치실 화면', bgDesign:'게임 기획', bgDesignV:'전투·시스템 기획, 레벨 디자인, 시나리오, 개발계획서(GDD)', bgTools:'데이터와 툴', bgDev:'개발',
  bgEdu:'학력', bgEduV:'한국항공대학교 소프트웨어학과, 2021년 3월 입학, 2027년 2월 졸업 예정', bgService:'병역', bgServiceV:'육군 병장 만기 전역, 2023년 5월부터 2024년 11월까지', bgLang:'어학', bgLangV:'한국어(모국어), 영어(OPIc IH), 일본어(회화 중급)',
  awardsTitle:'수상과 자격', aw1:'IAAI 캡스톤디자인 경진대회(CDC) 은상', aw1d:'인간과 AI가 함께 꾸는 꿈, 시각화 담당', aw2:'IICCC 2026 학술대회 논문 공동저자', aw3:'제4회 한국항공대학교 테트리스 게임톤 최우수상', aw3d:'Titanomachia, 6인 팀, 기획 총괄', aw4d:'CalArts 강좌(Coursera) 수료', aw5d:'SQL 개발자 자격', aw6d:'영어 말하기 시험', aw7:'COS Pro 2급 (Python)',
  iaaiOpen:'IAAI 캡스톤디자인 경진대회 은상 상장 크게 보기', iaaiAlt:'IAAI 캡스톤디자인 경진대회 은상 상장, 2026년 11월 20일', awardOpen:'제4회 테트리스 게임톤 최우수상 상장 크게 보기', awardAlt:'제4회 한국항공대학교 테트리스 게임톤 최우수상 상장, 2025년 12월 2일',
  closeTitle:'게임 기획 포지션에 대해 이야기해요', closeLine:'2027년 2월 졸업 예정이며 서울에 있습니다.', closeAlt:'Film Room Football 26 경기 화면: 22명이 움직이는 2D 필드와 코디네이터 플레이 카드',
  lede:'즐거움과 함께하는 다채로운 경험', fGames:'게임 기획', fSoft:'소프트웨어와 연구', fSteps:'3단계', fBg:'경력', fContact:'연락', fEmail:'이메일',
  // project page
  pRole:'담당 역할', pPeriod:'기간', pStatus:'상태', pTasks:'한 일', pDecisions:'설계 판단', pScreens:'화면', pClip:'플레이 영상', pStack:'사용 기술', pNext:'다음 프로젝트', pAll:'모든 프로젝트',
  lPlay:'itch.io에서 플레이하기', lDemo:'웹 데모 보기', lRepo:'GitHub 저장소 보기', lPaper:'논문 자료 보기', lOther:'관련 링크 열기', pNotFound:'프로젝트를 찾지 못했습니다.',
  titleHome:'게임 기획자 박태건: 전투, 레벨, 시스템 기획'
 },
 ja: {
  skip:'プロジェクトへ移動', navProjects:'プロジェクト', navProcess:'進め方', navAbout:'プロフィール', navAwards:'受賞', ctaMail:'メールを送る', ctaProjects:'プロジェクトを見る',
  heroTitle:'ゲームプランナー、パク・テゴン',
  heroLead:'戦闘、レベル、ゲームシステムを企画し、自分で作って検証します。チームで制作した『Titanomachia』は、2025年の学内ゲームソンで最優秀賞を受賞しました。',
  heroAlt:'Project SilverBullet のキーアート：暗い木のテーブルに置かれた拳銃と金の十字架',
  gamesTitle:'ゲーム企画のプロジェクト。', gamesSub:'企画を率いた3本のゲームです。',
  softTitle:'ソフトウェアと研究のプロジェクト', softSub:'Webサービス、クラウド配備、生成アートにチームと個人で取り組みました。', softAlt:'FantasyDraft のホーム画面：リーグ設定に合わせたNFL選手分析',
  processTitle:'企画の進め方、3ステップ',
  step1Title:'まず空間を紙に描きます', step1Text:'アイデアはメモとNotionにまとめ、プレイヤーが登り、落ち、戦う動線に落とし込みます。', step1Alt:'SilverBullet のチュートリアルマップ構想図：動線と高低差',
  step2Title:'仕組みを作って手で確かめます', step2Text:'銃撃戦が簡単すぎる問題を確かめるため、SilverBullet の回避反撃を早い段階で実装しました。', step2Alt:'SilverBullet：空中で弾を避け、砲台に撃ち返す場面',
  step3Title:'数字で確認します', step3Text:'Film Room Football の試合エンジンは、272試合のテストでチームあたり22.65〜22.94点（実際は22.5点）になるまで調整しました。', step3Alt:'Film Room Football 26：クォーター別得点と勝利確率グラフのある試合分析画面',
  aboutTitle:'スキルと学歴',
  aboutLead:'映画から場面の見方を学び、ゲーム制作を通して選択と流れを考えてきました。',
  aboutText:'浮かんだアイデアをメモしてNotionで整理し、プレイヤーが実際に遊べる設計にまとめます。チーム制作ではストーリー、レベル、戦闘の企画を統括し、メンバー間の意見の違いを調整しました。',
  aboutAlt:'Film Room Football 26：次の試合、地区順位、注目選手を表示するヘッドコーチ室', bgDesign:'ゲーム企画', bgDesignV:'戦闘・システム企画、レベルデザイン、シナリオ、企画書（GDD）', bgTools:'データとツール', bgDev:'開発',
  bgEdu:'学歴', bgEduV:'韓国航空大学 ソフトウェア学科（2021年3月入学、2027年2月卒業見込み）', bgService:'兵役', bgServiceV:'韓国陸軍 兵長、2023年5月から2024年11月まで', bgLang:'語学', bgLangV:'韓国語（母語）、英語（OPIc IH）、日本語（日常会話・中級）',
  awardsTitle:'受賞と資格', aw1:'IAAI キャップストーンデザインコンテスト（CDC）銀賞', aw1d:'人間とAIが共に見る夢、可視化担当', aw2:'IICCC 2026 学会論文 共著', aw3:'第4回 韓国航空大学テトリス・ゲームソン 最優秀賞', aw3d:'Titanomachia、6人チーム、企画統括', aw4d:'CalArts の講座（Coursera）修了', aw5d:'SQL開発者の資格', aw6d:'英語スピーキング試験', aw7:'COS Pro 2級（Python）',
  iaaiOpen:'IAAI キャップストーンデザインコンテスト銀賞の賞状を拡大', iaaiAlt:'IAAI キャップストーンデザインコンテスト銀賞の賞状、2026年11月20日', awardOpen:'第4回テトリス・ゲームソン最優秀賞の賞状を拡大', awardAlt:'第4回韓国航空大学テトリス・ゲームソン最優秀賞の賞状、2025年12月2日',
  closeTitle:'ゲームプランナー職についてお話しさせてください', closeLine:'2027年2月に卒業予定で、ソウルに住んでいます。', closeAlt:'Film Room Football 26 の試合画面：22人が動く2Dフィールドとコーディネーターのプレーカード',
  lede:'楽しさとともに、多彩な経験を。', fGames:'ゲーム企画', fSoft:'ソフトウェアと研究', fSteps:'3ステップ', fBg:'経歴', fContact:'連絡先', fEmail:'メール',
  pRole:'担当', pPeriod:'期間', pStatus:'状況', pTasks:'取り組んだこと', pDecisions:'設計の判断', pScreens:'画面', pClip:'プレイ映像', pStack:'使用技術', pNext:'次のプロジェクト', pAll:'すべてのプロジェクト',
  lPlay:'itch.io で遊ぶ', lDemo:'Webデモを見る', lRepo:'GitHub リポジトリを見る', lPaper:'論文資料を見る', lOther:'関連リンクを開く', pNotFound:'プロジェクトが見つかりません。',
  titleHome:'ゲームプランナー、パク・テゴン：戦闘・レベル・システム企画'
 },
 en: {
  fGames:'Game design', fSoft:'Software and research', navProjects:'Projects', ctaMail:'Email me',
  pRole:'Role', pPeriod:'Period', pStatus:'Status', pTasks:'What I did', pDecisions:'Design decisions', pScreens:'Screens', pClip:'Gameplay clip', pStack:'Tools', pNext:'Next project', pAll:'All projects',
  lPlay:'Play on itch.io', lDemo:'Open the web demo', lRepo:'See the GitHub repository', lPaper:'Read the paper material', lOther:'Open the related link', pNotFound:'Project not found.'
 }
};

const LANG_KEY = 'tp-lang-v11';
const Lang = {
 current: 'en',
 base: new Map(), // English text captured from the markup, so switching back restores it
 init(onChange) {
  this.onChange = onChange;
  document.querySelectorAll('[data-t]').forEach(el => this.base.set(el, { t: el.textContent }));
  document.querySelectorAll('[data-t-alt]').forEach(el => this.base.set(el, { ...(this.base.get(el) || {}), alt: el.getAttribute('alt') }));
  document.querySelectorAll('[data-t-aria]').forEach(el => this.base.set(el, { ...(this.base.get(el) || {}), aria: el.getAttribute('aria-label') }));
  this.baseTitle = document.title;
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => this.set(b.dataset.lang)));
  let start = 'en';
  try { start = localStorage.getItem(LANG_KEY) || 'en'; } catch {}
  const q = new URLSearchParams(location.search).get('lang');
  if (['en', 'ko', 'ja'].includes(q)) start = q;
  this.set(start, false);
 },
 t(key) { return I18N[this.current]?.[key] ?? I18N.en[key] ?? key; },
 set(lang, persist = true) {
  if (!['en', 'ko', 'ja'].includes(lang)) lang = 'en';
  this.current = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang] || {};
  document.querySelectorAll('[data-t]').forEach(el => { const k = el.dataset.t; el.textContent = lang !== 'en' && dict[k] ? dict[k] : (this.base.get(el)?.t ?? el.textContent); });
  document.querySelectorAll('[data-t-alt]').forEach(el => { const k = el.dataset.tAlt; el.setAttribute('alt', lang !== 'en' && dict[k] ? dict[k] : this.base.get(el)?.alt); });
  document.querySelectorAll('[data-t-aria]').forEach(el => { const k = el.dataset.tAria; el.setAttribute('aria-label', lang !== 'en' && dict[k] ? dict[k] : this.base.get(el)?.aria); });
  if (document.body.dataset.page === 'home') document.title = lang === 'en' ? this.baseTitle : dict.titleHome;
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  if (persist) { try { localStorage.setItem(LANG_KEY, lang); } catch {} }
  this.onChange?.(lang);
 }
};

/* project helpers shared by the home page and project.html */
const local = v => typeof v === 'string' ? v : (v?.[Lang.current] || v?.en || v?.ko || '');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* "2026.02 — Present": Korean uses 「~」, English and Japanese an en dash, never an em dash */
const period = p => { const s = local(p.period); return Lang.current === 'ko' ? s.replace(/\s*[—–]\s*/, ' ~ ') : s.replace(/\s*—\s*/, '–'); };
const roleOf = p => { const parts = local(p.subtitle).split(' / '); return parts[parts.length - 1]; };
const genreOf = p => local(p.subtitle).split(' / ')[0];
const coverOf = p => (typeof PROJECT_IMAGES !== 'undefined' && PROJECT_IMAGES[p.id]?.src) || '';
