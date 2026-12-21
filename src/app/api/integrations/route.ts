import { requireActor } from '@/lib/session';
import { checkOrigin, respondError, WorkspaceError } from '@/lib/store';
import { providers } from '@/lib/integration-catalog';
import { readFileSync, mkdirSync, writeFileSync, renameSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseEnv } from 'node:util';
import { createHmac, randomUUID } from 'node:crypto';
export const dynamic='force-dynamic';
type Saved={values:Record<string,string>;verifiedAt:string};
type Config=Record<string,Saved>;
const path=()=>resolve('data/integration-credentials.json');
function load():Config{try{return JSON.parse(readFileSync(path(),'utf8'));}catch(e){if((e as NodeJS.ErrnoException).code==='ENOENT')return {};throw e;}}
function inherited(){const values:Record<string,string|undefined>={...process.env};if(process.env.NODE_ENV==='development'&&!process.env.VERCEL) for(const file of ['../ai-instagram-agent/.env.local','../reworkio-intelligence/research/.env','../reworkio-intelligence/ai-engine/.env']){try{const parsed=parseEnv(readFileSync(resolve(file),'utf8'));for(const [k,v] of Object.entries(parsed))if(!values[k])values[k]=v;}catch{}}return values;}
function view(){const saved=load(),env=inherited();return providers.map(p=>{const own=saved[p.id];const configured=p.keys.every(k=>!!(own?.values[k]||env[k]));return {id:p.id,configured,source:own?'local':configured?'existing':'none',verifiedAt:own?.verifiedAt,status:own?'Connected':undefined};});}
async function probe(id:string,v:Record<string,string>){
 const request=async(url:string,options:RequestInit={})=>{const r=await fetch(url,{...options,signal:AbortSignal.timeout(15000),redirect:'error'});if(!r.ok)throw new WorkspaceError(r.status===429||r.status===402?'quotaExceeded':r.status===401||r.status===403?'invalidCredentials':'providerHTTP'+r.status,422);return r.json();};
 const post=(url:string,headers:Record<string,string>,body:unknown)=>request(url,{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body)});
 let valid=false;
 switch(id){
 case 'naver':{const d=await request('https://naverapihub.apigw.ntruss.com/search/v1/blog?query=OMNICHAT&display=1',{headers:{'X-NCP-APIGW-API-KEY-ID':v.NAVER_API_HUB_CLIENT_ID,'X-NCP-APIGW-API-KEY':v.NAVER_API_HUB_CLIENT_SECRET}});valid=Array.isArray(d.items);break;}
 case 'ads':{const stamp=String(Date.now()),signature=createHmac('sha256',v.NAVER_SEARCH_ADS_SECRET_KEY).update(stamp+'.GET./keywordstool').digest('base64');const d=await request('https://api.searchad.naver.com/keywordstool?hintKeywords=OMNICHAT&showDetail=1',{headers:{'X-Timestamp':stamp,'X-API-KEY':v.NAVER_SEARCH_ADS_API_KEY,'X-Customer':v.NAVER_SEARCH_ADS_CUSTOMER_ID,'X-Signature':signature}});valid=Array.isArray(d.keywordList);break;}
 case 'youtube':{const d=await request('https://www.googleapis.com/youtube/v3/search?'+new URLSearchParams({part:'snippet',q:'OMNICHAT',type:'video',maxResults:'1',key:v.YOUTUBE_API_KEY}));valid=Array.isArray(d.items);break;}
 case 'serper':{const d=await post('https://google.serper.dev/search',{'X-API-KEY':v.SERPER_API_KEY},{q:'OMNICHAT',num:1});valid=Array.isArray(d.organic);break;}
 case 'tavily':{const d=await post('https://api.tavily.com/search',{Authorization:'Bearer '+v.TAVILY_API_KEY},{query:'OMNICHAT',max_results:1});valid=Array.isArray(d.results);break;}
 case 'exa':{const d=await post('https://api.exa.ai/search',{'x-api-key':v.EXA_API_KEY},{query:'OMNICHAT',numResults:1});valid=Array.isArray(d.results);break;}
 case 'firecrawl':{const d=await post('https://api.firecrawl.dev/v2/scrape',{Authorization:'Bearer '+v.FIRECRAWL_API_KEY},{url:'https://www.OMNICHATs.ai/',formats:['markdown'],onlyMainContent:true});valid=d.success===true&&typeof d.data?.markdown==='string';break;}
 case 'jina':{const d=await request('https://r.jina.ai/https://www.OMNICHATs.ai/', {headers:{Authorization:'Bearer '+v.JINA_API_KEY,Accept:'application/json','X-Return-Format':'markdown'}});valid=typeof d.data?.content==='string'&&d.data.content.length>0;break;}
 case 'glm':{const env=inherited();const url=env.ZAI_API_MODE==='standard'?'https://api.z.ai/api/paas/v4/chat/completions':'https://api.z.ai/api/coding/paas/v4/chat/completions';const d=await post(url,{Authorization:'Bearer '+v.ZAI_API_KEY},{model:env.ZAI_MODEL||env.NEW_TAP_ZAI_MODEL||'glm-4.7-flash',messages:[{role:'user',content:'Reply only OK.'}],max_tokens:300,thinking:{type:'disabled'}});valid=!!d.choices?.[0]?.message?.content;break;}
 case 'openrouter':{const env=inherited();const model=env.OPENROUTER_MODEL;if(!model)throw new WorkspaceError('missingModel',422);const d=await post('https://openrouter.ai/api/v1/chat/completions',{Authorization:'Bearer '+v.OPENROUTER_API_KEY},{model,messages:[{role:'user',content:'Reply only OK.'}],max_tokens:100});valid=!!d.choices?.[0]?.message?.content;break;}
 case 'groq':{const d=await post('https://api.groq.com/openai/v1/chat/completions',{Authorization:'Bearer '+v.GROQ_API_KEY},{model:'openai/gpt-oss-20b',messages:[{role:'user',content:'Reply only OK.'}],max_tokens:300});valid=!!d.choices?.[0]?.message?.content;break;}
 }
 if(!valid)throw new WorkspaceError('invalidResponse',422);
}
export async function GET(){try{const actor=await requireActor();if(actor.role!=='Owner')throw new WorkspaceError('forbidden',403);return Response.json({connections:view()},{headers:{'Cache-Control':'private, no-store'}});}catch(e){return respondError(e);}}
export async function POST(request:Request){try{checkOrigin(request);const actor=await requireActor();if(actor.role!=='Owner')throw new WorkspaceError('forbidden',403);if(Number(request.headers.get('content-length'))>16384)throw new WorkspaceError('invalidInput',400);const body=await request.json();const p=providers.find(x=>x.id===body.id);if(!p||!['test','save'].includes(body.action))throw new WorkspaceError('invalidInput');const old=load()[p.id],env=inherited(),values:Record<string,string>={};for(const k of p.keys){const raw=body.values?.[k];if(raw!==undefined&&typeof raw!=='string')throw new WorkspaceError('invalidInput');const value=raw?.trim()||old?.values[k]||env[k];if(!value||value.length>4096||/[\r\n\x00]/.test(value))throw new WorkspaceError('missingCredentials',422);values[k]=value;}try{await probe(p.id,values);}catch(e){if(e instanceof WorkspaceError)throw e;throw new WorkspaceError('connectionFailed',422);}if(body.action==='save'){const all=load();all[p.id]={values,verifiedAt:new Date().toISOString()};mkdirSync(resolve('data'),{recursive:true});const tmp=path()+'.'+randomUUID()+'.tmp';writeFileSync(tmp,JSON.stringify(all),{mode:0o600});renameSync(tmp,path());}return Response.json({connections:view(),verified:true},{headers:{'Cache-Control':'private, no-store'}});}catch(e){return respondError(e);}}
