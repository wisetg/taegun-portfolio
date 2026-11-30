/* Shared language layer. English is the page's own markup (the source); KO and JA replace it.
   Korean copy follows fluent-korean (sentences end on a predicate, no em dash, few 「의」 chains);
   Japanese copy follows natural-japanese / humanize-ja (one claim a sentence, です・ます throughout). */
const I18N = {
 ko: {
  introTitle:'안녕하세요, 박태건입니다. 게임을 기획하고 소프트웨어를 만듭니다.',
  skip:'작업으로 건너뛰기', navWork:'게임 기획', navDev:'개발', navAbout:'소개', navAwards:'수상', ctaMail:'이메일 보내기', ctaWork:'작업 보기',
  introRole:'서울',
  introLead:'전투, 레벨, 게임 시스템을 기획하고 직접 만들어서 검증합니다. 웹 서비스, 데이터 도구, 클라우드 백엔드도 개발해 왔습니다.',
  fFocus:'게임 기획', fFocusV:'전투, 레벨, 시스템, 시나리오', fSecond:'소프트웨어 개발', fSecondV:'JavaScript, Python, FastAPI, AWS',
  fEdu:'학력', fEduV:'한국항공대학교 소프트웨어학과 (2027년 2월 졸업 예정)', fAward:'최근 수상', fAwardV:'IAAI 캡스톤디자인 경진대회 은상 (2026)', workTitle:'게임 기획 작업', workSub:'전투와 레벨부터 스토리까지, 기획을 이끈 게임 세 편입니다.', readCase:'프로젝트 자세히 보기', devTitle:'소프트웨어 개발', devSub:'웹 서비스, 클라우드 배포, 생성 예술 작업을 팀 또는 개인으로 진행했습니다.',
  aboutTitle:'소개',
  aboutLead:'영화를 보며 장면을 읽는 법을 배웠습니다. 게임을 만들면서는 선택과 흐름을 고민하게 되었습니다.',
  aboutText:'떠오르는 아이디어는 바로 메모하고 노션에 정리합니다. 그다음 플레이어가 직접 해 볼 수 있는 설계로 다듬습니다.',
  aboutText2:'팀 프로젝트에서는 스토리, 레벨, 전투 기획을 총괄했습니다. 팀원 사이에 의견이 갈릴 때는 조율하는 역할을 맡았습니다.',
  bgDesign:'게임 기획', bgDesignV:'전투·시스템 기획, 레벨 디자인, 시나리오, 개발계획서(GDD)', bgTools:'데이터와 툴', bgDev:'개발',
  bgEdu:'학력', bgEduV:'한국항공대학교 소프트웨어학과, 2021년 3월 입학, 2027년 2월 졸업 예정', bgService:'병역', bgServiceV:'육군 병장 만기 전역 (2023년 5월 ~ 2024년 11월)', bgLang:'어학', bgLangV:'한국어(모국어), 영어(OPIc IH), 일본어(회화 중급)',
  processTitle:'기획하는 방식',
  step1Title:'공간을 먼저 종이에 그립니다', step1Text:'아이디어를 메모와 노션에 정리한 뒤, 플레이어가 오르고 떨어지고 싸우는 동선으로 옮깁니다.',
  step2Title:'메커니즘을 만들어 직접 느껴 봅니다', step2Text:'총격이 너무 쉬워지는 문제를 직접 확인하려고, SilverBullet의 회피 반격을 개발 초반에 먼저 구현했습니다.',
  step3Title:'숫자로 확인합니다', step3Text:'Film Room Football의 경기 엔진은 272경기 테스트에서 팀당 22.65~22.94점(실제 22.5점)이 나올 때까지 조정했습니다.',
  awardsTitle:'수상과 자격', awardsSub:'상장이 있는 항목을 누르면 상장을 볼 수 있습니다.', viewCert:'상장 보기',
  aw1:'IAAI 캡스톤디자인 경진대회(CDC) 은상', aw1d:'인간과 AI가 함께 꾸는 꿈, 시각화 담당', aw2:'IICCC 2026 학술대회 논문 공동저자', aw3:'제4회 한국항공대학교 테트리스 게임톤 최우수상', aw3d:'Titanomachia, 6인 팀, 기획 총괄', aw4d:'CalArts 강좌(Coursera) 수료', aw5d:'SQL 개발자 자격', aw6d:'영어 말하기 시험', aw7:'COS Pro 2급 (Python)',
  iaaiAlt:'IAAI 캡스톤디자인 경진대회 은상 상장 (2026년 11월 20일)', awardAlt:'제4회 한국항공대학교 테트리스 게임톤 최우수상 상장 (2025년 12월 2일)',
  closeTitle:'게임 기획 포지션 제안을 기다립니다', closeLine:'2027년 2월에 졸업할 예정이며, 서울에서 지내고 있습니다.',
  lede:'즐거움과 함께하는 다채로운 경험', fEmail:'이메일', close:'닫기',
  pRole:'담당 역할', pPeriod:'기간', pStatus:'상태', pTasks:'한 일', pDecisions:'설계 판단', pScreens:'화면', pClip:'플레이 영상', pStack:'사용 기술', pNext:'다음 프로젝트', pAll:'모든 프로젝트', pBack:'홈으로',
  lPlay:'itch.io에서 플레이하기', lDemo:'웹 데모 보기', lRepo:'GitHub 저장소 보기', lPaper:'논문 자료 보기', lOther:'관련 링크 열기', pNotFound:'프로젝트를 찾지 못했습니다.',
  titleHome:'게임 기획자 박태건: 전투, 레벨, 시스템 기획'
 },
 ja: {
  introTitle:'パク・テゴンです。ゲームを企画し、ソフトウェアを作っています。',
  skip:'作品へ移動', navWork:'ゲーム企画', navDev:'開発', navAbout:'プロフィール', navAwards:'受賞', ctaMail:'メールを送る', ctaWork:'作品を見る',
  introRole:'ソウル',
  introLead:'戦闘、レベル、ゲームシステムを企画し、自分で作って検証します。Webサービス、データツール、クラウドのバックエンドも開発してきました。',
  fFocus:'ゲーム企画', fFocusV:'戦闘、レベル、システム、シナリオ', fSecond:'ソフトウェア開発', fSecondV:'JavaScript、Python、FastAPI、AWS',
  fEdu:'学歴', fEduV:'韓国航空大学 ソフトウェア学科（2027年2月 卒業見込み）', fAward:'最近の受賞', fAwardV:'IAAI キャップストーンデザインコンテスト 銀賞（2026）', workTitle:'ゲーム企画の作品', workSub:'戦闘やレベルからストーリーまで、企画を率いた3本のゲームです。', readCase:'詳しく見る', devTitle:'ソフトウェア開発', devSub:'Webサービス、クラウドへのデプロイ、生成アートに、チームや個人で取り組みました。',
  aboutTitle:'プロフィール',
  aboutLead:'映画から場面の読み方を学びました。ゲーム制作では、選択と流れを考えるようになりました。',
  aboutText:'思いついたアイデアはすぐにメモし、Notionで整理します。そのうえで、プレイヤーが実際に遊べる設計にまとめます。',
  aboutText2:'チーム制作ではストーリー、レベル、戦闘の企画を統括しました。メンバーの意見が分かれたときの調整も担いました。',
  bgDesign:'ゲーム企画', bgDesignV:'戦闘・システム企画、レベルデザイン、シナリオ、企画書（GDD）', bgTools:'データとツール', bgDev:'開発',
  bgEdu:'学歴', bgEduV:'韓国航空大学 ソフトウェア学科（2021年3月入学、2027年2月卒業見込み）', bgService:'兵役', bgServiceV:'韓国陸軍 兵長（2023年5月〜2024年11月）', bgLang:'語学', bgLangV:'韓国語（母語）、英語（OPIc IH）、日本語（日常会話レベル）',
  processTitle:'企画の進め方',
  step1Title:'まず空間を紙に描きます', step1Text:'アイデアをメモとNotionにまとめ、プレイヤーが登り、落ち、戦う動線に落とし込みます。',
  step2Title:'仕組みを作り、自分で触って確かめます', step2Text:'銃撃戦が簡単になりすぎる問題を確かめるため、SilverBullet の回避反撃を開発の早い段階で実装しました。',
  step3Title:'数字で確認します', step3Text:'Film Room Football の試合エンジンは、272試合のテストでチームあたり22.65〜22.94点（実際は22.5点）になるまで調整しました。',
  awardsTitle:'受賞と資格', awardsSub:'賞状のある項目を選ぶと、賞状を表示します。', viewCert:'賞状を見る',
  aw1:'IAAI キャップストーンデザインコンテスト（CDC）銀賞', aw1d:'人間とAIが共に見る夢、可視化担当', aw2:'IICCC 2026 学会論文 共著', aw3:'第4回 韓国航空大学テトリス・ゲームソン 最優秀賞', aw3d:'Titanomachia、6人チーム、企画統括', aw4d:'CalArts の講座（Coursera）修了', aw5d:'SQL開発者の資格', aw6d:'英語スピーキング試験', aw7:'COS Pro 2級（Python）',
  iaaiAlt:'IAAI キャップストーンデザインコンテスト 銀賞の賞状（2026年11月20日）', awardAlt:'第4回 韓国航空大学テトリス・ゲームソン 最優秀賞の賞状（2025年12月2日）',
  closeTitle:'ゲームプランナー職のご相談をお待ちしています', closeLine:'2027年2月に卒業予定で、ソウルに住んでいます。',
  lede:'楽しさとともに、多彩な経験を。', fEmail:'メール', close:'閉じる',
  pRole:'担当', pPeriod:'期間', pStatus:'状況', pTasks:'取り組んだこと', pDecisions:'設計の判断', pScreens:'画面', pClip:'プレイ映像', pStack:'使用技術', pNext:'次のプロジェクト', pAll:'すべてのプロジェクト', pBack:'ホームへ',
  lPlay:'itch.io でプレイする', lDemo:'Webデモを見る', lRepo:'GitHub リポジトリを見る', lPaper:'論文資料を見る', lOther:'関連リンクを開く', pNotFound:'プロジェクトが見つかりません。',
  titleHome:'ゲームプランナー パク・テゴン：戦闘・レベル・システム企画'
 },
 en: {
  readCase:'Read the case study', close:'Close', viewCert:'View certificate',
  iaaiAlt:'Silver Prize certificate, IAAI Capstone Design Contest (20 November 2026)', awardAlt:'Grand Prize certificate, 4th KAU Tetris Gamethon (2 December 2025)',
  pRole:'Role', pPeriod:'Period', pStatus:'Status', pTasks:'What I did', pDecisions:'Design decisions', pScreens:'Screens', pClip:'Gameplay clip', pStack:'Tools', pNext:'Next project', pAll:'All projects', pBack:'Home',
  lPlay:'Play on itch.io', lDemo:'Open the web demo', lRepo:'See the GitHub repository', lPaper:'Read the paper material', lOther:'Open the related link', pNotFound:'Project not found.'
 }
};

const LANG_KEY = 'tp-lang-v12';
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
  document.querySelectorAll('[data-t]').forEach(el => { const k = el.dataset.t; const v = lang !== 'en' && dict[k] ? dict[k] : (this.base.get(el)?.t ?? el.textContent); if (el.classList.contains('by-sent')) el.innerHTML = sentHTML(v); else el.textContent = v; });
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
/* One sentence per line for running text (not for short descriptions). Splits after . ! ? followed by a
   space (but not after an abbreviation such as "B.S.") and after 。！？; numbers like 22.65 never split. */
const sentences = text => String(text ?? '')
 .replace(/([.!?])\s+(?=\S)/g, (m, p, off, str) => (/[A-Z]/.test(str[off - 1]) && !/[a-z]/.test(str[off - 2] || '')) ? m : p + '\n')
 .replace(/([。！？])(?=\S)/g, '$1\n')
 .split('\n').map(s => s.trim()).filter(Boolean);
const sentHTML = text => sentences(text).map(s => `<span class="sent">${esc(s)}</span>`).join('');
