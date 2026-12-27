// 사이트에 나오는 소개·경력·기술. 문구는 여기서 고치면 된다.
// MCP·Skill 프로젝트는 각 저장소의 showcase/ 에서 빌드할 때 가져온다 (showcase.config.json).

export const profile = {
  name: "이운호",
  nameEn: "Woonho Lee",
  role: "Software Developer",
  // 첫 화면에서 직무와 담당 분야를 짧게 소개한다.
  headline: ["서비스를 개발하고,", "데이터와 시스템을", "연결합니다."],
  email: "9woonho8@gmail.com",
  github: "https://github.com/98Woonho",
  // 이력서 PDF. public/ 에 파일을 넣고 경로를 적으면 첫 화면과 메뉴에 '이력서' 버튼이 생긴다 (예: "/resume.pdf")
  resume: "/resume.pdf",
  // 첫 화면 하단에 보여줄 대표 성과. 문구는 각 사례 내용에서 가져오고, to 는 사례 위치로 연결한다.
  proof: [
    { label: "업무 자동화", text: "매일 옮겨 적던 사이트 데이터를 ERP 서버가 자동으로 수집·저장", to: "/work/erp#case-auto" },
    { label: "ERP 보안", text: "공유 사용자 DB를 쓰는 두 ERP의 평문 비밀번호를 BCrypt 해시로 전환", to: "/work/erp#case-1" },
    { label: "ERP 통신", text: "라이브러리 수정 없이 통신 형식을 바꿔 데이터량 36.3MB → 7.9MB", to: "/work/erp#case-2" },
  ],
};

export const experience = [
  {
    period: "2025.03 ~ 현재",
    title: "소프트웨어 개발자",
    org: "태영운송그룹 전산실",
    rank: "계장", // 직급. 경력증명서 표기와 맞춘다
    body: "ERP 기능 개발·유지보수와 웹 전환, 모바일 앱·백엔드 개발을 담당합니다. 장비·외부 시스템의 데이터 연동, 수집 파이프라인 운영, 서버·보안 환경 구축을 함께 맡고 있습니다.",
  },
  {
    period: "2024.05 - 2024.07",
    title: "자바 백엔드 개발자 양성과정",
    org: "코리아 IT 아카데미 대구",
  },
  {
    period: "2023.06 - 2024.03",
    title: "웹개발 과정",
    org: "코리아 IT 아카데미 대구",
  },
];

export const skills = [
  {
    group: "Backend",
    items: ["Java", "Spring Boot", "Oracle · PL/SQL", "MyBatis"],
  },
  {
    group: "Web · Mobile",
    items: ["TypeScript", "React", "Flutter · Dart", "Riverpod", "FCM"],
  },
  {
    group: "AI · 에이전트 도구",
    items: ["Claude Code", "frontend-design", "ponytail", "CLAUDE.md", "MCP SDK", "Spring AI", "JSqlParser", "Claude Skill"],
  },
  {
    group: "운영 · 배포",
    items: ["Linux", "Nginx", "Accordion", "IPsec VPN", "Python", "GitHub Actions"],
  },
];

/** 진행 중이거나 운영 중인 항목에 강조 배지를 단다 */
export const isLive = (status) => status === "진행 중" || status === "운영 중";

// 실무 프로젝트 (사내 개발, 소스 비공개). 회사명은 경력에 적고, 내부 시스템·서비스명은 일반화해서 적는다.
// 사내 시스템 보안을 위해 화면 스크린샷은 비공개하며, 시스템 아키텍처(flows)와 역할 위주로 정리한다.
// 통합 전 상세 주소와 사례 링크를 새 위치로 연결한다.
export const workProjectRedirects = {
  "web-erp": {
    id: "erp",
    hashes: { "#case-1": "#case-3", "#case-2": "#highlights" },
  },
  "legacy-erp": {
    id: "erp",
  },
  "erp-security": {
    id: "erp",
  },
  "app-server": {
    id: "mobile-app",
    hash: "#deployment",
    hashes: { "#overview": "#deployment", "#cases": "#deployment", "#case-1": "#deployment" },
  },
  "dtg-pipeline": {
    id: "data-integration",
    hash: "#dtg",
    hashes: { "#case-1": "#dtg", "#case-2": "#dtg", "#case-3": "#dtg", "#case-4": "#dtg" },
  },
  "card-data-vpn": {
    id: "data-integration",
    hash: "#card-data",
    hashes: { "#case-1": "#card-data", "#case-2": "#card-data" },
  },
  "alcohol-device-integration": {
    id: "data-integration",
    hash: "#device",
    hashes: { "#case-1": "#device", "#case-2": "#device" },
  },
};

/** 사례는 문제·조치·결과 세 줄로 통일한다. */
const rows = (problem, action, result) => [
  { label: "문제", text: problem },
  { label: "조치", text: action },
  { label: "결과", text: result },
];

