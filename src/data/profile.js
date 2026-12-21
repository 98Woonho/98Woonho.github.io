// 사이트에 나오는 소개·경력·기술. 문구는 여기서 고치면 된다.
// MCP·Skill 프로젝트는 각 저장소의 showcase/ 에서 빌드할 때 가져온다 (showcase.config.json).

export const profile = {
  name: "이운호",
  nameEn: "Woonho Lee",
  role: "Software Developer",
  // 첫 화면에서 직무와 담당 분야를 짧게 소개한다.
  headline: ["서비스를 개발하고,", "데이터와 시스템을", "연결합니다."],
  current: { org: "태영운송그룹 전산실", since: "2025.03" },
  focus: ["웹 · 모바일 풀스택", "운영 · 인프라", "AI 에이전트 도구"],
  intro: [
    "웹·모바일 서비스와 API를 개발하고, 데이터 수집·연동과 서버 운영을 담당합니다. MiPlatform 기반 ERP는 직접 개발·유지보수했으며, 최근 웹·모바일 개발과 개인 프로젝트는 주로 Claude Code를 활용합니다. 기능과 UI를 직접 확인하며 요구사항에 맞게 결과물을 개선합니다.",
  ],
  email: "9woonho8@gmail.com",
  github: "https://github.com/98Woonho",
  // 이력서 PDF. public/ 에 파일을 넣고 경로를 적으면 첫 화면과 메뉴에 '이력서' 버튼이 생긴다 (예: "/resume.pdf")
  resume: "/resume.pdf",
  // 첫 화면 하단에 보여줄 대표 성과. 문구는 각 사례 내용에서 가져오고, to 는 사례 위치로 연결한다.
  proof: [
    { label: "ERP 보안", text: "공유 사용자 DB를 쓰는 두 ERP의 평문 비밀번호를 BCrypt 해시로 전환", to: "/work/erp#case-1" },
    { label: "ERP 통신", text: "라이브러리 수정 없이 통신 형식을 바꿔 데이터량 36.3MB → 7.9MB", to: "/work/erp#case-2" },
    { label: "MCP 서버", text: "npm 배포·MCP Registry 등록까지 마친 에이전트 도구 2종", to: "/#ai-tools" },
  ],
};

