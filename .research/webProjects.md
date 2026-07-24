# 노아이디어피자(NIP) 기존 웹 프로젝트 조사 보고서 (가맹 랜딩 제작용 참조 컨텍스트)

## ⚠️ 최상위 주의사항 (상위 에이전트 필독)

`nip_landing`과 `nip_supply_lp`는 **둘 다 "가맹이 아님"을 전면에 내세운 물류/전용상품 공급(B2B) 랜딩**이다. 특히 `nip_landing`은 실제 배포 도메인 `noideapizza.org`(출처: `C:\Users\dkfjh\devnew\projects\nip_landing\public\CNAME`)에서 아래 고지문을 2곳에 게재해 왔다:

> "본 페이지는 가맹점 모집 페이지가 아닙니다. 파트너 매장은 노아이디어피자 지점이 아니며, 기존 브랜드명·로고·간판을 사용하지 않고 독립 상호로 운영합니다. 제공되는 상품과 레시피는 파트너 매장에 맞게 선택적으로 도입할 수 있습니다."
> (출처: `C:\Users\dkfjh\devnew\projects\nip_landing\src\App.tsx` 40-41행, `00_노아이디어서플라이_프로젝트_헌법.md` 6절)

또한 공급 헌법의 금지어 목록에 "노아이디어피자 창업 / 노아이디어피자 가맹 / 지점 모집 / 브랜드 그대로 오픈" 등이 명시돼 있다(출처: `C:\Users\dkfjh\devnew\projects\nip_landing\00_노아이디어서플라이_프로젝트_헌법.md` 3절). **가맹 모집 랜딩은 이 공급 랜딩들과 정반대 포지션**이므로, 카피는 재사용하면 안 되고(메시지 충돌), 재사용 가치는 ① 브랜드 스토리/증거 자산 ② 디자인 토큰 ③ 이미지/영상 애셋 ④ 폼/추적 인프라에 있다. 두 페이지가 공존할 경우 메시지 충돌(공급 페이지: "가맹 모집 아님" vs 신규 페이지: "가맹 모집") 리스크가 있음을 상위에서 판단해야 한다.

또한 미검증 수치 사용 금지 규칙이 문서로 존재한다: "미검증 수치(하루 500판, 재방문율 90%) 노출 금지" (출처: `20260612_노아이디어_스토리텔링_무기고.md` 6절 가드레일, `01_노아이디어피자_브랜드정리\02_브랜드_증거자산.md` 5절).

---

## 1. nip_landing (`C:\Users\dkfjh\devnew\projects\nip_landing`)

### 1.1 용도
- package name: `noidea-supply-landing` (출처: `package.json`). B2B 전용상품(도우·소스·토핑) 도입 상담 랜딩. 가맹 모집 아님.
- `<title>노아이디어피자 | 피자 상품 모듈 도입 상담</title>`, meta description: "노아이디어피자에서 검증된 피자 상품 모듈을 내 브랜드 메뉴로 도입하는 B2B 상담 랜딩" (출처: `index.html`)
- GA4 추적 ID: `G-T6ZQLZPT36` (출처: `index.html`), 이벤트: `cta_click`(placement별), `generate_lead` (출처: `src/App.tsx`)
- 배포: GitHub Pages 추정, 도메인 `noideapizza.org` (출처: `public/CNAME`)

### 1.2 기술스택
Vite + React + TypeScript + Tailwind v4(`@tailwindcss/vite`) + GSAP(ScrollTrigger) + lucide-react + motion. 단일 `App.tsx`(562행) + `ContactForm.tsx` 구조, 스타일은 `src/index.css` 커스텀 CSS 클래스 방식(Tailwind 유틸 거의 안 씀). (출처: `package.json`, `src/App.tsx`, `src/index.css`)

### 1.3 섹션 구조 (App.tsx 순서 그대로)
NAV → HERO(좌 텍스트/우 실사) → PERSONA(새벽 검색 다크 밴드, GSAP) → PROOF(유튜브 2건+인스타 6그리드+팩트칩) → NOTICE(비가맹 고지) → STATEMENTS(스크롤 선언문 4개) → RECEIPTS(0원 영수증 비교) → BAND(풀블리드 매장사진) → SOLUTION(고민→해결 3카드) → DECL(코발트 풀배경 선언) → MENU(8종 그리드) → VISION(대상별 2카드) → PROOF2(NO IDEA PIZZA 워드마크+폴리쉬 도우) → FOUNDER LETTER(창업자 편지) → HOW IT WORKS(4스텝+약속 체크리스트) → FAQ(4개 아코디언) → CONTACT(Web3Forms 폼) → FOOTER → 모바일 스티키 CTA 바. (출처: `src/App.tsx`)

