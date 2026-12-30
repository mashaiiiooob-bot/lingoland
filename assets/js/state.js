// LingoLand OS v7 · llV7Ecosystem · state/storage (lingoland2 schema v2), toast (sonner pattern), HUD, points, speech
const APP_VERSION="1.2.0",SCHEMA_VERSION=2,STORE_KEY="lingoland2";
function freshState(){return{schemaVersion:SCHEMA_VERSION,appVersion:APP_VERSION,points:0,known:[],grammarDone:[],listenDone:[],speakDone:[],missions:{},badges:[],mistakes:[],correctedMistakes:[],evidence:{},testResults:{pre:null,post:null},pre:null,post:null,gameWins:0,fixed:0,storyDone:false,review:[]}}
const isObj=x=>!!x&&typeof x==="object"&&!Array.isArray(x);
const num=(x,d=0,min=0,max=1e9)=>{const n=Number(x);return Number.isFinite(n)?Math.min(max,Math.max(min,n)):d};
const int=(x,d=0,min=0,max=1e9)=>Math.round(num(x,d,min,max));
const strArr=x=>Array.isArray(x)?[...new Set(x.filter(v=>typeof v==="string"&&v.length<=200))]:[];
const intArr=(x,max)=>Array.isArray(x)?[...new Set(x.map(v=>int(v,-1,0,max)).filter(v=>v>=0&&v<=max))]:[];
function cleanMistake(m,status){if(!isObj(m)||typeof m.q!=="string"||!Array.isArray(m.o))return null;
const o=m.o.filter(v=>typeof v==="string").slice(0,8);if(o.length<2)return null;
const a=int(m.a,0,0,o.length-1);
return{q:m.q.slice(0,1000),o,a,src:typeof m.src==="string"?m.src.slice(0,120):"تمرین",
skill:typeof m.skill==="string"?m.skill.slice(0,60):"عمومی",difficulty:int(m.difficulty,2,1,5),
attempts:int(m.attempts,1,1,999),lastSeen:num(m.lastSeen,Date.now(),0,8.64e15),
nextReview:num(m.nextReview,Date.now(),0,8.64e15),status,
correctedAt:m.correctedAt?num(m.correctedAt,0,0,8.64e15):undefined}}
function cleanTest(r){if(!isObj(r))return null;const total=int(r.total,15,1,100);
const skills={};if(isObj(r.skills))Object.entries(r.skills).slice(0,20).forEach(([k,v])=>{
if(typeof k==="string"&&isObj(v)){const t=int(v.total,0,0,100);skills[k.slice(0,60)]={correct:int(v.correct,0,0,t),total:t}}});
return{score:int(r.score,0,0,total),total,date:r.date?num(r.date,0,0,8.64e15):null,skills}}
function sanitiseState(raw){const f=freshState();if(!isObj(raw))return f;
const out={...f};
out.points=int(raw.points,0,0,1e7);out.known=strArr(raw.known);
out.grammarDone=intArr(raw.grammarDone,5);out.listenDone=intArr(raw.listenDone,11);out.speakDone=intArr(raw.speakDone,11);
out.badges=strArr(raw.badges);out.gameWins=int(raw.gameWins,0,0,1e6);out.fixed=int(raw.fixed,0,0,1e6);
out.storyDone=raw.storyDone===true;
out.missions={};if(isObj(raw.missions))Object.entries(raw.missions).slice(0,50).forEach(([k,v])=>{if(v===true)out.missions[k.slice(0,60)]=true});
out.evidence={};if(isObj(raw.evidence))Object.entries(raw.evidence).slice(0,30).forEach(([k,v])=>{
if(isObj(v)){const t=int(v.total,0,0,1e6);out.evidence[k.slice(0,60)]={correct:int(v.correct,0,0,t),total:t}}});
out.mistakes=(Array.isArray(raw.mistakes)?raw.mistakes:[]).map(m=>cleanMistake(m,"active")).filter(Boolean).slice(0,500);
out.correctedMistakes=(Array.isArray(raw.correctedMistakes)?raw.correctedMistakes:[]).map(m=>cleanMistake(m,"corrected")).filter(Boolean).slice(0,500);
out.review=(Array.isArray(raw.review)?raw.review:[]).filter(r=>isObj(r)&&typeof r.word==="string")
.map(r=>({word:r.word.slice(0,80),stage:int(r.stage,0,0,4),due:num(r.due,Date.now(),0,8.64e15)})).slice(0,500);
out.pre=(raw.pre===null||raw.pre===undefined)?null:int(raw.pre,0,0,15);
out.post=(raw.post===null||raw.post===undefined)?null:int(raw.post,0,0,15);
const tr=isObj(raw.testResults)?raw.testResults:{};
out.testResults={pre:cleanTest(tr.pre),post:cleanTest(tr.post)};
["pre","post"].forEach(k=>{if(!out.testResults[k]&&out[k]!==null)out.testResults[k]={score:out[k],total:15,date:null,skills:{}}});
out.schemaVersion=SCHEMA_VERSION;out.appVersion=APP_VERSION;return out}
function loadState(){let rawText=null;
try{rawText=localStorage.getItem(STORE_KEY)}catch(e){return freshState()}
if(!rawText)return freshState();
try{const parsed=JSON.parse(rawText);
if(!isObj(parsed))throw new Error("bad-state");
return sanitiseState(parsed)} /* migration: schema <2 / missing fields filled by sanitise */
catch(e){try{localStorage.setItem(STORE_KEY+"_corrupt_backup",String(rawText).slice(0,200000))}catch(_){}
return freshState()}}
let S=loadState();
function recordEvidence(skill,ok){if(!skill)return;const e=S.evidence[skill]=S.evidence[skill]||{correct:0,total:0};e.total++;if(ok)e.correct++;save()}
function save(){S.schemaVersion=SCHEMA_VERSION;S.appVersion=APP_VERSION;try{localStorage.setItem(STORE_KEY,JSON.stringify(S))}catch(e){}}
let toastT;
function announce(m){const el=$("liveFeedback");if(!el||!m)return;el.textContent="";setTimeout(()=>{el.textContent=String(m)},30)}
function toast(m){const t=$("toast");t.textContent=m;t.className="show";announce(m);clearTimeout(toastT);toastT=setTimeout(()=>t.className="",2600)}
/* aria-live for dynamically-created feedback boxes */
(function(){const mark=root=>{if(!root||root.nodeType!==1)return;
const els=root.classList&&root.classList.contains("feedback")?[root]:root.querySelectorAll?root.querySelectorAll(".feedback"):[];
els.forEach(el=>{el.setAttribute("aria-live","polite");el.setAttribute("aria-atomic","true");el.setAttribute("role","status")})};
mark(document.body);
try{new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(mark))).observe(document.body,{childList:true,subtree:true})}catch(e){}})();
function level(){return Math.floor(S.points/100)+1}
function hud(){if(window.renderDashboard)renderDashboard();if(window.renderReport)renderReport();$("hudPoints").textContent=faNum(S.points);$("hudLevel").textContent=faNum(level());$("hudBadges").textContent=faNum(S.badges.length);
const done=MISSIONS.filter(m=>S.missions[m.id]).length,pct=Math.round(done/MISSIONS.length*100);
$("stProg").textContent=faNum(pct)+"٪";$("homeBar").style.width=pct+"%";renderProgress()}
function addPoints(n){const before=level();S.points+=n;save();hud();
document.dispatchEvent(new CustomEvent("ll:points",{detail:{points:n,total:S.points}}));
if(level()>before){toast("سطح جدید باز شد: سطح "+faNum(level()));document.dispatchEvent(new CustomEvent("ll:level",{detail:{level:level()}}))}}
function completeMission(id){if(S.missions[id])return;const m=MISSIONS.find(x=>x.id===id);if(!m)return;S.missions[id]=true;S.points+=m.pts;
const b=BADGES.find(x=>x.id===({pre:"start",words10:"words",grammar3:"grammar",listen5:"ear",speak5:"voice",story:"hero",game3:"gamer",mistake:"fixer",post:"finish"})[id]);
if(b&&!S.badges.includes(b.id))S.badges.push(b.id);
save();hud();toast("مأموریت کامل شد: "+m.t+" (+"+faNum(m.pts)+" امتیاز)"+(b?" · نشان «"+b.t+"» گرفتی":""));
document.dispatchEvent(new CustomEvent("ll:mission",{detail:{id,points:m.pts,badge:b?b.id:null}}))}
function speak(text,rate){try{if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)throw new Error("unsupported");const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=rate||0.92;u.onerror=()=>toast("پخش صدا انجام نشد؛ صدای گوشی و مرورگر را بررسی کن");speechSynthesis.cancel();speechSynthesis.resume&&speechSynthesis.resume();speechSynthesis.speak(u)}catch(e){toast("پخش صدا در این مرورگر پشتیبانی نمی‌شود")}}
