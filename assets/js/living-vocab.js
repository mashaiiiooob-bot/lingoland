// LingoLand OS v7 · llV7Ecosystem · living vocabulary + sentence-built world (lingoland-world-v1)
const box=document.createElement("div");box.id="llCity";
document.querySelector("#view-home .hero").after(box);
const P=(a,f)=>`<polygon points="${a.map(p=>p.join(",")).join(" ")}" fill="${f}"/>`;
const mix=(a,b,k,dy)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k-dy];let judgeLit=0,lastMistakes=-1;
/* ===== Living vocabulary + world built by sentence ===== */
const LL_NOUNS={library:"کتابخانه",school:"مدرسه",bridge:"پل",river:"رودخانه",mountain:"کوه",forest:"جنگل",tree:"درخت",market:"بازار",station:"ایستگاه",train:"قطار",airport:"فرودگاه",plane:"هواپیما",museum:"موزه",hotel:"هتل",street:"خیابان",park:"پارک",house:"خانه",tower:"برج",cat:"گربه",animal:"حیوان",book:"کتاب",car:"ماشین",bus:"اتوبوس",sun:"خورشید",cloud:"ابر",star:"ستاره",flower:"گل",rainbow:"رنگین‌کمان",rain:"باران",snow:"برف",wind:"باد"};
const LL_COLORS={red:"#E11D48",blue:"#2563EB",green:"#0E9F8E",yellow:"#F59E0B",pink:"#EC4899",purple:"#7C3AED",orange:"#F97316",white:"#F8FAFC",black:"#334155"};
const LL_WEATHER={rainy:"rain",sunny:"sun",snowy:"snow",cloudy:"cloud",windy:"wind"};
let worldItems=[],worldDraft="",worldMsg="",worldFix="",lastKnownSig="";
try{const w=JSON.parse(localStorage.getItem("lingoland-world-v1")||"[]");if(Array.isArray(w))worldItems=w.filter(x=>x&&LL_NOUNS[x.noun]).slice(-24)}catch(e){}
function saveWorld(){try{localStorage.setItem("lingoland-world-v1",JSON.stringify(worldItems))}catch(e){}}
function lev(a,b){const m=a.length,n=b.length,d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);for(let j=0;j<=n;j++)d[0][j]=j;for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}
function singular(w){if(w.endsWith("ies")&&w.length>3)return w.slice(0,-3)+"y";if(/(ses|xes|zes|ches|shes)$/.test(w))return w.slice(0,-2);if(w.endsWith("s")&&!w.endsWith("ss"))return w.slice(0,-1);return w}
function findNoun(tok){const t=singular(tok);if(LL_NOUNS[t])return{noun:t,crooked:false};let best=null,bd=99;Object.keys(LL_NOUNS).forEach(k=>{const d=lev(t,k);if(d<bd){bd=d;best=k}});const lim=t.length<=5?1:2;return bd<=lim&&t.length>=4?{noun:best,crooked:true,misspelled:tok}:null}
function parseSentence(raw){
 const text=String(raw||"").trim();if(!text)return{ok:false,msg:"اول یک جمله انگلیسی بنویس؛ مثلاً: There is a bridge next to the river."};
 const toks=text.toLowerCase().replace(/['’]s\b/g," is").replace(/[^a-z\s-]/g," ").split(/\s+/).filter(Boolean);
 const adjs=toks.filter(t=>LL_COLORS[t]||["big","tall","small","beautiful","colorful","old","new","happy"].includes(t));
 const weather=toks.find(t=>LL_WEATHER[t]);
 const relIdx=toks.findIndex((t,i)=>t==="next"&&toks[i+1]==="to"||t==="near"||t==="beside");
 let main=null,mainIdx=-1,target=null;
 toks.forEach((t,i)=>{if(main)return;const f=findNoun(t);if(f){main=f;mainIdx=i}});
 if(!main&&weather)main={noun:LL_WEATHER[weather],crooked:false};
 if(!main)return{ok:false,msg:"اسمِ قابل‌ساختن پیدا نکردم. یکی از این‌ها را امتحان کن: bridge, river, library, mountain, forest, market, station, airport, house, tree, cat, rainbow. الگو: There is a + اسم."};
 if(relIdx>=0){for(let i=relIdx+1;i<toks.length;i++){const f=findNoun(toks[i]);if(f&&f.noun!==main.noun){target=f.noun;break}}}
 const color=adjs.find(a=>LL_COLORS[a]);
 const item={noun:main.noun,adj:adjs.join(" "),color:color?LL_COLORS[color]:"",size:adjs.includes("big")||adjs.includes("tall")?1.35:adjs.includes("small")?.7:1,rel:target?"next to":"",target:target||"",crooked:!!main.crooked,misspelled:main.misspelled||"",raw:text};
 const pattern=/^(there is|there are|it is|the .+ is|i see|build|make|add)\b/i.test(text);
 return{ok:true,item,pattern};
}
function buildSentence(raw){
 const r=parseSentence(raw);worldFix="";
 if(!r.ok){worldMsg=r.msg;draw();focusWorld();return}
 const it=r.item;
 if(it.target&&!worldItems.some(x=>x.noun===it.target))worldItems.push({noun:it.target,adj:"",color:"",size:1,rel:"",target:"",crooked:false,raw:"There is a "+it.target+"."});
 worldItems.push(it);worldItems=worldItems.slice(-24);saveWorld();
 if(it.crooked){worldFix=it.raw.replace(new RegExp(it.misspelled,"i"),it.noun);worldMsg="ساختمان کج ساخته شد! «"+it.misspelled+"» را «"+it.noun+"» حدس زدم ("+LL_NOUNS[it.noun]+"). املای درست: "+it.noun+". دکمه اصلاح را بزن تا صاف شود."}
 else worldMsg="ساخته شد: "+it.noun+" ("+LL_NOUNS[it.noun]+")"+(it.target?" کنار "+it.target+" ("+LL_NOUNS[it.target]+")":"")+"."+(r.pattern?" آفرین، الگوی جمله درست بود.":" دفعه بعد با There is a ... شروع کن.");
 draw();focusWorld();
}
function focusWorld(){const i=box.querySelector("#llWorldInput");if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}}
function shapeSVG(noun,color){
 const c=color||"#7C3AED";
 const bld=(roof,sign)=>`<rect x="-26" y="-58" width="52" height="58" rx="5" fill="${c}"/><polygon points="-32,-58 0,-82 32,-58" fill="${roof}"/><rect x="-7" y="-26" width="14" height="26" rx="6" fill="#211A4D"/><rect x="-20" y="-48" width="11" height="11" fill="#FFF7AE"/><rect x="10" y="-48" width="11" height="11" fill="#FFF7AE"/><text y="-64" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">${sign}</text>`;
 switch(noun){
 case "bridge":return `<path d="M-58 0 Q0 -44 58 0" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-58 -6 H58" stroke="#FFD84D" stroke-width="5"/><path d="M-38 -18 V0 M0 -30 V0 M38 -18 V0" stroke="#fff" stroke-width="4"/>`;
 case "river":return `<path d="M-70 -4 Q-35 -18 0 -4 T70 -4 L70 8 Q35 -4 0 8 T-70 8 Z" fill="#38BDF8" opacity=".9"/><path class="riverflow" d="M-62 0 Q-30 -10 0 0 T62 0" stroke="#E0F2FE" stroke-width="4" fill="none"/>`;
 case "mountain":return `<polygon points="-52,0 -12,-78 28,0" fill="#64748B"/><polygon points="-24,-52 -12,-78 2,-52 -6,-58 -14,-50" fill="#fff"/><polygon points="2,0 34,-56 64,0" fill="#475569"/><polygon points="24,-38 34,-56 44,-38 36,-43" fill="#fff"/>`;
 case "forest":case "tree":return [-34,0,34].map((x,i)=>`<g transform="translate(${x} 0) scale(${i===1?1.15:.85})"><rect x="-4" y="-24" width="8" height="24" fill="#92400E"/><circle cx="0" cy="-44" r="24" fill="${color||"#0E9F8E"}"/><circle cx="-16" cy="-30" r="16" fill="#14B8A6"/><circle cx="16" cy="-30" r="16" fill="#059669"/></g>`).join("");
 case "library":return bld("#0E9F8E","B");
 case "school":return bld("#F59E0B","S");
 case "museum":return `<polygon points="-38,-62 0,-84 38,-62" fill="${c}"/>${[-28,-10,10,28].map(x=>`<rect x="${x-4}" y="-62" width="8" height="52" fill="#fff"/>`).join("")}<rect x="-40" y="-12" width="80" height="10" fill="${c}"/>`;
 case "hotel":return bld("#EC4899","H");
 case "house":return bld("#E11D48","⌂");
 case "tower":return `<rect x="-15" y="-96" width="30" height="96" rx="6" fill="${c}"/><path d="M0 -96 V-122" stroke="#fff" stroke-width="4"/><circle cx="0" cy="-128" r="7" fill="#FFD84D"/>${[-78,-56,-34].map(y=>`<rect x="-8" y="${y}" width="16" height="10" fill="#FFF7AE"/>`).join("")}`;
 case "market":return `<rect x="-36" y="-34" width="72" height="34" fill="#92400E"/><path d="M-42 -34 L-30 -56 H30 L42 -34 Q30 -26 18 -34 Q6 -26 -6 -34 Q-18 -26 -30 -34 Q-38 -28 -42 -34" fill="${color||"#E11D48"}"/><circle cx="-20" cy="-16" r="7" fill="#F59E0B"/><circle cx="0" cy="-16" r="7" fill="#22C55E"/><circle cx="20" cy="-16" r="7" fill="#EC4899"/>`;
 case "station":case "train":return `<rect x="-52" y="-40" width="104" height="34" rx="12" fill="${color||"#2563EB"}"/><rect x="-42" y="-32" width="18" height="14" fill="#E0F2FE"/><rect x="-16" y="-32" width="18" height="14" fill="#E0F2FE"/><rect x="10" y="-32" width="18" height="14" fill="#E0F2FE"/><circle cx="-32" cy="-2" r="8" fill="#211A4D"/><circle cx="32" cy="-2" r="8" fill="#211A4D"/><path d="M-62 8 H62" stroke="#CBD5E1" stroke-width="4"/>`;
 case "airport":case "plane":return `<g class="llplane"><path d="M-52 0 Q20 -14 54 -2 Q20 8 -20 6 L-38 20 L-30 4 L-52 8 Z" fill="${color||"#F8FAFC"}"/><path d="M-4 -6 L14 -30 L26 -28 L16 -4 Z" fill="#38BDF8"/><circle cx="30" cy="-4" r="4" fill="#211A4D"/></g>`;
 case "street":return `<polygon points="-62,8 -24,-34 24,-34 62,8" fill="#334155"/><path d="M0 -32 V6" stroke="#FFD84D" stroke-width="5" stroke-dasharray="9 8"/><path d="M-44 -6 V-44 M44 -6 V-44" stroke="#E2E8F0" stroke-width="4"/><circle cx="-44" cy="-50" r="7" fill="#FFD84D"/><circle cx="44" cy="-50" r="7" fill="#FFD84D"/>`;
 case "park":return `<ellipse cx="0" cy="2" rx="58" ry="13" fill="#22C55E"/>${shapeSVG("tree",color)}<rect x="-24" y="-12" width="48" height="7" rx="3" fill="#92400E"/>`;
 case "cat":case "animal":return `<ellipse cx="0" cy="-16" rx="30" ry="17" fill="${color||"#F97316"}"/><circle cx="28" cy="-34" r="17" fill="${color||"#F97316"}"/><polygon points="16,-46 20,-62 30,-48" fill="${color||"#F97316"}"/><polygon points="32,-48 42,-60 44,-42" fill="${color||"#F97316"}"/><circle cx="33" cy="-36" r="3" fill="#211A4D"/><path d="M-28 -20 Q-52 -34 -46 -54" stroke="${color||"#F97316"}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-16 -2 V6 M16 -2 V6" stroke="#211A4D" stroke-width="5" stroke-linecap="round"/>`;
 case "book":return `<path d="M0 -44 Q-26 -58 -48 -46 V-4 Q-26 -16 0 -4 Q26 -16 48 -4 V-46 Q26 -58 0 -44" fill="#fff" stroke="${c}" stroke-width="5"/><path d="M0 -44 V-4" stroke="${c}" stroke-width="4"/>`;
 case "car":case "bus":return `<rect x="-50" y="-34" width="100" height="30" rx="12" fill="${color||"#E11D48"}"/><path d="M-30 -34 L-16 -54 H24 L38 -34" fill="${color||"#E11D48"}"/><rect x="-12" y="-50" width="30" height="15" fill="#E0F2FE"/><circle cx="-30" cy="-2" r="10" fill="#211A4D"/><circle cx="32" cy="-2" r="10" fill="#211A4D"/>`;
 case "sun":return `<g class="sunrays">${Array.from({length:8},(_,i)=>`<path d="M0 -46 V-62" stroke="#FFD84D" stroke-width="6" stroke-linecap="round" transform="rotate(${i*45})"/>`).join("")}</g><circle r="34" fill="#FFD84D"/><circle cx="-11" cy="-5" r="4" fill="#92400E"/><circle cx="11" cy="-5" r="4" fill="#92400E"/><path d="M-13 10 Q0 20 13 10" stroke="#92400E" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 case "cloud":return `<g fill="#F8FAFC"><ellipse cx="-24" cy="0" rx="30" ry="19"/><ellipse cx="8" cy="-13" rx="34" ry="24"/><ellipse cx="36" cy="2" rx="26" ry="16"/></g>`;
 case "star":return `<polygon points="0,-48 13,-16 47,-14 20,8 29,42 0,22 -29,42 -20,8 -47,-14 -13,-16" fill="#FFD84D"/>`;
 case "flower":return `<path d="M0 0 V-38" stroke="#22C55E" stroke-width="6"/>${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-56" rx="13" ry="20" fill="${color||"#EC4899"}" transform="rotate(${a} 0 -42)"/>`).join("")}<circle cx="0" cy="-42" r="11" fill="#FFD84D"/>`;
 case "rainbow":return ["#E11D48","#F97316","#FFD84D","#22C55E","#2563EB"].map((col,i)=>`<path d="M${-62+i*9} 0 A${62-i*9} ${62-i*9} 0 0 1 ${62-i*9} 0" stroke="${col}" stroke-width="9" fill="none"/>`).join("");
 case "rain":return shapeSVG("cloud")+Array.from({length:9},(_,i)=>`<path class="rainline" style="animation-delay:${i*.11}s" d="M${-44+i*11} 22 l-7 20" stroke="#7DD3FC" stroke-width="5" stroke-linecap="round"/>`).join("");
 case "snow":return shapeSVG("cloud")+Array.from({length:12},(_,i)=>`<circle class="snowflake" style="animation-delay:${i*.27}s" cx="${-50+(i*19)%105}" cy="${24+(i*13)%34}" r="4" fill="#fff"/>`).join("");
 case "wind":return `<path d="M-52 -34 H28 Q48 -34 42 -50 M-58 -12 H42 Q62 -12 54 4 M-44 10 H18" stroke="#BAE6FD" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 default:return bld(c,"•");
 }
}
function weatherFront(kind){
 if(kind==="rain")return `<g pointer-events="none">${Array.from({length:38},(_,i)=>`<path class="rainline" style="animation-delay:${(i%9)*.11}s" d="M${86+(i*53)%528} ${-42+(i*37)%330} l-9 26" stroke="#7DD3FC" stroke-width="4" stroke-linecap="round" opacity=".85"/>`).join("")}</g>`;
 if(kind==="snow")return `<g pointer-events="none">${Array.from({length:44},(_,i)=>`<circle class="snowflake" style="animation-delay:${(i%11)*.3}s" cx="${86+(i*47)%528}" cy="${-48+(i*41)%350}" r="${3+(i%3)}" fill="#fff" opacity=".95"/>`).join("")}<ellipse cx="350" cy="424" rx="270" ry="20" fill="#fff" opacity=".75"/></g>`;
 return "";
}
function livingLayer(){
 const known=new Set((S.known||[]).map(x=>String(x).toLowerCase()));let back="",front="";const active=[];
 const has=(...ws)=>ws.some(w=>known.has(w));
 const add=(label,layer,svg)=>{active.push(label);if(layer==="back")back+=svg;else front+=svg};
 if(has("mountain"))add("mountain · کوه","back",`<g transform="translate(138 292) scale(1.5)">${shapeSVG("mountain")}</g><g transform="translate(568 292) scale(1.35)">${shapeSVG("mountain")}</g>`);
 if(has("forest"))add("forest · جنگل","back",`<g transform="translate(112 382)">${shapeSVG("forest")}</g><g transform="translate(592 382)">${shapeSVG("forest")}</g>`);
 if(has("happy"))add("happy · رنگین‌کمان","back",`<g transform="translate(350 238) scale(2.1)" opacity=".8">${shapeSVG("rainbow")}</g>`);
 if(has("weather","sunny","sun"))add("sunny · آفتاب","back",`<g transform="translate(128 6)">${shapeSVG("sun")}</g>`);
 if(has("river"))add("river · رودخانه","back",`<g transform="translate(350 408) scale(3.6 1)">${shapeSVG("river")}</g>`);
 if(has("street"))add("street · خیابان","back",`<g transform="translate(350 430) scale(2.6 .8)">${shapeSVG("street")}</g>`);
 if(has("bridge"))add("bridge · پل ساخته شد","front",`<g class="llbuild" transform="translate(350 414) scale(1.7)">${shapeSVG("bridge","#F59E0B")}</g>`);
 if(has("water"))add("water · فواره","front",`<g transform="translate(350 424)"><path d="M0 0 Q-34 -52 -58 -30 M0 0 V-64 M0 0 Q34 -52 58 -30" stroke="#7DD3FC" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="4" rx="62" ry="12" fill="#38BDF8"/></g>`);
 if(has("market"))add("market · بازار","front",`<g class="llbuild" transform="translate(566 424)">${shapeSVG("market")}</g>`);
 if(has("library"))add("library · کتاب","front",`<g transform="translate(126 424)">${shapeSVG("book","#0E9F8E")}</g>`);
 if(has("station","train"))add("station · قطار","front",`<g transform="translate(190 428)"><g class="lltrain">${shapeSVG("train")}</g></g>`);
 if(has("airport","plane"))add("airport · هواپیما","front",`<g transform="translate(520 -18)">${shapeSVG("plane")}</g>`);
 if(has("animal","cat"))add("animal · گربه","front",`<g transform="translate(468 428) scale(.8)">${shapeSVG("cat")}</g>`);
 if(has("kind"))add("kind · قلب‌ها","front",`<g class="llfloat" fill="#EC4899">${[150,230,480,550].map((x,i)=>`<path transform="translate(${x} ${70+i*36}) scale(.8)" d="M0 14 C-24 -6 -12 -28 0 -14 C12 -28 24 -6 0 14"/>`).join("")}</g>`);
 if(has("clever"))add("clever · چراغ ایده","front",`<g transform="translate(398 42)"><circle r="20" fill="#FFD84D"/><path d="M-8 18 H8 M-6 27 H6" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`);
 if(has("brave"))add("brave · پرچم برج","front",`<g transform="translate(350 -28)"><path d="M0 0 V42" stroke="#fff" stroke-width="4"/><polygon points="0,0 42,9 0,20" fill="#E11D48"/></g>`);
 if(has("rainy","rain"))add("rainy · باران می‌بارد","front",`<g transform="translate(548 2)">${shapeSVG("cloud")}</g>`+weatherFront("rain"));
 if(has("snow","snowy"))add("snow · برف می‌بارد","front",weatherFront("snow"));
 return{back,front,active};
}
function livingPanel(active){
 const hints=["rainy","bridge","weather","river","forest","market"].filter(w=>!(S.known||[]).includes(w)).slice(0,3);
 return `<div class="living"><h3>لغت‌های زنده شهر</h3><p>${active.length?"معنی لغت‌ها را در شهر می‌بینی، نه فقط ترجمه‌شان را:":"هنوز لغت زنده‌ای روشن نشده. در بخش واژگان «یاد گرفتم» بزن تا شهر تغییر کند."}</p><div class="lchips">${active.map(a=>`<span class="lchip on">${esc(a)}</span>`).join("")}${hints.map(w=>`<button class="lchip" type="button" data-goto="vocab">${esc(w)} <small>را یاد بگیر</small></button>`).join("")}</div></div>`;
}
function worldPanel(){
 const ex=["There is a big bridge next to the river.","It is rainy.","It is sunny.","There is a red house next to the forest.","The cat is next to the market."];
 return `<div class="worldbuilder"><h3>شهر را با جمله بساز</h3><p>جمله انگلیسی بنویس یا بگو؛ شهر همان را می‌سازد. الگوها:</p><p dir="ltr" style="text-align:left;font-weight:700">There is a ... &nbsp;·&nbsp; It is rainy / sunny / snowy. &nbsp;·&nbsp; ... next to ...</p><div class="wrow"><input id="llWorldInput" dir="ltr" lang="en" autocomplete="off" placeholder="There is a bridge next to the river." value="${esc(worldDraft)}" aria-label="جمله انگلیسی برای ساختن شهر"><button class="btn" id="llWorldBuild" type="button">بساز</button><button class="btn ghost" id="llWorldMic" type="button">🎤 بگو</button>${worldItems.length?'<button class="btn ghost" id="llWorldClear" type="button">پاک‌کردن شهر جمله‌ها</button>':""}</div><div class="lchips" style="margin-top:10px">${ex.map(e=>`<button class="lchip" type="button" dir="ltr" data-example="${esc(e)}">${esc(e)}</button>`).join("")}</div><div class="wmsg" aria-live="polite">${esc(worldMsg)}${worldFix?` <button class="lchip on" type="button" id="llWorldFix">اصلاح کن: <span dir="ltr">${esc(worldFix)}</span></button>`:""}</div>${worldItems.length?`<div class="built"><b>ساخته‌های تو (${worldItems.length})</b><div class="lchips" style="margin-top:8px">${worldItems.map((x,i)=>`<span class="lchip${x.crooked?"":" on"}"><button type="button" data-say="${i}" style="all:unset;cursor:pointer" dir="ltr">${esc(x.raw)}</button> <button type="button" data-remove="${i}" aria-label="حذف" style="all:unset;cursor:pointer;font-weight:900">×</button></span>`).join("")}</div></div>`:""}</div>`;
}
function worldLayer(){
 if(!worldItems.length)return "";
 const slots=[118,196,274,426,504,582,158,350,542,238,462];
 const placed={};let groundIdx=0,skyIdx=0;
 return `<g aria-label="شهر ساخته‌شده با جمله‌ها">`+worldItems.map((x,i)=>{
  const sky=["sun","cloud","star","rainbow","plane","airport","rain","snow","wind"].includes(x.noun);
  let px,py;
  if(x.target&&placed[x.target]){px=Math.min(590,placed[x.target][0]+82);py=placed[x.target][1]}
  else if(sky){px=150+(skyIdx++%4)*135;py=x.noun==="rainbow"?250:18+(skyIdx%2)*44}
  else{px=slots[groundIdx%slots.length];py=424-Math.floor(groundIdx/slots.length)*18;groundIdx++}
  placed[x.noun]=[px,py];
  const sc=(x.size||1)*(x.noun==="river"?1.7:x.noun==="rainbow"?1.5:1);
  const inner=x.noun==="rain"||x.noun==="snow"?shapeSVG(x.noun):shapeSVG(x.noun,x.color);
  const extra=(x.noun==="rain"?weatherFront("rain"):x.noun==="snow"?weatherFront("snow"):"");
  return `<g transform="translate(${px} ${py}) scale(${sc})"><g class="${x.crooked?"llcrooked":"llbuild"}">${inner}</g><text y="24" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" stroke="#211A4D" stroke-width="3" paint-order="stroke">${esc(x.noun)}${x.crooked?" ?":""}</text></g>${extra}`;
 }).join("")+"</g>";
}
function bindWorld(){
 const input=box.querySelector("#llWorldInput");if(!input)return;
 input.addEventListener("input",()=>worldDraft=input.value);
 input.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();worldDraft=input.value;buildSentence(worldDraft)}});
 box.querySelector("#llWorldBuild").onclick=()=>{worldDraft=input.value;buildSentence(worldDraft)};
 const clear=box.querySelector("#llWorldClear");if(clear)clear.onclick=()=>{worldItems=[];saveWorld();worldMsg="شهر جمله‌ها پاک شد؛ دوباره با یک جمله بسازش.";worldFix="";draw();focusWorld()};
 const fix=box.querySelector("#llWorldFix");if(fix)fix.onclick=()=>{worldItems=worldItems.filter(x=>!x.crooked);worldDraft=worldFix;buildSentence(worldFix)};
 box.querySelectorAll("[data-example]").forEach(b=>b.onclick=()=>{worldDraft=b.dataset.example;buildSentence(worldDraft)});
 box.querySelectorAll("[data-goto]").forEach(b=>b.onclick=()=>show(b.dataset.goto));
 box.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{worldItems.splice(+b.dataset.remove,1);saveWorld();draw()});
 box.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>{const x=worldItems[+b.dataset.say];if(x&&typeof speak==="function")speak(x.raw)});
 box.querySelector("#llWorldMic").onclick=()=>{
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){worldMsg="تشخیص گفتار در این مرورگر نیست؛ جمله را تایپ کن یا از Chrome استفاده کن.";draw();focusWorld();return}
  const rec=new SR();rec.lang="en-US";rec.interimResults=false;worldMsg="گوش می‌دهم… جمله‌ات را به انگلیسی بگو.";const m=box.querySelector(".wmsg");if(m)m.textContent=worldMsg;
  rec.onresult=e=>{worldDraft=e.results[0][0].transcript;buildSentence(worldDraft)};
  rec.onerror=()=>{worldMsg="صدا شنیده نشد؛ دوباره بگو یا جمله را تایپ کن.";draw();focusWorld()};
  try{rec.start()}catch(e){worldMsg="میکروفون شروع نشد؛ جمله را تایپ کن.";draw();focusWorld()}
 };
}
window.__llParseSentence=parseSentence;window.__llWorldItems=()=>worldItems;