### 1.4 주요 카피 원문 (출처: `C:\Users\dkfjh\devnew\projects\nip_landing\src\App.tsx`)
- 히어로 H1: "간판은 그대로, / 피자 경쟁력만 / 노아이디어처럼."
- 히어로 서브: "직영점에서 검증한 도우·소스·토핑을 내 가게 메뉴로. 가맹 없이 — 내 상호, 내 가격 그대로."
- 선언: "묶어두는 게 아니라, 계속 선택받는 게 저희 일입니다."
- 스테이트먼트: "손님은 한 입에 압니다." / "주인 없는 원팩인지, 레시피 주인이 있는 진짜인지." / "혼자 창업, 하지만 같이 가는 길."
- 워드마크 카피: ""오늘 뭐 먹지?"에서 출발한 브랜드 — 이름은 엉뚱해도, 피자는 꽤 치밀합니다."
- 폴리쉬 도우: "24~48시간 저온 숙성으로 겉은 바삭, 속은 쫄깃 — 빵끝까지 먹게 되는 크러스트. … **이 도우엔 레시피의 주인이 있습니다.**"
- 창업자 편지 마지막: "대표님의 새벽은 — 저희가 미리 끓여뒀습니다." / 서명 "— 노아이디어피자 드림"
- 팩트칩: "직영 3곳 — 이수본점 · 신사점 · 목동점" / "24–48H 폴리쉬 도우 저온 숙성" / "100% 내 상호 · 내 가격 운영"
- 영수증 비교 수치(일반 프랜차이즈 예시): "가맹비 1,000만 원 / 로열티 매월 100만 원 / 인테리어 (본사 기준) 8,000만 원 / 시작 전 부담 9,000만 원~" ← 단서 문구: "* 좌측은 업계에서 흔히 보는 수준의 예시이며, 브랜드·업종마다 다릅니다." (⚠️ 가맹 랜딩에서 이 프레임은 자기부정이 되므로 재사용 불가, 수치는 예시임에 유의)
- 푸터 원문: "(주)노아이디어컴퍼니 · 대표 박재형 · 사업자등록번호 361-86-03473" / "본점 — 서울특별시 영등포구 국제금융로6길 33, 919호 씨123(여의도동, 맨하탄빌딩)" / "이수 직영점 — 서울 동작구 동작대로33가길 5, 1층 102호 · 070-8121-5880" / 이메일 "noideacompany2024@gmail.com" (참고: `nip_supply_lp\README.md`에는 "박재영 대표"로 표기 — 표기 불일치 존재, 확인 필요)
- 유튜브 증거(제3자): "America Pizza in Korea! 동작맛집 노아이디어피자"(딜라이트, e9Wy2Nvtrhk) / "3분에 한판씩 팔리는 피자?"(푸키키 fookikie, XRrv3VKr3_g)
- 인스타: `https://www.instagram.com/noideapizza/`, `https://www.instagram.com/noideapizza_mokdong/`
- 네이버 지도(이수점): `https://map.naver.com/p/entry/place/1071004649?...`

### 1.5 디자인 토큰 (출처: `src/index.css`)
```css
--ink:#15171C; --cobalt:#0047AB; --red:#E83517;
--paper:#F7F4EC; --cream:#FBF9F4; --white:#fff; --yellow:#FFC400;
--maxw:1180px;
```
- 폰트: **Paperozi(Paperlogy)** 300~800, CDN `https://cdn.jsdelivr.net/gh/projectnoonnu/2408-3@1.0/Paperlogy-*.woff2` + IBM Plex Mono(구글폰트, index.html)
- 모션 패턴: `.reveal`/`.stagger`(IntersectionObserver 기반 fade-up), `.hl` 형광펜 스윕(옐로우 `rgba(255,196,0,.9)` 배경 sweep), GSAP `back.out(1.7)` 칩 등장, 풀블리드 밴드 이미지 scale 1.06→1
- 버튼: 케첩레드 pill(50px radius) 프라이머리 / 흰 고스트
- 상위 디자인 가이드(참조 문서): 컨셉 "American Retro Calm Editorial", Canvas `#EBEEE8`(Retro Cream), Ink `#231815`(Deep Charcoal), CTA `#E83517`(Ketchup Red), Brand Blue `#0047AB`(Cobalt), Brand Yellow `#F4BF1E`(Cheddar Yellow), Hairline `#D3CDC3`, Display 폰트 Montserrat/Pretendard Bold, 대형 헤드라인 음수 자간 -2.0px, "Ketchup Red 버튼은 한 뷰포트 안에 오직 단 하나만" (출처: `C:\Users\dkfjh\devnew\projects\20260525_brand-supply-business-pdca\docs\05-brands\02-no-idea-pizza\design-guide.md`) — 단, 실제 구현 코드는 크림 대신 `#F7F4EC`/`#FFC400`으로 미세 조정됨(빌드결정서 2026-06-09 개정으로 크림 90% 원칙 효력 상실 이력 있음, 출처: `20260607_랜딩_빌드결정서.md` 9절)

