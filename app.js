/* Taegun Park — static portfolio. Plain JS, no build step. */
const COPY = {
 ko:{
  skip:'본문으로 이동',role:'게임 기획자',name:'박태건, 게임 기획자',navWorks:'프로젝트',navAbout:'소개',navRecords:'수상과 기록',navContact:'연락',
  hero:'즐거움과 함께하는<br>다채로운 경험',
  heroParagraph:'영화를 통해 장면을 보는 법을 배웠고,<br>게임 제작에서 선택과 동선의 흐름을 고민했습니다.',
  ctaWorks:'프로젝트 보기',ctaMail:'이메일 보내기',
  routeCaption:'지금까지의 동선. 프로젝트를 시작한 순서이며, 선택하면 자세히 볼 수 있습니다.',
  worksTitle:'프로젝트',worksNote:'게임 기획 작업을 먼저, 개발·연구 작업을 뒤에 두었습니다.',
  periodLabel:'기간',statusLabel:'상태',
  aboutTitle:'소개',aboutStatement:'즐거움을 쫓고,<br>경험으로 이해합니다.',
  aboutP1:'영화를 좋아해 장면의 구도와 이야기의 흐름을 공부했습니다. 실제로 게임을 만들면서는 이야기가 공간과 규칙, 플레이어의 선택을 통해서도 전달된다는 것을 배웠습니다.',
  aboutP2:'떠오르는 아이디어를 메모하고 노션에 체계화한 뒤, 플레이어가 직접 체험할 수 있는 설계로 정리합니다. 팀 프로젝트에서는 스토리 / 레벨 / 전투 기획을 총괄하며 서로 다른 의견을 조율해 왔고, 2D 액션 게임으로 교내 게임톤 최우수상을 받았습니다.',
  skillsTitle:'할 수 있는 일',skillDesign:'게임 기획',skillDesignList:'전투 / 시스템 기획, 레벨 디자인, 시나리오, 개발계획서(GDD)',skillData:'데이터 / 툴',skillDev:'개발',
  factsTitle:'기본 정보',factSchool:'학력',school:'한국항공대학교 소프트웨어학과',schoolDate:'2021.03 — 2027.02 졸업 예정',factService:'병역',service:'육군 병장 만기 전역',factLang:'어학',langList:'한국어 모국어 / 영어 OPIc IH / 일본어 회화 중급',
  recordsTitle:'수상과 기록',awardsTitle:'수상 · 논문 · 활동',
  cdcTitle:'IAAI 캡스톤디자인 경진대회(CDC) 은상',cdcDesc:'인간과 AI가 함께 꾸는 꿈 (Open-Ended AI Art) / 시각화 담당',
  cloudActivity:'SoftBank Cloud Hackathon',cloudDesc:'Paved Clouds / 5인 팀, 백엔드·배포 정책 설계',
  paperDesc:'IICCC 2026 학술대회 논문 / 공동저자',
  awardTitle:'제4회 한국항공대학교 테트리스 게임톤 최우수상',awardDesc:'Titanomachia / 6인 팀, 기획·연출·레벨디자인 총괄',viewAward:'상장 보기',
  credentialsTitle:'자격 · 교육 · 어학',calartsDesc:'CalArts / Coursera 수료',sqldDate:'취득',sqldDesc:'SQL 개발자',cosNote:'YBM',license:'자동차운전면허 2종 보통',
  contactHeading:'새로운 이야기를<br>함께 만들어 보고 싶습니다.',contactDesc:'게임 기획, 개발, 협업 제안에 열려 있습니다.',
  footerNote:'서울에서 게임을 기획합니다.',
  close:'닫기',awardDoc:'테트리스 게임톤 최우수상 상장',
  detailRoleLabel:'담당 역할',detailTasksLabel:'작업 내용',detailStackLabel:'사용 기술',detailInsightsLabel:'설계 과정과 배운 점',
  detailView:'자세히 보기',detailRepo:'GitHub 저장소',detailDemo:'웹 데모',detailPaper:'논문 자료',detailOther:'관련 링크',imageAlt:'프로젝트 이미지',
  title:'박태건 — 게임 기획자 포트폴리오'
 },
 en:{
  skip:'Skip to content',role:'Game designer',name:'Taegun Park, game designer',navWorks:'Projects',navAbout:'About',navRecords:'Awards & records',navContact:'Contact',
  hero:'Finding joy in<br>diverse experiences.',
  heroParagraph:'Film taught me how to read a scene.<br>Making games taught me to think about choices and flow.',
  ctaWorks:'See projects',ctaMail:'Send an email',
  routeCaption:'The route so far: projects in the order they started. Select one to read more.',
  worksTitle:'Projects',worksNote:'Game design work first, then development and research.',
  periodLabel:'Period',statusLabel:'Status',
  aboutTitle:'About',aboutStatement:'I follow what’s fun,<br>and learn by doing.',
  aboutP1:'My love of film led me to study composition and how stories flow. Making games taught me that a story can also be told through space, rules and the choices players make.',
  aboutP2:'I write ideas down as they come, organize them in Notion, and turn them into designs players can experience firsthand. On team projects I have led story, level and combat design while mediating between different opinions, and won the Grand Prize at a campus game jam with a 2D action game.',
  skillsTitle:'What I do',skillDesign:'Game design',skillDesignList:'Combat / system design, level design, scenario, design documents (GDD)',skillData:'Data / tools',skillDev:'Development',
  factsTitle:'Background',factSchool:'Education',school:'Korea Aerospace University, B.S. in Software',schoolDate:'2021.03 — 2027.02 (expected)',factService:'Military service',service:'ROK Army, Sergeant (honorably discharged)',factLang:'Languages',langList:'Korean (native) / English OPIc IH / Japanese (intermediate)',
  recordsTitle:'Awards & records',awardsTitle:'Awards, papers & activities',
  cdcTitle:'Silver Prize, IAAI Capstone Design Contest (CDC)',cdcDesc:'Human–AI Shared Dreaming (Open-Ended AI Art) / Visualization lead',
  cloudActivity:'SoftBank Cloud Hackathon',cloudDesc:'Paved Clouds / 5-person team, backend & deployment policy design',
  paperDesc:'IICCC 2026 conference paper / Co-author',
  awardTitle:'Grand Prize, 4th KAU Tetris Gamethon',awardDesc:'Titanomachia / 6-person team, lead designer',viewAward:'View certificate',
  credentialsTitle:'Certificates, courses & languages',calartsDesc:'CalArts / Coursera',sqldDate:'Certified',sqldDesc:'SQL Developer',cosNote:'YBM',license:'Class 2 driver’s license',
  contactHeading:'I’d love to make<br>something new together.',contactDesc:'Open to conversations about game design, development and collaboration.',
  footerNote:'Designing games in Seoul.',
  close:'Close',awardDoc:'Tetris Gamethon Grand Prize certificate',
  detailRoleLabel:'My role',detailTasksLabel:'What I worked on',detailStackLabel:'Tools & technologies',detailInsightsLabel:'Decisions & lessons',
  detailView:'Read more',detailRepo:'GitHub repository',detailDemo:'Live demo',detailPaper:'Research material',detailOther:'Related link',imageAlt:'Project image',
  title:'Taegun Park — Game Designer Portfolio'
 },
 ja:{
  skip:'本文へ移動',role:'ゲームプランナー',name:'パク・テゴン、ゲームプランナー',navWorks:'プロジェクト',navAbout:'紹介',navRecords:'受賞・記録',navContact:'連絡先',
  hero:'楽しさとともに、<br>多彩な経験を。',
  heroParagraph:'映画を通して場面の見方を学び、<br>ゲーム制作では選択や動線の流れを考えてきました。',
  ctaWorks:'プロジェクトを見る',ctaMail:'メールを送る',
  routeCaption:'これまでの動線。プロジェクトを始めた順です。選ぶと詳細を表示します。',
  worksTitle:'プロジェクト',worksNote:'ゲーム企画の作品を先に、開発・研究の作品を後に並べています。',
  periodLabel:'期間',statusLabel:'状況',
  aboutTitle:'自己紹介',aboutStatement:'楽しさを追いかけ、<br>経験を通して理解します。',
  aboutP1:'映画が好きで、構図や物語の流れを学んできました。実際にゲームを作る中で、物語は空間やルール、プレイヤーの選択を通しても伝わることを学びました。',
  aboutP2:'浮かんだアイデアをメモし、Notionで体系化して、プレイヤーが直接体験できる設計にまとめます。チーム制作ではストーリー・レベル・戦闘の企画を統括して意見の違いを調整し、2Dアクションゲームで学内ゲームソンの最優秀賞を受賞しました。',
  skillsTitle:'できること',skillDesign:'ゲーム企画',skillDesignList:'戦闘・システム企画、レベルデザイン、シナリオ、企画書（GDD）',skillData:'データ / ツール',skillDev:'開発',
  factsTitle:'基本情報',factSchool:'学歴',school:'韓国航空大学 ソフトウェア学科',schoolDate:'2021.03 — 2027.02 卒業見込み',factService:'兵役',service:'陸軍 兵長 満期除隊',factLang:'語学',langList:'韓国語（母語） / 英語 OPIc IH / 日本語（日常会話・中級）',
  recordsTitle:'受賞・記録',awardsTitle:'受賞・論文・活動',
  cdcTitle:'IAAI キャップストーンデザインコンテスト（CDC）銀賞',cdcDesc:'人間とAIが共に見る夢（Open-Ended AI Art） / 可視化担当',
  cloudActivity:'SoftBank Cloud Hackathon',cloudDesc:'Paved Clouds / 5人チーム、バックエンド・配備ポリシー設計',
  paperDesc:'IICCC 2026 学会論文 / 共著者',
  awardTitle:'第4回 韓国航空大学 テトリス・ゲームソン 最優秀賞',awardDesc:'Titanomachia / 6人チーム、企画・演出・レベルデザイン統括',viewAward:'賞状を見る',
  credentialsTitle:'資格・講座・語学',calartsDesc:'CalArts / Coursera 修了',sqldDate:'取得',sqldDesc:'SQL開発者',cosNote:'YBM',license:'第2種普通自動車運転免許',
  contactHeading:'新しい物語を<br>一緒に作ってみたいです。',contactDesc:'ゲーム企画、開発、協業についてご連絡をお待ちしています。',
  footerNote:'ソウルでゲームを企画しています。',
  close:'閉じる',awardDoc:'テトリス・ゲームソン 最優秀賞 賞状',
  detailRoleLabel:'担当範囲',detailTasksLabel:'主な作業',detailStackLabel:'使用技術',detailInsightsLabel:'設計と学び',
  detailView:'詳しく見る',detailRepo:'GitHubリポジトリ',detailDemo:'Webデモ',detailPaper:'論文資料',detailOther:'関連リンク',imageAlt:'プロジェクト画像',
  title:'パク・テゴン — ゲームプランナー ポートフォリオ'
 }
};

