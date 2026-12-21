export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[["Discovery","디스커버리"],["Definition","디피니션"],["Development & Delivery","개발·전달"],["Iteration","이터레이션"]];
export const initial:Task[]=[
    {
      "id": "product-preview",
      "phase": 0,
      "start": 1,
      "end": 3,
      "kind": "research",
      "en": "AI agent platform walkthrough",
      "ko": "AI 에이전트 플랫폼 워크스루",
      "channels": [
        "product",
        "docs"
      ],
      "steps": [
        "Explore the omnichannel AI agent platform end to end"
      ],
      "stepsKo": [
        "옴니채널 AI 에이전트 플랫폼 전체 탐색"
      ],
      "status": "planned",
      "done": true
    },
    {
      "id": "product-research",
      "phase": 0,
      "start": 3,
      "end": 16,
      "kind": "research",
      "en": "Customer discovery interviews",
      "ko": "고객 디스커버리 인터뷰",
      "channels": [
        "chatgpt",
        "product",
        "docs"
      ],
      "steps": [
        "Run customer interviews and analyze data to uncover insights"
      ],
      "stepsKo": [
        "고객 인터뷰 실행·데이터 분석으로 인사이트 도출"
      ],
      "status": "planned",
      "done": false
    },
    {
      "id": "onboarding",
      "phase": 0,
      "start": 1,
      "end": 7,
      "kind": "research",
      "en": "Team & business objectives onboarding",
      "ko": "팀·사업 목표 온보딩",
      "channels": [
        "slack",
        "docs",
        "product"
      ],
      "steps": [
        "Learn the team, business objectives and working process."
      ],
      "stepsKo": [
        "팀 구성, 사업 목표, 업무 방식을 파악합니다."
      ],
      "status": "planned",
      "done": false
    },
    {
      "id": "baseline",
      "phase": 0,
      "start": 10,
      "end": 24,
      "kind": "analytics",
      "en": "Define success metrics baseline",
      "ko": "성공 지표 기준선 정의",
      "channels": [
        "analytics",
        "docs",
        "slack",
        "github"
      ],
      "steps": [
        "Define visit → conversation → contract success metrics",
        "Analyze product performance drop-offs"
      ],
      "stepsKo": [
        "방문→대화→계약 성공 지표 정의",
        "제품 성능 이탈 구간 분석"
      ],
      "status": "planned",
      "done": false
    },
    {
      "id": "search-growth",
      "phase": 1,
      "start": 20,
      "end": 38,
      "kind": "video",
      "en": "Requirements & acceptance criteria",
      "ko": "요건·수용 기준 정의",
      "channels": [
        "searchconsole",
        "googleads",
        "analytics",
        "docs"
      ],
      "steps": [
        "Define per-stage requirements and acceptance criteria",
        "Test the demo-request CTA"
      ],
      "stepsKo": [
        "데모 퍼널 요건과 수용 기준 정의",
        "데모 요청 CTA 실험"
      ],
      "status": "planned",
      "done": false
    },
    {
      "id": "partner-pilot",
      "phase": 1,
      "start": 22,
      "end": 42,
      "kind": "partner",
      "en": "Go-to-market partner discovery",
      "ko": "GTM 파트너 발굴",
      "channels": [
        "reddit",
        "gmail",
        "docs",
        "analytics"
      ],
      "steps": [
        "Find e-commerce communities; test GTM placements."
      ],
      "stepsKo": [
        "이커머스·챗커머스 커뮤니티 발굴, GTM 배치 실험."
      ],
      "status": "planned",
      "done": false
    },
    {
      "id": "partner-perk-launch",
      "phase": 1,
      "start": 38,
      "end": 52,
      "kind": "campaign",
      "en": "GTM launch with marketing & sales",
      "ko": "마케팅·세일즈 협업 GTM 출시",
      "steps": [
        "Launch the tagged campaign page with sales",
        "Send email and repurpose one short demo"
      ],
      "stepsKo": [
        "마케팅·세일즈와 협업해 태그 캠페인 페이지 출시",
        "메일 발송과 짧은 데모 재활용"
      ],
      "channels": [
        "gmail",
        "youtube",
        "instagram",
        "meta",
        "analytics"
      ],
      "status": "planned",
      "done": false
    },
    {
      "id": "founder-referral-pilot",
      "phase": 1,
      "start": 42,
      "end": 56,
      "kind": "campaign",
      "en": "Customer feedback referral pilot",
      "ko": "고객 피드백 추천 파일럿",
      "channels": [
        "gmail",
        "analytics",
        "docs",
        "reddit"
      ],
      "steps": [
        "Turn customer feedback into a shareable growth guide",
        "Track qualified referral demo requests"
      ],
      "stepsKo": [
        "고객 피드백을 공유용 WhatsApp 성장 가이드로 전환",
        "적격 추천 데모 요청 추적"
      ],
      "status": "planned",
      "done": false
    },
    {
      "id": "scale",
      "phase": 1,
      "start": 55,
      "end": 80,
      "kind": "growth",
      "en": "Repeat what works",
      "ko": "성과 있는 채널 확대",
      "channels": [
        "analytics",
        "docs",
        "slack"
      ],
      "steps": [
        "Refine the strongest observed channel instead of adding more channels."
      ],
      "stepsKo": [
        "채널을 무작정 늘리지 않고 실제 반응이 좋은 채널을 개선합니다."
      ],
      "status": "planned",
      "done": false
    },
    {
      "id": "catalogue-experiment",
      "phase": 2,
      "start": 30,
      "end": 44,
      "kind": "experiment",
      "en": "Prioritize by impact & feasibility",
      "ko": "영향도·실행 가능도 우선순위",
      "steps": [
        "Prioritize improvements by business impact and technical feasibility",
        "Compare qualified demo starts"
      ],
      "stepsKo": [
        "사업 영향도·기술 실행 가능도로 개선 우선순위 설정",
        "적격 데모 시작률 비교"
      ],
      "channels": [
        "analytics",
        "github",
        "product",
        "docs"
      ],
      "status": "planned",
      "done": false
    },
    {
      "id": "trust",
      "phase": 2,
      "start": 38,
      "end": 56,
      "kind": "conversion",
      "en": "Pricing clarity delivery test",
      "ko": "요금 명확성 전달 실험",
      "channels": [
        "analytics",
        "product",
        "github",
        "docs"
      ],
      "steps": [
        "Deliver clearer pricing and plan-fit copy",
        "Watch contract conversion and opt-outs"
      ],
      "stepsKo": [
        "더 명확한 요금·플랜 문구 전달",
        "계약 전환율과 수신 거부율 확인"
      ],
      "status": "planned",
      "done": false
    },
    {
      "id": "activation",
      "phase": 2,
      "start": 44,
      "end": 64,
      "kind": "testing",
      "en": "Demo journey requirements",
      "ko": "데모 여정 요건",
      "channels": [
        "analytics",
        "product",
        "github"
      ],
      "steps": [
        "Identify where users stop and test a smaller, clearer next step."
      ],
      "stepsKo": [
        "사용자가 멈추는 지점을 찾아 더 작고 명확한 다음 단계를 실험합니다."
      ],
      "status": "planned",
      "done": false
    },
    {
      "id": "first-redemption-experiment",
      "phase": 2,
      "start": 52,
      "end": 70,
      "kind": "experiment",
      "en": "First conversation-to-order test",
      "ko": "첫 대화→주문 전환 실험",
      "channels": [
        "analytics",
        "github",
        "docs"
      ],
      "steps": [
        "Test an onboarding checklist",
        "Measure first conversation-to-order wins"
      ],
      "stepsKo": [
        "온보딩 체크리스트 실험",
        "첫 대화→주문 전환 측정"
      ],
      "status": "planned",
      "done": false
    },
    {
      "id": "lifecycle",
      "phase": 2,
      "start": 60,
      "end": 85,
      "kind": "conversion",
      "en": "Pilot follow-up",
      "ko": "파일럿 고객 관리",
      "channels": [
        "gmail",
        "analytics",
        "product",
        "docs",
        "slack"
      ],
      "steps": [
        "Keep pilot accounts active with consented follow-ups"
      ],
      "stepsKo": [
        "동의받은 후속 대응으로 파일럿 계정 유지"
      ],
      "status": "planned",
      "done": false
    },
    {
      "id": "weekly-growth",
      "phase": 3,
      "start": 1,
      "end": 90,
      "kind": "documentation",
      "en": "Weekly iteration notes",
      "ko": "주간 이터레이션 노트",
      "channels": [
        "analytics",
        "searchconsole",
        "googleads",
        "docs",
        "slack"
      ],
      "steps": [
        "Iterate on product performance from weekly data"
      ],
      "stepsKo": [
        "주간 데이터로 제품 성능 반복 개선"
      ],
      "status": "planned",
      "done": false
    },
    {
      "id": "report-automation",
      "phase": 3,
      "start": 30,
      "end": 60,
      "kind": "building",
      "en": "Product performance reporting",
      "ko": "제품 성능 리포트 자동화",
      "channels": [
        "analytics",
        "chatgpt",
        "github",
        "slack"
      ],
      "steps": [
        "Automate product performance reports for decisions"
      ],
      "stepsKo": [
        "의사결정용 제품 성능 리포트 자동화"
      ],
      "status": "planned",
      "done": false
    },
    {
      "id": "monthly-report",
      "phase": 3,
      "start": 30,
      "end": 90,
      "kind": "documentation",
      "en": "Monthly roadmap review",
      "ko": "월간 로드맵 리뷰",
      "channels": [
        "docs",
        "analytics",
        "slack"
      ],
      "steps": [
        "Review roadmap progress against business objectives"
      ],
      "stepsKo": [
        "사업 목표 대비 로드맵 진행 점검"
      ],
      "status": "planned",
      "done": false,
      "repeatEvery": 30,
      "workDays": 3
    },
    {
      "id": "quarter-review",
      "phase": 3,
      "start": 80,
      "end": 90,
      "kind": "documentation",
      "en": "90-day iteration report",
      "ko": "90일 이터레이션 리포트",
      "channels": [
        "docs",
        "analytics",
        "slack"
      ],
      "steps": [
        "Summarize what shipped, what iterated and what to prioritize next"
      ],
      "stepsKo": [
        "출시·반복·다음 우선순위 요약"
      ],
      "status": "planned",
      "done": false
    }
  ];
