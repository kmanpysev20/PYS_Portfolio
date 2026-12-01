const projects = {
  "qa": {
    "id": "qa",
    "title": "웹 체크리스트 QA 자동화",
    "category": "AUTOMATION · QUALITY",
    "filter": "automation",
    "period": "2026.09 — 상시",
    "company": "CK&B",
    "visual": "CHECK. RUN. REPORT.",
    "label": "Playwright / AI Analysis",
    "description": "hiddentag.com·hiddentag.biz·cknb.co.kr의 반복 웹 체크리스트 검증을 Playwright로 자동화했습니다. Python 검사 엔진과 브라우저 실행 UI를 연결하고, 예약·단일·병렬 실행부터 결과 집계·증빙 캡처·대시보드·AI 리포트까지 구성했습니다.",
    "tasks": [
      "Playwright 기반 사이트별·다국어·PC/모바일 체크리스트 자동 검사",
      "Windows 실행기 UI와 Python 작업·예약·최대 3개 사이트 병렬 실행 연동",
      "PASS·FAIL·WARN 집계, 중요도 분류 및 문제 요소 스크린샷 생성",
      "기간별 대시보드·캘린더·상세 리포트 및 AI 분석 UI 개발",
      "로컬 리포트·증빙 업로드·DB 저장·조건별 메일 발송 연결",
      "설치·배포 스크립트와 사용자·개발자 매뉴얼 작성"
    ],
    "outcome": "담당자 검증 기준, 사람이 확인하는 시간을 6시간에서 약 1시간으로 줄여 약 84% 단축했습니다. 수동 체크리스트는 HiddenTag.com 55→24개, HiddenTag.biz 119→24개, CK&B 168→14개로 줄였습니다. 반복 검사는 자동화하고 사람은 남은 수동 항목과 실패·주의 결과에 집중하도록 개선했습니다.",
    "tags": [
      "Playwright",
      "Python",
      "JavaScript",
      "예약 · 병렬 실행",
      "데이터 시각화",
      "AI 리포트",
      "증빙 · DB 연동"
    ],
    "previewScreens": [
      {
        "file": "qa-dashboard.png",
        "src": "../images/qa-dashboard.png",
        "caption": "QA 대시보드 · 사이트·기간별 추이와 날짜별 리포트"
      },
      {
        "file": "qa-report.png",
        "src": "../images/qa-report.png",
        "caption": "QA 리포트 · PASS·FAIL·WARN 집계와 AI 분석"
      }
    ],
    "features": [
      {
        "title": "매일 반복하는 검증을 예약 실행으로",
        "label": "AUTOMATION · SCHEDULED QA",
        "layout": "dashboard-screens",
        "screens": [
          {
            "file": "qa-schedule.png",
            "src": "../images/qa-schedule.png",
            "caption": "자동 QA 실행기 · 검사 순서와 매일 예약 설정"
          }
        ],
        "body": "자동 QA 실행기에서 3개 사이트의 검사 순서와 한 번·매일 실행을 설정하도록 구성했습니다. 로컬 Python 서버가 한국 시각 기준 예약을 확인하고 사이트를 순차 실행하며, 작업 상태와 예약 정보를 SQLite에 기록합니다.",
        "result": "반복 점검을 예약 실행으로 연결하고, 실행기에서 진행 로그와 작업 상태를 확인할 수 있도록 구성했습니다."
      },
      {
        "title": "필요한 사이트·언어만 골라 병렬 검사",
        "label": "PLAYWRIGHT · TARGETED REGRESSION",
        "layout": "dashboard-screens",
        "screens": [
          {
            "file": "qa-parallel.png",
            "src": "../images/qa-parallel.png",
            "caption": "수동 병렬 검사 · 사이트별 언어와 검사 유형 선택"
          }
        ],
        "body": "수동 단일 검사와 최대 3개 사이트 병렬 검사를 제공했습니다. 사이트별 언어와 리그레션·간편 검사 범위를 선택하고, Playwright로 실제 브라우저의 메뉴 이동·링크·이미지 로딩·반응형 잘림 등을 확인합니다. PC·모바일 환경과 사이트별 정책에 맞춰 표시된 요소를 검사하도록 구성했습니다.",
        "result": "변경 후 필요한 조건만 다시 확인하고, 복수 사이트의 검사를 동시에 실행할 수 있도록 개선했습니다."
      },
      {
        "title": "검사 결과를 날짜와 사이트별로 모아 보기",
        "label": "DASHBOARD · RESULTS & TRENDS",
        "layout": "dashboard-screens",
        "screens": [
          {
            "file": "qa-dashboard.png",
            "src": "../images/qa-dashboard.png",
            "caption": "QA 대시보드 · 사이트·기간별 추이와 날짜별 리포트"
          }
        ],
        "body": "저장된 결과를 사이트·기간별로 조회하고, 검사 건수·통과·실패·주의 추이를 차트와 캘린더로 표시했습니다. 날짜나 실행 건을 선택하면 해당 리포트로 이동하고, 주요 기능 문제와 일반 개선 항목을 중요도에 따라 나눠 확인하도록 구성했습니다.",
        "result": "흩어진 실행 결과를 날짜별로 조회하고, 반복되는 문제와 기간별 변화를 살펴볼 수 있도록 연결했습니다."
      },
      {
        "title": "검사 결과와 AI 분석을 함께 읽는 리포트",
        "label": "REPORT · AI-ASSISTED REVIEW",
        "layout": "dashboard-screens",
        "screens": [
          {
            "file": "qa-report.png",
            "src": "../images/qa-report.png",
            "caption": "QA 리포트 · PASS·FAIL·WARN 집계와 AI 분석"
          }
        ],
        "body": "검사 통계·통과율·소요시간과 PASS·FAIL·WARN 차트를 구성하고, 실패·주의 항목을 별도로 보여줬습니다. Python에서 집계·과거 결과·문제 정보를 분석 요청으로 구성하고, JavaScript에서 AI 응답의 본문·결론·키워드 강조와 재분석 결과를 표시했습니다. AI 요청 실패 시에는 검사 수치 기반 대체 요약을 제공합니다.",
        "result": "AI 요약으로 검토할 항목을 찾고 실제 판정은 검사 기준·상세 내용·증빙을 함께 보고 확인하도록 구성했습니다."
      },
      {
        "title": "문제 조건과 실제 화면 증빙을 연결",
        "label": "EVIDENCE · STORAGE & FOLLOW-UP",
        "layout": "dashboard-screens",
        "screens": [
          {
            "file": "qa-evidence.png",
            "src": "../images/qa-evidence.png",
            "caption": "상세 체크리스트 · 실패 기준·문제 설명·화면 증빙"
          }
        ],
        "body": "실패·주의 항목마다 언어·PC/모바일·검사 기준·문제 설명·소요시간을 연결하고, 문제 요소나 현재 화면을 PNG로 남겼습니다. 로컬 HTML·JSON 리포트를 먼저 생성한 뒤 파일 API로 증빙을 업로드하고 결과를 DB에 저장합니다. 업로드 실패 시 해당 DB 저장을 중단하며, 로컬 리포트와 이미지는 보존합니다.",
        "result": "문제 설명과 증빙을 함께 공유하고, 같은 사이트·언어 조건으로 재검사할 수 있도록 구성했습니다. 자동 3종 검사·저장 완료 후 합본 메일을 발송하는 운영 흐름도 연결했습니다."
      }
    ],
    "development": [
      {
        "title": "브라우저 검사 엔진과 작업 API 분리",
        "body": "Python 검사 엔진에서 언어·기기·검사 ID·기준·결과·소요시간·증빙을 구조화했습니다. 작업 API는 예약·실행·중지·로그를 관리하고, ThreadPoolExecutor로 최대 3개 사이트를 병렬 처리합니다. 실행 UI는 API를 통해 작업 상태와 로그를 조회합니다."
      },
      {
        "title": "실제 표시 화면을 기준으로 판정",
        "body": "PC·모바일의 숨겨진 DOM을 구분하고, 메뉴·본문·이미지·클릭 이동을 사이트별 검사 정책으로 나눴습니다. 가로 넘침 판정에서는 화면 안에서 의도적으로 잘리는 캐러셀과 실제 문서 넘침을 구분해 예외 범위를 좁히고, 브라우저 회귀 테스트로 오탐을 확인했습니다."
      },
      {
        "title": "데이터 기반 리포트와 AI 요약 렌더링",
        "body": "검사 결과를 Python에서 집계해 HTML 데이터에 넣고 JavaScript로 차트·상세 체크리스트·페이지 이동·AI 요약을 렌더링했습니다. 최초 분석과 재분석은 같은 출력 함수를 사용하며, 실제 FAIL 중요도에 따른 서비스 상태와 AI 요약을 구분해 표시했습니다."
      },
      {
        "title": "실패 단계를 추적할 수 있는 저장·메일 처리",
        "body": "로컬 산출물 생성 → 증빙 업로드 → DB 저장 순서로 처리하고 각 단계의 결과와 오류를 로그로 남겼습니다. 저장 성공 이후 실행 유형별 메일 정책을 적용하고, Windows 배포 시 실제 설정과 실행 결과를 분리해 인수·운영할 수 있도록 구성했습니다."
      }
    ]
  },
  "ai": {
    "id": "ai",
    "title": "HiddenTag AI Report",
    "category": "FRONTEND · AI REPORT",
    "filter": "frontend",
    "period": "2026.05 — 2026.06",
    "company": "CK&B",
    "visual": "DATA INTO INSIGHT.",
    "label": "HiddenTag / AI Report",
    "description": "HiddenTag 관제·보고서에 AI 분석 결과를 보여주는 프론트엔드 기능을 적용했습니다. 사용자가 선택한 화면의 데이터를 분석 요청에 맞게 정리하고, 기존 분석 API를 통해 받은 전체 요약과 영역별 분석 결과를 하단 AI Report 패널에 표시하도록 구현했습니다.",
    "tasks": [
      "차트·표 데이터를 영역별 분석 요청 payload로 구성",
      "선택 기간·언어·지표 의미·분석 기준을 요청 데이터에 연결",
      "기존 AI 분석 API 연동 및 전체 요약·영역별 응답 매칭",
      "데이터 준비·분석 중·완료·오류 상태와 버튼 동작 처리",
      "하단 AI Report 패널과 핵심 수치·문구 강조 표시 구현"
    ],
    "outcome": "기존 차트·표 조회 화면에서 전체 요약과 영역별 해석을 함께 확인하는 AI Report 기능으로 확장했습니다. 기존 분석 API를 활용해 프론트엔드의 데이터 구성과 결과 표시를 보강하고, 관제·보고서의 분석 내용을 화면 안에서 확인할 수 있도록 연결했습니다.",
    "tags": [
      "JavaScript · jQuery",
      "AI API 연동",
      "Payload 구성",
      "데이터 바인딩",
      "비동기 상태 처리",
      "결과 하이라이트"
    ],
    "coverImage": "../images/img-aiReport.png",
    "features": [
      {
        "title": "관제 화면에서 바로 읽는 AI Report",
        "label": "AI REPORT · DASHBOARD INTEGRATION",
        "layout": "dashboard-screens",
        "screens": [
          {
            "file": "img-aiReport.png",
            "src": "../images/img-aiReport.png",
            "caption": "고객사 추이 관제 · 전체 요약과 영역별 AI 분석 결과"
          }
        ],
        "body": "기존 관제의 차트와 표를 유지하면서 하단에 접고 펼칠 수 있는 AI Report 패널을 구성했습니다. 전체 요약과 선택 영역의 분석을 함께 보여주고, 주요 수치·변화·위험 요인 등 핵심 내용을 강조해 읽을 수 있도록 했습니다.",
        "result": "수치를 확인하는 차트와 수치를 해석하는 AI Report를 같은 화면에 연결했습니다."
      },
      {
        "title": "AI가 해석할 수 있도록 화면 데이터를 정리",
        "label": "DATA PAYLOAD · ANALYSIS CONTEXT",
        "layout": "dashboard-screens",
        "screens": [],
        "body": "분석 요청에는 화면 데이터뿐 아니라 선택한 기간·언어, 영역별 식별자와 이름을 함께 구성했습니다. 수치의 의미와 비교 기준, 보고서 제목·분석 지시를 담아 어떤 지표를 기준으로 읽어야 하는지 전달하고, 영역별 데이터와 응답이 연결되도록 구성했습니다.",
        "result": "화면별 데이터와 분석 맥락을 묶어 기존 API로 전달하는 구조를 적용해, 전체 요약을 영역별 분석으로 확장했습니다."
      },
      {
        "title": "분석 요청부터 결과 표시까지 연결",
        "label": "REQUEST · RESPONSE · UI STATE",
        "layout": "dashboard-screens",
        "screens": [],
        "body": "데이터가 준비되면 분석 요청을 실행하고, 요청 중에는 버튼과 로딩 문구를 제어했습니다. 서버에서 overall_summary와 widget_summaries를 받으면 전체 요약과 각 영역의 결과로 나눠 화면에 반영합니다. 응답 오류나 분석할 데이터가 없는 경우도 사용자 안내로 연결했습니다.",
        "result": "데이터 준비부터 요청·결과 확인·오류 안내까지 이어지는 사용 흐름을 구현했습니다."
      }
    ],
    "development": [
      {
        "title": "영역별 분석 재료를 만드는 프론트엔드",
        "body": "선택 기간과 차트·표 데이터를 모아 lang·widgets 형태의 요청을 구성했습니다. 각 영역의 id·name과 데이터, 지표 정의·분석 기준을 함께 전달해 결과를 영역별로 매칭하고, 기존 AI 서버가 반환하는 JSON 구조를 활용했습니다."
      },
      {
        "title": "AJAX 요청과 데이터 준비 상태 관리",
        "body": "어드민에서는 jQuery AJAX로 기존 컨트롤러에 JSON을 보내 AI 분석 서버와 연결했습니다. 데이터 로딩 완료 여부와 분석 가능한 섹션을 확인하고, 요청 시작·성공·실패·완료 단계에 따라 로딩 화면과 버튼 상태를 갱신했습니다."
      },
      {
        "title": "요약·영역별 결과 렌더링과 강조",
        "body": "전체 요약과 영역별 분석을 나눠 하단 패널에 표시했습니다. 어드민 대시보드 코드에서는 텍스트 출력 효과와 핵심 문구 하이라이트를 적용하고, 결과 제목 등의 HTML 이스케이프 처리와 오류 메시지 표시를 연결했습니다."
      }
    ]
  },
  "workflow": {
    "id": "workflow",
    "title": "업무·알림 자동화",
    "category": "AUTOMATION · INTEGRATION",
    "filter": "automation",
    "period": "2026.09 — 상시",
    "company": "CK&B",
    "visual": "LESS MANUAL. MORE FLOW.",
    "label": "Google Sheets × NAVER WORKS",
    "description": "Google Sheets에 기록한 서비스 이슈를 네이버웍스 알림방으로 전달하는 Apps Script 자동화를 개발했습니다. 정해진 월별 탭과 열의 수정을 감지하고, 필수 항목이 모두 채워진 행의 이슈 요약과 바로가기 링크를 BOT 메시지로 전송합니다.",
    "tasks": [
      "설치형 수정 트리거와 월별 탭·열·행 범위 필터 구현",
      "작성자·제보 일자·서비스·발생 위치·문제 상황의 필수 입력 검증",
      "여러 행 붙여넣기 범위 처리 및 이슈 행 바로가기 URL 생성",
      "네이버웍스 채널 메시지 API와 Service Account 인증 연동",
      "JWT 서명, 액세스 토큰 캐시·만료 처리 및 HTTP 오류 확인"
    ],
    "outcome": "이슈 시트 입력과 알림방 전달을 연결해 별도로 내용을 정리·전달하는 수동 작업을 줄였습니다. 알림에서 작성자·서비스·발생 위치·문제 내용을 확인하고 원본 행으로 바로 이동할 수 있도록 구성했습니다.",
    "tags": [
      "Google Apps Script",
      "Google Sheets",
      "설치형 수정 트리거",
      "네이버웍스 BOT",
      "JWT · RS256",
      "토큰 캐시"
    ],
    "previewScreens": [
      {
        "file": "img-googleSheetIssue.png",
        "src": "../images/img-googleSheetIssue.png",
        "caption": "월별 이슈 리포트 · 필수 항목과 수정 범위 감지"
      },
      {
        "file": "img-alarmWorks.png",
        "src": "../images/img-alarmWorks.png",
        "caption": "네이버웍스 BOT · 이슈 요약과 해당 행 바로가기 알림"
      }
    ],
    "features": [
      {
        "title": "월별 이슈 시트에서 필요한 수정만 감지",
        "label": "GOOGLE SHEETS · EDIT TRIGGER",
        "layout": "dashboard-screens",
        "screens": [
          {
            "file": "img-googleSheetIssue.png",
            "src": "../images/img-googleSheetIssue.png",
            "caption": "월별 이슈 리포트 · 필수 항목과 수정 범위 감지"
          }
        ],
        "body": "설치형 수정 트리거에서 실행되는 handleIssueEdit(e)를 구현했습니다. 26/10과 같은 연도/월 형식의 탭만 대상으로 하고, 8행 이후의 C·D·F·H·I열이 수정 범위에 포함됐을 때만 처리합니다. 여러 셀·행을 붙여넣는 경우에도 수정 범위의 시작·끝을 기준으로 대상 행을 읽습니다.",
        "result": "업무와 무관한 탭이나 제목 영역의 변경은 제외하고, 실제 이슈 입력 영역의 수정에만 자동화가 동작하도록 구성했습니다."
      },
      {
        "title": "필수 항목이 채워지면 알림방으로 전달",
        "label": "NAVER WORKS · ISSUE NOTIFICATION",
        "layout": "dashboard-screens",
        "screens": [
          {
            "file": "img-alarmWorks.png",
            "src": "../images/img-alarmWorks.png",
            "caption": "네이버웍스 BOT · 이슈 요약과 해당 행 바로가기 알림"
          }
        ],
        "body": "작성자·제보 일자·서비스·발생 위치·문제 상황의 다섯 항목을 확인하고, 하나라도 비어 있으면 발송하지 않습니다. 조건이 충족된 행은 이슈 요약 메시지로 구성하고, 스프레드시트 주소에 탭 ID와 해당 행 범위를 붙여 원본 이슈로 바로 이동하는 링크를 함께 보냅니다.",
        "result": "알림방에서 이슈의 핵심 내용을 확인하고, 링크를 통해 해당 시트 행으로 바로 이동하는 업무 전달 흐름을 구현했습니다."
      },
      {
        "title": "Service Account 인증과 토큰 재사용",
        "label": "AUTHENTICATION · TOKEN CACHE",
        "layout": "dashboard-screens",
        "screens": [],
        "body": "인증 설정은 Script Properties에서 읽고, Service Account 정보로 JWT를 만든 뒤 RS256 서명으로 액세스 토큰을 발급받습니다. 발급한 토큰은 CacheService에 보관해 재사용하고, 응답의 만료 시간보다 60초 짧게 캐시하되 최대 6시간으로 제한했습니다.",
        "result": "발송할 때마다 토큰을 새로 발급받는 과정을 줄이고, 유효 기간을 고려해 인증 요청을 관리하도록 구성했습니다."
      },
      {
        "title": "발송 결과와 인증 오류 확인",
        "label": "OPERATIONS · HTTP ERROR HANDLING",
        "layout": "dashboard-screens",
        "screens": [],
        "body": "메시지는 네이버웍스 채널 메시지 API에 JSON으로 전송합니다. HTTP 응답이 2xx가 아니면 상태 코드와 응답 내용을 오류로 남기며, 401 응답에서는 토큰 캐시를 지워 다음 호출 때 새 인증을 받도록 했습니다. 인증 응답에 액세스 토큰이 없거나 필수 설정이 누락된 경우도 별도 오류로 구분합니다.",
        "result": "자동화 실행 로그에서 발송 대상 행과 성공 여부를 확인하고, 인증·발송 오류의 원인을 구분할 수 있도록 구성했습니다."
      }
    ],
    "development": [
      {
        "title": "수정 범위와 필수 항목을 함께 검증",
        "body": "getColumn()·getLastColumn()으로 감지 대상 열과 수정 범위의 교집합을 확인하고, Math.max(수정 시작 행, 8)부터 마지막 수정 행까지 읽었습니다. getDisplayValues()로 화면에 보이는 값을 받아 각 항목을 trim한 뒤, 다섯 필수값이 모두 있을 때만 메시지를 생성했습니다."
      },
      {
        "title": "알림에서 원본 행까지 연결",
        "body": "시트 ID와 행 번호로 #gid=…&range=C행:I행 형태의 링크를 만들었습니다. 메시지 본문에는 이슈 요약과 링크를 함께 넣고, BOT ID·채널 ID를 URL 인코딩해 채널 메시지 API로 전송했습니다."
      },
      {
        "title": "발송과 인증 모듈 분리",
        "body": "이슈 감지 함수와 메시지 발송·토큰 발급 함수를 분리했습니다. 토큰 캐시가 있으면 재사용하고, 없으면 JWT를 서명해 발급받습니다. 401에서는 캐시를 삭제하지만 같은 실행에서 자동 재발송하는 방식은 아니며, 이후 호출에서 새 토큰을 발급받도록 구현되어 있습니다."
      }
    ]
  },
  "builder": {
    "id": "builder",
    "title": "디자이너 랜딩페이지 생성기",
    "category": "INTERNAL TOOL · PRODUCTIVITY",
    "filter": "automation",
    "period": "2026.07",
    "company": "CK&B",
    "visual": "DESIGN. PREVIEW. EXPORT.",
    "label": "Landing Page Builder",
    "description": "어드민 > 디지털시안 > 랜딩페이지 생성기 ver2를 개발했습니다. 디자이너가 개발 툴 없이 텍스트·버튼·이미지·도형을 직접 편집하고, 번역·미리보기·JSP 산출과 재편집까지 한 화면에서 수행하는 브라우저 기반 제작 도구입니다.",
    "tasks": [
      "여러 작업·섹션·요소를 관리하는 편집 UI 및 작업 데이터 구조 구현",
      "드래그 이동·다중 선택·정렬·크기 조절과 스타일 편집 기능 개발",
      "실행 취소·다시 실행 및 localStorage 자동 저장·작업 복원",
      "번역 API 연동, 번역 범위 선택과 원문 복원 기능 구현",
      "미리보기, JSP·HTML·이미지 ZIP 산출 및 JSP 가져오기를 통한 재편집 구현"
    ],
    "outcome": "디자이너가 직접 편집·검수·산출하도록 제작 흐름을 일원화해 개발 의존도를 줄였습니다. 제작 업무시간 50% 단축, 연간 450만원 인건비 절감. 개발자·사용 매뉴얼을 작성해 기능 사용과 유지보수 인수인계를 지원했습니다.",
    "tags": [
      "JavaScript · jQuery",
      "직접 편집 UI",
      "상태 · Undo/Redo",
      "localStorage",
      "번역 API",
      "JSP · ZIP · 이미지 산출"
    ],
    "coverImage": "../images/editor-overview.png",
    "features": [
      {
        "title": "화면을 보며 직접 만드는 랜딩페이지",
        "label": "VISUAL EDITOR · WORKSPACES",
        "layout": "dashboard-screens",
        "screens": [
          {
            "file": "editor-overview.png",
            "src": "../images/editor-overview.png",
            "caption": "작업 목록·섹션·미리보기·편집 패널을 연결한 생성기 ver2"
          }
        ],
        "body": "작업 목록과 탭으로 여러 랜딩페이지를 관리하고, 페이지를 섹션과 요소 단위로 나눠 편집하도록 구성했습니다. 텍스트·버튼·이미지·도형을 추가·복제·삭제하고, 섹션 순서 변경과 작업 복제를 통해 반복 제작을 이어갈 수 있습니다.",
        "result": "기존 옵션 중심 제작에서 화면을 보며 수정하는 편집 방식으로 전환해 디자이너가 직접 작업을 진행하도록 했습니다."
      },
      {
        "title": "드래그·정렬·스타일을 하나의 편집 흐름으로",
        "label": "INTERACTION · STYLE CONTROLS",
        "layout": "dashboard-screens",
        "screens": [
          {
            "file": "style-editor.png",
            "src": "../images/style-editor.png",
            "caption": "직접 편집과 섹션·요소별 스타일 조정"
          }
        ],
        "body": "요소 드래그 이동, 다중 선택, 정렬·크기 조절과 섹션 이동을 구현했습니다. 오른쪽 패널에서 글꼴·색상·배경·테두리·그림자 등 스타일을 수정하고, 280~1024px 미리보기 폭과 확대율을 구분해 결과를 확인하도록 구성했습니다.",
        "result": "수정 요청을 코드 변경으로만 처리하던 과정을 편집 UI로 옮기고, 여러 요소를 선택·정렬하며 세부 디자인을 조정할 수 있게 했습니다."
      },
      {
        "title": "현재 작업부터 전체 작업까지 다국어 번역",
        "label": "TRANSLATION · API INTEGRATION",
        "layout": "builder-dialog-screen",
        "screens": [
          {
            "file": "translation.png",
            "src": "../images/translation.png",
            "caption": "원문·번역 언어와 적용 범위를 선택하는 번역 화면"
          }
        ],
        "body": "번역 API를 연동해 현재 작업 또는 전체 작업의 텍스트·버튼 문구를 번역하도록 했습니다. 언어와 적용 범위, 번역 진행·오류 상태를 UI에 연결하고, 번역 전 문구를 보관해 원문으로 복원할 수 있도록 구성했습니다.",
        "result": "같은 레이아웃에서 여러 언어 버전을 만들고 검수할 수 있도록 번역과 원문 복원을 작업 흐름에 연결했습니다."
      },
      {
        "title": "저장된 작업을 실제 출력 화면으로 확인",
        "label": "PREVIEW · AUTOSAVE & HISTORY",
        "layout": "dashboard-screens",
        "screens": [
          {
            "file": "page-preview.png",
            "src": "../images/page-preview.png",
            "caption": "편집 패널을 제외한 전체 랜딩페이지 미리보기"
          }
        ],
        "body": "편집 데이터를 기준으로 독립 HTML 미리보기를 만들고, 실제 출력 화면에서 문구·이미지·링크와 배치를 검수하도록 했습니다. 수정 전 상태를 이력에 기록해 Undo/Redo를 제공하고, 변경 후 약 0.45초가 지나면 작업 상태를 localStorage에 자동 저장해 새로고침 후 복원하도록 구현했습니다.",
        "result": "작업 상태 저장·되돌리기·미리보기를 연결해 편집 중 수정 이력을 관리하고 결과를 확인한 뒤 산출할 수 있도록 했습니다."
      },
      {
        "title": "다운로드한 JSP를 다시 편집하는 산출 구조",
        "label": "EXPORT · JSP ROUND TRIP",
        "layout": "builder-dialog-screen",
        "screens": [
          {
            "file": "export-options.png",
            "src": "../images/export-options.png",
            "caption": "정품·가품 JSP와 미리보기 HTML·JPG 다운로드"
          }
        ],
        "body": "브라우저에서 JSP·미리보기 HTML·이미지를 ZIP으로 묶고, html2canvas로 완성 화면의 JPG를 산출했습니다. JSP 주석에 편집용 작업 메타데이터를 함께 기록하고, 가져오기 시 이 데이터를 읽어 섹션·요소·스타일을 복원하도록 구현했습니다.",
        "result": "완성 파일 배포에서 끝내지 않고 기존 산출물을 다시 가져와 수정할 수 있도록 제작·검수·산출·재편집 흐름을 연결했습니다."
      }
    ],
    "development": [
      {
        "title": "작업 데이터를 기준으로 화면과 저장 상태 동기화",
        "body": "작업·섹션·선택 요소·화면 폭·확대율을 state로 관리했습니다. 수정 전 pushHistory()로 상태를 기록하고 값 변경 → renderAll() → markChanged() 순서로 화면과 자동 저장을 연결했습니다. 변경이 이어지면 저장 타이머를 갱신해 localStorage 기록을 지연 처리했습니다."
      },
      {
        "title": "편집 결과와 출력 결과를 연결하는 생성 로직",
        "body": "buildStandaloneHtml()로 미리보기 화면을 만들고 buildJsp()로 JSP를 생성했습니다. 이미지 자산을 수집해 CRC32 기반 ZIP으로 묶고, 캡처 시 이미지 로드를 기다린 뒤 html2canvas로 렌더링하도록 연결했습니다."
      },
      {
        "title": "JSP 재가져오기와 번역 상태 복원",
        "body": "JSP의 LANDING_BUILDER_DATA_V2 메타데이터를 읽어 작업 데이터를 복원하도록 구성했습니다. 번역 기능은 별도 모듈에서 API 응답을 작업 텍스트에 반영하고, 원문 보관과 복원·진행 상태를 편집 화면에 연결했습니다."
      }
    ]
  },
  "eye": {
    "id": "eye",
    "title": "HiddenTag E.Y.E",
    "category": "FRONTEND · NEW SERVICE",
    "filter": "frontend",
    "period": "2025.07",
    "company": "CK&B",
    "visual": "CONNECT THE EXPERIENCE.",
    "label": "HiddenTag E.Y.E",
    "description": "HiddenTag E.Y.E 신규 서비스에서 로그인과 로그인 상태 유지 기능을 중심으로 프론트엔드를 개발했습니다. 아이디·비밀번호 입력 확인, 인증 API 연동, 토큰 만료 시 갱신과 재로그인 안내를 연결하고, 사용자 정보와 위젯 데이터 바인딩에도 참여했습니다.",
    "tasks": [
      "React useState 기반 로그인 입력 상태 관리 및 필수값 검증",
      "React Query useMutation 기반 로그인·사용자 정보 조회 API 연동",
      "React Query useQuery 기반 주기적 인증 확인 및 Axios 인터셉터를 통한 토큰 갱신·재시도",
      "React Query useMutation 기반 로그아웃 요청 및 QueryClient 캐시·인증 정보 정리",
      "고객사별 데이터 바인딩 및 위젯 배치 저장·복원 연동"
    ],
    "outcome": "신규 서비스 로그인 기능을 구축하고, 로그인 이후의 인증 확인·토큰 갱신·로그아웃까지 이어지는 사용자 흐름을 구현했습니다. 사용자 정보와 저장된 위젯 배치를 연동해 개인별 대시보드 구성을 복원할 수 있도록 연결했습니다.",
    "tags": [
      "React",
      "로그인 · 입력 검증",
      "Axios",
      "토큰 갱신",
      "React Query",
      "Zustand",
      "데이터 바인딩"
    ],
    "previewScreens": [
      {
        "file": "img-eyeMain.png",
        "src": "../images/img-eyeMain.png",
        "caption": "HiddenTag E.Y.E · 서비스 메인 화면"
      },
      {
        "file": "img-eyeLogin.png",
        "src": "../images/img-eyeLogin.png",
        "caption": "아이디·비밀번호 입력 및 로그인 화면"
      }
    ],
    "features": [
      {
        "title": "서비스 메인에서 로그인으로",
        "label": "HIDDENTAG E.Y.E · MAIN",
        "layout": "dashboard-screens",
        "screens": [
          {
            "file": "img-eyeMain.png",
            "src": "../images/img-eyeMain.png",
            "caption": "HiddenTag E.Y.E · 서비스 메인 화면"
          }
        ],
        "body": "서비스 메인에서 로그인 화면으로 진입하고, 로그인 후 사용자 정보와 고객사 데이터를 연결하는 프론트엔드 흐름을 구성했습니다. 주 담당 영역은 로그인 화면과 인증 상태 처리입니다."
      },
      {
        "title": "입력값을 먼저 확인하는 로그인",
        "label": "LOGIN · VALIDATION & API",
        "layout": "dashboard-screens",
        "screens": [
          {
            "file": "img-eyeLogin.png",
            "src": "../images/img-eyeLogin.png",
            "caption": "아이디·비밀번호 입력 및 로그인 화면"
          }
        ],
        "body": "아이디와 비밀번호는 React useState로 관리했습니다. 로그인 버튼을 누르면 누락된 항목을 안내하고 요청을 중단합니다. 입력 검증에 통과하면 React Query의 useMutation으로 로그인 API를 호출하고, 성공 응답의 인증 정보를 확인한 뒤 사용자 정보 조회 mutation을 이어 실행해 화면 상태에 반영했습니다.",
        "result": "누락된 입력을 먼저 안내하고, 로그인 성공 후 사용자 정보 조회까지 연결해 인증된 상태로 서비스를 이용하도록 구현했습니다."
      },
      {
        "title": "로그인 유지와 만료 시 다시 인증하기",
        "label": "AUTHENTICATION · SESSION LIFECYCLE",
        "layout": "dashboard-screens",
        "screens": [],
        "body": "React Query의 useQuery로 로그인한 사용자의 인증 상태를 10분 간격으로 확인했습니다. 유효한 토큰이 있을 때만 조회하도록 enabled 조건을 적용했습니다. API 요청이 인증 실패(401)로 돌아오면 Axios 인터셉터에서 리프레시 토큰으로 갱신을 요청하고, 성공하면 원래 요청을 다시 보냅니다. 갱신할 수 없으면 인증 정보를 정리하고 로그인 화면으로 안내했습니다.",
        "result": "유효한 사용자에게는 인증 갱신 후 이용을 이어주고, 인증을 유지할 수 없는 경우에는 재로그인으로 안내하는 흐름을 구현했습니다."
      },
      {
        "title": "로그아웃과 사용자별 대시보드 정보 연동",
        "label": "LOGOUT · USER INFO & WIDGETS",
        "layout": "dashboard-screens",
        "screens": [],
        "body": "로그아웃은 React Query의 useMutation으로 요청하고, 성공 후 QueryClient의 조회 캐시와 인증 관련 쿠키·세션 저장값, 사용자 상태를 정리했습니다. 위젯 배치 저장도 mutation으로 처리하고, 저장 후 사용자 정보 조회 mutation을 다시 실행해 Zustand 상태와 세션 저장소에 반영했습니다.",
        "result": "로그아웃 후 이전 사용자 정보가 남지 않도록 정리하고, 저장된 위젯 구성을 다시 불러오는 사용자 정보 연동을 구현했습니다."
      }
    ],
    "development": [
      {
        "title": "React 입력 상태와 React Query API 요청 분리",
        "body": "아이디·비밀번호는 React useState로 관리하고, 입력 검증에 통과했을 때 React Query useMutation의 mutate로 로그인 요청을 실행했습니다. 로그인 성공 후 mutateAsync로 사용자 정보 조회 완료를 기다려 인증 이후의 화면 상태를 연결하고, 실패 시 안내 문구를 표시했습니다."
      },
      {
        "title": "useQuery 인증 확인과 Axios 토큰 갱신",
        "body": "React Query useQuery의 queryKey·enabled·staleTime·refetchInterval로 인증 확인 요청과 조회 주기를 관리했습니다. 토큰 만료에 따른 갱신·원래 요청 재시도는 Axios 인터셉터에서 처리해, 주기적 상태 확인과 인증 실패 대응의 역할을 나눴습니다."
      },
      {
        "title": "Mutation 후 정보 재조회와 로그아웃 캐시 정리",
        "body": "위젯 배치 저장은 useMutation으로 처리하고, 저장 후 사용자 정보를 다시 조회해 Zustand 상태에 반영했습니다. 로그아웃 성공 시 QueryClient.clear()로 조회 캐시를 비우고 인증 저장값도 정리했습니다. API 요청 상태는 React Query가, 사용자·위젯 정보는 Zustand와 세션 저장소가 관리하도록 구성했습니다."
      }
    ]
  },
  "platform": {
    "id": "platform",
    "title": "HiddenTag 서비스 · 관제 · 보고서",
    "category": "FRONTEND · SERVICE OPERATIONS",
    "filter": "frontend",
    "period": "2024.05 — 상시 · 세부 프로젝트별 상이",
    "company": "CK&B",
    "visual": "BUILD. OPERATE. EVOLVE.",
    "label": "Web / Admin / App",
    "description": "HiddenTag 관리자 통계, 데이터 보고서, 라벨고객사·플랫폼 관제 2.0의 데이터 화면을 개발하고 운영했습니다. Global 앱 포인트 기능과 3종 앱 AdMob 개선 기획·QA를 통해 서비스 기능과 운영 성과를 함께 개선했습니다.",
    "tasks": [
      "Admin 디자인 > 데이터 생성 현황 > 월별 통계 데이터 연동·시각화",
      "데이터 보고서 전체 화면 구축 및 프리랜딩 지표 차트·표 개발",
      "라벨고객사 관제 2.0 및 플랫폼 관제 2.0 화면 개발·고도화",
      "Global 앱 포인트·레벨·출석체크·미션·쿠폰 UI 및 API 데이터 바인딩",
      "3종 앱 AdMob 구조 개선 기획 및 QA"
    ],
    "outcome": "관리자·보고서·관제 데이터를 차트와 표로 제공해 운영 지표를 비교·확인할 수 있도록 개선했습니다. Global 앱 포인트 신규 기능을 출시했으며, AdMob 구조 개선 기획·QA 이후 월평균 광고 수익 약 50% 증가($800 → $1,200), 2026년 4월 월 최대 광고 수익 US$1,803.00을 기록했습니다.",
    "tags": [
      "JavaScript · jQuery",
      "React · Next.js",
      "데이터 바인딩",
      "차트 · 통계",
      "포인트",
      "AdMob 기획 · QA"
    ],
    "features": [
      {
        "title": "Admin 월별 데이터 생성 현황",
        "label": "ADMIN · MONTHLY STATISTICS",
        "layout": "dashboard-screens",
        "body": "디자인 > 데이터 생성 현황의 월별 통계 화면을 개발했습니다. 월별 제작총량·생성 건수·고객사 수와 담당자별 데이터를 집계해 표에 바인딩하고, 제작총량과 전년 동월 데이터를 Google Charts 복합 차트로 표시했습니다. 전년 대비 증감률 계산, 증감 방향에 따른 색상·주석 표시, 연간 합계를 함께 구성했습니다.",
        "result": "월별 제작 추이와 전년 대비 증감을 한 화면에서 비교하고, 담당자별 데이터와 연간 합계를 확인할 수 있도록 구현했습니다.",
        "screens": [
          {
            "file": "img-adminDataList.png",
            "src": "../images/img-adminDataList.png",
            "caption": "관리자 월별 통계 · 제작총량과 전년 동월 비교"
          }
        ]
      },
      {
        "title": "데이터 보고서 · 프리랜딩 분석",
        "label": "DATA REPORT · CHART & GRID",
        "layout": "dashboard-screens",
        "body": "데이터 보고서 화면을 구축하고, 선택한 월의 스캔 수와 프리랜딩 답변 데이터를 연동했습니다. Chart.js 복합 차트와 jqGrid 표에 일자별 수치·비율·합계를 표시하고, 월 변경 시 기존 차트와 그리드를 초기화한 뒤 조회 결과를 다시 반영했습니다. 스캔 수가 0일 때는 비율을 0으로 처리했습니다.",
        "result": "수기·문서 기반 보고 업무를 웹 화면으로 전환하고, 같은 데이터를 차트와 표로 확인할 수 있도록 구성했습니다.",
        "screens": [
          {
            "file": "img-dataReport.png",
            "src": "../images/img-dataReport.png",
            "caption": "데이터 보고서 · 월별 일자별 스캔·답변·이탈 지표"
          }
        ]
      },
      {
        "title": "라벨고객사 관제 2.0",
        "label": "CUSTOMER MONITORING · DASHBOARD",
        "layout": "dashboard-screens",
        "body": "고객사 유입·납품 현황을 비교하는 관제 화면을 개발·고도화했습니다. 신규 고객사와 납품 고객사, 국가·유입 유형·발주 횟수별 추이를 여러 차트로 구성하고, 기간·집계 단위 선택과 실적·목표·예측 데이터의 시각적 구분을 적용했습니다.",
        "result": "고객사 관련 지표를 통합된 대시보드로 제공해 기간별 추이와 지표 간 차이를 확인할 수 있도록 개선했습니다.",
        "screens": [
          {
            "file": "img-labelCustomer.png",
            "src": "../images/img-labelCustomer.png",
            "caption": "라벨고객사 관제 2.0 · 고객사 추이·국가·유입·납품 분석"
          }
        ]
      },
      {
        "title": "플랫폼 관제 2.0",
        "label": "PLATFORM MONITORING · REACT / NEXT.JS",
        "layout": "dashboard-screens",
        "body": "React·Next.js 기반 관제에서 커스텀 사용자 검색과 프리랜딩 현황을 개발했습니다. 가입 기간·활동 기간·가입 경로·언어 등 입력 중인 조건과 적용된 조건을 나눠 관리하고, 필수값·날짜 범위 검증 후 통계와 사용자 목록을 병렬 조회했습니다. API 응답을 활동 지표·랭킹·언어·앱 비중, 질문별 답변·성별·연령대 차트에 바인딩했습니다.",
        "result": "사용자 조건 검색부터 활동 통계·랭킹·설문 답변 현황까지 한 화면에서 확인하고, 로딩·오류 상태를 처리할 수 있도록 구성했습니다.",
        "screens": [
          {
            "file": "img-platform.png",
            "src": "../images/img-platform.png",
            "caption": "플랫폼 관제 2.0 · 커스텀 사용자 검색과 프리랜딩 답변 분석"
          }
        ]
      },
      {
        "title": "포인트를 확인하고, 활동을 이어가도록",
        "label": "POINTS & REWARDS",
        "body": "마이페이지의 포인트·레벨 진행률, 출석체크, 미션·쿠폰·포인트 내역을 구성했습니다. HT 포인트·룰렛·응모·포인트 랭킹으로 이어지는 진입 UI와 함께 Global 앱의 포인트 기능 출시를 지원했습니다.",
        "layout": "mobile-pair",
        "screens": [
          {
            "file": "points-mypage.png",
            "caption": "포인트·레벨·출석체크 마이페이지",
            "src": "../images/points-mypage.png"
          },
          {
            "file": "points-menu.png",
            "caption": "HT 포인트 · 룰렛 · 응모 · 랭킹",
            "src": "../images/points-menu.png"
          }
        ],
        "result": "Global 앱 포인트 신규 기능 개발 및 서비스 출시. 사용자 정보·포인트·활동 상태를 API 응답과 연동해 확인할 수 있도록 구성했습니다."
      },
      {
        "title": "AdMob 광고 수익 개선",
        "label": "ADMOB · REVENUE IMPROVEMENT",
        "layout": "revenue-screen",
        "body": "HiddenTag / HiddenTag COP / HiddenTag Global 3종 앱의 Google AdMob 구조 개선 기획과 QA를 수행했습니다. 광고 적용 구조를 검토하고 앱별 동작을 검증하며 개선에 참여했습니다.",
        "result": "월평균 광고 수익 약 50% 증가($800 → $1,200). 2026년 4월 월 최대 광고 수익 US$1,803.00 달성. 첨부 화면은 앱별 예상 수입과 합계 US$1,803.00을 보여줍니다.",
        "screens": [
          {
            "file": "img-Admob.jpg",
            "src": "../images/img-Admob.jpg",
            "caption": "AdMob 앱별 예상 수입 · 합계 US$1,803.00"
          }
        ]
      }
    ],
    "development": [
      {
        "title": "조회 데이터를 차트와 표에 연결",
        "body": "Admin에서는 월별 집계와 전년 대비 증감률을 가공해 Google Charts에 표시했습니다. 데이터 보고서에서는 선택 월의 조회 결과를 Chart.js와 jqGrid에 연결하고, 조회 조건 변경 시 기존 화면 인스턴스를 정리한 뒤 갱신했습니다."
      },
      {
        "title": "검색 조건과 실제 적용 상태 분리",
        "body": "플랫폼 관제에서는 React 상태로 입력 중인 조건과 검색에 적용된 조건을 분리했습니다. 날짜·필수값 검증을 거쳐 통계·목록 API를 Promise.all로 조회하고, 로딩·오류 상태를 화면에 반영했습니다."
      },
      {
        "title": "데이터가 반영되는 사용자 화면",
        "body": "JavaScript·jQuery 기반 화면에서 API 응답을 사용자 정보·보유 포인트·출석 상태에 바인딩했습니다. 현재 레벨·누적 포인트·레벨업에 필요한 포인트를 연동해 표시하고, 미션·쿠폰·포인트 내역을 탭으로 구성했습니다."
      }
    ]
  },
  "hiddentag-apps": {
    "id": "hiddentag-apps",
    "title": "HiddenTag 3종 앱 개발 및 운영",
    "category": "FRONTEND · APP DEVELOPMENT",
    "filter": "frontend",
    "period": "2024.05 — 상시",
    "company": "CK&B",
    "visual": "THREE APPS. ONE EXPERIENCE.",
    "label": "HiddenTag / COP / Global",
    "description": "HiddenTag / HiddenTag COP / HiddenTag Global 3종 앱의 웹뷰 기반 화면과 신규 기능을 개발·운영했습니다. 앱 메인 UI부터 사진 기반 AI 게시글 초안 작성, 실시간 채팅까지 사용자 흐름을 연결했습니다.",
    "tasks": [
      "HiddenTag · COP · Global 앱 메인 화면 개발 및 UI/UX 리뉴얼",
      "사진 첨부와 AI 초안 작성 옵션을 연결한 거래 게시글 작성 UI 구현",
      "실시간 채팅 UI, 텍스트·이미지 메시지 표시 및 대화 이력 연동",
      "다국어 대응 및 iOS·Android 웹뷰 브리지 연동",
      "전체 앱 테스트 및 버그픽스"
    ],
    "outcome": "3종 앱 기능 고도화 및 안정적인 서비스 운영. 전체 앱 QA 및 버그픽스를 통한 서비스 안정성 개선.",
    "tags": [
      "웹뷰",
      "앱 개발 · 운영",
      "UI/UX 리뉴얼",
      "다국어",
      "QA · 버그픽스"
    ],
    "development": [
      {
        "title": "실시간 대화를 연결하는 프론트엔드",
        "body": "SockJS·STOMP 기반 메시지 구독과 전송을 UI에 연결했습니다. 기존 대화 이력을 불러오고, 발신·수신 말풍선과 날짜 구분, 이미지 메시지 및 하단 스크롤 처리를 구현했습니다."
      },
      {
        "title": "모바일 환경과 다국어 대응",
        "body": "iOS·Android별 MobileBridge를 활용해 앱 화면 이동과 이미지 미리보기를 연결했습니다. 언어별 리소스로 문구와 플레이스홀더를 적용하고, 다양한 화면 크기에 맞는 반응형 레이아웃을 구성했습니다."
      }
    ],
    "features": [
      {
        "title": "앱마다 다른 메인 경험",
        "label": "HiddenTag / COP / Global",
        "body": "HiddenTag의 정품 인증 진입 화면, COP의 인증 현황·브랜드 중심 화면, Global의 인증·커뮤니티 중심 화면을 각 서비스의 사용 흐름에 맞춰 구성했습니다.",
        "layout": "app-mains",
        "screens": [
          {
            "file": "hiddentag-main.png",
            "caption": "HiddenTag · 정품 인증 중심 메인",
            "src": "../images/hiddentag-main.png"
          },
          {
            "file": "cop-main.png",
            "caption": "HiddenTag COP · 인증 현황과 브랜드",
            "src": "../images/cop-main.png"
          },
          {
            "file": "global-main.png",
            "caption": "HiddenTag Global · 인증과 커뮤니티",
            "src": "../images/global-main.png"
          }
        ]
      },
      {
        "title": "사진에서 시작하는 AI 초안 작성",
        "label": "AI-ASSISTED WRITING",
        "body": "거래 글 작성 화면에 사진 첨부와 정품 인증, AI 초안 작성 옵션을 배치했습니다. 사진을 바탕으로 AI가 글 초안을 작성하고, 사용자가 다음 단계에서 내용을 확인·수정할 수 있는 프론트엔드 흐름입니다.",
        "layout": "single-mobile",
        "screens": [
          {
            "file": "ai-draft.png",
            "caption": "사진 첨부 · 정품 인증 · AI 초안 작성 옵션",
            "src": "../images/ai-draft.png"
          }
        ]
      },
      {
        "title": "텍스트와 사진을 주고받는 실시간 채팅",
        "label": "REALTIME CHAT",
        "body": "대화 이력과 실시간 메시지를 하나의 화면에 표시하고, 발신·수신 메시지와 날짜·시간을 구분했습니다. 텍스트 입력, 이미지 메시지, 이미지 미리보기와 스크롤 처리를 통해 앱 안에서 대화를 이어가도록 구성했습니다.",
        "layout": "chat-screens",
        "screens": [
          {
            "file": "chat-list.png",
            "caption": "개인 대화·거래 대화 목록",
            "src": "../images/chat-list.png"
          },
          {
            "file": "chat-main.png",
            "caption": "실시간 대화 · 날짜·시간별 메시지 표시",
            "src": "../images/chat-main.png"
          }
        ]
      }
    ],
    "coverImage": "../images/global-main.png"
  },
  "kb": {
    "id": "kb",
    "title": "KB증권 M-able",
    "category": "FRONTEND / PUBLISHING · FINANCE",
    "filter": "frontend publishing",
    "period": "2023.09 — 2023.12",
    "company": "AbbeyRoad",
    "image": "img-kb.png",
    "page": "kb-sub.html",
    "description": "KB증권 M-able 웹·앱 구축 및 운영에 참여했습니다.",
    "tasks": [
      "신규 페이지 제작 및 기존 페이지 수정",
      "데이터 바인딩을 통한 화면 내 데이터 표시 및 UI 연동",
      "이미지·아이콘 작업, UI/UX 수정 및 버그 대응"
    ],
    "outcome": "서비스 출시를 위한 화면 구축과 운영에 기여했습니다.",
    "tags": [
      "HTML",
      "SCSS",
      "JavaScript",
      "구축 · 운영"
    ]
  },
  "gs": {
    "id": "gs",
    "title": "GS에너지 플러스",
    "category": "PUBLISHING · SERVICE OPERATIONS",
    "filter": "publishing",
    "period": "2023.01 — 2023.09",
    "company": "AbbeyRoad",
    "image": "img-gs.png",
    "page": "gs-sub.html",
    "description": "GS에너지 플러스 웹·앱 운영과 프로모션 화면 제작을 담당했습니다.",
    "tasks": [
      "신규·기존 페이지 제작 및 수정, 버그 대응",
      "이벤트 및 프로모션 페이지 제작"
    ],
    "outcome": "지속적인 화면 개선으로 안정적인 서비스 운영에 기여했습니다.",
    "tags": [
      "HTML",
      "SCSS",
      "JavaScript",
      "운영"
    ]
  },
  "sm": {
    "id": "sm",
    "title": "삼성SDS Brity Works",
    "category": "PUBLISHING · APP",
    "filter": "publishing",
    "period": "2022.04 — 2022.08",
    "company": "AbbeyRoad",
    "image": "img-sm.png",
    "page": "sm-sub.html",
    "description": "Brity Messenger 운영 프로젝트에서 React 기반 화면 수정에 참여했습니다.",
    "tasks": [
      "Brity Messenger 앱 운영",
      "React를 활용한 UI/UX 수정과 버그 대응"
    ],
    "outcome": "업무용 앱의 지속적인 화면 개선과 운영에 기여했습니다.",
    "tags": [
      "React",
      "UI/UX",
      "앱 운영"
    ]
  },
  "dillion": {
    "id": "dillion",
    "title": "DILLION META",
    "category": "PUBLISHING · SOLO PROJECT",
    "filter": "publishing",
    "period": "2022.09 — 2022.12",
    "company": "AbbeyRoad",
    "image": "img-dm.png",
    "page": "dm-sub.html",
    "description": "1인 프로젝트로 DILLION META 웹·앱의 전체 구축과 운영을 수행했습니다.",
    "tasks": [
      "전체 화면 구축 및 반응형 작업",
      "웹 접근성·표준 대응, UI/UX 개선 및 버그 수정"
    ],
    "outcome": "1인 프로젝트로 전체 구축을 수행해 서비스 출시에 기여했습니다.",
    "tags": [
      "1인 프로젝트",
      "반응형",
      "웹 접근성"
    ]
  },
  "ab": {
    "id": "ab",
    "title": "Abbeyroad 웹사이트",
    "category": "PUBLISHING · RESPONSIVE WEB",
    "filter": "publishing",
    "period": "2023.01 — 2023.08",
    "company": "AbbeyRoad",
    "image": "img-ab.png",
    "page": "ab-sub.html",
    "description": "Abbeyroad 신규 웹·앱의 전체 구축과 운영을 담당했습니다.",
    "tasks": [
      "전체 화면 구축 및 반응형 대응",
      "UI/UX 수정, 버그 대응 및 운영"
    ],
    "outcome": "신규 서비스 출시 및 운영을 수행했습니다.",
    "tags": [
      "반응형",
      "구축 · 운영"
    ]
  }
};
const isPublishingPortfolio = document.body.dataset.portfolio === 'publishing';
const publishingOrder = ['hiddentag-apps', 'kb', 'gs', 'builder', 'sm', 'dillion', 'ab', 'eye', 'platform', 'ai', 'qa', 'workflow'];
const publishingCopy = {
  'hiddentag-apps': {category:'PUBLISHING / FRONTEND · APP UI',filter:'publishing frontend',description:'HiddenTag·COP·Global 3종 앱의 웹뷰 화면과 UI/UX 리뉴얼을 수행했습니다. 앱별 메인 화면과 다국어 UI를 구현하고, AI 글쓰기·채팅 등 사용자 기능까지 연결했습니다.'},
  kb: {category:'PUBLISHING / FRONTEND · FINANCE',description:'금융 서비스의 신규 페이지 제작과 기존 화면 수정·운영을 담당했습니다. 이미지·아이콘과 UI/UX를 수정하고 JavaScript 데이터 바인딩을 함께 수행했습니다.'},
  gs: {category:'PUBLISHING · SERVICE & PROMOTION',description:'GS에너지 플러스 웹·앱의 신규·기존 화면과 이벤트·프로모션 페이지를 제작했습니다. 서비스 운영 과정의 UI 수정과 버그 대응을 수행했습니다.'},
  builder: {category:'PUBLISHING TOOL · VISUAL EDITOR',filter:'publishing automation',description:'퍼블리싱 실무의 반복 제작을 줄이기 위해 디자이너용 랜딩페이지 생성기를 개발했습니다. 텍스트·이미지·버튼 편집, 스타일 조정과 미리보기·번역·JSP 산출을 하나의 제작 흐름으로 연결했습니다.'},
  sm: {category:'PUBLISHING / REACT · APP UI',filter:'publishing frontend'},
  dillion: {category:'PUBLISHING · RESPONSIVE / SOLO'},
  ab: {category:'PUBLISHING · RESPONSIVE WEB'}
};
const portfolioProjects = isPublishingPortfolio
  ? Object.fromEntries(publishingOrder.map(id => [id, {...projects[id], ...publishingCopy[id]}]))
  : projects;
