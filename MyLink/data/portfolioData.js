/**
 * 포트폴리오 데이터 모듈 (정적 DTO 역할)
 * 새 프로젝트 추가 시 PROJECTS 배열에 항목을 추가하면 카드와 필터 카운트가 자동 갱신됩니다.
 */

export const PROFILE = {
    name: "윤승종",
    englishName: "YOON SEUNGJOONG",
    handle: "@frod2793",
    role: "Unity Client Programmer",
    level: "LV.04",
    classLabel: "UNITY CLIENT",
    experience: "총 경력 4년+ · BePex · Globepoint",
    headline: "유지보수 가능한 아키텍처와 수치로 증명하는 멀티플랫폼 최적화를 지향합니다.",
    sub: "Android 상용 출시작부터 PC·VR·WebGL 멀티플랫폼까지 경험했으며, Unity 6 기반 Layered/MVVM·VContainer DI 아키텍처, 실기기 계측 최적화, 자동 검증 하네스 설계에 집중합니다.",
    savePointTitle: "SAVE POINT · CONTACT",
    savePointDesc: "이메일, GitHub, Notion으로 편하게 연락 주세요. 이력서와 경력기술서 PDF는 Notion 페이지에 첨부되어 있습니다.",
    email: "tmdwhd0344@naver.com",
    links: {
        github: "https://github.com/frod2793",
        notion: "https://app.notion.com/p/Unity-96c629b6681044f6b281bf0ccdc8f86f"
    }
};

export const STAT_BARS = [
    {
        code: "TICK",
        value: "-65% ~ -76%",
        fill: 88,
        tone: "green",
        label: "전투 계산 1틱 단축",
        note: "돌격! 토끼단 · 29.50→10.24ms (Galaxy A54)"
    },
    {
        code: "PIPE",
        value: "-80%",
        fill: 90,
        tone: "gold",
        label: "아트·디자인 공수 절감",
        note: "VRWARE LOD 툴 · 펭보드 Figma 파이프라인"
    },
    {
        code: "TEST",
        value: "16,723건",
        fill: 92,
        tone: "cyan",
        label: "EditMode 회귀 시험 (새 실패 0)",
        note: "돌격! 토끼단 · 강제 종료 보상 유실 0건"
    }
];

export const TECH_STACK = [
    {
        title: "Engine & Graphics",
        subtitle: "RENDER",
        icon: "work",
        tone: "gold",
        items: ["Unity 6 / LTS", "URP", "IL2CPP", "SRP Batcher", "LOD / HLOD", "Spine-Unity"]
    },
    {
        title: "Architecture & Async",
        subtitle: "ARCH",
        icon: "arch",
        tone: "cyan",
        items: ["C#", "SOLID", "Layered + MVP", "MVVM", "VContainer / Pure DI", "UniTask", "Addressables", "DOTween"]
    },
    {
        title: "Network & Multi-Platform",
        subtitle: "MULTI",
        icon: "game",
        tone: "crimson",
        items: ["BACKND (뒤끝)", "Firebase", "Photon Fusion 2.x", "Android", "WebGL", "PC / VR", "New Input System"]
    },
    {
        title: "Productivity & Tools",
        subtitle: "TOOLS",
        icon: "rnd",
        tone: "green",
        items: ["Custom Editor", "PropertyDrawer", "UnityFigmaBridge", "Git"]
    }
];