### 1.6 브랜드 원자료 문서 (가맹 랜딩에서 가장 재사용 가치 높음)
`C:\Users\dkfjh\devnew\projects\nip_landing\01_노아이디어피자_브랜드정리\` 폴더:
- `01_브랜드_개요.md`: 한 줄 정의 "…국내 핸드메이드 코리안 피자 브랜드", 핵심 문장 원문 "**모두가 뉴욕을 흉내 낼 때, 우리는 한국을 담았습니다.**", 브랜드 태도 "**No Idea? That's the Idea.**", 키워드(Hip / American Retro / Korean Pizza / Handmade / Witty / Anti-authority / Cobalt Blue), 히스토리 "2023년 서울 동작구 이수역 인근의 작은 매장에서 출발", 철학 "좋은 재료로 맛있는 피자를 제공하자", 선언문 "이 이름은 자조가 아니라 선언이다."
- `02_브랜드_증거자산.md`: 확장 흐름 "이수에서 시작해 목동, 신사, 노원 등으로 확장", "목동점 하루 500판 이상 판매, 재방문율 90%라는 표현이 있다" + **"사실 확인 전 '재방문율 90%', '하루 500판'을 확정 수치처럼 노출하는 표현"은 금지 목록**
- `03_메뉴와_상품모듈.md`: 폴리쉬 도우 표 원문 — 발효 방식 "액체 사전발효종" / 수화율 "100%" / 발효 시간 "24~48시간 저온 숙성" / 식감 "겉은 바삭, 속은 쫄깃하고 촉촉함" / 풍미 "견과류의 고소함, 크리미하고 부드러운 뉘앙스"
- `07_네이버플레이스_메뉴_요약.md` + `naverpalce_menu.json`: 실메뉴 데이터. 카테고리(반반피자/P·R·L 사이즈/사이드 6/디핑소스 6), 꽈리불고기 라벨 원문 "사장님 마음속 1등", 주문수 상위 "반반피자 L: 124, 갈릭 소스: 63, 반반피자 R: 39", 페퍼로니 설명 "맥주와 너무 잘 어울리는 피자". 단 "주문 수의 기간과 출처 기준을 확인하기 전까지 외부 랜딩에서 확정 수치처럼 쓰지 않는다."
- `04_B2B_전환_관점.md`, `06_폴리쉬도우_레퍼런스.md`, `README.md`(존재 확인, 상세 미인용 — 공급 관점 문서)
- `20260612_노아이디어_스토리텔링_무기고.md`: 서사 자산 5종(S1 이름의 서사, S2 창업 서사, S3 장인 서사, S4 확장 서사, S5 B2B 전환 서사), 페르소나 원문 "권리금 생각하면 잠이 안 오는 걸 알면서도, 새벽에 유튜브로 '장사 잘되는 법'을 검색하는 — 오픈 1~3년차 동네 외식 매장 사장님 (30~50대)", 사실관계 가드레일 "**현재 베이스는 제조사(HACCP 전용 라인) 생산.** 개발기(직접 제작·검증)와 현재(전용 라인 생산)를 구분" — 가맹 랜딩에서도 이 사실관계는 동일하게 적용해야 함
- `20260607_랜딩_빌드결정서.md`: 디자인 3색 체계 확정 기록, "케첩레드 CTA 도입: `--red:#E83517` 토큰", 시식회 오퍼 전환 기록("이벤트 등록형 오퍼가 상담형 대비 전환율 ~10배", "평일 10:00~12:30, 회당 4~6팀(업체당 2명)")
- `노아이디어피자_랜딩페이지_PRD.md`: **빈 파일(0바이트)**
- ⚠️ `nip_supply_lp\README.md`가 참조하는 `노아이디어피자_브랜드_데이터.json`, `노아이디어피자_브랜드_가이드라인.md`, `01. 노아이디어피자_브랜드방향_박재영대표.md`는 **현재 nip_landing에 존재하지 않음** (삭제/이동된 것으로 보임)