export const aiCapabilities = {
  title: "AI 에이전트를 실무 개발에 활용합니다.",
  summary: "Claude Code를 활용해 웹·모바일 서비스와 개인 프로젝트를 개발합니다. 직접 기능과 UI를 확인하고, 작업에 맞는 스킬과 프로젝트 규칙을 구성해 요구사항에 맞는 결과물로 개선합니다.",
  competencies: [
    {
      title: "요구사항을 기준으로 직접 검증",
      body: "직접 생성·조회·수정·삭제(CRUD)를 수행하고 UI가 요구사항과 일치하는지 확인합니다. 테스트 통과 보고 후에도 요청과 다른 구현을 발견한 경험을 바탕으로, 수정 요청을 구체화합니다.",
    },
    {
      title: "작업에 맞는 스킬 활용",
      body: "UI 구현에는 frontend-design을, 코드 리뷰와 코드 간소화에는 ponytail 등 다양한 스킬을 활용합니다. 작업 목적에 맞는 스킬을 적용해 구현과 검토를 보완해 왔습니다.",
    },
    {
      title: "반복되는 문제를 규칙으로 정리",
      body: "자주 발생하는 문제는 프로젝트별 CLAUDE.md에 개발 규칙으로 남겼습니다. 같은 문제가 반복되지 않도록, 이후 작업에서도 참고할 기준을 정리하고 보완해 왔습니다.",
    },
  ],
  projects: [
    { label: "ERP 웹 전환", to: "/work/erp" },
    { label: "ERP 연동 모바일 앱", to: "/work/mobile-app" },
    { label: "korea-transit-mcp", to: "/projects/korea-transit-mcp" },
    { label: "db-scout-mcp", to: "/projects/db-scout-mcp" },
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
    body: "NCS 기반 교육 과정에서 Spring Boot로 쇼핑몰 웹 서비스를 클론 코딩하고 팀 프로젝트를 진행했습니다.",
  },
  {
    period: "2023.06 - 2024.03",
    title: "웹개발 과정",
    org: "코리아 IT 아카데미 대구",
    body: "Java, C, Python 기초와 Spring Boot 웹 개발을 배우고, React와 Node.js로 웹 사이트를 만들었습니다.",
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
};

export const workProjects = [
  {
    id: "erp",
    group: "app",
    name: "ERP 개발·웹 전환",
    period: "2025.03 ~ 현재",
    status: "진행 중",
    kind: "웹 · 사내 프로젝트",
    tagline: "레거시 ERP를 유지보수하고, 업무 화면과 웹메일을 웹 기반으로 전환합니다.",
    summary: "MiPlatform·Servlet 기반 ERP의 업무 기능을 개발·유지보수했습니다. 2026년 8월부터 팀의 ERP 웹 전환 프로젝트에서 조회·등록 화면과 웹메일을 담당하며, 인증·보안 개선을 함께 진행했습니다.",
    role: "ERP 기능 개발·유지보수, 웹 업무 화면·웹메일 구현, 인증·보안 개선",
    development: "MiPlatform 작업은 직접 개발·유지보수했습니다. 웹 ERP 구현에는 주로 Claude Code를 활용하며, 기능과 UI를 직접 확인하고 요구사항에 맞게 수정·검증합니다.",
    tech: ["Java", "Spring Boot", "React", "TypeScript", "MyBatis", "Oracle", "MiPlatform", "Servlet"],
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
      {
        title: "사내 ERP 로그인 · 통신 구조",
        steps: [
          { label: "CS 클라이언트", sub: "MiPlatform" },
          { label: "통신 구간", sub: "XML → 바이너리" },
          { label: "애플리케이션 서버", sub: "Servlet · BCrypt 검증" },
          { label: "공용 사용자 테이블", sub: "BCrypt 해시 (60자)" },
          { label: "웹 ERP", sub: "같은 해시로 검증" },
        ],
        note: "각 번호를 누르면 해당 구간의 개선 사례로 이동합니다.",
      },
    ],
    cases: [
      {
        tag: "보안",
        title: "공유 사용자 DB를 사용하는 두 ERP의 BCrypt 전환",
        summary: "두 ERP의 인증과 비밀번호 저장 경로를 함께 변경하고, 기존 계정의 평문 비밀번호를 BCrypt 해시로 전환했습니다.",
        compare: {
          kind: "text",
          label: "DB에 저장되는 비밀번호",
          before: {
            text: "myPass123",
            note: "평문 그대로",
          },
          after: {
            text: "$2a$10$ + 솔트 22자 + 해시 31자",
            note: "60자 BCrypt 해시 (형식 예시)",
          },
        },
        at: { flow: 1, step: 3 },
        rows: [
          { label: "문제", text: "비밀번호가 DB에 평문으로 저장돼 있었습니다. 레거시 ERP와 웹 ERP가 같은 사용자 테이블을 사용하므로, 저장 방식과 검증 방식을 한쪽만 바꾸면 다른 쪽에서 로그인할 수 없었습니다." },
          { label: "적용", text: "비밀번호를 복호화할 필요가 없어 BCrypt를 선택했습니다. 레거시 ERP의 jBCrypt와 웹 ERP의 BCryptPasswordEncoder가 공통 형식($2a$, cost 10)의 해시를 검증하도록 구성하고, 기존 SQL의 비밀번호 직접 비교를 애플리케이션의 해시 검증으로 변경했습니다." },
          { label: "저장 경로", text: "사용자 등록, 비밀번호 변경과 임시비밀번호 발급 시 해시로 저장하도록 변경했습니다. 임시비밀번호는 사용자에게 발송할 값과 DB에 저장할 해시를 구분해 처리했습니다." },
          { label: "전환 시 조치", text: "60자 해시를 저장할 수 있도록 컬럼 길이를 늘리고, 비밀번호가 평문으로 남아 있는 계정만 일괄 변환했습니다. 입력값을 소문자로 바꾸는 화면 속성은 해시값을 바꿀 수 있어 제거했습니다." },
          { label: "검증", text: "모든 계정의 비밀번호가 해시로 저장됐는지 확인했습니다. 같은 비밀번호를 설정한 두 테스트 계정에 서로 다른 해시값이 생성되는지, 전환 후 두 ERP에서 로그인과 비밀번호 변경이 정상 동작하는지도 확인했습니다." },
        ],
      },
      {
        tag: "통신량 개선",
        title: "설정 파일로 통신 형식을 XML에서 바이너리로 변경",
        summary: "라이브러리 수정 없이 통신 형식을 바꿔, 변경 전후 측정한 통신 데이터량을 약 78% 줄였습니다.",
        compare: {
          kind: "bar",
          unit: "MB",
          label: "통신 형식 변경 전후 데이터량",
          before: {
            value: 36.3,
            text: "평문 XML",
          },
          after: {
            value: 7.9,
            text: "바이너리",
          },
        },
        at: { flow: 1, step: 1 },
        rows: [
          { label: "제약", text: "데이터를 평문 XML로 주고받았고, 여기에 불필요한 메타데이터가 포함돼 있었습니다. 통신 설정이 라이브러리 내부에 고정돼 있었지만 원본 소스가 없어 직접 수정하거나 빌드할 수 없었습니다." },
          { label: "변경", text: "프로젝트 내 동일한 패키지 경로에 platform.properties를 추가하고, contentType을 bin으로 지정해 통신 형식을 변경했습니다." },
          { label: "검증", text: "Fiddler로 확인한 통신 데이터량이 36.3MB에서 7.9MB로 약 78% 감소했습니다. 변경 전후 기록된 통신 데이터량을 기준으로 한 수치이며, 바이너리 전환은 암호화와 별개입니다." },
        ],
      },
    ],
    highlights: [
      {
        anchor: "case-3",
        title: "사고관리 웹 전환",
        body: "사고 조회·등록·수정, 지도 위치 선택, 현장사진 관리와 Excel 내보내기를 구현했습니다. 기존 A4 보고서 양식을 유지하고, 사고 자료를 전자결재 기안으로 연결했습니다.",
      },
      {
        title: "교통안전 조회",
        body: "조직별로 조회할 수 있는 데이터 범위를 적용한 대시보드와 개인별 운전 진단을 구현했습니다. 진단 조회는 서버에서도 권한을 검증하며, 집계 쿼리를 개선해 DB 로그가 급증하던 문제를 해결했습니다.",
      },
      {
        title: "ERP 내장 웹메일",
        body: "스레드 보기, 스팸 차단, 예약 발송, 사용자별 용량 제한, 첨부 ZIP 다운로드와 .eml 내보내기를 구현했습니다.",
      },
      {
        title: "음주측정 모니터링 · 출입내역 조회",
        body: "장비 연동으로 수집한 음주측정 결과와 안면인식 출입내역을 조회하는 화면을 구현했습니다. 측정 상세 정보와 체온을 확인하고, 출발 30분 전까지 측정하지 않은 승무사원을 알려주는 기능도 추가했습니다.",
      },
      {
        title: "공제 요율 관리",
        body: "요율표 Excel 업로드·확정 기능을 구현했습니다.",
      },
    ],
    images: [],
  },
  {
    id: "mobile-app",
    group: "app",
    name: "ERP 연동 모바일 앱·백엔드",
    period: "2026.04 ~ 현재",
    status: "진행 중",
    kind: "모바일 · 사내 프로젝트",
    tagline: "기존 ERP와 연동하는 Flutter 앱과 Spring Boot 서버를 개발합니다.",
    summary: "전자결재·급여명세·업무 접수 등 기존 ERP 기능을 모바일로 제공하는 앱과 서버를 개발합니다. Flutter·Spring Boot 기반 구현, ERP API 연동, 서버 배포와 장애 대응을 담당합니다.",
    role: "앱·서버 개발, ERP 연동, 배포와 장애 대응",
    development: "앱과 서버 구현에 주로 Claude Code를 활용합니다. 에이전트의 검증 이후에도 기능과 UI를 직접 확인하고, 요청한 동작과 화면에 맞게 수정·검증합니다.",
    tech: ["Flutter", "Dart", "Riverpod", "Spring Boot", "Oracle", "FCM", "Accordion", "Nginx", "Rocky Linux"],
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
        tag: "장애 대응",
        title: "Nginx 업그레이드 후 앱 접속 장애 복구",
        summary: "업그레이드 과정에서 초기화된 프록시 대상 주소를 직접 확인하고, 앱 서버 주소로 복원했습니다.",
        anchor: "case-4",
        at: { flow: 0, step: 1 },
        rows: [
          { label: "배경", text: "보안 취약점 대응을 위해 Accordion 내 Nginx 버전을 업그레이드한 뒤 앱에 접속할 수 없는 문제가 발생했습니다." },
          { label: "원인 확인", text: "nginx.conf의 proxy_pass 설정이 앱 서버 주소에서 localhost로 초기화된 것을 직접 발견했습니다. 앱의 요청이 앱 서버로 전달되지 않는 상태였습니다." },
          { label: "조치·결과", text: "proxy_pass가 앱 서버를 가리키도록 설정을 변경해 앱 접속을 복구했습니다." },
        ],
      },
      {
        tag: "인증",
        title: "동시에 발생하는 토큰 갱신 요청을 한 번으로 통합",
        summary: "여러 API 요청에서 토큰 만료가 확인되면, 한 번만 토큰을 갱신하고 각 요청을 재시도하도록 했습니다.",
        anchor: "case-1",
        at: { flow: 0, step: 2 },
        rows: [
          { label: "문제", text: "여러 API 요청 중 인증 토큰이 만료되면 갱신 요청도 동시에 발생할 수 있습니다. 사용할 때마다 바뀌는 리프레시 토큰을 여러 요청이 함께 사용하는 상황을 처리해야 했습니다." },
          { label: "구현", text: "앱에서 진행 중인 토큰 갱신을 공유해 갱신 요청을 한 번만 보내고, 나머지 요청은 결과를 기다린 뒤 재시도하도록 구현했습니다. 서버는 리프레시 토큰을 해시로 저장하고 사용할 때마다 교체합니다." },
        ],
      },
      {
        tag: "저장 처리",
        title: "응답이 끊긴 저장 요청의 처리 결과 확인",
        summary: "응답 시간이 초과되면 기능별로 정한 방법에 따라 서버에 실제로 저장됐는지 확인합니다.",
        at: { flow: 0, step: 2 },
        rows: [
          { label: "문제", text: "사고 접수 등 저장 요청의 응답이 늦거나 끊겨도 서버에서는 이미 저장됐을 수 있습니다. 이때 실패로 단정해 다시 저장하면 중복 처리로 이어질 수 있습니다." },
          { label: "구현", text: "저장 요청 중 시간 초과나 서버 오류가 발생하면, 각 화면에서 지정한 방법으로 저장 여부를 확인하도록 공통 처리를 구현했습니다. 결과를 확인할 수 없을 때는 관리자에게 문의하도록 안내합니다." },
          { label: "적용 범위", text: "저장 여부를 다시 조회할 수 있는 기능에 적용했습니다. 결재 승인처럼 되돌리기 어려운 작업은 재조회만으로 중복 실행을 막을 수 없어, 요청 ID를 이용한 별도 처리가 필요합니다." },
        ],
        anchor: "case-3",
      },
    ],
    highlights: [
      {
        anchor: "case-2",
        title: "ERP 업무 규칙 재사용",
        body: "업무 규칙은 ERP에 두고 앱 서버에서 API를 중계합니다. 앱에 필요한 접근 제한과 오류 안내를 처리하고, 결재 문서 화면도 ERP와 같은 코드로 빌드합니다.",
      },
      {
        title: "현장 사고 접수",
        body: "사진 촬영·크기 조정, GPS 기반 주소 입력, 여러 파일 업로드를 사고 접수 과정에서 처리하도록 구현했습니다.",
      },
      {
        title: "버스 위치와 알림",
        body: "공공 API로 조회한 버스 위치를 잠시 캐시해 사용합니다. 사용자 역할에 따라 메뉴를 표시하고, 푸시 알림을 누르면 로그인 상태를 확인한 뒤 해당 화면으로 이동하도록 구현했습니다.",
      },
      {
        anchor: "deployment",
        title: "Accordion을 통한 앱 서버 배포",
        body: "Accordion으로 앱 서버를 배포하고, 솔루션 내 Nginx의 프록시 설정을 관리합니다.",
      },
    ],
    images: [],
    validation: "현재 개발·내부 테스트 중이며, 테스트 인원은 1명입니다.",
  },
  {
    id: "dtg-pipeline",
    group: "ops",
    name: "데이터 수집 파이프라인 운영",
    period: "2025.05 ~ 현재",
    status: "운영 중",
    kind: "운영 · 데이터 수집",
    tagline: "데이터 수집부터 DB 저장까지 단계별로 점검하고, 누락과 지연의 원인을 찾아 해결합니다.",
    summary: "여러 수집 PC와 서버를 거쳐 장비 데이터를 DB에 저장하는 시스템을 운영합니다. 운행기록계(DTG) 데이터의 누락·지연 원인을 구간별로 확인하고, 수집 주기와 보존 정책을 개선했습니다.",
    role: "데이터 수집 운영·장애 원인 분석 및 복구",
    tech: ["Oracle", "PL/SQL", "Oracle Scheduler", "Windows Server", "FTP"],
    flows: [
      {
        title: "운행기록계 데이터 수집·저장 구조",
        steps: [
          { label: "운행기록계", sub: "버스 · Wi-Fi" },
          { label: "차고지 AP", sub: "운행기록계 탐지" },
          { label: "차고지 수집 PC", sub: "수집 · 필터링 · 병합" },
          { label: "전산실 서버", sub: "정해진 시간에 전송" },
          { label: "분석 프로그램 · 스케줄러", sub: "운행 데이터 분석" },
          { label: "Oracle DB", sub: "저장" },
        ],
        note: "각 번호를 누르면 해당 구간의 개선·장애 대응 사례로 이동합니다.",
      },
    ],
    cases: [
      {
        tag: "개선",
        title: "GPS 수집 주기 단축과 오래된 데이터 자동 삭제",
        summary: "GPS 수집 간격을 3분에서 1분으로 줄이고, 늘어나는 데이터는 3개월이 지나면 매일 나눠 삭제하도록 했습니다.",
        compare: {
          kind: "interval",
          label: "설정 주기 기준 1시간당 위치 기록 수",
          before: {
            value: 3,
            text: "3분 간격 · 20개",
          },
          after: {
            value: 1,
            text: "1분 간격 · 60개",
          },
        },
        at: { flow: 0, step: 4 },
        rows: [
          { label: "변경", text: "운행기록계의 GPS 수집 주기를 3분에서 1분으로 줄이고, 수정 전후 운행 경로를 비교했습니다." },
          { label: "보존 기준", text: "업무 요청에 따라 보존 기간을 3개월로 정하고, 운행일자가 3개월 이전인 GPS 데이터를 삭제하는 프로시저를 만들었습니다." },
          { label: "삭제 방식", text: "한 번에 대량으로 삭제하면 트랜잭션이 커지고 잠금이 길어질 수 있어, 1만 건씩 삭제하고 커밋하는 과정을 반복하도록 구현했습니다. 삭제된 건수가 1만 건보다 적으면 종료합니다." },
          { label: "실행·확인", text: "프로시저가 매일 자정에 실행되도록 Oracle 스케줄러에 등록하고, 스케줄러 실행 이력으로 정상 실행 여부를 확인합니다." },
        ],
      },
      {
        tag: "프로그램 수정",
        title: "전송 프로그램의 영업소별 대상 매핑 누락 수정",
        summary: "프로그램 내부 SQL에 누락된 영업소 코드별 전송 대상 매핑을 추가해 파일 업로드를 복구했습니다.",
        anchor: "case-2",
        at: { flow: 0, step: 3 },
        rows: [
          { label: "증상", text: "신규 영업소 차량의 운행기록계 파일이 업로드 경로로 이동하지 않아 인식과 업로드가 진행되지 않았습니다." },
          { label: "수정", text: "전송 프로그램 내부 SQL에서 영업소 코드별로 전송 대상 주소를 정하는 CASE 분기에 신규 영업소가 빠져 있었습니다. 해당 코드의 매핑을 추가했습니다." },
          { label: "확인", text: "수정 후 파일이 정상 업로드되는지 확인했습니다." },
        ],
      },
      {
        tag: "장애",
        title: "신규 영업소의 파일 전송 시간 기록 누락 해결",
        summary: "외부 기술 담당자와 협업해 전용 라이브러리 누락에 대응하고, 영업소 설정을 유지하면서 전송 이력 기록을 복구했습니다.",
        at: { flow: 0, step: 2 },
        rows: [
          { label: "증상", text: "신규 영업소에서만 파일 전송 이력이 DB에 기록되지 않았고 기존 영업소는 정상이었습니다." },
          { label: "원인", text: "정상 영업소와 설치 파일을 비교해 DB 기록을 담당하는 전용 라이브러리가 빠진 것을 확인했습니다. 제조사 원본 버전에는 사내 사용 버전에 추가된 라이브러리가 없었습니다." },
          { label: "협업·복구", text: "외부 기술 담당자가 영업소 설정을 백업하고, 정상 영업소의 프로그램으로 교체한 뒤 개별 설정을 복원했습니다. 현장 전송 테스트와 DB 기록으로 정상 동작을 확인했습니다." },
        ],
        anchor: "case-3",
      },
      {
        tag: "장애 대응",
        title: "병합 오류로 누적된 파일의 처리 지연 복구",
        summary: "제조사 기술지원과 함께 파일 처리 단계를 확인하고, 병합 이력 폴더 재생성 후 수집과 처리 파일 삭제가 정상화됐는지 확인했습니다.",
        anchor: "case-4",
        at: { flow: 0, step: 2 },
        rows: [
          { label: "증상", text: "처리 후 삭제돼야 할 파일이 수집 PC에 계속 쌓이면서 후속 전송이 지연됐습니다." },
          { label: "원인 확인", text: "제조사 기술지원으로 파일 수신 → 오류 데이터 필터링 → 기존 운행일자 데이터와 병합 → 처리 파일 삭제의 흐름을 확인했습니다. 병합 이력 폴더 오류로 병합과 삭제가 정상적으로 진행되지 않는 상태였습니다." },
          { label: "복구·검증", text: "수집기와 데이터뷰어를 종료한 뒤 병합 이력 폴더를 삭제하고, 데이터뷰어 실행 시 폴더가 다시 생성되는지 확인했습니다. 수집기를 재실행해 정상 수집과 처리 파일 삭제를 확인했습니다." },
        ],
      },
    ],
    images: [],
  },
  {
    id: "card-data-vpn",
    group: "ops",
    name: "외부 데이터 수신·자동 적재 환경",
    period: "2026.08 ~ 2026.11",
    status: "완료",
    kind: "인프라 · 네트워크",
    tagline: "VPN·SFTP로 수신한 파일을 파싱하고, 스케줄에 따라 DB에 자동 적재하는 환경을 구축했습니다.",
    summary: "외부 사업자와의 통신 문제에 대응해 VPN 장비의 STP와 수집 서버의 정적 라우팅을 조정했습니다. DMZ 수집 서버·방화벽 정책을 구성하고, SFTP로 받은 교통카드 데이터 파일을 파싱해 Oracle에 자동 적재하도록 구현했습니다.",
    role: "VPN·라우팅·방화벽 구성, 파일 파싱·DB 적재 개발",
    tech: ["IPsec VPN", "SFTP", "Python", "Shell · cron", "Oracle", "Rocky Linux 9"],
    flows: [
      {
        title: "교통카드 데이터 수집 구조",
        steps: [
          { label: "교통카드 사업자", sub: "일일 데이터 송신" },
          { label: "IPsec VPN", sub: "운영 · 예비 2대" },
          { label: "DMZ 수집 서버", sub: "Rocky Linux · SFTP 수신" },
          { label: "파싱 · 적재 프로그램", sub: "Python · Shell · cron" },
          { label: "사내 Oracle DB", sub: "방화벽 정책으로 접근 제어" },
        ],
      },
    ],
    cases: [
      {
        tag: "구축",
        title: "VPN 연결부터 파일 파싱·DB 자동 적재까지 구성",
        summary: "외부 사업자와의 연결과 서버 접근 정책을 구성하고, 수신 파일의 자동 적재와 처리 이력 확인이 가능한 환경을 구축했습니다.",
        at: { flow: 0, step: 3 },
        rows: [
          { label: "접근 정책", text: "VMware 기반 Rocky Linux 9 서버를 DMZ에 구성했습니다. DMZ에서 내부 Oracle DB로 접근하는 경로와 내부 PC에서 수집 서버를 관리하는 SSH 접근을 방향별 방화벽 정책으로 구성했습니다." },
          { label: "자동 적재", text: "SFTP로 수신한 파일을 파싱해 Oracle에 적재하는 Python 프로그램과 실행용 Shell 스크립트를 구현했습니다. 수신 시간대에 10분 간격으로 반복 실행하고, 정오에 한 번 더 실행하도록 cron에 등록했습니다." },
          { label: "처리 이력", text: "수신·적재 완료·오류 파일을 디렉터리별로 구분하고, 적재 로그와 스케줄 실행 출력을 남겨 처리 결과를 확인할 수 있도록 구성했습니다." },
          { label: "운영", text: "장비 교체에 대비해 운영 VPN 장비와 같은 설정의 예비 장비를 준비했습니다." },
        ],
      },
      {
        tag: "통신 문제 대응",
        title: "VPN 연결 과정의 STP·라우팅 설정 조정",
        summary: "통신 문제에 대응해 VPN 장비의 브리지·STP 설정과 수집 서버의 목적지별 경로를 조정했습니다.",
        at: { flow: 0, step: 1 },
        rows: [
          { label: "배경", text: "외부 사업자와 VPN으로 연결하는 과정에서 통신 문제가 발생해, 상위 스위치와 연결되는 VPN 장비 설정과 수집 서버의 통신 경로를 조정했습니다." },
          { label: "L2 설정", text: "기본 브리지 STP 모드로 인한 상위 L2 백본 스위치와의 BPDU 충돌 및 링크 차단을 방지하도록, 해당 VPN 장비의 브리지와 Spanning Tree 기능을 비활성화했습니다." },
          { label: "경로 지정", text: "수집 서버에 사업자 목적지 IP에 대한 호스트 라우트(/32)를 설정했습니다. 해당 트래픽이 사내 기본 게이트웨이 대신 VPN 장비를 경유하도록 경로를 지정했습니다." },
          { label: "패킷 크기", text: "IPsec 터널의 암호화 헤더 오버헤드에 따른 대용량 패킷 드롭을 예방하도록, 해당 경로에 advmss 1360을 함께 설정했습니다." },
        ],
      },
    ],
    images: [],
  },
  {
    id: "alcohol-device-integration",
    group: "ops",
    name: "장비 데이터 수집·DB 연동",
    period: "2026.07",
    status: "완료",
    kind: "장비 연동 · 데이터 수집",
    tagline: "RS232와 MQTT 수신 프로그램으로 장비 데이터를 DB에 적재하고, 서로 다른 장비의 이력을 연결합니다.",
    summary: "음주측정기의 시리얼 데이터와 안면인식 단말기의 MQTT 메시지를 Python으로 수신해 Oracle DB에 저장했습니다. 안면인식 후 20초 이내의 음주측정 결과를 해당 사원과 연결하고, ERP에서 측정 결과와 출입내역을 조회하도록 연동했습니다.",
    role: "장비 수신 프로그램 개발, DB 설계·이력 매칭·ERP 조회 연동",
    tech: ["Python", "Oracle", "RS232", "MQTT", "Mosquitto"],
    flows: [
      {
        title: "음주측정 데이터 수집·사원 매칭",
        steps: [
          { label: "음주측정기", sub: "RS232 시리얼" },
          { label: "Python 수신 프로그램", sub: "pyserial" },
          { label: "안면인식 이력 조회", sub: "20초 이내 사원 매칭" },
          { label: "Oracle DB", sub: "음주측정 결과 · 이력 ID 저장" },
          { label: "ERP 모니터링", sub: "측정 결과 · 사원 정보 조회" },
        ],
        note: "사원 매칭에 사용하는 안면인식 이력은 아래 MQTT 수신 경로로 별도 적재합니다.",
      },
      {
        title: "안면인식 데이터 수신·적재",
        steps: [
          { label: "안면인식 단말기", sub: "사내 네트워크 · MQTT" },
          { label: "Mosquitto 브로커", sub: "장비 메시지 중계" },
          { label: "Python 수신 프로그램", sub: "paho-mqtt · oracledb" },
          { label: "Oracle DB", sub: "사원 · 측정 시각 · 체온 저장" },
          { label: "ERP 출입내역", sub: "이력 · 상세 정보 조회" },
        ],
      },
    ],
    cases: [
      {
        tag: "장비 연동",
        title: "서로 다른 통신 방식의 장비 데이터를 Oracle에 적재",
        summary: "RS232와 MQTT 수신 프로그램을 각각 구현하고, 장비별 데이터를 사내 DB에 저장하도록 구성했습니다.",
        at: { flow: 1, step: 2 },
        rows: [
          { label: "시리얼 수신", text: "음주측정기는 RS232 시리얼로 연결하고, pyserial을 사용해 알코올 농도·최대값·장비 기준치·알람 여부를 수신했습니다." },
          { label: "MQTT 수신", text: "안면인식 단말기의 메시지를 Mosquitto 브로커로 중계하고, paho-mqtt 기반 Python 프로그램으로 수신했습니다." },
          { label: "DB 설계·적재", text: "음주측정과 안면인식 이력을 별도 테이블로 설계하고 oracledb로 적재했습니다. 안면인식 이력에는 사원 정보, 장비 측정 시각, 체온과 DB 적재 일시 등을 저장했습니다." },
        ],
      },
      {
        tag: "데이터 연결",
        title: "20초 이내 안면인식 이력으로 음주측정자 연결",
        summary: "안면인식과 음주측정 이력을 연결해 ERP에서 사원별 측정 결과와 상세 정보를 확인할 수 있도록 했습니다.",
        at: { flow: 0, step: 2 },
        rows: [
          { label: "매칭 조건", text: "음주측정 데이터를 처리할 때 DB의 안면인식 이력을 조회하고, 안면인식 후 20초 이내에 측정한 결과를 해당 사원과 매칭했습니다." },
          { label: "이력 연결", text: "음주측정 이력에 매칭된 안면인식 이력 ID와 사원 정보를 함께 저장해 두 장비의 기록을 연결했습니다." },
          { label: "업무 조회", text: "ERP에서 음주측정 결과·알람 여부·체온과 출입내역을 조회하고, 선택한 이력의 상세 정보를 확인하도록 구현했습니다." },
        ],
      },
    ],
    images: [],
    validation: "검증 환경: Windows 11 노트북에서 장비를 연결하고, 안면인식 후 20초 이내 음주측정과 DB 적재를 확인했습니다.",
  },
];

