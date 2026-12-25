# DevNinja Services Dashboard

[`github.com/devninjadev`](https://github.com/devninjadev)의 공개 저장소 20개에 대한 메타데이터, 라이선스 현황, 라이브 웹 임베드(A그룹), Binance 실시간 시세 위젯(B그룹), 배포·실행 가이드(C·D그룹)를 제공하는 정적 대시보드입니다.

- **라이브 대시보드 (GitHub Pages)**: <https://ohhyeongeun.github.io/devninja-services-dashboard/>
- **원본 출처**: <https://github.com/devninjadev>
- **데이터 기준일**: 2026-12-25

## Phase 1 라이브 웹 연동 구성

1. **전체 카탈로그 (20개)** — 요약 통계, 실시간 검색, 라이선스 필터, 웹 구동 그룹 필터(A/B/C/D), 언어 분포 클릭 필터, 정렬, 카드/테이블 전환, 라이트/다크 테마
2. **라이브 웹 임베드 (A그룹, 2개)**
   - `FinancialReport`: <https://devninjadev.github.io/FinancialReport/> (HTTP 200, iframe 임베드 허용 + 새 창 열기 제공)
   - `iTrix`: <https://itrix.co.kr/> (`devninjadev.github.io/iTrix/`에서 301 리디렉션, 서버 보안 헤더 `X-Frame-Options: SAMEORIGIN` / `frame-ancestors 'self'`로 인해 교차 출처 iframe 차단 안내 및 **새 창에서 열기** 제공)
3. **Binance 실시간 시세 위젯 (B그룹, 1개)**
   - `BinancePluginForHermesAgent`의 공개 읽기 전용 REST API 개념(`https://data-api.binance.vision/api/v3/*`)을 브라우저 JavaScript로 구현 (`BTCUSDT`, `ETHUSDT`, `SOLUSDT`, `BNBUSDT`, `XRPUSDT`)
   - API 키·로그인·거래 권한 없음 (`access-control-allow-origin: *`), 24시간 시세·호가창(Top 8)·최근 체결·10초 자동 갱신·CORS/네트워크 오류 안내 지원
4. **배포·실행 가이드 (C·D그룹, 17개)**
   - C그룹(3개: `FinanceAgentGUI`, `FinancialTransactionAssistantAgent`, `blank-app`): 추천 호스팅 및 환경변수 체크리스트(시크릿 미포함)
   - D그룹(14개): 외부 호스트/토큰 필요 표시 및 예시 프롬프트·원본 저장소 링크 제공

## 라이선스 준수 및 보안 안내

- **대시보드 자체 코드**: 본 저장소의 `index.html`, `styles.css`, `app.js`는 [MIT License](LICENSE)로 제공됩니다.
- **무복제 원칙**: 원제작자의 허가 범위와 출처(`github.com/devninjadev`)를 존중하며, 루트 라이선스가 없는 저장소의 소스 코드는 본 저장소에 복제하지 않았습니다. 라이브 임베드는 원 저장소의 공식 배포 URL만 연결합니다.
- **시크릿 보호**: 프론트엔드 코드에는 어떠한 API 키·토큰·비밀번호도 포함되어 있지 않습니다.