### 1.7 폼/인프라 재사용 요소 (출처: `src/ContactForm.tsx`)
- Web3Forms 전송: `https://api.web3forms.com/submit`, ACCESS_KEY `bd1bd820-f4c1-457c-98fc-c59633ec1555` (코드 주석: "공개되어도 안전")
- 폼 필드: 성함*/연락처*/이메일/현재 상태*(매장 운영 중·예비 창업자·기타)/매장(예정) 지역/문의 내용 + 개인정보 동의 체크 + honeypot(botcheck)
- 개인정보 요약 원문: "보유 기간 — 문의 처리 완료 후 1년 보관 뒤 파기 (삭제 요청 시 즉시)", `public/privacy.html` 존재

---

## 2. 참고: 물류공급 관련 — nip_supply_lp (`C:\Users\dkfjh\devnew\projects\nip_supply_lp`)

(지시대로 카피는 깊게 파지 않음. 디자인 토큰/스택/구조 위주)

### 기술스택
- Vite 6 + React 19 + TS 5.8 + Tailwind v4(`@tailwindcss/vite ^4.1.14`). 애니메이션 라이브러리 없음(CSS keyframes만). dev 포트 3000. (출처: `package.json`)

### 디자인 토큰 (출처: `src/index.css`)
```css
--font-sans: "Pretendard"; --font-display: "Anton";
--color-background: hsl(0 0% 100%); --color-surface: hsl(0 0% 98%);
--color-foreground: hsl(0 0% 8%); --color-muted-foreground: hsl(0 0% 45%);
--color-brand-blue: #0055FF; --color-accent-yellow: #FFDD00;
--color-border: hsl(0 0% 90%);
```
- 폰트 CDN: Pretendard(jsdelivr orioncactus v1.3.9) + Anton(구글폰트)
- 유틸: `.animate-fade-rise`(+delay 1~3), `fade-rise` keyframe (24px translateY)
- ⚠️ 브랜드 블루가 `#0055FF`로 nip_landing의 코발트 `#0047AB`와 다름 — 토큰 통일 시 `#0047AB`(디자인 가이드 공식값) 우선 권장

### 컴포넌트 구조
`src/App.tsx`가 9개 섹션 컴포넌트를 순서 조립 (Sabri Suby 17단계 매핑 주석 포함): `Section1Hero` → `Section2FourPains` → `Section3BeforeAfter` → `Section4Authority` → `Section5ResultsNumbers` → `Section6Pilot30` → `Section7Offer` → `Section8PricingRisk` → `Section9CTAForm` (출처: `src/App.tsx`, `src/sections/*.tsx`). 섹션당 1파일 + 상단 주석에 카피 출처(copy_v2.md) 명시하는 패턴은 가맹 랜딩 구조로 재사용하기 좋음. 17단계 공식 원문 노트: `nip_landing\논리방향구조\20260408_Sabri_Suby_세일즈페이지_17단계_공식.md`.

### 애셋
- **이 프로젝트에는 이미지 애셋이 전혀 없음** (public/ 폴더 자체가 없음). README에 "nip_landing 에셋 재활용 (매장 사진·영상)" 미완 항목으로 기록. (출처: `README.md`)
- 카피 문서: `copy_v1.md`(12섹션 초안), `copy_v2.md`(9섹션 확정), `_strategy.md`(가맹→공급 피벗 기록) — 공급 전용이므로 상세 생략. 참고로 README 법적 주의사항에 "이 프로젝트는 가맹사업법을 회피하는 설계가 핵심", "변호사 검토가 아직 완료되지 않음" 명시.

---

## 3. nip_franchise_landing 현재 상태 (`C:\Users\dkfjh\devnew\projects\nip_franchise_landing`)

