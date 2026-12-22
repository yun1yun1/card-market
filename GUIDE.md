# 지급결제 통계

## 대표 PC

1. [지급결제 통계](https://yun1yun1.github.io/card-market/) 주소를 즐겨찾기에 추가합니다. 별도 로그인이나 설치는 필요 없습니다.
2. 화면을 열거나 새로고침하면 게시된 최신 통계를 확인합니다. 화면을 계속 열어 두면 15분마다 확인합니다. 매일 수집을 시도하며 공시 주기는 지표별로 다릅니다.
3. 상단에서 월별 신용카드, 연간 실적, 휴면카드 중 하나와 지표를 선택합니다. 주기·단위가 같은 지표가 있으면 **지표 비교**로 두 번째 지표를 선택할 수 있습니다.
4. 차트 상단에서 표시 방식과 기간을 바꿉니다. **이미지 저장**은 차트와 출처를 PNG로, **엑셀 저장**은 조회 결과와 전체 지표, 출처를 한 파일로 저장합니다.
5. 차트 아래에 출처와 산출 기준이 있습니다. **기간별 수치 및 출처**를 펼치면 각 시점의 원문 링크가 보입니다. 휴면카드의 개별 공시 비교는 KB국민·하나카드를 지원합니다.
6. 오른쪽 위 업데이트 시각은 수록한 통계가 마지막으로 변경된 시각입니다. 누르면 최근 30회의 수집 시도와 결과를 확인할 수 있습니다. 옆의 원형 화살표는 새로 게시된 자료를 불러옵니다.
7. 오프라인용 index.html은 이전 파일 형식을 유지합니다. 자동 갱신과 이력 조회는 웹사이트에서 지원합니다.

## 자동 수집

[Refresh card market](https://github.com/yun1yun1/card-market/actions/workflows/refresh.yml)이 매일 09:17 KST에 실행되도록 예약했습니다. 실행이 지연될 수 있습니다. 수동 실행은 **Run workflow → main → Run workflow** 순서입니다.

- 한국은행 ECOS 월별 통계표 601Y003의 전체 신용카드 발급 장수, 이용금액, 이용건수는 모두 합계 코드 00을 사용합니다. 표에 표시하는 단위로 환산합니다.
- 여신금융협회 연간 통계는 연말 신용·체크카드 발급 장수와 연간 신용 일반구매·할부·체크 합계입니다. 월별 ECOS 신용카드 이용금액과 범위가 다릅니다.
- KB국민·하나카드는 각 사의 분기별 공시입니다. 전업 8개사 합계는 8개사를 모두 확인할 때에만 계산합니다. 두 회사의 값으로 나머지 회사를 추정하지 않습니다.
- 협회 접속 실패나 표 형식 변경 시 이전 수치를 유지합니다. 초기 8개사 자료는 협회 공시 인용 보도를 바탕으로 일부 분기만 수록했습니다. 2025년 2분기는 2026년 2분기 값에서 전년 대비 증가분을 뺀 값입니다. 상세 파일의 표 아래에 보도별 링크가 있습니다. 상반기 이용액 보조 지표는 고정된 참고 자료입니다.
- 새 수치가 없어도 최근 공시를 읽고 검증하면 ‘확인’으로 표시합니다. 갱신 자체가 중단되면 마지막 수집 시도가 바뀌지 않으므로 Actions 실행 내역을 확인하세요.

## ECOS 인증키 등록

1. [한국은행 Open API](https://ecos.bok.or.kr/api/)에서 본인 인증키를 발급받습니다.
2. [저장소 Actions 비밀값 설정](https://github.com/yun1yun1/card-market/settings/secrets/actions)에서 **New repository secret**을 선택합니다.
3. 이름에 `ECOS_KEY`, Secret에 발급받은 값을 입력하고 **Add secret**을 누릅니다. 코드·채팅·설정 파일에 키를 적지 마세요.
4. **Refresh card market**을 실행합니다. 키가 없을 때는 각 지표별로 공개 샘플 요청 한 번으로 최근 10개 기간 안에서 공시된 값을 확인합니다. 키가 있으면 10년 전 1월부터 다시 조회합니다.

## 지표 추가

[config/series.json](config/series.json)에 항목을 추가하고 저장하면 자동 수집을 실행합니다. 각 항목은 단일 계열이어야 합니다.

```json
{"name":"표시할 이름","code":"601Y003","f":"M","it":"200000/00","unit":"백만원","scale":1000000,"display":"조 원"}
```

현재 이용금액 설정의 예시입니다. 기존 항목과 중복해서 넣지 마세요. code는 통계표, f는 M·Q·A 중 하나, it는 항목 코드를 순서대로 /로 이은 값입니다. unit은 원단위이며 scale로 나눈 결과를 display 단위로 표시합니다. 환산하지 않으려면 scale과 display를 함께 생략합니다. 기존 계열의 단위를 바꾸려면 저장된 값의 변환도 필요합니다.

## 관리

[Pages 설정](https://github.com/yun1yun1/card-market/settings/pages)에서 Source를 GitHub Actions로 선택한 뒤 Refresh card market을 실행합니다. deploy 단계의 PUBLIC_OK 기록으로 비로그인 접속을 확인합니다. Pages 설정이 꺼져 있으면 저장소 자료만 갱신합니다.

공개되는 파일은 _site/index.html과 _site/latest.json입니다. 연간 자료, 휴면카드 통계, ECOS 기본 3개 지표와 출처별 수집 상태를 포함합니다. 추가 설정한 ECOS 지표는 비공개 저장소의 화면에만 반영됩니다. 공개 항목을 변경할 때는 출처와 재배포 조건을 검토한 후 scripts/pages.mjs를 편집하세요.

 프로그램은 추가 패키지 없이 Node.js 24에서 동작합니다. 공개 화면은 scripts/market.tpl, market.css, market.js, chart.js, web-client.js로 구성합니다. 이력은 data/history.json에 기록합니다. scripts/view.tpl은 오프라인 파일용입니다. index.html과 dashboard.html은 같은 완성본입니다. 두 HTML과 overview.svg, README.md는 자동 생성됩니다.

```sh
node --test scripts/test.mjs
node scripts/refresh.mjs --offline
node scripts/pages.mjs
```