let lang='ko';
let lastFocus=null;
let openId=null;
const $=sel=>document.querySelector(sel);
const $$=sel=>Array.from(document.querySelectorAll(sel));
const t=key=>COPY[lang][key]??COPY.ko[key]??key;
const local=value=>typeof value==='string'?value:value?.[lang]||value?.ko||'';
const safe=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

/* ---------- Covers ---------- */
function coverMarkup(p,detail=false){
 const img=PROJECT_IMAGES[p.id];
 return `<div class="cover cover--${safe(p.id)}${detail?' cover--detail':''}">`
  +`<span class="cover-title">${safe(p.title)}</span>`
  +(img?.src?`<img src="${safe(img.src)}" alt="${safe(p.title)} — ${safe(t('imageAlt'))}" loading="lazy" style="object-position:${safe(img.position||'center')}">`:'')
  +`</div>`;
}
function activateImages(root){
 root.querySelectorAll('.cover img').forEach(img=>{
  const ok=()=>img.parentElement?.classList.add('has-image');
  const fail=()=>img.remove();
  img.addEventListener('load',ok,{once:true});img.addEventListener('error',fail,{once:true});
  if(img.complete){img.naturalWidth?ok():fail();}
 });
}

/* ---------- Project rows ---------- */
function renderProjects(){
 const root=$('#workList');
 root.innerHTML=PROJECTS.map(p=>{
  const c=p.content[lang];
  return `<article class="work" id="work-${safe(p.id)}">
   <button class="work-media" type="button" data-project="${safe(p.id)}" aria-label="${safe(p.title)} — ${safe(t('detailView'))}">${coverMarkup(p)}</button>
   <div class="work-body">
    <p class="work-sub">${safe(local(p.subtitle))}</p>
    <h3>${safe(p.title)}</h3>
    <p class="work-short">${safe(c.short)}</p>
    <dl class="work-meta"><div><dt>${safe(t('periodLabel'))}</dt><dd>${safe(local(p.period))}</dd></div><div><dt>${safe(t('statusLabel'))}</dt><dd>${safe(local(p.status))}</dd></div></dl>
    <ul class="work-tags">${p.tags.slice(0,4).map(x=>`<li>${safe(x)}</li>`).join('')}</ul>
    <button class="btn" type="button" data-project="${safe(p.id)}">${safe(t('detailView'))}</button>
   </div>
  </article>`;
 }).join('');
 root.querySelectorAll('[data-project]').forEach(el=>el.addEventListener('click',()=>openProject(el.dataset.project,el)));
 activateImages(root);
}