export const workProjects = [
  {
    id: "erp",
    name: "ERP 개발·웹 전환",
    period: "2025.03 ~ 현재",
    status: "진행 중",
    kind: "웹 · 사내 프로젝트",
    summary: "MiPlatform 기반 ERP를 개발·유지보수하고, 업무 화면과 웹메일을 웹으로 전환합니다.",
    role: "ERP 기능 개발·유지보수, 웹 업무 화면·웹메일 구현, 인증·보안 개선",
    development: "MiPlatform 작업은 직접 개발·유지보수했습니다. 웹 ERP 구현에는 주로 Claude Code를 활용하며, 기능과 UI를 직접 확인하고 요구사항에 맞게 수정·검증합니다.",
    // 카드에는 앞의 5개만 보여준다
    tech: ["Java", "Spring Boot", "React", "Oracle", "MiPlatform", "TypeScript", "MyBatis", "Servlet"],
    flows: [
      {
        title: "웹 ERP 서비스 구조",
        steps: [
          { label: "사용자 브라우저", sub: "React 19 SPA" },
          { label: "웹 서버 / 프록시", sub: "Nginx" },
          { label: "API 백엔드", sub: "Spring Boot · JWT" },
          { label: "업무 기능", sub: "조회 · 웹메일 · 권한" },
          { label: "사내 Oracle DB", sub: "MyBatis · JPA" },
        ],
      },
    ],
    cases: [
      {
        anchor: "case-auto",
        tag: "업무 자동화",
        title: "외부 사이트 데이터 수기 입력 자동화",
        rows: rows(
          "사용자들이 매일 특정 사이트의 데이터를 ERP에 옮겨 적고 있었습니다.",
          "팀 회의에서 수집 가능성을 검토한 뒤, ERP 서버가 웹 스크래핑으로 가져와 DB에 자동 저장하도록 했습니다.",
          "옮겨 적던 데이터가 자동으로 저장되어 사용자들이 크게 만족했습니다.",
        ),
      },
      {
        anchor: "case-1",
        tag: "보안",
        title: "공유 사용자 DB를 사용하는 두 ERP의 BCrypt 전환",
        rows: rows(
          "두 ERP가 같은 사용자 테이블의 평문 비밀번호를 사용해, 한쪽만 바꾸면 다른 쪽에서 로그인할 수 없었습니다.",
          "두 ERP의 저장·검증 경로를 BCrypt 해시로 함께 변경했습니다. 컬럼 길이를 늘리고 평문 계정만 일괄 변환했습니다.",
          "모든 계정이 해시로 저장됐고, 전환 후 두 ERP에서 로그인과 비밀번호 변경이 정상 동작하는 것을 확인했습니다.",
        ),
      },
      {
        anchor: "case-2",
        tag: "통신량 개선",
        title: "설정 파일로 통신 형식을 XML에서 바이너리로 변경",
        rows: rows(
          "불필요한 메타데이터가 포함된 평문 XML로 통신했고, 설정은 원본 소스가 없는 라이브러리 안에 고정돼 있었습니다.",
          "같은 패키지 경로에 platform.properties를 추가해, 라이브러리 수정 없이 통신 형식을 바이너리로 바꿨습니다.",
          "Fiddler로 측정한 통신 데이터량이 36.3MB에서 7.9MB로 약 78% 줄었습니다. 바이너리 전환은 암호화와 별개입니다.",
        ),
      },
    ],
    highlights: [
      {
        anchor: "case-3",
        title: "사고관리 웹 전환",
        body: "사고 조회·등록, 지도·현장사진, Excel 내보내기를 구현하고 전자결재 기안으로 연결했습니다.",
      },
      {
        title: "ERP 내장 웹메일",
        body: "스레드 보기, 스팸 차단, 예약 발송, 첨부 ZIP·.eml 내보내기를 구현했습니다.",
      },
      {
        title: "음주측정 · 출입내역 조회",
        body: "측정 결과와 출입내역 조회 화면을 구현했습니다. 장비 연동은 사무실 테스트 완료, 현장 적용 전입니다.",
      },
    ],
  },
  {
    id: "mobile-app",
    name: "ERP 연동 모바일 앱·백엔드",
    period: "2026.04 ~ 현재",
    status: "진행 중",
    kind: "모바일 · 사내 프로젝트",
    summary: "기존 ERP 기능을 모바일로 제공하는 Flutter 앱과 Spring Boot 서버를 개발합니다.",
    role: "앱·서버 개발, ERP 연동, 배포와 장애 대응",
    development: "앱과 서버 구현에 주로 Claude Code를 활용합니다. 에이전트의 검증 이후에도 기능과 UI를 직접 확인하고, 요청한 동작과 화면에 맞게 수정·검증합니다.",
    tech: ["Flutter", "Spring Boot", "Oracle", "FCM", "Riverpod", "Dart", "Accordion", "Nginx", "Rocky Linux"],
    flows: [
      {
        title: "모바일 앱 연동 아키텍처",
        steps: [
          { label: "모바일 앱", sub: "Flutter · 역할별 메뉴" },
          { label: "Accordion 내 Nginx", sub: "앱 서버로 요청 전달" },
          { label: "앱 백엔드", sub: "Spring Boot · FCM" },
          { label: "기존 ERP API", sub: "업무 규칙 중계" },
          { label: "사내 Oracle DB", sub: "내부망 연동" },
        ],
      },
    ],
    cases: [
      {
        anchor: "case-1",
        tag: "인증",
        title: "동시에 발생하는 토큰 갱신 요청을 한 번으로 통합",
        rows: rows(
          "여러 API 요청에서 토큰 만료가 함께 확인되면, 사용할 때마다 바뀌는 리프레시 토큰으로 갱신 요청이 중복될 수 있었습니다.",
          "앱에서 진행 중인 토큰 갱신을 공유하고, 서버는 리프레시 토큰을 해시로 저장해 사용할 때마다 교체하도록 했습니다.",
          "갱신 요청은 한 번만 보내고, 나머지 요청은 결과를 기다린 뒤 재시도합니다.",
        ),
      },
      {
        anchor: "case-3",
        tag: "저장 처리",
        title: "응답이 끊긴 저장 요청의 처리 결과 확인",
        rows: rows(
          "저장 요청의 응답이 늦거나 끊겨도 서버에는 저장됐을 수 있어, 다시 저장하면 중복 처리될 수 있었습니다.",
          "시간 초과나 서버 오류가 나면 화면별로 지정한 방법으로 저장 여부를 확인하는 공통 처리를 구현했습니다.",
          "다시 조회할 수 있는 기능에서는 저장 여부를 확인하고, 확인할 수 없으면 관리자에게 문의하도록 안내합니다.",
        ),
      },
    ],
    highlights: [
      {
        anchor: "case-2",
        title: "ERP 업무 규칙 재사용",
        body: "업무 규칙은 ERP에 두고 앱 서버가 API를 중계하며, 결재 문서 화면은 ERP와 같은 코드로 빌드합니다.",
      },
      {
        title: "현장 사고 접수",
        body: "사진 촬영·크기 조정, GPS 기반 주소 입력, 여러 파일 업로드를 구현했습니다.",
      },
      {
        anchor: "deployment",
        title: "Accordion을 통한 앱 서버 배포",
        body: "Accordion으로 앱 서버를 배포하고, 솔루션 내 Nginx의 프록시 설정을 관리합니다.",
      },
    ],
    validation: "현재 개발·내부 테스트 중이며, 테스트 인원은 1명입니다.",
  },
  {
    id: "data-integration",
    // 홈의 /#work-ops 링크가 가리키는 카드
    anchor: "work-ops",
    name: "데이터 수집·연동",
    period: "2025.05 ~ 현재",
    // 사례마다 운영 상태가 달라 프로젝트 배지(status)는 두지 않고 tag 에 적는다
    kind: "데이터 수집 · 연동",
    summary: "운행기록계 데이터 수집을 운영하고, 교통카드 파일 적재와 장비 연동 프로그램을 구현했습니다.",
    role: "데이터 수집 운영, 파일 파싱·DB 적재 개발, 장비 수신 프로그램 개발",
    tech: ["Python", "Oracle", "PL/SQL", "MQTT", "RS232", "SFTP", "Shell · cron", "Oracle Scheduler"],
    cases: [
      {
        anchor: "dtg",
        tag: "DTG · 운영 중",
        title: "GPS 수집 주기 단축과 오래된 데이터 자동 삭제",
        rows: rows(
          "운행기록계의 GPS를 3분 간격으로 수집했고, 간격을 줄이면 늘어나는 데이터를 관리해야 했습니다.",
          "수집 주기를 1분으로 줄이고, 3개월이 지난 데이터를 1만 건씩 나눠 삭제하는 프로시저를 Oracle 스케줄러에 등록했습니다.",
          "1분 간격으로 위치를 기록하고, 오래된 데이터는 매일 자정에 자동 삭제됩니다.",
        ),
      },
      {
        anchor: "card-data",
        tag: "교통카드 · 구축 완료",
        title: "SFTP로 받은 교통카드 데이터 파일의 자동 적재",
        rows: rows(
          "교통카드 사업자가 매일 보내는 데이터 파일을 받아 DB에 적재할 환경이 필요했습니다.",
          "SFTP 수신 파일을 파싱해 Oracle에 적재하는 Python·Shell 프로그램을 만들고 cron에 등록했습니다.",
          "수신 파일이 스케줄에 따라 자동 적재되고, 처리 디렉터리와 로그로 결과를 확인할 수 있습니다.",
        ),
      },
      {
        anchor: "device",
        tag: "장비 연동 · 사무실 테스트 완료, 현장 적용 전",
        title: "음주측정기와 안면인식 단말기의 이력 연결",
        rows: rows(
          "통신 방식이 다른 두 장비(RS232, MQTT)의 기록을 연결해야 음주측정자를 알 수 있었습니다.",
          "Python 수신 프로그램으로 각각 Oracle에 적재하고, 안면인식 후 20초 이내의 음주측정 결과를 해당 사원과 매칭했습니다.",
          "사무실의 Windows 11 노트북에 장비를 연결해 매칭과 DB 적재를 확인했습니다. 현장 적용 전입니다.",
        ),
      },
    ],
  },
];
