# 날리지포인트 홈페이지 — 퍼블리싱 인계 패키지 (최종본 2026-12-21)

이 패키지는 최종 시안을 정적 HTML/CSS/JS로 정리한 것으로, 퍼블리셔가 이어받아 바로 작업할 수 있습니다.
프레임워크·라이브러리·빌드 도구가 없어서 폴더를 웹서버에 올리면 그대로 열립니다.

- 미리보기: https://labic21.github.io/kp-homepage-renewal/
- 문의: 김대준 수석 (크리에이티브팀)

---

## 1. 폴더 구조

```
kp-site/
├─ index.html        메인 (스크롤 스토리 인트로 4꼭지 + 서비스·포트폴리오·클로징)
├─ developer.html    개발자센터 (KnowledgeTalk 4.0 단일)
├─ insight.html      AI 인사이트 (글 데이터: js/insight-posts.js)
├─ portfolio.html    포트폴리오 (상세: portfolio.html#p1 ~ #p6)
├─ company.html      회사소개
├─ contact.html      프로젝트 문의 (contact.html?type=license → 라이선스 발급 신청 모드)
├─ privacy.html      개인정보처리방침
├─ careers.html      채용 (숨김: noindex, 사이트 안 링크 없음)
├─ 404.html          숨은 게임 화면 (로고 시안닷 → 404.html?game=1)
├─ css/              common → sub → form → <페이지>.css 순서로 로드
├─ js/               <페이지>.js + kp-*.js 모듈
└─ assets/           이미지·영상·폰트·파비콘 (실제 쓰는 파일만)
```

이용약관 페이지는 쓰지 않기로 해서 뺐습니다.

## 2. 오픈 전 필수 작업

| # | 항목 | 현재 상태 | 할 일 |
|---|---|---|---|
| 1 | 공통 영역 | 헤더·푸터·모바일 메뉴가 페이지마다 복사돼 있음 | 운영 환경 방식(include, 템플릿 등)으로 분리 |
| 2 | **프로젝트 문의 폼 전송** | 검증과 완료 연출까지만 동작함. 수신 주소는 `form[data-to]` = **maverick@knowledgepoint.co.kr** | 메일 발송 연결(첨부 포함), 스팸 방지, 개인정보 수집 동의 기록. 완료 화면은 전송 성공 콜백에서 띄움 |
| 3 | **라이선스 발급 신청** | `contact.html?type=license`일 때 `js/kp-license.js`가 폼을 라이선스 신청용으로 바꾸고, 수신 주소를 **ivypark@knowledgepoint.co.kr**로 바꿈. 숨은 필드는 `type=license` | 2번과 같은 전송 로직을 쓰되, `data-to`와 `type` 값으로 구분 |
| 4 | 개발자센터 다운로드 | 연동 규격서 v1.9, 데모, cocolib v0.9.1 → `href="#" data-soon`(누르면 "준비 중" 토스트) | 실제 파일이 오면 `href`를 넣고 `data-soon`을 삭제 |
| 5 | 회사기술소개서 PDF | `#download` 4곳(메인 2, 회사소개 1, 포트폴리오 1) | PDF 경로 연결 |
| 6 | 천재교과서 로고 | 파트너 로고 자리 | 로고 파일을 받아서 교체 |
| 7 | 404/게임 | `404.html`은 숨은 게임 화면으로 씀 | 운영에서 `game.html` 등으로 이름을 바꾸면 `kp-game.js` 태그의 `data-game` 값만 맞추면 됨. 서버 404를 따로 둘지는 결정 필요 |
| 8 | 메타 | — | `og:image`를 절대 URL로 바꾸고, canonical, sitemap.xml, robots.txt 추가 |
| 9 | 실기기 QA | — | iOS Safari, 삼성 인터넷, 안드로이드 크롬에서 확인. 특히 인트로 영상, 숨은 게임, 제목 모션 |

### 개인정보처리방침
- 보호책임자는 이철원 이사(연구소장 / 개발총괄이사(CTO))로 넣었습니다. 연락처는 070-4325-4033, 이메일은 maverick@knowledgepoint.co.kr입니다.
- 지금은 폼이 이사 메일로 바로 들어가는 전제라서 "처리 위탁" 조항을 뺐습니다. **폼 전송에 외부 서비스(메일 발송 API, 폼 서비스, 외부 호스팅 등)를 쓰면** 그 업체 이름으로 위탁 조항을 다시 넣어야 합니다. 개인정보 보호법 제26조 때문입니다.

## 3. 스크립트 모듈