const previousRoadmapVersion = '20261218-workstreams-v2';
const experimentRoadmapVersion = '20261220-growth-experiments-v3';
const roadmapVersion = '20261221-omnichat-posting-v8';
const previousChannels: Record<string, string[]> = {
  "product-research": [
    "chatgpt"
  ],
  "onboarding": [
    "slack",
    "docs"
  ],
  "baseline": [
    "analytics",
    "docs"
  ],
  "search-growth": [
    "analytics"
  ],
  "partner-pilot": [
    "reddit",
    "gmail"
  ],
  "scale": [
    "analytics"
  ],
  "trust": [
    "chatgpt"
  ],
  "activation": [
    "analytics"
  ],
  "lifecycle": [
    "gmail",
    "analytics"
  ],
  "weekly-growth": [
    "docs"
  ],
  "report-automation": [
    "analytics",
    "chatgpt"
  ],
  "monthly-report": [
    "docs"
  ],
  "quarter-review": [
    "docs"
  ]
};

function upgradeRoadmap(tasks: Task[]): Task[] {
  const defaults = new Map(initial.map(task => [task.id, task]));
  const upgraded = tasks.map(saved => {
    const task = saved;
    const current = defaults.get(task.id);
    if (!current) return task;

    const oldChannels = previousChannels[task.id];
    const channels = oldChannels && JSON.stringify(task.channels) === JSON.stringify(oldChannels)
      ? current.channels : task.channels;
    if (task.id !== 'product-research') return {...task, channels};

    const defaultTiming = task.start === 1 && task.end === 1 && task.progressDay === undefined;
    const defaultSteps = task.steps?.length === 1 && task.steps[0] === "Product research and the current growth analysis are complete before joining.";
    const defaultStepsKo = task.stepsKo?.length === 1 && task.stepsKo[0] === "입사 전 제품 분석과 성장 리서치를 완료했습니다.";
    return {...task, channels,
      en: task.en === 'Product research' ? current.en : task.en,
      ko: task.ko === '제품 이해' ? current.ko : task.ko,
      end: defaultTiming ? current.end : task.end,
      done: defaultTiming && defaultSteps && defaultStepsKo && task.status === 'planned' ? current.done : task.done,
      steps: defaultSteps ? current.steps : task.steps,
      stepsKo: defaultStepsKo ? current.stepsKo : task.stepsKo,
    };
  });

  for (const [id, before] of [["product-preview",null],["founder-referral-pilot","scale"],["first-redemption-experiment","lifecycle"]] as const) {
    if (upgraded.some(task => task.id === id)) continue;
    const task = defaults.get(id);
    if (!task) continue;
    const nextIndex = before ? upgraded.findIndex(item => item.id === before) : 0;
    upgraded.splice(nextIndex < 0 ? upgraded.length : nextIndex, 0, task);
  }
  return upgraded;
}