const list = document.querySelector('#project-list');
Object.values(portfolioProjects).forEach((project, index) => {
  const button = document.createElement('button');
  button.className = 'project';
  button.dataset.project = project.id;
  button.dataset.category = project.filter;
  const cardImage = project.coverImage || (project.image ? `../images/${project.image}` : null);
  const appScreens = project.id === 'hiddentag-apps' ? project.features[0].screens : null;
  const platformPreview = project.id === 'platform';
  const pairedPreview = project.previewScreens?.length;
  const visual = pairedPreview
    ? `<div class="paired-preview">${project.previewScreens.map(screen => `<img src="${screen.src}" alt="${screen.caption}" loading="lazy">`).join('')}</div>`
    : platformPreview
    ? `<div class="platform-preview"><img class="monitor-preview" src="../images/img-labelCustomer.png" alt="라벨고객사 관제 2.0 화면" loading="lazy"><img class="revenue-preview" src="../images/img-Admob.jpg" alt="AdMob 월 최대 광고 수익 US$1,803.00" loading="lazy"></div>`
    : appScreens
    ? `<div class="app-trio">${appScreens.map((screen, i) => `<div class="app-trio-item"><img src="${screen.src}" alt="${screen.caption}" loading="lazy"><span>${['HiddenTag', 'COP', 'Global'][i]}</span></div>`).join('')}</div>`
    : cardImage
    ? `<img src="${cardImage}" alt="${project.title} 화면" loading="lazy">`
    : `<div class="project-cover cover-${index % 3}"><span>${project.company} / ${project.label}</span><strong>${project.visual}</strong><span class="cover-note">PROJECT OVERVIEW · 이미지 추가 예정</span></div>`;
  button.innerHTML = `<div class="project-image ${cardImage || platformPreview || pairedPreview ? 'silver' : 'editorial-cover'}${project.coverImage ? ' app-preview' : ''}${platformPreview ? ' platform-preview-card' : ''}${pairedPreview ? ' paired-preview-card' : ''}">${visual}<span class="open-mark" aria-hidden="true">+</span></div><div class="project-meta"><span>${project.category}</span><span>${project.company}</span></div><h3>${project.title}</h3><p>${project.period}</p>`;
  list.append(button);
});
document.querySelector('#project-count').textContent = Object.keys(portfolioProjects).length;
const dialog = document.querySelector('#project-dialog');
let opener;
function renderProjectDetails(project) {
  const container = document.querySelector('#dialog-details');
  container.replaceChildren();
  container.hidden = !project.features?.length && !project.development?.length;
  if (container.hidden) return;
  for (const feature of project.features || []) {
    const section = document.createElement('section');
    section.className = 'feature-section';
    const label = document.createElement('p');
    label.className = 'feature-label';
    label.textContent = feature.label;
    const title = document.createElement('h3');
    title.textContent = feature.title;
    const body = document.createElement('p');
    body.className = 'feature-description';
    body.textContent = feature.body;
    section.append(label, title, body);
    const gallery = document.createElement('div');
    gallery.className = 'feature-gallery ' + feature.layout;
    for (const screen of feature.screens || []) {
      if (!screen.src) continue;
      const figure = document.createElement('figure');
      const image = document.createElement('img');
      image.src = screen.src;
      image.alt = screen.caption;
      image.loading = 'lazy';
      image.decoding = 'async';
      const caption = document.createElement('figcaption');
      caption.textContent = screen.caption;
      figure.append(image, caption);
      gallery.append(figure);
    }
    if (gallery.childElementCount) section.append(gallery);
    if (feature.result) {
      const result = document.createElement('div');
      result.className = 'feature-result';
      const heading = document.createElement('h4');
      heading.textContent = '결과와 기여';
      const text = document.createElement('p');
      text.textContent = feature.result;
      result.append(heading, text);
      section.append(result);
    }
    container.append(section);
  }
  if (project.development?.length) {
    const section = document.createElement('section');
    section.className = 'implementation-section';
    const label = document.createElement('p');
    label.className = 'feature-label';
    label.textContent = 'FRONTEND DEVELOPMENT';
    const title = document.createElement('h3');
    title.textContent = '화면 뒤의 구현';
    section.append(label, title);
    for (const item of project.development) {
      const article = document.createElement('article');
      const heading = document.createElement('h4');
      heading.textContent = item.title;
      const body = document.createElement('p');
      body.textContent = item.body;
      article.append(heading, body);
      section.append(article);
    }
    container.append(section);
  }
}
list.addEventListener('click', event => {
  const button = event.target.closest('[data-project]');
  if (!button) return;
  const project = portfolioProjects[button.dataset.project];
  opener = button;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-category').textContent = project.category;
  document.querySelector('#dialog-description').textContent = project.description;
  document.querySelector('#dialog-period').textContent = `${project.company} · ${project.period}`;
  document.querySelector('#dialog-outcome').textContent = project.outcome;
  document.querySelector('#dialog-tasks').replaceChildren(...project.tasks.map(task => {const li=document.createElement('li');li.textContent=task;return li;}));
  const image = document.querySelector('#dialog-image');
  image.hidden = !project.image;
  if (project.image) {image.src = '../images/' + project.image;image.alt = project.title + ' 프로젝트 화면';}
  document.querySelector('#dialog-tags').replaceChildren(...project.tags.map(tag => {const span=document.createElement('span');span.textContent=tag;return span;}));
  renderProjectDetails(project);
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('modal-open');
});
document.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {if(event.target===dialog){const b=dialog.getBoundingClientRect();if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)dialog.close();}});
dialog.addEventListener('close', () => {document.body.classList.remove('modal-open');opener?.focus();});
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(item => {const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});
  list.querySelectorAll('[data-project]').forEach(project => {project.hidden=button.dataset.filter!=='all'&&!project.dataset.category.split(' ').includes(button.dataset.filter);});
}));
document.querySelector('#year').textContent = new Date().getFullYear();
// Hide while moving down; reveal when scrolling pauses or reverses.
const header = document.querySelector('.header');
let previousScrollY = Math.max(0, window.scrollY);
let headerIdleTimer;
function revealHeader() {
  header.classList.remove('is-hidden');
}
window.addEventListener('scroll', () => {
  const currentY = Math.max(0, window.scrollY);
  clearTimeout(headerIdleTimer);
  if (currentY > previousScrollY && currentY > header.offsetHeight && !header.contains(document.activeElement)) {
    header.classList.add('is-hidden');
  } else {
    revealHeader();
  }
  previousScrollY = currentY;
  headerIdleTimer = setTimeout(revealHeader, 220);
}, { passive: true });
header.addEventListener('focusin', revealHeader);