/* ---------- Hero route: projects as platforms, joined by jump arcs ---------- */
const LIFT=[0,1.4,.6,2.2,1.5,3]; // platform heights, a gentle climb with dips
function renderRoute(){
 const list=$('#routeNodes');
 const ordered=[...PROJECTS].sort((a,b)=>(a.start||'').localeCompare(b.start||''));
 list.innerHTML=ordered.map((p,i)=>`<li style="--lift:${LIFT[i%LIFT.length]}"><button type="button" data-project="${safe(p.id)}"><time>${safe((p.start||'').replace('-','.'))}</time><span>${safe(p.title)}</span></button><i class="platform" aria-hidden="true"></i></li>`).join('');
 list.querySelectorAll('[data-project]').forEach(el=>el.addEventListener('click',()=>openProject(el.dataset.project,el)));
 drawRoute();
}
function drawRoute(){
 const stage=$('#route');const svg=stage.querySelector('svg');const path=$('#routePath');
 const box=stage.getBoundingClientRect();
 const plats=[...stage.querySelectorAll('.platform')].map(el=>{const r=el.getBoundingClientRect();return{l:r.left-box.left,r:r.right-box.left,y:r.top-box.top};});
 if(!plats.length||getComputedStyle(svg).display==='none')return;
 svg.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);
 let d='';
 plats.forEach((p,i)=>{
  d+=`M${p.l.toFixed(1)} ${p.y.toFixed(1)}H${p.r.toFixed(1)}`;
  const n=plats[i+1];
  if(n){const peak=Math.min(p.y,n.y)-20;const mx=(p.r+n.l)/2;d+=`Q${mx.toFixed(1)} ${(peak*2-(p.y+n.y)/2).toFixed(1)} ${n.l.toFixed(1)} ${n.y.toFixed(1)}`;}
 });
 path.setAttribute('d',d);
}

