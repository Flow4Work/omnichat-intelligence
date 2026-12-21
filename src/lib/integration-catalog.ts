export const providers = [
 {id:'naver',name:'NAVER API HUB',ko:'네이버 API HUB',description:'블로그, 뉴스, 카페, 쇼핑, 검색 관심도',en:'Blog, news, cafe, shopping and search trends',group:'market',keys:['NAVER_API_HUB_CLIENT_ID','NAVER_API_HUB_CLIENT_SECRET'],labels:['Client ID','Client Secret'],url:'https://www.ncloud.com/'},
 {id:'ads',name:'Naver Search Ads',ko:'네이버 검색광고',description:'키워드 월간 검색량 및 경쟁도',en:'Monthly keyword volume and competition',group:'market',keys:['NAVER_SEARCH_ADS_CUSTOMER_ID','NAVER_SEARCH_ADS_API_KEY','NAVER_SEARCH_ADS_SECRET_KEY'],labels:['Customer ID','API Key','Secret Key'],url:'https://searchad.naver.com/'},
 {id:'youtube',name:'YouTube Data API',ko:'YouTube Data API',description:'크리에이터 및 동영상 검색',en:'Creator and video discovery',group:'market',keys:['YOUTUBE_API_KEY'],labels:['API Key'],url:'https://console.cloud.google.com/apis/library/youtube.googleapis.com'},
 {id:'serper',name:'Serper',ko:'Serper',description:'Google 검색 결과',en:'Google search results',group:'research',keys:['SERPER_API_KEY'],labels:['API Key'],url:'https://serper.dev/'},
 {id:'tavily',name:'Tavily',ko:'Tavily',description:'웹 검색 및 관련 자료 탐색',en:'Web research and discovery',group:'research',keys:['TAVILY_API_KEY'],labels:['API Key'],url:'https://app.tavily.com/'},
 {id:'exa',name:'Exa',ko:'Exa',description:'관련 자료 의미 기반 검색',en:'Semantic source discovery',group:'research',keys:['EXA_API_KEY'],labels:['API Key'],url:'https://dashboard.exa.ai/'},
 {id:'firecrawl',name:'Firecrawl',ko:'Firecrawl',description:'웹페이지 본문 수집',en:'Web page extraction',group:'research',keys:['FIRECRAWL_API_KEY'],labels:['API Key'],url:'https://www.firecrawl.dev/'},
 {id:'jina',name:'Jina Reader',ko:'Jina Reader',description:'원문 페이지 확인',en:'Original source retrieval',group:'research',keys:['JINA_API_KEY'],labels:['API Key'],url:'https://jina.ai/reader/'},
 {id:'glm',name:'GLM',ko:'GLM',description:'기본 AI 분석 모델',en:'Primary AI analysis model',group:'ai',keys:['ZAI_API_KEY'],labels:['API Key'],url:'https://z.ai/'},
 {id:'openrouter',name:'OpenRouter',ko:'OpenRouter',description:'보조 AI 모델 연결',en:'Fallback AI model connection',group:'ai',keys:['OPENROUTER_API_KEY'],labels:['API Key'],url:'https://openrouter.ai/'},
 {id:'groq',name:'Groq',ko:'Groq',description:'AI 분석 및 보고서 작성',en:'AI analysis and report drafting',group:'ai',keys:['GROQ_API_KEY'],labels:['API Key'],url:'https://console.groq.com/keys'}
] as const;
export type ProviderId=typeof providers[number]['id'];
export type ConnectionInfo={id:string;configured:boolean;source:'local'|'existing'|'none';verifiedAt?:string;status?:string};