const previousRoleDefaults: Record<string, Partial<Task>> = {
  "baseline": {
    "en": "Growth baseline",
    "ko": "성장 지표 기준선",
    "steps": [
      "Confirm real traffic, signup and paid conversion data with the team."
    ],
    "stepsKo": [
      "실제 유입, 가입, 유료 전환 데이터를 확인합니다."
    ],
    "channels": [
      "analytics",
      "docs",
      "slack"
    ]
  },
  "search-growth": {
    "en": "Search landing pages",
    "ko": "검색 랜딩페이지 개선",
    "steps": [
      "Improve high-intent perk pages; refine using search and conversion data."
    ],
    "stepsKo": [
      "대화 검색 수요에 맞는 랜딩페이지를 개선하고 실제 반응을 반영합니다."
    ],
    "channels": [
      "analytics",
      "product",
      "docs"
    ]
  },
  "trust": {
    "en": "Plan clarity",
    "ko": "채널 안내 개선",
    "steps": [
      "Make eligibility, trial charges and cancellation easy to understand."
    ],
    "stepsKo": [
      "대화 자격과 데모 요금, 해지 조건을 명확하게 안내합니다."
    ],
    "channels": [
      "chatgpt",
      "product",
      "docs",
      "analytics"
    ]
  },
  "lifecycle": {
    "channels": [
      "gmail",
      "analytics",
      "docs",
      "product"
    ]
  },
  "weekly-growth": {
    "channels": [
      "docs",
      "slack",
      "analytics"
    ]
  }
};