- **정체**: Vite+React19+Tailwind4+GSAP+motion+lucide 템플릿 위에 만든 1페이지짜리 임시 시안. 다크 테마(slate-950 배경 + amber/orange 그라디언트 액센트) — **기존 NIP 브랜드 아이덴티티(코발트 블루/크림/케첩레드)와 완전히 불일치**. 갈아엎는 게 맞음.
- `index.html`: `<title>nip_franchise_landing</title>`, lang="en", 기본 Vite 세팅 그대로 (출처: `index.html`)
- `src/App.tsx`(188행): 탑배너("🔥 2026년 노아이디어피자 가맹 10호점 한정 특별 창업 혜택 지원 중! (가맹비·교육비 감면)"), 네비("가맹본부 / NO IDEA PIZZA FRANCHISE"), 히어로 H1 "실패 없는 피자 창업, 노아이디어피자와 시작하세요", 지표 카드 4개(Easy/High/Exclusive/1:1 Care), 폼(더미 — `onSubmit={(e)=>e.preventDefault()}`, 전송 로직 없음), 푸터. **브랜드/수익 섹션 앵커(#brand #profit #cost #process)는 있으나 실제 섹션 없음.** ⚠️ "실패 없는", "10호점 한정" 등은 근거 없는 임시 카피 — 검증수치 금지 원칙과 충돌하므로 폐기 대상.
- `src/index.css`: `@import "tailwindcss"` + body에 slate-950 다크 기본값만. `src/App.css`: Vite 템플릿 잔재(counter 등).
- **public/ 애셋**: `favicon.svg`(9.5KB), `icons.svg`(5KB)뿐 — 쓸만한 브랜드 이미지 없음. `src/assets/hero.png`는 343x361 8-bit PNG(13KB, 템플릿 잔재 수준) + react.svg/vite.svg.
- CLAUDE.md, docs/ 없음. git repo 아님.

---

## 4. 이미지/영상 애셋 위치 총정리

**핵심: 모든 실사용 가능 브랜드 애셋은 `C:\Users\dkfjh\devnew\projects\nip_landing\nip_assets\`에 집중돼 있다.** (폴더 용도 설명 출처: `nip_landing\nip_assets\README.md`)

| 폴더 | 내용 |
|---|---|
| `nip_assets\opt\` | **웹 최적화 webp (즉시 재사용 1순위)**: hero-concept1, dough2, menu-4cheese/banban/buldak/combi/hawaiian/kkwari/pepperoni/taco, ig-concept2/concept3/potato/shrimp/store1/store4, store3 |
| `nip_assets\hero\` | hero-bg-desktop.webp, hero-bg-mobile.webp, 노아이디어피자-히어로-섹션.webp |
| `nip_assets\logo\` | blue_logo_2men.png/webp, city_blue_logo_2men.webp, logo_circle_black.png, logo_circle_blue.png, logo_hand_blue.png, logo_slogan.webp, noideapizza_illu.webp, noidea_store_logo.webp |
| `nip_assets\menu\` | 원본 jpg 14종(4치즈, 그린핑크, 꽈리불고기, 반반피자, 불닭고구마, 스위트하와이안, 콤비네이션, 크리스피포테이토, 타코, 페퍼로니, 핫새우밤, 핫치킨밤 등) + 컨셉샷 1~4 + `250731_이승준 작가 목동점 영상.mp4` |
| `nip_assets\store\` | 매장사진1~4.jpg (코발트블루 매장 톤) |
| `nip_assets\dough\` | 폴리쉬도우1.jpg, 폴리쉬도우2.jpg |
| `nip_assets\proof\` | brand_origin_1.png, brand_origin_2.jpg, KakaoTalk_20241022_* 5장(웨이팅/매장 증거), noideapizzamap_1.webp, section_noidea.webp |
| `nip_assets\video\` | `노아이디어피자_목동점.mp4`, `Video from Vrew(1734489850426).mp4` — README 권고: "용량이 크므로 최종 배포 전 Cloudflare R2 등 외부 스토리지로 옮기고 URL 참조" |
| `nip_assets\docs\` | `노아이디어피자_로고플랜_컨펌_1차_240824 (2).pdf` (로고 플랜 원본) |
| `landing_ref\` | 레퍼런스 캡처(잭슨피자레퍼런스캡쳐.png, 앱스토어 'Else' 캡처 등) — 디자인 참고용 |

**외부 URL 참조 현황** (출처: `nip_landing\src\` grep 결과):
- 코드 내 이미지 외부호스팅 없음(Supabase/R2 URL 참조 0건). 이미지는 전부 Vite import 번들.
- 외부 참조는 폰트 CDN(jsdelivr Paperlogy·Pretendard, Google Fonts)과 유튜브 썸네일(`https://img.youtube.com/vi/{id}/...`)뿐.
- `.wrangler\state\v3\r2\nip-assets\` 로컬 상태 존재 — Cloudflare R2 버킷명 `nip-assets` 실험 흔적(로컬 miniflare, 실배포 URL 확인 안 됨).
- `nip_franchise_landing\public\`: 재사용 가치 있는 애셋 없음.
- `nip_supply_lp`: 애셋 없음.

---

## 5. 읽은 파일 목록 (전체경로)

**nip_landing:**
- `C:\Users\dkfjh\devnew\projects\nip_landing\src\App.tsx`
- `C:\Users\dkfjh\devnew\projects\nip_landing\src\index.css`
- `C:\Users\dkfjh\devnew\projects\nip_landing\src\ContactForm.tsx`
- `C:\Users\dkfjh\devnew\projects\nip_landing\index.html`
- `C:\Users\dkfjh\devnew\projects\nip_landing\package.json`
- `C:\Users\dkfjh\devnew\projects\nip_landing\public\CNAME`
- `C:\Users\dkfjh\devnew\projects\nip_landing\00_노아이디어서플라이_프로젝트_헌법.md`
- `C:\Users\dkfjh\devnew\projects\nip_landing\20260607_랜딩_빌드결정서.md`
- `C:\Users\dkfjh\devnew\projects\nip_landing\20260612_노아이디어_스토리텔링_무기고.md`
- `C:\Users\dkfjh\devnew\projects\nip_landing\01_노아이디어피자_브랜드정리\01_브랜드_개요.md`
- `C:\Users\dkfjh\devnew\projects\nip_landing\01_노아이디어피자_브랜드정리\02_브랜드_증거자산.md`
- `C:\Users\dkfjh\devnew\projects\nip_landing\01_노아이디어피자_브랜드정리\03_메뉴와_상품모듈.md`
- `C:\Users\dkfjh\devnew\projects\nip_landing\01_노아이디어피자_브랜드정리\05_자료_인벤토리.md` (표는 사실상 빈 상태)
- `C:\Users\dkfjh\devnew\projects\nip_landing\01_노아이디어피자_브랜드정리\07_네이버플레이스_메뉴_요약.md`
- `C:\Users\dkfjh\devnew\projects\nip_landing\nip_assets\README.md`
- `C:\Users\dkfjh\devnew\projects\nip_landing\노아이디어피자_랜딩페이지_PRD.md` (빈 파일)

**nip_supply_lp:**
- `C:\Users\dkfjh\devnew\projects\nip_supply_lp\README.md`
- `C:\Users\dkfjh\devnew\projects\nip_supply_lp\package.json`
- `C:\Users\dkfjh\devnew\projects\nip_supply_lp\index.html`
- `C:\Users\dkfjh\devnew\projects\nip_supply_lp\src\index.css`
- `C:\Users\dkfjh\devnew\projects\nip_supply_lp\src\App.tsx`
- `C:\Users\dkfjh\devnew\projects\nip_supply_lp\src\sections\Section1Hero.tsx`

**nip_franchise_landing:**
- `C:\Users\dkfjh\devnew\projects\nip_franchise_landing\README.md`
- `C:\Users\dkfjh\devnew\projects\nip_franchise_landing\package.json`
- `C:\Users\dkfjh\devnew\projects\nip_franchise_landing\index.html`
- `C:\Users\dkfjh\devnew\projects\nip_franchise_landing\src\App.tsx`
- `C:\Users\dkfjh\devnew\projects\nip_franchise_landing\src\index.css` / `src\App.css` (부분)

**상위 참조 프로젝트(헌법이 지정한 디자인 기준):**
- `C:\Users\dkfjh\devnew\projects\20260525_brand-supply-business-pdca\docs\05-brands\02-no-idea-pizza\design-guide.md`
- `C:\Users\dkfjh\devnew\projects\20260525_brand-supply-business-pdca\docs\05-brands\02-no-idea-pizza\README.md` (앞부분 40행만)

**존재 확인만 하고 읽지 않은 것**: `nip_landing\01_노아이디어피자_브랜드정리\04_B2B_전환_관점.md`·`06_폴리쉬도우_레퍼런스.md`·`README.md`·`naverpalce_menu.json`, `20260610_랜딩개선_종합보고서.md`, `20260622_셀디렌즈_점검.md`, `20260707_힉스필드_익스플레이너_가이드.md`, `랜딩페이지_기획\*`, `relume_layout\*`, `nip_supply_lp\copy_v1.md`·`copy_v2.md`·`_strategy.md`, `nip_supply_lp\src\sections\Section2~9*.tsx`. **CLAUDE.md와 docs/ 폴더는 세 프로젝트 모두 없음. .pen 파일은 세 프로젝트 어디에도 없음.**