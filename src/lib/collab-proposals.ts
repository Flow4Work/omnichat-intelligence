import type {Entry} from './types';

// Draft outreach ideas for Creator Scout. Every line proposes something to make with a creator;
// none of them describes finished or past work. The English topic names match the scoring groups.
const creatorProposals:Record<string,{en:string;ko:string}>={
  "UCMY1HzqNhDT_XzdUuGUpPfQ": {"en":"Build a WhatsApp follow-up automation for missed leads on camera.","ko":"이탈한 리드를 위한 WhatsApp 후속 자동화를 카메라 앞에서 만듭니다."}, // Kewal Kishan - Automate Business
  "UC_ud2NGMFTgp9I46vJCeyQQ": {"en":"Record a step-by-step guide that connects a WhatsApp AI agent to an omnichannel inbox.","ko":"WhatsApp AI 에이전트를 옴니채널 인박스에 연결하는 단계별 가이드를 녹화합니다."}, // Joren Wouters
  "UCEHfE71jUmWbe_5DtbO3fIA": {"en":"Co-host a webinar on routing a Botpress agent's conversations to WhatsApp and LINE.","ko":"Botpress 에이전트의 대화를 WhatsApp과 LINE으로 연결하는 웨비나를 함께 진행합니다."}, // Botpress
  "UCpuKtSx_Cu8_ikyhlKAWBYA": {"en":"Build a WhatsApp CRM automation live and measure its reply rate.","ko":"WhatsApp CRM 자동화를 라이브로 만들고 응답률을 측정해 봅니다."}, // Lakshit Ukani | AI Automation
  "UCZkYYwmvSA6y7WWLxM5x9IA": {"en":"Co-host a session on adding LINE Official Account messaging to an existing chat workflow.","ko":"기존 채팅 워크플로에 LINE 공식 계정 메시징을 붙이는 세션을 함께 진행합니다."}, // LINE Developer Community
  "UCAxUtcgLiq_gopO87VaZM5w": {"en":"Record a walkthrough on turning Meta ads leads into WhatsApp conversations that convert.","ko":"Meta 광고 리드를 전환되는 WhatsApp 대화로 연결하는 워크스루를 녹화합니다."}, // Sabri Suby
  "UC2ojq-nuP8ceeHqiroeKhBA": {"en":"Build an AI agent that books appointments over WhatsApp and show the chat on camera.","ko":"WhatsApp으로 예약을 잡는 AI 에이전트를 만들고 대화 과정을 카메라에 담습니다."}, // Nate Herk | AI Automation
  "UCCtjSw9anzBtK_zQpGk2eeA": {"en":"Film a tutorial on WhatsApp appointment booking with payment collected in chat.","ko":"채팅에서 결제까지 되는 WhatsApp 예약 시스템 튜토리얼을 촬영합니다."}, // Rishabh Gupta
  "UC1Gwm7Xb8xvrniCGbVafelQ": {"en":"Create a tutorial on moving Meta ads audiences into WhatsApp broadcasts.","ko":"Meta 광고 오디언스를 WhatsApp 브로드캐스트로 옮기는 튜토리얼을 제작합니다."}, // Kkalkkal Marketing — E-commerce Marketing
  "UCqSgB32mZ6i6_6h_ZYPC8Jg": {"en":"Film a case video on using AI to cut cash-on-delivery returns with automated order follow-ups.","ko":"자동 주문 후속 메시지로 COD 반품을 줄이는 AI 활용 사례 영상을 촬영합니다."}, // Sohaib Ali aka RaisPerhar
  "UC8w3bNlsLkSbd9AnpHWPLrw": {"en":"Record a Japanese episode on turning LINE friend adds from an online store into repeat purchases.","ko":"온라인 스토어의 LINE 친구 추가를 재구매로 연결하는 일본어 에피소드를 녹화합니다."}, // モトキネットショップ経営
};
const topicProposals:Record<string,{en:string;ko:string}>={
  "Chat Commerce & Messaging Business": {"en":"Co-host a live demo that turns a WhatsApp conversation into a completed order.","ko":"WhatsApp 대화를 완료된 주문으로 연결하는 라이브 데모를 함께 진행합니다."},
  "E-commerce & Retail Growth": {"en":"Film a walkthrough that connects an online store to chat follow-ups and measures the conversion lift.","ko":"온라인 스토어를 채팅 후속 메시지에 연결하고 전환 상승을 측정하는 워크스루를 촬영합니다."},
  "Marketing & Advertising Strategy": {"en":"Create a tutorial on turning ad clicks into chat conversations that convert.","ko":"광고 클릭을 전환되는 채팅 대화로 연결하는 튜토리얼을 제작합니다."},
  "CRM & Customer Experience": {"en":"Record a walkthrough of handling support and sales conversations from one inbox.","ko":"하나의 인박스에서 지원과 영업 대화를 처리하는 워크스루를 녹화합니다."},
  "AI & Automation Tools": {"en":"Build a chat automation live on camera and show the hand-off to a human agent.","ko":"채팅 자동화를 카메라 앞에서 만들고 사람 상담원에게 넘기는 과정을 보여 줍니다."},
  "Startups & Business": {"en":"Record a session on running a small business with automated customer conversations.","ko":"자동화된 고객 대화로 소규모 비즈니스를 운영하는 세션을 녹화합니다."},
  "Digital Marketing News & Trends": {"en":"Produce a news segment on where chat and messaging sit in this year's marketing mix.","ko":"올해 마케팅 믹스에서 채팅과 메시징이 차지하는 자리를 다루는 뉴스 세그먼트를 제작합니다."},
  "Live Commerce & Creators": {"en":"Co-host a live shopping session where viewers order through chat.","ko":"시청자가 채팅으로 주문하는 라이브 커머스를 함께 진행합니다."},
};
const defaultProposal={en:'We would like to discuss a piece of content to make together.',ko:'함께 만들 콘텐츠를 논의하고 싶습니다.'};

export function collabProposal(e:Entry,categoryEn:string,ko:boolean):string{
 const pick=creatorProposals[e.fields.channelId||'']||topicProposals[categoryEn]||defaultProposal;
 return ko?pick.ko:pick.en;
}
export const outreachProposal={
 en:(name:string,brand:string,idea:string)=>`Hi ${name}, we would love to explore a creator collaboration with ${brand}. Proposal: ${idea} Please let us know your availability and collaboration terms.`,
 ko:(name:string,brand:string,idea:string)=>`안녕하세요, ${name}님. ${brand}의 크리에이터 협업을 제안드립니다. 제안: ${idea} 진행 가능 여부와 협업 조건을 알려주시면 감사하겠습니다.`,
};
export const proposalCreatorIds=Object.keys(creatorProposals);