/* ---------- Detail panel ---------- */
function fillProject(p){
 const c=p.content[lang];
 $('#detailImage').innerHTML=coverMarkup(p,true);
 activateImages($('#detailImage'));
 $('#detailMeta').textContent=`${local(p.period)}  /  ${local(p.status)}`;
 $('#detailSub').textContent=local(p.subtitle);
 $('#detailTitle').textContent=p.title;
 $('#detailLead').textContent=c.lead;
 $('#detailRole').textContent=c.role;
 $('#detailTasks').innerHTML=c.tasks.map(x=>`<li>${safe(x)}</li>`).join('');
 $('#detailInsights').innerHTML=`<h3>${safe(t('detailInsightsLabel'))}</h3><div class="insights">${c.insights.map(([h,para])=>`<div class="insight"><h4>${safe(h)}</h4><p>${safe(para)}</p></div>`).join('')}</div>`;
 $('#detailTags').innerHTML=p.tags.map(x=>`<span>${safe(x)}</span>`).join('');
 const linkLabels={repo:'detailRepo',source:'detailRepo',demo:'detailDemo',paper:'detailPaper'};
 $('#detailLinks').innerHTML=(p.links||[]).map(x=>`<a class="btn" href="${safe(x.url)}" target="_blank" rel="noopener noreferrer">${safe(t(linkLabels[x.type]||'detailOther'))}</a>`).join('');
}
function showOverlay(el){el.hidden=false;document.body.classList.add('no-scroll');}
function openProject(id,origin){
 const p=PROJECTS.find(x=>x.id===id);if(!p)return;
 openId=id;lastFocus=origin||document.activeElement;fillProject(p);showOverlay($('#projectOverlay'));
 $('#closeProject').focus();$('#projectOverlay .panel-scroll').scrollTop=0;
}
function closeOverlay(el){
 el.hidden=true;if(el.id==='projectOverlay')openId=null;
 if(!$$('.overlay:not([hidden])').length)document.body.classList.remove('no-scroll');
 lastFocus?.focus?.();
}

