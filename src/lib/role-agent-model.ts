type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};


export const workflows: Workflow[] = [
  {id:'funnel',name:['PostHog funnel agent','PostHog 퍼널 에이전트'],
    steps:['Map visit → conversation started → demo requested → pilot activated → contract signed. Define the unit and event for each stage and check a redacted, consented sample of conversations at the biggest drop-off.','방문 → 대화 시작 → 데모 요청 → 파일럿 활성화 → 계약 전환을 정의합니다. 단계별 집계 단위와 이벤트를 정하고 가장 큰 이탈 구간에서 동의받은 대화를 익명으로 확인합니다.'],
    measurement:['Report rates by source, region and channel, compare qualified cohorts, and pick one experiment. Track opt-outs and support escalations alongside contract conversion.','소스·지역·채널별 전환율과 적격 코호트를 비교해 실험 하나를 고릅니다. 계약 전환과 함께 수신 거부·지원 에스컬레이션도 봅니다.'],channels:['analytics','docs','slack']},
  {id:'catalogue',name:['Conversion CRO agent','전환 CRO 에이전트'],
    steps:['Pick one surface: landing page, conversation list, demo request or pricing page. Draft an A/B test with one change. Keep plan prices, billing timing and cancellation visible wherever the test affects them.','랜딩페이지·대화 목록·데모 요청·요금 페이지 중 한 곳에서 변경 요소 하나만 실험합니다. 관련 화면에서는 요금·결제 시점·해지 방법을 명확히 표시합니다.'],
    measurement:['Define one step-level KPI plus contract conversion and opt-out limits. Set the minimum sample and end date before starting. Stop a variant that breaches the agreed guardrail.','단계별 핵심 지표 하나와 계약 전환·수신 거부 기준을 정합니다. 시작 전에 최소 표본과 종료일을 확정하고, 허용 기준을 넘으면 해당 안을 중단합니다.'],channels:['analytics','github','docs']},
  {id:'partner',name:['Channel partner launch agent','채널 파트너 출시 에이전트'],
    steps:['Start with one partner channel (BSP, e-commerce platform or agency). Confirm scope and terms with the partner, draft a tagged campaign page, email and a short demo, and use tagged paid or social links only when approved.','파트너 채널 한 곳(BSP·이커머스 플랫폼·대행사)으로 시작합니다. 범위와 조건을 확인하고 태그를 붙인 캠페인 페이지·메일·짧은 데모를 준비합니다. 승인받은 유료·소셜 링크에만 추적 태그를 붙입니다.'],
    measurement:['Compare demo requests, qualified pilots and contract conversion by tagged channel. Check support and billing escalations before repeating a launch.','태그별 데모 요청·적격 파일럿·계약 전환을 비교하고, 지원·요금 에스컬레이션을 본 뒤 다음 출시 여부를 정합니다.'],channels:['gmail','whatsapp','line','meta','analytics']},
  {id:'lifecycle',name:['Broadcast distribution agent','브로드캐스트 유입 에이전트'],
    steps:['Choose one high-intent query, paid ad or opted-in subscriber segment. Match the message to a relevant channel page or broadcast, with a clear reason to click and UTMs per placement.','구매 의도 검색어, 검색 광고, 수신 동의 구독자 세그먼트 중 한 가지를 고릅니다. 메시지와 연결할 채널 페이지나 브로드캐스트를 맞추고 클릭 이유와 게재 위치별 UTM을 정합니다.'],
    measurement:['Compare conversation starts, demo requests, qualified pilots and paid CAC by channel. Pause acquisition that leads to shallow visits or low-quality demos.','채널별 대화 시작·데모 요청·적격 파일럿·유료 고객 획득 비용을 비교합니다. 적격 데모로 이어지지 않는 유입은 중단합니다.'],channels:['searchconsole','googleads','gmail','analytics']},
];

const taskWorkflows: Record<string,string> = {
  'baseline':'funnel','weekly-growth':'funnel','report-automation':'funnel',
  'catalogue-experiment':'catalogue','trust':'catalogue','activation':'catalogue','first-redemption-experiment':'catalogue',
  'partner-perk-launch':'partner','partner-pilot':'partner','search-growth':'lifecycle','lifecycle':'lifecycle',
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