export const CAREER = [
    {
        company: "BePex",
        period: "2026.07 ~ 2026.12",
        role: "Unity Client Programmer · Android 2026-12-02 출시",
        highlights: [
            "돌격! 토끼단 전투 최적화: 균일 격자 인덱스 도입으로 Galaxy A54 전투 1틱 계산 65~76% 단축(일반 29.50→10.24ms, 공성전 74.45→17.87ms), 체크섬 비트 동일성 확인.",
            "데이터 안전성 & 백엔드 검증: 저장 순서 개선으로 강제 종료 보상 유실 차단(EditMode 16,723건 새 실패 0건), 외부 서버 없는 .NET 로컬 모의 백엔드 구축.",
            "아키텍처 & 개발 하네스: Layered + MVP + VContainer 정적 검사기, 동점 처리 랭킹 보완, 역할 분리 멀티 AI 에이전트 검증·차단 훅 운영."
        ]
    },
    {
        company: "Globepoint",
        period: "2021.09 ~ 2025.05.31",
        role: "Development Part · Unity Programmer (병역특례 연구원, 3년 8개월)",
        highlights: [
            "VRWARE Edu School: Built-in → URP 전환 및 SRP Batcher 셰이더 최적화(평균 FPS 30%+ 향상), UniTask 비동기 자동 저장 시스템 설계.",
            "LOD 자동화 툴 개발: 팀 요구사항 기반 단일 워크플로우 통합으로 드로우콜 30% 감소 및 아트 공수 80%+ 절감.",
            "날아라! 펭보드 & 구해줘 펭수: UnityFigmaBridge 도입으로 디자인 반영 시간 80% 단축, WebGL Coroutine → UniTask 전환으로 GC Spike 해소."
        ]
    }
];

export const EDUCATION = [
    {
        school: "광운대학교",
        period: "2025.03 ~ 현재",
        major: "게임콘텐츠학과 재학"
    },
    {
        school: "서울디지텍고등학교",
        period: "2019.03 ~ 2022.01",
        major: "졸업 · 한국개발자능력교육원"
    }
];

export const CERTIFICATES = [
    {
        name: "정보처리기능사",
        issuer: "한국산업인력공단",
        date: "2022.07.01"
    }
];

export const CATEGORIES = [
    { id: "all", label: "ALL", icon: null },
    { id: "work", label: "기업·상용", icon: "work" },
    { id: "arch", label: "아키텍처·툴", icon: "arch" },
    { id: "game", label: "게임", icon: "game" }
];