function upgradeRoleRoadmap(tasks: Task[]): Task[] {
  const defaults = new Map(initial.map(task => [task.id, task]));
  const upgraded = tasks.map(task => {
    const previous = previousRoleDefaults[task.id];
    const current = defaults.get(task.id);
    if (!previous || !current) return task;
    const copy = {...task};
    for (const key of ['en','ko'] as const) {
      if (previous[key] !== undefined && task[key] === previous[key]) copy[key] = current[key];
    }
    for (const key of ['steps','stepsKo','channels'] as const) {
      if (previous[key] && JSON.stringify(task[key]) === JSON.stringify(previous[key])) copy[key] = current[key];
    }
    return copy;
  });
  for (const [id,anchor] of [["catalogue-experiment","trust"],["partner-perk-launch","founder-referral-pilot"]] as const) {
    if (upgraded.some(task => task.id === id)) continue;
    const task = defaults.get(id);
    if (!task) continue;
    const index = upgraded.findIndex(item => item.id === anchor);
    upgraded.splice(index < 0 ? upgraded.length : index,0,task);
  }
  return upgraded;
}

export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'ai-perks-growth-strategy-v1';
    const revisionKey = 'ai-perks-growth-strategy-revision';
    const revision = localStorage.getItem(revisionKey);
    const raw = localStorage.getItem(key);
    if (raw && revision === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) {
        if (revision === roadmapVersion) return saved;
        const upgraded = upgradeRoleRoadmap(revision === previousRoadmapVersion ? upgradeRoadmap(saved) : saved);
        try {
          localStorage.setItem(key, JSON.stringify(upgraded));
          localStorage.setItem(revisionKey, roadmapVersion);
        } catch { /* The upgraded plan can still be used for this session. */ }
        return upgraded;
      }
    }
    if (raw && !localStorage.getItem(key + '-before-workstreams-v2')) {
      localStorage.setItem(key + '-before-workstreams-v2', raw);
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}
export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>={
  "baseline": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Define catalogue view, perk open, signup, trial start and paid events. Review a small redacted sample at the largest drop-off and compare source and device cohorts.",
    "briefKo": "챗커머스 플로우 조회·대화 열기·가입·데모 시작·유료 이벤트를 정의합니다. 최대 이탈 구간에서 익명화한 세션 일부를 살피고 채널·기기별 코호트를 비교합니다.",
    "kpi": "Weekly step conversion, trial-to-paid, refunds and cancellation.",
    "kpiKo": "주간 단계별 전환율·데모 대비 유료 전환율·환불·해지.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "search-growth": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pick 1–2 high-intent landing pages and route each organic or paid message to a relevant catalogue view. Use one clear CTA and documented tags.",
    "briefKo": "구매 의도 랜딩페이지 1~2개를 골라 자연 검색·광고 메시지와 관련 챗커머스 플로우를 맞춥니다. CTA 하나와 기록된 추적 태그를 사용합니다.",
    "kpi": "Landing-to-catalogue and catalogue-to-eligible-trial conversion by source.",
    "kpiKo": "채널별 랜딩 대비 챗커머스 플로우 조회 및 챗커머스 플로우 대비 유효 데모 전환율.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "catalogue-experiment": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test one eligibility filter or one label in the perks table, with catalogue visitors randomly assigned when volume supports it. Keep existing price and eligibility information visible.",
    "briefKo": "표에서 자격 필터 또는 라벨 한 가지를 실험합니다. 트래픽이 충분하면 방문자를 무작위 배정하고 기존 가격과 자격 안내를 유지합니다.",
    "kpi": "Trial starts per catalogue visitor. Track perk opens and refunds alongside it.",
    "kpiKo": "챗커머스 플로우 방문자 대비 데모 시작률. 대화 열기와 환불도 함께 봅니다.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "trust": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Show exactly when a charge occurs, when access changes, what renews and how to cancel. Test one clearer presentation using the same terms.",
    "briefKo": "결제 시점·이용 권한 변경·갱신·해지 방법을 명시합니다. 같은 조건을 더 명확하게 제시한 안 하나를 비교합니다.",
    "kpi": "Trial-to-paid conversion alongside refund and cancellation rates.",
    "kpiKo": "데모 대비 유료 전환율과 환불·해지율.",
    "gate": "",
    "gateKo": "",
    "url": "/reviews"
  },
  "partner-perk-launch": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pick one partner launch. Lead with the catalogue page, opted-in email and a short product demo for YouTube or Reels; boost only after a channel shows eligible trials.",
    "briefKo": "파트너 대화 한 건을 고릅니다. 챗커머스 플로우 페이지·수신 동의 이메일·YouTube 또는 Reels용 짧은 데모부터 시작하고, 유효 데모을 만든 채널만 확대합니다.",
    "kpi": "Tagged perk opens, eligible trials, trial-to-paid conversion and refunds.",
    "kpiKo": "태그별 대화 열기·유효 데모·데모 대비 유료 전환·환불.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Explore chat commerce flows and the channel mix",
    "briefKo": "챗커머스 플로우와 채널 조합 살펴보기",
    "kpi": "Initial product walkthrough",
    "kpiKo": "제품 사전 둘러보기",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "product-research": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Map channels, conversation-to-order flow and attribution",
    "briefKo": "채널 조합·대화→주문 전환·귀속 흐름 정리",
    "kpi": "Document key product flows, friction points and the first test to prioritize.",
    "kpiKo": "주요 제품 흐름과 이탈 지점, 우선 실험 한 가지를 문서화합니다.",
    "gate": "Complete the walkthrough and share one prioritized recommendation.",
    "gateKo": "제품 리서치를 마치고 우선 제안 한 가지를 공유합니다.",
    "url": "/market-research/competitors"
  },
  "founder-referral-pilot": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Create a shareable founder perk guide with clear eligibility. Pilot tagged links with a small group of willing members.",
    "briefKo": "자격 조건이 명확한 창업자 대화 가이드를 만들고 참여에 동의한 소규모 회원 그룹에서 추적 링크를 시험합니다.",
    "kpi": "Track eligible signups per referred visit and compare first redemption.",
    "kpiKo": "추천 유입 대비 자격 충족 가입률과 첫 대화 사용률을 비교합니다.",
    "gate": "Publish eligibility and incentive terms before the pilot.",
    "gateKo": "실험 전에 자격 및 보상 조건을 공개합니다.",
    "url": "/market-research/channels"
  },
  "first-redemption-experiment": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A/B test a short eligibility checklist and one recommended perk against the existing post-signup experience.",
    "briefKo": "가입 후 자격 확인 체크리스트와 추천 대화 하나를 보여 주는 안을 기존 화면과 A/B 비교합니다.",
    "kpi": "Compare the share of eligible new members who redeem a perk within seven days.",
    "kpiKo": "자격을 충족한 신규 회원의 7일 내 첫 대화 사용률을 비교합니다.",
    "gate": "Check that support contacts and refunds stay within agreed limits.",
    "gateKo": "문의와 환불이 합의한 범위 내인지 함께 확인합니다.",
    "url": "/market-research/opportunities"
  },
  "onboarding": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Learn the team, business model, priorities and working process.",
    "briefKo": "팀 구성, 사업 모델, 우선순위와 업무 방식을 파악합니다.",
    "kpi": "One-page onboarding notes and agreed priorities.",
    "kpiKo": "회사 이해 및 업무 우선순위 문서 1개.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/"
  },
  "partner-pilot": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Find e-commerce and chat-commerce communities; test a few tailored campaign plays.",
    "briefKo": "이커머스·챗커머스 커뮤니티와 뉴스레터를 발굴하고 소규모 맞춤 캠페인을 시도합니다.",
    "kpi": "Five initial prospects; track replies and referrals.",
    "kpiKo": "초기 후보 5곳과 제안 회신 및 추천 유입 기록.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/market-research/channels"
  },
  "scale": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Refine the strongest observed channel instead of adding more channels.",
    "briefKo": "채널을 무작정 늘리지 않고 실제 반응이 좋은 채널을 개선합니다.",
    "kpi": "One follow-up experiment based on measured performance.",
    "kpiKo": "실측 성과에 근거한 후속 실험 1회.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/"
  },
  "activation": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Identify where users stop and test a smaller, clearer next step.",
    "briefKo": "가입 과정에서 이탈하는 지점을 확인하고 다음 행동을 쉽게 만듭니다.",
    "kpi": "One tracked test or usability-validated prototype.",
    "kpiKo": "추적 가능한 실험 또는 사용성 검증 시안 1개.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/"
  },
  "lifecycle": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test useful reminders and welcome messages with clear billing terms.",
    "briefKo": "명확한 결제 조건과 함께 데모 고객 안내 및 리마인드를 개선합니다.",
    "kpi": "One consent-safe messaging pilot; track engagement and opt-outs.",
    "kpiKo": "동의 기반 메시지 실험 1회 및 반응·수신 거부 추적.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/"
  },
  "weekly-growth": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Share a short written update: numbers, findings and next actions.",
    "briefKo": "매주 핵심 수치, 발견한 점, 다음 실행을 짧은 문서로 공유합니다.",
    "kpi": "One concise written update per week; no presentation assumed.",
    "kpiKo": "주간 서면 업데이트 1개. 별도 발표는 전제하지 않음.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/"
  },
  "report-automation": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Automate one recurring data collection and reporting task.",
    "briefKo": "반복되는 데이터 수집과 리포트 작성 업무 1개를 자동화합니다.",
    "kpi": "One workflow checked against manual data; use approved access.",
    "kpiKo": "승인된 접근 권한을 이용해 수동 데이터와 대조한 자동화 1개.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/"
  },
  "monthly-report": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write a one-page memo on results, blockers and next month's priorities.",
    "briefKo": "성과와 장애 요인, 다음 달 우선순위를 한 페이지 문서로 정리합니다.",
    "kpi": "Written memos at day 30 and 60; share asynchronously.",
    "kpiKo": "30일·60일 서면 리포트 공유.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/"
  },
  "quarter-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Document what worked, what did not and the next practical growth bets.",
    "briefKo": "효과가 있었던 일과 없었던 일, 다음 성장 기회를 문서로 정리합니다.",
    "kpi": "A short written report and proposed next-quarter priorities.",
    "kpiKo": "서면 성과 리포트 및 다음 분기 우선순위 제안.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/"
  }
};