/* ---------- Locale ---------- */
function updateLocale(next,persist=true){
 if(!COPY[next])return;lang=next;
 document.documentElement.lang=next;document.title=t('title');
 $$('[data-t]').forEach(el=>{el.textContent=t(el.dataset.t)});
 $$('[data-th]').forEach(el=>{el.innerHTML=t(el.dataset.th)});
 $$('[data-t-aria]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.tAria)));
 $$('.language-switch button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.lang===lang)));
 renderProjects();renderRoute();
 if(openId){const p=PROJECTS.find(x=>x.id===openId);if(p)fillProject(p);}
 if(persist){try{localStorage.setItem('taegun-portfolio-language',next)}catch{}}
}

/* ---------- Events ---------- */
$$('.language-switch button').forEach(btn=>btn.addEventListener('click',()=>updateLocale(btn.dataset.lang)));
$('.mobile-menu').addEventListener('click',()=>{const open=$('.header-nav').classList.toggle('open');$('.mobile-menu').setAttribute('aria-expanded',String(open));});
$$('.header-nav a').forEach(a=>a.addEventListener('click',()=>{$('.header-nav').classList.remove('open');$('.mobile-menu').setAttribute('aria-expanded','false');}));
$('#showAward').addEventListener('click',e=>{lastFocus=e.currentTarget;showOverlay($('#awardOverlay'));$('#closeAward').focus();});
$('#closeAward').addEventListener('click',()=>closeOverlay($('#awardOverlay')));
$('#closeProject').addEventListener('click',()=>closeOverlay($('#projectOverlay')));
$$('[data-close]').forEach(el=>el.addEventListener('click',()=>closeOverlay(el.parentElement)));
document.addEventListener('keydown',e=>{
 const overlay=$$('.overlay:not([hidden])')[0];if(!overlay)return;
 if(e.key==='Escape'){e.preventDefault();closeOverlay(overlay);return;}
 if(e.key==='Tab'){
  const f=$$('a[href],button:not([disabled])').filter(el=>overlay.contains(el)&&el.getClientRects().length>0);
  if(!f.length)return;const first=f[0],last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
 }
});
new ResizeObserver(()=>drawRoute()).observe($('#route'));
document.fonts?.ready.then(drawRoute);

let initial='ko';try{initial=localStorage.getItem('taegun-portfolio-language')||'ko'}catch{}
const requested=new URLSearchParams(location.search).get('lang');if(COPY[requested])initial=requested;
updateLocale(COPY[initial]?initial:'ko',false);
requestAnimationFrame(()=>document.documentElement.classList.add('route-ready'));