const marquee = document.querySelector('.logo-marquee');
const marqueeToggle = document.querySelector('.marquee-toggle');
marqueeToggle.addEventListener('click', () => {
  const paused = marquee.classList.toggle('is-paused');
  marqueeToggle.setAttribute('aria-pressed', String(paused));
  marqueeToggle.textContent = paused ? '애니메이션 재생' : '애니메이션 일시정지';
});

const emailButton = document.querySelector('.contact-email');
const copyStatus = document.querySelector('.email-action');
let copyStatusTimer;
emailButton.addEventListener('click', async () => {
  const email = 'kmanpysev20@gmail.com';
  clearTimeout(copyStatusTimer);
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(email);
    } else {
      const field = document.createElement('textarea');
      field.value = email;
      field.style.cssText = 'position:fixed;left:0;top:0;opacity:0;font-size:16px';
      field.setAttribute('aria-label', '복사할 이메일 주소');
      document.body.append(field);
      field.select();
      try {
        if (!document.execCommand('copy')) throw new Error('Copy unavailable');
      } finally {
        field.remove();
        emailButton.focus({ preventScroll: true });
      }
    }
    copyStatus.textContent = '복사했어요';
    emailButton.classList.add('is-copied');
    copyStatusTimer = setTimeout(() => {
      copyStatus.textContent = '주소 복사';
      emailButton.classList.remove('is-copied');
    }, 3000);
  } catch {
    emailButton.classList.remove('is-copied');
    copyStatus.textContent = '복사 실패';
    copyStatusTimer = setTimeout(() => {
      copyStatus.textContent = '주소 복사';
    }, 3000);
  }
});