export const PROJECTS = [
    {
        id: "rabbit-rush",
        category: "work",
        categoryLabel: "기업·상용",
        icon: "work",
        tone: "gold",
        title: "돌격! 토끼단 (Rabbit Rush)",
        thumb: "./assets/thumbs/rabbit-rush.jpg",
        thumbAlt: "돌격! 토끼단 (Rabbit Rush) 키아트 및 인게임 미리보기",
        period: "2026.07 ~ 2026.12 · 출시",
        role: "BePex · Unity 클라이언트 (Android)",
        summary: "균일 격자 인덱스로 Galaxy A54 전투 1틱 65~76% 단축(29.50→10.24ms), 저장 순서 개선으로 강제 종료 보상 유실 차단(EditMode 16,723건), .NET 로컬 모의 백엔드와 멀티 AI 에이전트 검증 하네스를 구축했습니다.",
        tags: ["Unity 6", "URP", "VContainer", "UniTask", "BACKND", "EditMode 16,723"],
        links: [
            { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.bepex.rabbitrush" },
            { label: "기술 PDF", url: "./assets/docs/RabbitRush_기술포트폴리오_윤승종.pdf" },
            { label: "Notion 상세", url: "https://app.notion.com/p/Rabbit-Rush-4432c23d9302814585a6f5fef2e9d737" },
            { label: "BePex", url: "https://www.bepex.xyz" }
        ]
    },
    {
        id: "vrware-edu-school",
        category: "work",
        categoryLabel: "기업·상용",
        icon: "work",
        tone: "gold",
        title: "VRWARE Edu School",
        thumb: "./assets/thumbs/vrware.jpg",
        thumbAlt: "VRWARE Edu School 3D 메타버스 인게임 미리보기",
        period: "2021.09 ~ 2025.05",
        role: "Unity Client · Rendering Optimization",
        summary: "Built-in → URP 전환으로 평균 프레임 30% 이상 향상, LOD 자동화 에디터 툴로 드로우콜 30% 감소 및 아트 공수 80% 이상 절감, UniTask 비동기 자동 저장 시스템을 구축했습니다.",
        tags: ["Unity", "URP", "UniTask", "Custom Editor", "PC/Android/VR"],
        links: [
            { label: "서비스", url: "https://school.vrware.us/" },
            { label: "YouTube", url: "https://www.youtube.com/watch?v=8z2Z63lEJfw" },
            { label: "Notion 상세", url: "https://app.notion.com/p/1f22c23d93028143894ae411070c3f03" }
        ]
    },
    {
        id: "pengboard-pengsoo",
        category: "work",
        categoryLabel: "기업·상용",
        icon: "work",
        tone: "gold",
        title: "날아라! 펭보드 & 구해줘 펭수",
        thumb: "./assets/thumbs/pengboard.jpg",
        thumbAlt: "날아라! 펭보드 웹 블록코딩 미리보기",
        period: "Globepoint · WebGL",
        role: "Unity WebGL Client · Pipeline",
        summary: "UnityFigmaBridge 기반 Figma-Unity 디자인 파이프라인을 자동화해 반영 시간을 80% 단축하고, Coroutine에서 UniTask(Zero-Allocation)로 재설계해 WebGL 멈춤 현상을 해소했습니다.",
        tags: ["Unity", "WebGL", "UniTask", "Figma", "DOTween"],
        links: [
            { label: "EBS 서비스", url: "https://www.ebssw.kr/coding/fpbView.do" },
            { label: "YouTube", url: "https://youtu.be/rn1EKvbJacY?si=DxVtHDC7_wDicNq6" },
            { label: "Notion 상세", url: "https://app.notion.com/p/1f22c23d930281288ef6d9aea9cd7492" }
        ]
    },
    {
        id: "bepex-unity-client",
        category: "arch",
        categoryLabel: "아키텍처·툴",
        icon: "arch",
        tone: "cyan",
        title: "BePex Unity Client",
        thumb: "./assets/thumbs/bepex.jpg",
        thumbAlt: "BePex Unity Client 이벤트 어드민 화면 미리보기",
        period: "2026.06",
        role: "1인 · Client Architecture & Admin Tool",
        summary: "단방향 MVVM과 Pure DI(Composition Root) 기반 퀘스트·이벤트 센터. 어트리뷰트 리플렉션 OCP 팩토리, Addressables 런타임 핫패치 및 폴백, 어드민·디버그 시뮬레이터를 구현했습니다.",
        tags: ["Unity 6.3", "MVVM", "Pure DI", "Addressables", "OCP"],
        links: [
            { label: "GitHub", url: "https://github.com/frod2793/BePex_Unity_Client" },
            { label: "Notion 상세", url: "https://app.notion.com/p/BePex-Unity-Client-4432c23d9302813c8f71faa120514fde" }
        ]
    },
    {
        id: "space-captain",
        category: "game",
        categoryLabel: "게임",
        icon: "game",
        tone: "crimson",
        title: "우주함장 (Space Captain)",
        thumb: "./assets/thumbs/space-captain.jpg",
        thumbAlt: "우주함장 캐릭터 일러스트 미리보기",
        period: "2026.11",
        role: "1인 · Unity 6 Mobile Shooting",
        summary: "5인 파티 편성 및 실시간 캐릭터 스왑 세로형 모바일 슈팅 게임. 4종 IWeaponBehaviour와 WeaponDataSO 수치 조합만으로 9종 무기군을 확장하는 데이터 드리븐 구조를 설계했습니다.",
        tags: ["Unity 6", "Strategy Pattern", "ScriptableObject", "ObjectPool"],
        links: [
            { label: "GitHub", url: "https://github.com/frod2793/space_captain" },
            { label: "Notion 상세", url: "https://app.notion.com/p/Space-Captain-4432c23d93028161bfc9d1d952b59e3b" }
        ]
    },
    {
        id: "semari",
        category: "game",
        categoryLabel: "게임",
        icon: "game",
        tone: "crimson",
        title: "Semari (GW_Devpirot)",
        thumb: "./assets/thumbs/semari.jpg",
        thumbAlt: "Semari 멀티플레이어 스테이지 배경 미리보기",
        period: "2026.11",
        role: "Multiplayer Client · Architecture",
        summary: "Unity 6.3과 Photon Fusion 2.x 기반 멀티플레이어 프로젝트. 도메인 계층 분리(00_Systems~06_UI), UniTask·DOTween·New Input System 적용 및 팀 코딩 컨벤션을 정립했습니다.",
        tags: ["Unity 6.3", "Photon Fusion 2", "UniTask", "MVVM", "DI"],
        links: [
            { label: "GitHub", url: "https://github.com/frod2793/Semari" },
            { label: "Notion 상세", url: "https://app.notion.com/p/Semari-GW_Devpirot-4432c23d9302815798b4fee3df731655" }
        ]
    },
    {
        id: "lod-generator",
        category: "arch",
        categoryLabel: "아키텍처·툴",
        icon: "arch",
        tone: "cyan",
        title: "LOD_Generator",
        thumb: "./assets/thumbs/lod-generator.jpg",
        thumbAlt: "LOD_Generator Unity 에디터 툴 미리보기",
        period: "2025",
        role: "Unity Editor Tooling",
        summary: "수작업 3D LOD 제작 병목을 해소하기 위해 LOD 생성·Collider 추가·저장 경로 지정·검수 프로세스를 단일 워크플로우로 통합한 커스텀 에디터 툴입니다.",
        tags: ["LOD", "HLOD", "Editor Scripting", "Custom Package"],
        links: [
            { label: "GitHub", url: "https://github.com/frod2793/LOD_Generator" },
            { label: "YouTube", url: "https://youtu.be/SwgbwR_UQL4" },
            { label: "Notion 상세", url: "https://app.notion.com/p/LOD_Generator-1872c23d930280f38c12dbc684797220" }
        ]
    },
    {
        id: "doggunhee-travel",
        category: "game",
        categoryLabel: "게임",
        icon: "game",
        tone: "crimson",
        title: "개건희의 모험",
        thumb: "./assets/thumbs/doggunhee.jpg",
        thumbAlt: "개건희의 모험 타이틀 화면 미리보기",
        period: "2025",
        role: "로그라이크 · 핵앤슬래시",
        summary: "ObjectPool API와 팩토리 패턴 결합으로 GC 빈도 50% 감소, Addressables 도입으로 초기 빌드 40%·평균 메모리 25% 절감, Hash 교차 검증으로 데이터 위변조를 방지했습니다.",
        tags: ["Unity", "Addressables", "ObjectPool", "UniTask", "Hash"],
        links: [
            { label: "GitHub", url: "https://github.com/frod2793/DogGunhee_Travel" },
            { label: "YouTube", url: "https://youtu.be/k7w8QrNxk8w" },
            { label: "Notion 상세", url: "https://app.notion.com/p/1ed2c23d930280698f61f2b56d066bfc" }
        ]
    },
    {
        id: "archer-of-god",
        category: "game",
        categoryLabel: "게임",
        icon: "game",
        tone: "crimson",
        title: "Archer of God (Mockup)",
        thumb: "./assets/thumbs/archer-of-god.jpg",
        thumbAlt: "Archer of God 인게임 전투 화면 미리보기",
        period: "2025",
        role: "1v1 PVE 아처리 액션 · WebGL",
        summary: "비동기 AI FSM과 Raycast/BoxCast 예측 회피, UniTask 스킬 시퀀스 및 물리 포물선 궤도, 풀링 기반 동적 잔상(Ghost Effect), Custom PropertyDrawer를 구현했습니다.",
        tags: ["WebGL", "Async FSM", "UniTask", "Ghost Effect", "PropertyDrawer"],
        links: [
            { label: "플레이", url: "https://play.unity.com/en/games/e9730876-a902-485a-a7a3-ea03f1d3ff73/muchingunarrow" },
            { label: "GitHub", url: "https://github.com/frod2793/onibow" },
            { label: "Notion 상세", url: "https://app.notion.com/p/Archer-of-God-Mockup-2cb2c23d930280a79fbde58d6d6d638d" }
        ]
    },
    {
        id: "hexagon-match3",
        category: "game",
        categoryLabel: "게임",
        icon: "game",
        tone: "crimson",
        title: "Hexagon Match-3 Puzzle Game",
        thumb: "./assets/thumbs/hexagon-match3.jpg",
        thumbAlt: "Hexagon Match-3 육각형 퍼즐 보드 미리보기",
        period: "2025",
        role: "Hexagon 3매치 퍼즐 · WebGL",
        summary: "Offset 좌표계 기반 3축 매칭 판정, 장애물 우회 하이브리드 리필 로직(RefillBoard), UniTask 연쇄 연출 동기화, Observer 패턴 UI 분리를 구현했습니다.",
        tags: ["WebGL", "UniTask", "Hex Grid", "Observer", "Editor Tool"],
        links: [
            { label: "플레이", url: "https://play.unity.com/en/games/91a55b89-711e-435e-af08-f5173340d5fc/hexapuzzel" },
            { label: "Google Drive", url: "https://drive.google.com/drive/folders/1mnXruJXYRsNM5cjcs4X__ZOXwwh4ZfNE" },
            { label: "Notion 상세", url: "https://app.notion.com/p/Hexagon-Match-3-Puzzle-Game-2cb2c23d9302804cbbcbcd4d397c59a3" }
        ]
    },
    {
        id: "ascendungeon",
        category: "game",
        categoryLabel: "게임",
        icon: "game",
        tone: "crimson",
        title: "AscenDungeon",
        thumb: "./assets/thumbs/ascendungeon.jpg",
        thumbAlt: "AscenDungeon 타이틀 화면 미리보기",
        period: "2024",
        role: "로그라이크 · 데이터 & 인증",
        summary: "ScriptableObject와 JSON/TheBackend.io 백업으로 런타임 메모리 30% 감소·씬 로딩 40% 단축(5s→3s). 이후 프로젝트에서는 전역 결합도를 줄이기 위해 Pure DI/MVVM으로 전환했습니다.",
        tags: ["Unity", "ScriptableObject", "TheBackend", "GPGS", "AdMob"],
        links: [
            { label: "GitHub", url: "https://github.com/frod2793/AscenDungeon_remake" },
            { label: "YouTube", url: "https://youtu.be/VhbuM6CVwFA" },
            { label: "Notion 상세", url: "https://app.notion.com/p/59bbd2bea7ab4781bba471f3c1974600" }
        ]
    }
];

export const EXPERIMENTS = [
    {
        title: "UnityFigmaBridge",
        thumb: "./assets/thumbs/figma-bridge.jpg",
        thumbAlt: "UnityFigmaBridge UI 리소스 임포트 미리보기",
        icon: "rnd",
        summary: "Figma 디자인 리소스를 원본 해상도 그대로 Unity에 직접 임포트하는 워크플로우 검증. EBS '날아라! 펭보드'에 실전 적용했습니다.",
        tags: ["Figma", "Pipeline"],
        links: [
            { label: "EBS 적용 사례", url: "https://www.ebssw.kr/coding/fpbView.do" },
            { label: "Notion", url: "https://app.notion.com/p/1f02c23d930280ac88b4d6e852d89c68" }
        ]
    },
    {
        title: "Spine Animation Pipeline",
        thumb: "./assets/thumbs/spine.jpg",
        thumbAlt: "Spine-Unity 런타임 애니메이션 미리보기",
        icon: "rnd",
        summary: "스프라이트 시트 대비 렌더링 부하를 줄이기 위해 Spine-Unity 런타임 직접 임포트 파이프라인을 구축하고 팀 Export 가이드를 문서화했습니다.",
        tags: ["Spine", "2D Optimization"],
        links: [
            { label: "GitHub", url: "https://github.com/frod2793/Spine_animation_test" },
            { label: "YouTube", url: "https://youtu.be/H6F6d9RUC98" },
            { label: "Notion", url: "https://app.notion.com/p/Spine-Animation-1ef2c23d93028176a5cecb08ecaf2a25" }
        ]
    },
    {
        title: "A* 알고리즘 비주얼라이저",
        thumb: "./assets/thumbs/astar.jpg",
        thumbAlt: "A* 경로 탐색 비주얼라이저 미리보기",
        icon: "rnd",
        summary: "동적 그리드 생성, 우선순위 큐 기반 A* 탐색, 옥타일 거리 휴리스틱, 대각선 이동 토글을 지원하는 경로 탐색 시각화 도구입니다.",
        tags: ["A*", "Algorithm", "Pathfinding"],
        links: [
            { label: "GitHub", url: "https://github.com/frod2793/Astar" },
            { label: "YouTube", url: "https://youtu.be/_tLvnPL5zGM" },
            { label: "Notion", url: "https://app.notion.com/p/Astar-2142c23d9302800989e0cf02166369de" }
        ]
    }
];