모든 모듈은 `defer`로 불러오며 서로 의존하지 않습니다. 다만 `kp-license.js`는 문의 폼보다 먼저 실행돼야 해서 동기로 불러옵니다. `prefers-reduced-motion` 설정이 켜져 있으면 모션은 정지 상태로 표시됩니다.

| 파일 | 페이지 | 역할 |
|---|---|---|
| `kp-menu.js` | 전체 | 모바일 전체화면 메뉴 (목록은 파일 안 `ITEMS`) |
| `kp-game.js` | 전체 | 숨은 게임 진입: 로고 시안닷을 클릭하면 `404.html?game=1`을 전체화면으로 띄움 (모바일은 길게 누르기) |
| `kp-gamemode.js` → `kp-brickgame.js` | 404 | 숨은 벽돌깨기. 3단계(PLAN → BUILD → MAINTENANCE)이고 단계마다 공 속도↑, 바 길이↓, 단단한 벽돌·벽이 추가됨. 디지털 타이머 시간 보상(1초 = 500점), 천장 돌파(BREAK THROUGH, ×2), 콤보·랠리 정산 |
| `kp-titlefx.js` | 인사이트, 포트폴리오 | 제목 시안닷 모션 |
| `kp-devbounce.js` | 개발자센터 | 제목 시안닷 모션 |
| `kp-dotdrop.js` | 문의 | 제목 '?' 시안닷 모션, 접수 완료 연출 |
| `kp-dotlight.js` | 개발자센터, 인사이트, 포트폴리오 | 제목 끝 시안닷 점등 |
| `kp-emptydrop.js` | 인사이트, 포트폴리오 | 검색 결과가 없을 때 연출 |
| `kp-contact.js` | 문의 | 폼 검증, 첨부, 접수 완료 화면 (**전송은 아직 연결 안 됨**) |
| `kp-license.js` | 문의 | `?type=license`일 때 라이선스 신청 모드로 전환 |
| `kp-map.js` | 회사소개 | 지도 레이어와 네이버·카카오 지도 링크 |
| `kp-ant.js` | 회사소개 | 이스터에그 (워드마크 위 개미) |
| `kp-careers-seesaw.js` | 채용(숨김) | 시소 게임 |

**제목 모션 규칙:** 페이지에 들어오자마자 스크롤로 제목을 벗어나면, 모션은 재생되지 않고 기다립니다. 제목이 다시 화면에 보이면 그때 한 번 재생됩니다. 재생 도중에 벗어나면 바로 완성 상태로 넘어가고, 다시 재생하지 않습니다.

**localStorage:** `kpgame:score`(최고 점수), `kpgame:sound`. 개인정보는 저장하지 않습니다.

**데모용 주소 파라미터** (그대로 둬도 무해함):
`contact.html?done=1`(접수 완료), `contact.html?type=license`(라이선스 신청), `404.html?game=1`(게임), `insight.html?empty=1`(검색 결과 없음), `company.html?egg=1`(개미 피날레).

## 4. AI 인사이트 글 추가

- 글 데이터는 `js/insight-posts.js`의 `KP_INSIGHT_POSTS`에 있습니다(카테고리, 날짜, 썸네일, 제목, 태그, 본문 HTML).
- 매주 한 편씩 추가할 예정입니다. 운영에서 CMS나 게시판으로 옮길 때는 이 구조를 그대로 매핑하면 됩니다.

## 5. 권장 작업

1. **폰트:** Pretendard를 다이나믹 서브셋으로 바꾸세요. 모바일 첫 방문 용량 중 약 435KB가 이 폰트입니다. JetBrains Mono는 지금 Google Fonts에서 불러오므로 자체 호스팅을 검토하세요.
2. **이미지:** 해시 파일명을 의미 있는 이름으로 바꾸고, WebP로 변환하고, `width`/`height`를 지정하고, `loading="lazy"`를 적용하세요.
3. **캐시:** CSS와 JS 태그의 `?v=`는 배포할 때마다 갱신하세요.
4. **분석:** 폼 전송, 라이선스 신청, PDF·개발자 파일 다운로드를 이벤트로 잡으세요.

## 6. 디자인 기준값

- 색: 블랙 `#0B0F1A`, 시안 `#13B5EA`, 배경 `#F6F7F9`, 보조 글자 `#6B7385`
- 시안닷 크기: `width: round(down, .21em, 1px)`처럼 정수 px로 맞춥니다. 소수 px를 쓰면 위치에 따라 1px씩 다르게 보입니다.
- 버튼 호버: 외곽선 버튼은 블랙 채움에 흰 글자, 블랙 버튼은 시안 채움.
- 문구의 나열용 가운뎃점(·)은 앞뒤를 한 칸씩 띄웁니다.