// 이전 웹 프로젝트 (교육 과정·개인)
export const webProjects = [
  {
    name: "WH-Cinema",
    period: "2024.06 - 2024.07",
    description: "현재 상영작과 개봉 예정작을 조회하고 예매할 수 있는 영화 예매 사이트입니다. 회원 기능도 구현했습니다. (1인 개발)",
    tech: ["React", "Node.js", "Express", "MySQL"],
    links: [
      { label: "GitHub", url: "https://github.com/98Woonho/WH-Cinema" },
      { label: "시연 영상", url: "https://www.youtube.com/watch?v=uxvdwvAKuI0&t=16s" },
    ],
  },
  {
    name: "Healthy-grass",
    period: "2024.05 - 2024.07",
    description: "상품 구매·관리, 리뷰 기능을 갖춘 농축산물 쇼핑몰입니다. (3인 개발)",
    tech: ["Spring Boot", "MySQL", "JavaScript", "Bootstrap"],
    links: [{ label: "GitHub", url: "https://github.com/98Woonho/Healthy-grass" }],
  },
  {
    name: "ITHotel",
    period: "2024.01 - 2024.02",
    description: "챗봇을 이용할 수 있는 호텔 예약 사이트입니다. 호텔 예약, 관리자용 호텔 관리, 회원 기능을 구현했습니다. (3인 개발)",
    tech: ["Spring Boot", "MySQL", "JavaScript", "Bootstrap"],
    links: [
      { label: "GitHub", url: "https://github.com/98Woonho/ITHotel" },
      { label: "시연 영상", url: "https://www.youtube.com/watch?v=DTQzaR3oxDE" },
    ],
  },
];
