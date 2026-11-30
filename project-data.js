/* Project content (KO / EN / JA). Order = order on the page. `start` (YYYY-MM) drives the timeline in the hero. */
const PROJECTS = [
  {
    "id": "frf",
    "number": "01",
    "category": "game",
    "art": "frf",
    "title": "Film Room Football 26",
    "start": "2026-09",
    "tags": [
      "JavaScript",
      "Electron",
      "Canvas 2D",
      "Python",
      "nflverse data",
      "EPA model"
    ],
    "period": {
      "ko": "2026.09 — 현재",
      "en": "2026.09 — Present",
      "ja": "2026.09 — 現在"
    },
    "status": {
      "ko": "itch.io 공개 / 개발 중",
      "en": "Released on itch.io / In development",
      "ja": "itch.io公開 / 開発中"
    },
    "subtitle": {
      "ko": "오프라인 미식축구 헤드코치 게임 / 개인 프로젝트, AI 코딩 도구로 기획·디렉팅",
      "en": "Offline American football head-coach game / Solo, designed and directed with AI coding tools",
      "ja": "オフラインのアメフト・ヘッドコーチゲーム / 個人制作、AIコーディングツールで企画・ディレクション"
    },
    "content": {
      "ko": {
        "short": "내가 부른 플레이의 기대득점(EPA)으로 상대가 나를 학습하는 오프라인 미식축구 헤드코치 게임입니다.",
        "lead": "Film Room Football 26(코드명 Hail Mary)은 itch.io에 공개한 오프라인 미식축구 헤드코치 게임입니다. 프로 구단이나 대학 프로그램을 맡아 로스터와 게임 플랜을 관리하고, 22명이 실시간으로 움직이는 2D 필드에서 모든 플레이를 지켜봅니다. 혼자 기획과 디렉팅을 맡고 AI 코딩 도구로 구현하며, 변경 하나당 빌드 하나씩 40여 개의 빌드를 거쳐 현재 0.37 버전입니다.",
        "role": "개인 프로젝트로 게임 기획, 시스템, 밸런스, 디렉팅을 맡고 있습니다. 구현은 AI 코딩 도구로, 데이터 파이프라인은 Python으로 작업했습니다.",
        "tasks": [
          "프로 / 대학 커리어를 기획했습니다: 리크루팅, 트랜스퍼 포털, 드래프트, CPU 단장과의 트레이드, 계약, 홀드아웃, 웨이버, 연습 스쿼드.",
          "보너스 분할 상각과 데드머니까지 반영한 샐러리캡 시트를 만들고, CPU 팀도 플레이어와 같은 규칙을 따르게 했습니다.",
          "매 플레이를 기대득점(EPA)으로 평가하는 적응형 코디네이터를 설계했습니다. 바깥쪽 러닝만 반복하면 상대의 박스 수비 비율이 1쿼터 25%에서 이후 36–39%까지 올라갑니다.",
          "2019–24 정규시즌 스냅으로 학습하고 2025 시즌으로 검증한 로지스틱 회귀 플레이콜 모델을 설계해, 다운·거리 오차를 3.7%p에서 1.2%p로 줄였습니다.",
          "경기 엔진을 실제 데이터에 맞춰 보정했습니다. 272경기 기준 팀당 22.65–22.94점(실제 22.5점), 총 전진 335.6야드(실제 336.9야드)입니다."
        ],
        "insights": [
          [
            "설계 의도",
            "상대가 적응하지 않으면 감독의 선택에 무게가 없습니다. 상대는 나에게 당한 방식을 이번 시즌 60%, 다음 시즌 21%만큼 기억하기 때문에, 뻔한 플랜은 읽힙니다."
          ],
          [
            "공정한 학습",
            "학습 기능을 켜고 끈 816쌍의 경기 비교에서 득점 차이는 경기당 +0.10점이었습니다. AI는 리그 득점이 아니라 팀의 플레이 방식을 바꿉니다."
          ],
          [
            "데이터로 고친 문제",
            "짧은 야드 상황 24%에서 나오던 다임 수비, 전체 러닝의 28%를 차지하던 드로우, 캐리당 0.25회(실제 0.063회)였던 브로큰 태클을 찾아 고쳤습니다."
          ]
        ]
      },
      "en": {
        "short": "An offline American football head-coach game where opponents learn from the expected points of every play you call.",
        "lead": "Film Room Football 26 (codename Hail Mary) is an offline American football head-coach game, released on itch.io. You take over a pro team or a college program, manage the roster and the game plan, and watch every play on a 2D field where all 22 players move in real time. I design and direct it alone and build it with AI coding tools, one build per change: more than 40 builds so far, now at version 0.37.",
        "role": "Solo project: game design, systems, balance and direction. Implementation with AI coding tools; data pipelines in Python.",
        "tasks": [
          "Designed pro and college careers: recruiting, the transfer portal, the draft, trades with CPU general managers, contracts, holdouts, waivers and a practice squad.",
          "Built a full salary-cap sheet with bonus proration and dead money; CPU teams follow the same rules as the player.",
          "Designed an adaptive coordinator that scores every play by expected points (EPA). If you only run outside, the opponent's box defense rises from 25% in the first quarter to 36–39% later.",
          "Designed a play-call model: a logistic regression trained on 2019–24 regular-season snaps and validated on 2025, cutting the down-and-distance error from 3.7 to 1.2 percentage points.",
          "Calibrated the match engine against real data: over 272 games it scores 22.65–22.94 points per team against a real 22.5, and 335.6 total yards against 336.9."
        ],
        "insights": [
          [
            "Design intent",
            "Coaching choices only matter if the other side adapts. Opponents remember how you beat them (60% this season, 21% next), so an obvious plan gets read."
          ],
          [
            "Learning that stays fair",
            "An on/off test over 816 paired games moved scoring by +0.10 points a game, so the AI changes how teams play, not how much the league scores."
          ],
          [
            "Fixed with data",
            "Problems found in testing and fixed: dime defense on 24% of short-yardage downs, draws as 28% of all runs, and broken tackles at 0.25 a carry against a real 0.063."
          ]
        ]
      },
      "ja": {
        "short": "自分がコールしたプレーの期待得点（EPA）から相手が学習する、オフラインのアメフト・ヘッドコーチゲームです。",
        "lead": "Film Room Football 26（コードネーム Hail Mary）は、itch.ioで公開したオフラインのアメリカンフットボール・ヘッドコーチゲームです。プロチームか大学プログラムを率いてロスターとゲームプランを管理し、22人がリアルタイムで動く2Dフィールドで全プレーを見届けます。企画とディレクションを一人で担当し、AIコーディングツールで実装。変更ごとに1ビルド、40以上のビルドを重ねて現在バージョン0.37です。",
        "role": "個人制作。ゲーム企画、システム、バランス、ディレクションを担当。実装はAIコーディングツール、データ処理はPythonで行いました。",
        "tasks": [
          "プロと大学のキャリアを企画しました：リクルーティング、トランスファーポータル、ドラフト、CPU GMとのトレード、契約、ホールドアウト、ウェーバー、プラクティス・スクワッド。",
          "ボーナスの按分やデッドマネーまで含むサラリーキャップ表を作り、CPUチームにもプレイヤーと同じルールを適用しました。",
          "毎プレーを期待得点（EPA）で評価する適応型コーディネーターを設計しました。外へのランだけを続けると、相手のボックス守備は第1Qの25%から36〜39%まで上がります。",
          "2019〜24年のレギュラーシーズンのスナップで学習し、2025年で検証したロジスティック回帰のプレーコールモデルを設計し、ダウン・距離の誤差を3.7ptから1.2ptに減らしました。",
          "試合エンジンを実データに合わせて調整しました。272試合でチームあたり22.65〜22.94点（実際22.5点）、総獲得335.6ヤード（実際336.9ヤード）です。"
        ],
        "insights": [
          [
            "設計意図",
            "相手が適応しなければ監督の選択に重みは生まれません。相手は負けた形を今季60%、来季21%覚えているので、見え見えのプランは読まれます。"
          ],
          [
            "公平な学習",
            "学習のオン・オフを比べた816組の試合で、得点差は1試合+0.10点でした。AIが変えるのはリーグの得点ではなく、チームの戦い方です。"
          ],
          [
            "データで直した問題",
            "ショートヤードの24%で出ていたダイム守備、ラン全体の28%を占めたドロー、1キャリー0.25回（実際0.063回）のブロークンタックルを見つけて直しました。"
          ]
        ]
      }
    },
    "links": [
      {
        "type": "play",
        "url": "https://watchparty-studio.itch.io/filmroom-football-26"
      }
    ],
    "gallery": [
      {
        "src": "assets/projects/frf/match.jpg",
        "alt": {
          "ko": "경기 화면: 22명이 움직이는 2D 필드와 코디네이터 추천 플레이 카드",
          "en": "Matchday: the 2D field with all 22 players and the coordinator's recommended play cards",
          "ja": "試合画面：22人が動く2Dフィールドとコーディネーター推奨のプレーカード"
        }
      },
      {
        "src": "assets/projects/frf/analysis.jpg",
        "alt": {
          "ko": "경기 분석: 쿼터별 득점, 승리 확률 그래프, 경기 MVP, 득점 요약",
          "en": "Game analysis: scoring by quarter, win probability, player of the game and scoring summary",
          "ja": "試合分析：クォーター別得点、勝利確率、試合MVP、得点サマリー"
        }
      },
      {
        "src": "assets/projects/frf/office.jpg",
        "alt": {
          "ko": "헤드코치실: 다음 경기, 지구 순위, 주목할 선수, 코칭스태프 보고",
          "en": "Head coach’s office: next game, division standings, players to watch and the staff report",
          "ja": "ヘッドコーチ室：次の試合、地区順位、注目選手、スタッフ報告"
        }
      },
      {
        "src": "assets/projects/frf/staff.jpg",
        "alt": {
          "ko": "코칭 스태프와 체육부 화면",
          "en": "Coaching staff and athletic department",
          "ja": "コーチングスタッフと体育局"
        }
      },
      {
        "src": "assets/projects/frf/standings.jpg",
        "alt": {
          "ko": "대학 풋볼 미디어 폴 순위",
          "en": "College football media poll",
          "ja": "大学フットボールのメディア投票ランキング"
        }
      },
      {
        "src": "assets/projects/frf/player.jpg",
        "alt": {
          "ko": "선수 프로필: 주전 쿼터백의 능력치",
          "en": "Player profile: the starting quarterback’s attributes",
          "ja": "選手プロフィール：先発クォーターバックの能力値"
        }
      }
    ]
  },
  {
    "id": "silver",
    "number": "02",
    "category": "game",
    "art": "silver",
    "title": "Project SilverBullet",
    "tags": [
      "Unity",
      "C#",
      "Combat Design",
      "Level Design",
      "Run & Gun"
    ],
    "period": {
      "ko": "2026.02 — 현재",
      "en": "2026.02 — Present",
      "ja": "2026.02 — 現在"
    },
    "status": {
      "ko": "개발 중",
      "en": "In development",
      "ja": "開発中"
    },
    "content": {
      "ko": {
        "short": "총이 너무 쉬워 움직일 이유가 없던 문제를 적의 탄환을 역이용하는 회피와 반격으로 풀고 있는 2D 런앤건입니다.",
        "lead": "근미래 한국을 배경으로 한 2D 런앤건 액션 플랫포머입니다. 총을 쓰면 원거리 공격이 너무 쉬워 캐릭터가 움직일 필요가 없다는 문제를 발견했고, 적의 탄환을 역이용해 기동하고 반격하는 메커니즘으로 이를 풀고 있습니다. 스토리 전개와 공간 구성, 적 배치가 하나의 전투 리듬을 만들도록 설계하고 있습니다.",
        "role": "전체 스토리와 레벨 디자인을 총괄하고 있습니다. Unity에서 타일맵을 구성하고 오브젝트 상호작용 작업에 참여하며, 개발 계획과 진행 상황도 함께 관리하고 있습니다.",
        "tasks": [
          "원거리 사격만으로 전투가 끝나 이동이 의미 없어지는 문제를 발견하고, 적의 탄환을 역이용해 기동하는 회피 / 반격 메커니즘을 기획하고 있습니다.",
          "스토리 진행과 주인공이 얻는 메리트(능력)를 종합 분석해 스테이지 / 보스 난이도를 조정하고 있습니다.",
          "맵 컨셉에 맞춰 스테이지와 전투 공간, 퀘스트를 설계하고 이동 경로, 적의 위치, 맵 기믹을 배치하고 있습니다.",
          "스토리의 기준(Spine)을 세우고 반전이 있는 스토리라인과 장면별 스크립트를 작성하고 있습니다.",
          "Unity Tilemap으로 높낮이와 폭이 다른 구간을 구현하고, GitHub Flow와 Notion 마일스톤으로 진행 상황을 관리하고 있습니다."
        ],
        "insights": [
          [
            "핵심 경험",
            "멀리서 쏘기만 하면 되는 전투에서는 플레이어가 움직일 이유가 사라집니다. 그래서 적의 탄환을 피하는 행동 자체가 기동과 반격의 수단이 되도록 바꾸고, 탄환의 궤적과 발판의 높이 / 간격을 함께 설계하고 있습니다."
          ],
          [
            "레벨 디자인 관점",
            "플레이어가 얻는 능력과 스토리 진행에 맞춰 위험과 보상의 밀도를 조정하고, 빠르게 움직일 수 있는 동선과 전투 위치를 함께 계획했습니다."
          ],
          [
            "제작 현황",
            "2026년 2월부터 프로젝트를 진행하고 있으며, 스토리와 레벨 디자인, Unity 맵 구현을 계속 발전시키고 있습니다."
          ]
        ]
      },
      "en": {
        "short": "Guns made fighting too easy to bother moving, so enemy bullets became the tool for dodging and countering.",
        "lead": "A 2D run-and-gun action platformer set in near-future Korea. Guns made long-range attacks so easy that players barely had to move. I am solving that with a dodge-and-counter mechanic that turns enemy bullets back against them, and shaping narrative pacing, space and enemy placement into one combat rhythm.",
        "role": "Lead story and level designer. I also work on Unity tilemaps and object interactions, and help track milestones and development progress.",
        "tasks": [
          "Found that guns made long-range attacks too easy, so players barely had to move; designing a dodge-and-counter mechanic that turns enemy bullets back against them.",
          "Tuning stage and boss difficulty by analyzing story progress and the power the player gains at each point.",
          "Designing stages, combat spaces and quests around each map's concept, including routes, enemy positions and mechanics.",
          "Set the story spine and write the scene scripts for a twist-driven storyline.",
          "Building sections of varying height and width with Unity Tilemap; tracking progress with GitHub Flow and Notion milestones."
        ],
        "insights": [
          [
            "Core experience",
            "When you can win by shooting from a distance, there is no reason to move. Dodging enemy fire now becomes the way to reposition and counter, so projectile paths, platform spacing and elevation are designed together."
          ],
          [
            "Level design approach",
            "I planned routes that support fluid movement while distributing risk and reward according to player capabilities and story progress."
          ],
          [
            "Current status",
            "In development since February 2026; story, level design and the Unity maps keep evolving."
          ]
        ]
      },
      "ja": {
        "short": "銃が強すぎて動く理由がない問題を、敵の弾を逆利用する回避と反撃で解決しようとしている2Dラン＆ガンです。",
        "lead": "近未来の韓国を舞台にした2Dラン＆ガン・アクションです。銃を使うと遠距離攻撃が簡単すぎて、キャラクターが動く必要がないという問題に気づき、敵の弾を逆利用して機動・反撃する仕組みで解決しようとしています。物語の進行、地形、敵配置が一つの戦闘リズムにつながるよう設計しています。",
        "role": "ストーリーとレベルデザインを統括。Unityでのタイルマップ作成やオブジェクト相互作用に参加し、マイルストーンと進捗も管理しています。",
        "tasks": [
          "遠距離射撃だけで戦闘が終わり移動に意味がなくなる問題を発見し、敵の弾を逆利用する回避・反撃メカニクスを企画しています。",
          "物語の進行と主人公が得る能力を総合的に分析し、ステージ・ボスの難易度を調整しています。",
          "マップのコンセプトに合わせてステージ、戦闘空間、クエストを設計し、動線・敵配置・ギミックを配置しています。",
          "物語の軸（Spine）を定め、どんでん返しのあるストーリーラインと場面ごとのスクリプトを書いています。",
          "Unity Tilemapで高さや幅の異なるエリアを作成し、GitHub FlowとNotionのマイルストーンで進捗を管理しています。"
        ],
        "insights": [
          [
            "中心となる体験",
            "遠くから撃つだけで勝てる戦闘では、動く理由がなくなります。敵の弾を避ける行動そのものを機動と反撃の手段に変え、弾道と足場の高さ・間隔を合わせて設計しています。"
          ],
          [
            "レベル設計",
            "プレイヤーの成長と物語に合わせて危険と報酬を配分し、スピードを保てる動線と敵配置を検討しました。"
          ],
          [
            "制作状況",
            "2026年2月から開発中で、ストーリー、レベルデザイン、Unityでのマップ実装を続けています。"
          ]
        ]
      }
    },
    "links": [],
    "start": "2026-02",
    "subtitle": {
      "ko": "근미래 한국 배경 2D 런앤건 액션 플랫포머 / 스토리·레벨디자인 총괄",
      "en": "2D run-and-gun action platformer set in near-future Korea / Story & Level Design Lead",
      "ja": "近未来の韓国を舞台にした2Dラン＆ガン・アクション / ストーリー・レベルデザイン統括"
    },
    "video": {
      "src": "assets/projects/silverbullet/dodge-counter.mp4",
      "poster": "assets/projects/silverbullet/dodge-counter.jpg",
      "alt": {
        "ko": "회피 반격: 공중에서 적 탄환을 피하고 포탑을 향해 반격하는 장면",
        "en": "Dodge and counter: dodging a bullet in mid-air and firing back at a turret",
        "ja": "回避反撃：空中で弾を避けて砲台に撃ち返す場面"
      }
    },
    "gallery": [
      {
        "src": "assets/projects/silverbullet/map-plan.jpg",
        "alt": {
          "ko": "튜토리얼 맵의 높낮이와 동선을 그린 구상도",
          "en": "Tutorial map plan: the route and its changes in height",
          "ja": "チュートリアルマップの高低差と動線の構想図"
        }
      },
      {
        "src": "assets/projects/silverbullet/map-concept.jpg",
        "alt": {
          "ko": "서울 야경 배경 레이어 컨셉",
          "en": "Background layers of Seoul at night",
          "ja": "ソウルの夜景の背景レイヤー"
        }
      }
    ]
  },
  {
    "id": "unbound",
    "number": "03",
    "category": "game",
    "art": "unbound",
    "title": "Titanomachia",
    "tags": [
      "Unity 6",
      "C#",
      "Aseprite",
      "2D Metroidvania",
      "Narrative Design"
    ],
    "period": {
      "ko": "2025.06 — 2025.12",
      "en": "2025.06 — 2025.12",
      "ja": "2025.06 — 2025.12"
    },
    "status": {
      "ko": "교내 최우수상",
      "en": "Grand Prize",
      "ja": "学内最優秀賞"
    },
    "content": {
      "ko": {
        "short": "타이탄의 복수를 다룬 6인 팀 메트로배니아로, 2025년 교내 게임톤 최우수상을 받았습니다.",
        "lead": "그리스 / 로마 신화의 티타노마키아를 재해석한 2D 메트로배니아 액션 게임입니다. 타르타로스에 갇힌 타이탄의 후손이 신들에게 복수한다는 설정을 바탕으로, 패링과 공격 캔슬의 전투 감각이 서사와 탐험을 뒷받침하도록 설계했습니다. 한국항공대학교 학생 6명이 제작했고, 제4회 테트리스 게임톤에서 최우수상을 받았습니다.",
        "role": "게임 기획 / 연출 / 레벨 디자인 총괄. 세계관과 스토리라인, 대사 / 컷신을 만들고 맵 구조 / 적 배치 / Unity 기반 맵 구현 및 UI 작업에 참여했습니다.",
        "tasks": [
          "제우스 / 크로노스 / 타이탄을 소재로 복수의 서사를 구성하고, 시놉시스 / 대사 / 컷신 연출을 설계했습니다.",
          "적의 근접 공격을 타이밍에 맞춰 튕겨내면 스턴을 유도해 반격할 수 있는 패링 전투를 기획하고, 공격 캔슬과 연계해 타이밍 판단을 전투의 핵심으로 설정했습니다.",
          "구역별 난이도 곡선과 패링을 활용한 역동적인 동선을 설계하고, 적 / 기믹을 배치해 전투와 탐험의 흐름을 연결했습니다.",
          "플레이어의 숙련도와 이야기 진행도를 고려하여 구간별 난이도 곡선을 설계했습니다.",
          "Unity에서 맵과 오브젝트 상호작용, UI 일부를 구현하고, 생성형 이미지 에셋을 Aseprite로 수정했습니다. GitHub Flow와 주차별 개발계획을 활용했습니다."
        ],
        "insights": [
          [
            "게임 시스템",
            "공격에 성공하는 순간뿐 아니라 적의 공격을 읽고 패링 타이밍을 결정하는 판단의 순간에도 재미가 생기도록 의도했습니다."
          ],
          [
            "공간과 서사의 연결",
            "탐험 중 만나는 적과 기믹의 배치, 전투 난이도, 컷신의 순서를 함께 계획했습니다. 레벨이 단순한 배경이 아니라 이야기 전달에 참여하도록 구성했습니다."
          ],
          [
            "성과",
            "2025년 12월 2일, 한국항공대학교 제4회 테트리스 게임톤에서 팀 최우수상을 수상했습니다. 기획 / 연출 / 레벨 디자인을 중심으로 프로젝트에 기여했습니다."
          ]
        ]
      },
      "en": {
        "short": "A six-person Metroidvania about the Titans' revenge; Grand Prize at the 4th KAU Tetris Gamethon.",
        "lead": "A 2D action Metroidvania that reinterprets the conflict between the Titans and Olympian gods. Its protagonist, descended from a Titan imprisoned in Tartarus, seeks revenge. I helped connect parries, attack cancels, exploration and narrative pacing. Built by a six-person student team, it won the Grand Prize at Korea Aerospace University’s 4th Tetris Gamethon.",
        "role": "Lead game planner, director and level designer. Responsible for worldbuilding, story, dialogue, cutscenes and map structure, with contributions to enemy placement, Unity map implementation and UI work.",
        "tasks": [
          "Developed a revenge narrative drawing on Zeus, Cronus and the Titans, including story outline, character dialogue and cutscene direction.",
          "Designed parry-based combat: timing a parry against a melee attack stuns the enemy and opens a counterattack, linked with attack cancels.",
          "Shaped a zone-by-zone difficulty curve and dynamic routes built around parrying, placing enemies and mechanics to connect exploration with combat.",
          "Distributed difficulty across areas according to narrative progression and expected player skill.",
          "Worked on maps, object interactions and portions of the UI in Unity; revised generative assets in Aseprite and used GitHub Flow and weekly production plans."
        ],
        "insights": [
          [
            "Combat design",
            "The goal was to make reading an opponent and timing a parry as engaging as landing the following attack."
          ],
          [
            "Levels as storytelling",
            "Enemy positions, interactable mechanics, difficulty and cutscene order were planned together so the environment could support the narrative."
          ],
          [
            "Outcome",
            "Team Makers won the Grand Prize at the university’s 4th Tetris Gamethon on December 2, 2025. This is a team achievement, with individual work identified above."
          ]
        ]
      },
      "ja": {
        "short": "タイタンの復讐を描く6人チームのメトロイドヴァニアで、2025年の学内ゲームソンで最優秀賞を受賞しました。",
        "lead": "ギリシャ・ローマ神話のティタノマキアを再解釈した2Dメトロイドヴァニアです。タルタロスに閉じ込められたタイタンの末裔が神々に復讐する物語を、パリィや攻撃キャンセル、探索と結び付けました。韓国航空大学の学生6人で制作し、第4回テトリス・ゲームトンで最優秀賞を受賞しました。",
        "role": "企画・演出・レベルデザインを統括。世界観、物語、台詞、カットシーン、マップ構造を担当し、敵配置、Unityでのマップ実装、UI制作にも参加しました。",
        "tasks": [
          "ゼウス、クロノス、タイタンを題材に復讐劇のシナリオを構成し、会話とカットシーン演出を設計しました。",
          "敵の近接攻撃をタイミングよく弾くとスタンさせて反撃できるパリィ戦闘を企画し、攻撃キャンセルと組み合わせて判断の駆け引きを戦闘の中心にしました。",
          "エリアごとの難易度曲線とパリィを活かしたダイナミックな動線を設計し、敵とギミックの配置で探索と戦闘を結び付けました。",
          "プレイヤーの習熟度とストーリー進行を踏まえ、区間ごとの難易度曲線を計画しました。",
          "Unityでマップやオブジェクト相互作用、UIの一部を実装し、生成系アセットをAsepriteで修正しました。GitHub Flowと週次開発計画も活用しました。"
        ],
        "insights": [
          [
            "戦闘デザイン",
            "攻撃を当てる瞬間だけでなく、敵の動きを読み、パリィのタイミングを選ぶ過程にも楽しさを持たせることを狙いました。"
          ],
          [
            "空間と物語",
            "敵、ギミック、難易度、カットシーンの流れを一体として考え、レベル自体が物語を支えるようにしました。"
          ],
          [
            "成果",
            "2025年12月2日、韓国航空大学の第4回テトリス・ゲームトンでTeam Makersとして最優秀賞を受賞しました。チームの成果と個人の担当範囲を区別して記載しています。"
          ]
        ]
      }
    },
    "links": [],
    "start": "2025-06",
    "subtitle": {
      "ko": "그리스·로마 신화 기반 2D 메트로배니아, 6인 팀 / 기획·연출·레벨디자인 총괄",
      "en": "2D Metroidvania based on Greco-Roman myth, 6-person team / Lead Designer",
      "ja": "ギリシャ・ローマ神話の2Dメトロイドヴァニア、6人チーム / 企画・演出・レベルデザイン統括"
    },
    "gallery": []
  },
  {
    "id": "ai",
    "number": "04",
    "category": "research",
    "art": "ai",
    "title": "Open-Ended AI Art",
    "tags": [
      "JavaScript",
      "Python",
      "Cellular Automata",
      "EEG",
      "Generative Art"
    ],
    "period": {
      "ko": "2026.04 — 2026.12",
      "en": "2026.04 — 2026.12",
      "ja": "2026.04 — 2026.12"
    },
    "status": {
      "ko": "캡스톤 / CDC 은상",
      "en": "Capstone / CDC Silver Prize",
      "ja": "卒業研究 / CDC銀賞"
    },
    "content": {
      "ko": {
        "short": "여러 관객의 뇌파 동기화에 따라 함께 변하는 꿈 영상을 만들었고, 캡스톤디자인 경진대회 은상을 받았습니다.",
        "lead": "‘인간과 AI가 함께 꾸는 꿈’은 아피찻퐁 위라세타쿤 감독의 예술 프로젝트와 연계한 한국항공대학교 캡스톤디자인 프로젝트입니다. 뇌파 아트에 ‘동기화(synchrony)’ 개념을 도입해, 한 사람의 신호가 아니라 여러 관객의 신호를 종합해 그림의 변화에 집단성을 부여했습니다. 시각화를 담당해 셀룰러 오토마타 기반 알고리즘으로 꿈 영상의 시각적 변화를 표현했고, 이 작업으로 IAAI 캡스톤디자인 경진대회(CDC) 은상을 받았습니다.",
        "role": "시각화 담당. 뇌파 동기화 기반 시각화의 기획과 구현, 셀룰러 오토마타 기반 꿈 영상 렌더링을 맡았고, 4개 팀 간 버전 관리와 코드 호환성을 조율했습니다. 논문에는 공동저자로 참여했습니다.",
        "tasks": [
          "여러 EEG 신호의 단순 진폭 비교를 넘어, 신호 간 동기화 특성을 시각 패턴의 입력으로 사용하는 접근을 검토했습니다.",
          "동기화 분석 개념과 시각 변화 규칙을 JavaScript로 구현하고 UI 및 시간 흐름에 따른 변화 표현을 구성했습니다.",
          "‘Design of Open-Ended Biosignal Synchrony Art’ 논문 작성에 공동저자로 참여해 IICCC 2026 등록 자료에 반영했습니다.",
          "꿈 재현 파트에서는 스토리보드와 장면 이미지에 대해 Cellular Automata / 노이즈 기반의 변형과 시간 흐름을 설계했습니다.",
          "4개 팀이 함께 쓰는 코드의 버전 관리와 호환성을 조율해 결과물이 하나로 합쳐지도록 했습니다.",
          "Unity 프로토타입에서 Python 렌더링 실험으로 확장하며 장면 / 오브젝트 변화, 음악/시간 기반 제어를 다뤘습니다."
        ],
        "insights": [
          [
            "연구 질문",
            "하나의 뇌파 신호의 세기만 시각화하는 대신, 여러 신호 사이의 동시성 / 집단적 변화를 시각예술의 생성 규칙으로 활용할 수 있을까를 고민했습니다."
          ],
          [
            "표현 방법",
            "생체신호 기반 생성 아트 실험과 꿈 애니메이션 작업은 연관되지만 역할이 구분된 작업입니다. 꿈 애니메이션에서는 정적 이미지를 연속적으로 변화시키는 규칙 기반 렌더링을 다뤘습니다."
          ],
          [
            "연구 결과 표기",
            "IICCC 2026 학술대회 논문에 공동저자로 참여했고, 2026년 11월 IAAI 캡스톤디자인 경진대회(CDC)에서 은상을 받았습니다."
          ]
        ]
      },
      "en": {
        "short": "Dream visuals that change with several viewers' EEG synchrony. Silver Prize at the IAAI Capstone Design Contest.",
        "lead": "Human–AI Shared Dreaming is a Korea Aerospace University capstone project connected to Apichatpong Weerasethakul's art project. It introduces ‘synchrony’ to EEG-based art: instead of one person's signal, several viewers' signals are combined so the image changes collectively. As visualization lead I expressed the dream imagery's change with cellular-automata algorithms. The project won the Silver Prize at the IAAI Capstone Design Contest (CDC).",
        "role": "Visualization lead: planned and built the EEG-synchrony visuals and the cellular-automata dream rendering, and coordinated version control and code compatibility across four teams. Co-author of the resulting paper.",
        "tasks": [
          "Explored synchrony across multiple EEG signals as an input to generative visuals, beyond simply mapping individual signal strength.",
          "Implemented visual transformation rules and a time-based interface in JavaScript.",
          "Co-authored material for “Design of Open-Ended Biosignal Synchrony Art,” registered for IICCC 2026.",
          "Worked on the dream-reconstruction stage, using cellular automata and noise-based rules to transform scene and storyboard images over time.",
          "Coordinated version control and code compatibility across four teams so their work merged into one piece.",
          "Extended early Unity experiments into Python-based rendering involving evolving objects, scene transitions and music/time controls."
        ],
        "insights": [
          [
            "Research question",
            "Could the timing and collective behavior of multiple EEG signals act as a generative rule rather than merely visualizing individual signal amplitude?"
          ],
          [
            "Visual method",
            "Biosignal-driven art and dream animation are related, but distinct, tasks. The dream animation work focused on continuously evolving static imagery through rule-based rendering."
          ],
          [
            "Publication record",
            "Co-author of the IICCC 2026 paper; the project won the Silver Prize at the IAAI Capstone Design Contest in November 2026."
          ]
        ]
      },
      "ja": {
        "short": "複数の観客の脳波の同期によって変化する夢の映像です。IAAIキャップストーンデザインコンテストで銀賞を受賞しました。",
        "lead": "「人間とAIが共に見る夢」は、アピチャッポン・ウィーラセータクン監督のアートプロジェクトと連携した韓国航空大学のキャップストーンデザインです。脳波アートに「同期（synchrony）」の概念を取り入れ、複数の観客の信号を合わせて絵の変化に集団性を持たせました。可視化担当として、セル・オートマトンのアルゴリズムで夢の映像の変化を表現し、IAAIキャップストーンデザインコンテスト（CDC）で銀賞を受賞しました。",
        "role": "可視化担当。脳波同期の可視化とセル・オートマトンによる夢の映像の描画を担当し、4チーム間のバージョン管理とコード互換性を調整しました。論文には共著者として参加しました。",
        "tasks": [
          "個々のEEG信号の強度だけでなく、複数信号の同期を生成表現の入力にする方法を検討しました。",
          "JavaScriptで時間変化とビジュアル生成の規則を実装し、UIも構成しました。",
          "「Design of Open-Ended Biosignal Synchrony Art」の執筆に共著者として参加し、IICCC 2026の登録資料に反映しました。",
          "関連する夢再現パートでは、セル・オートマトンとノイズを用いてストーリーボード画像を時間とともに変化させました。",
          "4チームが共有するコードのバージョン管理と互換性を調整し、成果を一つにまとめました。",
          "Unityでの初期試作からPython描画へと展開し、オブジェクトの変化、場面切替、音楽と時間による制御を扱いました。"
        ],
        "insights": [
          [
            "研究課題",
            "一人の脳波の振幅を表示するだけでなく、複数人の信号の同時性や集合的変化を生成規則として扱えないかと考えました。"
          ],
          [
            "表現方法",
            "生体信号を用いた作品と夢アニメーションは関連していますが、別の担当作業です。夢の再現では静止画を連続的に変化させる規則ベースの描画に取り組みました。"
          ],
          [
            "論文実績",
            "IICCC 2026の論文に共著者として参加し、2026年11月にIAAIキャップストーンデザインコンテスト（CDC）で銀賞を受賞しました。"
          ]
        ]
      }
    },
    "links": [
      {
        "type": "source",
        "url": "https://github.com/wisetg/Openended_AI_Art"
      },
      {
        "type": "paper",
        "url": "https://github.com/wisetg/Openended_AI_Art/tree/main/Paper"
      }
    ],
    "start": "2026-04",
    "subtitle": {
      "ko": "인간과 AI가 함께 꾸는 꿈 / 캡스톤디자인, 아피찻퐁 위라세타쿤 감독의 예술 프로젝트 / 시각화 담당",
      "en": "Human–AI Shared Dreaming / Capstone, Apichatpong Weerasethakul's art project / Visualization lead",
      "ja": "人間とAIが共に見る夢 / キャップストーン、アピチャッポン・ウィーラセータクン監督のアートプロジェクト / 可視化担当"
    }
  },
  {
    "id": "cloud",
    "number": "05",
    "category": "software",
    "art": "cloud",
    "title": "Paved Clouds",
    "tags": [
      "FastAPI",
      "MySQL",
      "React",
      "AWS",
      "S3",
      "Terraform",
      "Docker"
    ],
    "period": {
      "ko": "2026.10",
      "en": "2026.10",
      "ja": "2026.10"
    },
    "status": {
      "ko": "해커톤 참가",
      "en": "Hackathon project",
      "ja": "ハッカソン参加"
    },
    "content": {
      "ko": {
        "short": "클라우드를 모르는 예비 창업자도 배포 계획을 이해하고 승인할 수 있도록 설계한 서비스입니다.",
        "lead": "SoftBank 클라우드 해커톤에서 5인 팀으로 진행한 프로젝트입니다. 클라우드 설정에 익숙하지 않은 예비 창업자가 앱의 정보 / 예산 / 사용 규모를 입력하고, 배포 계획을 확인한 뒤 승인하는 관리형 배포 흐름을 목표로 했습니다. 단순한 인프라 자동화가 아니라, 사용자가 이해하고 판단할 수 있는 배포 절차를 만드는 데 집중했습니다.",
        "role": "‘클라우드를 모르는 예비 창업자’를 핵심 페르소나로 정의하고, 승인 기반 4단계 흐름과 실패 시 롤백 정책을 설계했습니다. 백엔드 담당으로 FastAPI / MySQL 기반의 API와 DB 구조, worker / S3 연동 흐름을 구현했습니다.",
        "tasks": [
          "‘클라우드와 IAM/DNS 설정이 낯선 예비 창업자’를 핵심 페르소나로 정의하고, 앱 등록→분석→계획 확인→승인의 승인 기반 4단계 흐름을 설계했습니다.",
          "배포가 실패했을 때 이전 상태로 되돌리는 롤백 정책을 설계했습니다.",
          "FastAPI와 MySQL 기반으로 프로젝트 정보, 사용 규모 / 예산, 배포 계획, 작업 상태 등을 다루는 API / 데이터 모델을 구현했습니다.",
          "AWS 연결 정보를 관리하는 worker 연계 및 소스 / 배포계획 파일을 S3에 보관하고 worker가 내려받는 흐름을 개발했습니다.",
          "팀 내 React 프론트엔드, 백엔드, Terraform 기반 인프라 작업을 연결하며 문서화와 인터페이스 협업을 진행했습니다.",
          "민감정보를 가린 근거 검토와 실제 구현/목업의 구분을 고려했고, 도메인 구매부터의 완전 자동화는 달성한 기능으로 주장하지 않았습니다."
        ],
        "insights": [
          [
            "문제 정의",
            "배포 경험이 적은 사용자에게 클라우드 계정 / 키 / DNS 설정을 직접 요구하는 과정이 진입장벽이라고 판단했습니다. 사용자가 필요한 정보만 입력하고 배포 계획을 이해할 수 있도록 흐름을 구성했습니다."
          ],
          [
            "백엔드의 역할",
            "앱 정보뿐 아니라 분석 결과, 예상 비용, 사용자 승인 여부와 worker의 배포 상태까지 연결해 기록할 수 있는 구조를 중요하게 생각했습니다."
          ],
          [
            "구현 범위",
            "해커톤에서 관리형 배포 서비스의 기반과 연동 흐름을 개발했습니다. 도메인 자동 구매나 클라우드 전체 배포를 완성한 것으로 표현하지 않았습니다."
          ]
        ]
      },
      "en": {
        "short": "A managed-deployment concept for founders unfamiliar with cloud infrastructure.",
        "lead": "A five-person team project for the SoftBank Cloud Hackathon. We set out to make app deployment more approachable for early-stage founders who are not familiar with IAM, DNS or cloud settings. The intended flow lets a user submit app information, expected usage and budget, review a deployment plan and approve the next step. The focus is a comprehensible deployment experience, not just infrastructure automation.",
        "role": "Defined the core persona (founders unfamiliar with cloud) and designed an approval-based four-step flow with a rollback policy. As backend developer I built the FastAPI/MySQL APIs and data model plus the worker/S3 integration.",
        "tasks": [
          "Defined cloud-inexperienced founders as the core persona and designed an approval-based four-step flow: register, analyze, review the plan, approve.",
          "Designed the rollback policy for returning to the previous state when a deployment fails.",
          "Built FastAPI endpoints and MySQL models for project information, traffic assumptions, budgets, deployment plans and task states.",
          "Implemented parts of the worker integration and S3 flow for uploading source and deployment-plan files to be retrieved for processing.",
          "Coordinated with React frontend and Terraform infrastructure contributors on contracts, documentation and implementation scope.",
          "Considered how to mask sensitive information and distinguish mock screens from verified deployment capabilities; full domain-purchase automation was not claimed as complete."
        ],
        "insights": [
          [
            "Problem",
            "Requiring novice founders to configure cloud accounts, credentials and DNS is a major barrier. The product aims to let users enter what they know and review a comprehensible plan."
          ],
          [
            "Backend challenge",
            "The state model needs to connect app registration, generated plans, estimated costs, approvals and asynchronous worker progress—not merely store a form."
          ],
          [
            "Scope",
            "This hackathon project produced the foundation and integration flows for a managed deployment service. It does not claim that every real deployment or domain purchase is fully automated."
          ]
        ]
      },
      "ja": {
        "short": "クラウドに詳しくない起業準備者でも配備計画を理解し、承認できるように設計したサービスです。",
        "lead": "SoftBankクラウド・ハッカソンでの5人チームによる制作です。IAMやDNSなどの設定に不慣れな起業準備者が、アプリ情報、利用規模、予算を入力し、配備計画を確認・承認できる仕組みを目指しました。インフラ自動化だけでなく、利用者が内容を理解して判断できる体験を重視しました。",
        "role": "「クラウドに詳しくない起業準備者」を主要ペルソナとして定義し、承認ベースの4段階フローと失敗時のロールバック方針を設計しました。バックエンド担当としてFastAPI・MySQLのAPIとDB構造、worker/S3連携を実装しました。",
        "tasks": [
          "クラウド設定に不慣れな起業準備者を主要ペルソナとして定義し、登録→分析→計画確認→承認という承認ベースの4段階フローを設計しました。",
          "配備に失敗した際に以前の状態へ戻すロールバック方針を設計しました。",
          "FastAPIとMySQLで、アプリ情報、利用規模、予算、配備計画、処理状態を扱うAPIとデータモデルを実装しました。",
          "ソースと配備計画ファイルをS3へ保存し、workerが取得する連携処理に参加しました。",
          "Reactフロントエンド、バックエンド、Terraformを利用するインフラ担当者との仕様調整・文書化を行いました。",
          "機密情報のマスキングとモック画面・実装機能の区別に留意し、ドメイン購入の完全自動化を完成したものとして扱っていません。"
        ],
        "insights": [
          [
            "課題",
            "クラウドアカウント、認証情報、DNSの設定を初心者に直接求めることが導入障壁です。必要な情報を入力し、理解できる計画を確認する流れを目指しました。"
          ],
          [
            "バックエンドの役割",
            "登録情報だけでなく、分析結果、費用見積り、承認、非同期workerの進捗をつなぐ状態管理が重要でした。"
          ],
          [
            "実装範囲",
            "管理型配備サービスの基盤と連携フローを開発したハッカソン作品です。実クラウドへの全配備やドメイン購入の完全自動化が実現したとは記載していません。"
          ]
        ]
      }
    },
    "links": [
      {
        "type": "repo",
        "url": "https://github.com/JinnyLyn/SoftBank-Hackathon"
      }
    ],
    "start": "2026-10",
    "subtitle": {
      "ko": "소프트뱅크 클라우드 해커톤, 5인 팀 / 백엔드·배포 정책 설계",
      "en": "SoftBank Cloud Hackathon, 5-person team / Backend & deployment policy design",
      "ja": "ソフトバンク・クラウドハッカソン、5人チーム / バックエンド・配備ポリシー設計"
    },
    "gallery": [
      {
        "src": "assets/projects/paved-clouds.jpg",
        "alt": {
          "ko": "앱 제출 화면을 프론트엔드 소스로 재현한 미리보기",
          "en": "The app submission screen, rebuilt from the frontend source",
          "ja": "フロントエンドのソースから再現したアプリ登録画面"
        }
      }
    ]
  },
  {
    "id": "fantasy",
    "number": "06",
    "category": "software",
    "art": "fantasy",
    "title": "FantasyDraft",
    "tags": [
      "React",
      "Vite",
      "Java 21",
      "Spring Boot",
      "PostgreSQL",
      "AWS"
    ],
    "period": {
      "ko": "2026.09",
      "en": "2026.09",
      "ja": "2026.09"
    },
    "status": {
      "ko": "개발 완료 / 웹 소개",
      "en": "Completed / Web showcase",
      "ja": "制作完了 / Web紹介"
    },
    "gallery": [
      {
        "src": "https://raw.githubusercontent.com/wisetg/FantasyDraft/main/docs/assets/screenshot-player.png",
        "alt": {
          "ko": "FantasyDraft 화면",
          "en": "FantasyDraft screen",
          "ja": "FantasyDraftの画面"
        }
      },
      {
        "src": "https://raw.githubusercontent.com/wisetg/FantasyDraft/main/docs/assets/screenshot-trade-1.png",
        "alt": {
          "ko": "FantasyDraft 화면",
          "en": "FantasyDraft screen",
          "ja": "FantasyDraftの画面"
        }
      },
      {
        "src": "https://raw.githubusercontent.com/wisetg/FantasyDraft/main/docs/assets/screenshot-trade-2.png",
        "alt": {
          "ko": "FantasyDraft 화면",
          "en": "FantasyDraft screen",
          "ja": "FantasyDraftの画面"
        }
      }
    ],
    "content": {
      "ko": {
        "short": "실제 Sleeper 리그 설정을 반영해 NFL 선수와 트레이드 가치를 비교하는 웹앱입니다.",
        "lead": "판타지 풋볼에서는 같은 선수도 리그의 점수 규칙에 따라 가치가 달라집니다. FantasyDraft는 NFL 기록과 실제 Sleeper 리그의 로스터 / 스코어링 규칙을 결합해 선수의 기여와 트레이드 가치를 비교하는 개인 개발 웹 서비스입니다. 단순 선수 순위표가 아니라 사용자의 리그 조건에서 무엇이 합리적인 선택인지 확인하도록 설계했습니다.",
        "role": "개인 프로젝트로 기획 / 프론트엔드 / 백엔드 / 데이터 모델 / AWS 배포 실습까지 수행했습니다. 서비스의 전체 구조와 데이터 연동을 직접 담당했습니다.",
        "tasks": [
          "React / Vite 클라이언트에 선수 검색, 포지션 / 팀 정보, 시즌 / 주간 기록, 판타지 점수와 선수별 가치 조회 화면을 구현했습니다.",
          "Sleeper API로 사용자명과 시즌에 따른 리그, 로스터, 리그별 스코어링 규칙을 불러오고 분석에 반영했습니다.",
          "Passing / Rushing / Receiving 등 51개 점수 항목을 계산 로직에 대응시켜 리그 조건에 맞춘 점수를 산출했습니다.",
          "두 팀의 교환 선수에 대해 Trade Value, 가치 차이, Fairness, 평균 / 최근 기록, Replacement Value와 VOR, Trend 등을 비교하도록 구성했습니다.",
          "Spring Boot(Java 21), Spring Data JPA, PostgreSQL 기반 API와 DB를 구축하고, EC2 / RDS / Nginx / Lambda / CloudWatch 연동 및 데이터 이전을 경험했습니다."
        ],
        "insights": [
          [
            "문제 정의",
            "고정된 선수 순위만으로는 리그별 규칙과 로스터의 차이를 설명하기 어려웠습니다. 그래서 실제 리그 설정을 불러오고, 분석 기준을 사용자의 환경에 맞추는 데 집중했습니다."
          ],
          [
            "시스템 구조",
            "React/Vite → Nginx → Spring Boot REST API → PostgreSQL 구조를 구성했습니다. Sleeper API와 nflverse의 데이터를 각각 연동해 동기화하도록 개발했습니다."
          ],
          [
            "운영 환경 경험",
            "로컬 PostgreSQL을 RDS로 이전하고, Linux 서버 실행 / Nginx 정적 파일 권한 / 환경변수 관리를 다뤘습니다. AWS 자원은 배포 실습 후 비용 관리를 위해 정리했습니다. 공개 링크는 현재 프로젝트 소개용 정적 웹페이지입니다."
          ]
        ]
      },
      "en": {
        "short": "NFL player and trade analytics tailored to an actual Sleeper fantasy league.",
        "lead": "A player’s fantasy value changes with each league’s scoring settings. FantasyDraft combines NFL statistics with the roster and scoring rules of an actual Sleeper league, helping users compare player contributions and trade value in their own context. It goes beyond a generic player ranking by making the league itself part of the analysis.",
        "role": "Solo project: product planning, React frontend, Java backend, data modeling and AWS deployment exercises. I designed and built the overall data flow.",
        "tasks": [
          "Built React/Vite interfaces for player lookup, team and position information, season and weekly statistics, fantasy points and player value.",
          "Integrated the Sleeper API to retrieve leagues, rosters and scoring settings from a username and season.",
          "Mapped 51 scoring categories, including passing, rushing and receiving, to calculations specific to the selected league.",
          "Implemented trade comparisons covering player Trade Value, value gap, Fairness, season and recent averages, Replacement Value, VOR and trends.",
          "Built Spring Boot (Java 21), JPA and PostgreSQL APIs and practiced EC2/RDS deployment, Nginx configuration, Lambda integration and CloudWatch logging."
        ],
        "insights": [
          [
            "Problem",
            "Static player rankings cannot fully account for scoring settings or team rosters. The objective was to adapt analysis to a user’s actual league."
          ],
          [
            "Architecture",
            "React/Vite → Nginx → Spring Boot REST API → PostgreSQL, with separate Sleeper and nflverse data ingestion flows."
          ],
          [
            "Deployment experience",
            "Migrated local PostgreSQL data to RDS and addressed Linux service configuration, Nginx file permissions and environment variable management. AWS resources were later cleaned up to limit costs. The public link is a static project showcase."
          ]
        ]
      },
      "ja": {
        "short": "実際のSleeperリーグの設定に合わせて、NFL選手とトレードの価値を比較するWebアプリです。",
        "lead": "ファンタジーフットボールでは、同じ選手でもリーグごとの得点ルールによって価値が変わります。FantasyDraftはNFLの記録と、実際のSleeperリーグのロスター・得点設定を組み合わせて選手の貢献度とトレード価値を比較する個人制作のWebサービスです。単なるランキングではなく、各ユーザーのリーグ条件に合う判断材料を提供します。",
        "role": "個人開発。企画、Reactフロントエンド、Javaバックエンド、データ設計、AWSでの配備実習まで担当しました。",
        "tasks": [
          "React/Viteで選手検索、所属・ポジション、シーズン・週別成績、ファンタジー得点、選手価値の画面を実装しました。",
          "Sleeper APIからユーザー名とシーズンに応じたリーグ・ロスター・得点設定を取得しました。",
          "パス、ラン、レシーブなど51項目の得点ルールを計算に対応させ、リーグごとの得点を算出しました。",
          "選手のTrade Value、価値差、Fairness、平均成績、Replacement Value、VOR、トレンドなどを比較できるようにしました。",
          "Spring Boot（Java 21）、JPA、PostgreSQLでAPIを構築し、EC2・RDS・Nginx・Lambda・CloudWatchを用いた配備を経験しました。"
        ],
        "insights": [
          [
            "課題",
            "固定ランキングだけでは各リーグのルールやロスターを表現できません。実際のリーグ環境を読み込み、分析条件を合わせることを目指しました。"
          ],
          [
            "構成",
            "React/Vite → Nginx → Spring Boot REST API → PostgreSQL。Sleeper APIとnflverseのデータを別々の流れで取り込みます。"
          ],
          [
            "配備経験",
            "ローカルDBのRDS移行、Linuxサービス設定、Nginxの権限、環境変数管理に取り組みました。AWSリソースは費用管理のため実習後に整理しました。公開リンクは静的な紹介ページです。"
          ]
        ]
      }
    },
    "links": [
      {
        "type": "demo",
        "url": "https://wisetg.github.io/FantasyDraft/"
      },
      {
        "type": "source",
        "url": "https://github.com/wisetg/FantasyDraft"
      }
    ],
    "start": "2026-09",
    "subtitle": {
      "ko": "NFL 판타지 풋볼 분석 웹 서비스 / 개인 프로젝트, 기획·풀스택 개발",
      "en": "NFL fantasy football analytics web app / Solo, planning & full-stack",
      "ja": "NFLファンタジーフットボール分析Webサービス / 個人制作、企画・フルスタック開発"
    }
  }
];
