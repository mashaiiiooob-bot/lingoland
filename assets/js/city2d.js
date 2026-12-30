// LingoLand OS v7 · llV7Ecosystem · 2D signal city, mistake fog, next-practice halo
function draw(){
const B=[["vocab","کتابخانه",-1,-1,.9,"#14B8A6",S.known.length/72,"📖"],
["grammar","مدرسه",0,-1,.85,"#F59E0B",S.grammarDone.length/6,"🏫"],
["speak","میدان گفتگو",-1,0,.9,"#EC4899",S.speakDone.length/12,"💬"],
["listen","ایستگاه شنیدن",1,-1,.9,"#3B82F6",S.listenDone.length/12,"🎧"],
["tower"],
["games","سالن بازی",-1,1,.9,"#8B5CF6",Math.min(1,S.gameWins/3),"🎮"],
["story","خانه داستان",1,0,.95,"#F97316",S.storyDone?1:0,"🏠"],
["mistakes","باشگاه اشتباه",0,1,.85,"#EF4444",Math.min(1,S.fixed/5),"☁️"],
["test","سالن آزمون",1,1,.9,"#22C55E",((S.pre!==null)+(S.post!==null))/2,"📝"]];
const skillBuilding=m=>{const t=(m.skill||"")+" "+(m.src||"");if(/واژگان|لغت/.test(t))return"vocab";if(/گرامر/.test(t))return"grammar";if(/شنیداری/.test(t))return"listen";if(/مکالمه|تلفظ/.test(t))return"speak";if(/داستان/.test(t))return"story";if(/آزمون/.test(t))return"test";return"mistakes"};
const fogBy={};S.mistakes.forEach(m=>{const b=skillBuilding(m);fogBy[b]=(fogBy[b]||0)+1});
const dueN=(S.review||[]).filter(r=>r.due<=Date.now()).length;
let nextView="vocab";
if(S.pre===null)nextView="test";else if(dueN)nextView="vocab";else if(S.mistakes.length>=3)nextView="mistakes";
else nextView=B.filter(b=>b[0]!=="tower").sort((a,b2)=>a[6]-b2[6])[0][0];
const coords={};
const t=100,s=62,cx=350,cy=290;
const all=B.reduce((n,b)=>n+(b[6]||0),0)/8;
let body="",tags="";for(let i=0;i<60;i++)body+=`<circle cx="${70+(i*97)%560}" cy="${(i*53)%250-70}" r="1.5" fill="#fff"/>`;body+=P([[350,150],[630,290],[350,430],[70,290]],"rgba(0,0,0,.25)");
B.forEach(([id,name,gx,gy,h,col,p,icon])=>{
if(id==="tower"){const lit=S.storyDone?1:judgeLit;coords.tower=[cx,cy-150];
body+=`<g data-v="story" role="button" tabindex="0" aria-label="برج سیگنال گمشده؛ ${S.storyDone?"روشن است":"خاموش است، با تمام‌کردن داستان روشن می‌شود"}"><path d="M${cx-30} ${cy}L${cx} ${cy-300}L${cx+30} ${cy}M${cx-20} ${cy-100}H${cx+20}M${cx-11} ${cy-190}H${cx+11}" stroke="${lit?"#fff":"#8B84B8"}" stroke-width="5" fill="none"/>`+(lit?[24,40,56].map((r,i)=>`<circle class="wave" style="animation-delay:${i*.87}s" cx="${cx}" cy="${cy-300}" r="${r}" fill="none" stroke="#FFD84D" stroke-width="3" opacity="${Math.max(.25,lit-i*.2)}"/>`).join(""):"")+`<circle cx="${cx}" cy="${cy-300}" r="13" fill="${lit?"#FFD84D":"#554E7D"}"/><text x="${cx}" y="${cy+34}" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">برج سیگنال گمشده</text></g>`;return}
const x=cx+(gx-gy)*t,y=cy+(gx+gy)*t/2,H=h*t,L=[x-s,y],F=[x,y+s/2],R=[x+s,y],K=[x,y-s/2],up=q=>[q[0],q[1]-H];
let g=P([L,F,up(F),up(L)],col)+P([F,R,up(R),up(F)],col)+P([F,R,up(R),up(F)],"rgba(0,0,0,.22)")+P([up(L),up(F),up(R),up(K)],col)+P([up(L),up(F),up(R),up(K)],"rgba(255,255,255,.35)");
let n=0;[[L,F],[F,R]].forEach(([a,b])=>{for(let r=0;r<4;r++)for(let k=0;k<3;k++){const u=.14+k*.3,y0=H*(.12+r*.21),y1=y0+H*.11;
g+=P([mix(a,b,u,y0),mix(a,b,u+.16,y0),mix(a,b,u+.16,y1),mix(a,b,u,y1)],p*24>n++?'#FFF7AE" class="win" style="animation-delay:${n*.03}s':"rgba(20,10,60,.45)")}});
coords[id]=[x,y-H/2];
const halo=id===nextView?`<ellipse class="nexthalo" cx="${x}" cy="${y+8}" rx="86" ry="30" fill="none" stroke="#FFD84D" stroke-width="5"/>`:"";
body+=`<g data-v="${id}" role="button" tabindex="0" aria-label="${name}، ${Math.round(p*100)} درصد${id===nextView?"، تمرین بعدی پیشنهادی":""}${fogBy[id]?"، "+fogBy[id]+" اشتباه فعال و مه روی این ساختمان":""}">${halo}${g}<circle cx="${x}" cy="${y-H-16}" r="19" fill="#fff"/><text x="${x}" y="${y-H-9}" text-anchor="middle" font-size="19">${icon}</text></g>`});
let fog="";
Object.entries(fogBy).forEach(([bid,n])=>{const c=coords[bid];if(!c)return;const blobs=Math.min(6,2+n);
for(let i=0;i<blobs;i++)fog+=`<ellipse class="fogblob" style="animation-delay:${i*.45}s" cx="${c[0]-44+i*18}" cy="${c[1]-34+(i%3)*22}" rx="${46+Math.min(30,n*6)}" ry="20" fill="#E9E4FF" opacity="${Math.min(.9,.45+n*.12)}"/>`;
fog+=`<g aria-hidden="true"><circle cx="${c[0]+38}" cy="${c[1]-58}" r="17" fill="#2A2356" opacity=".92"/><circle cx="${c[0]+32}" cy="${c[1]-61}" r="3.2" fill="#FFD84D"/><circle cx="${c[0]+44}" cy="${c[1]-61}" r="3.2" fill="#FFD84D"/><path d="M${c[0]+30} ${c[1]-50} Q${c[0]+38} ${c[1]-55} ${c[0]+46} ${c[1]-50}" stroke="#FFD84D" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`});
const living=livingLayer(),worldSvg=worldLayer();
box.innerHTML=`<b style="font-size:22px">${S.storyDone?"سیگنال برگشت!":"شهر LingoLand"}</b><div>چراغ‌های شهر با پیشرفت تو روشن می‌شوند: ${faNum(Math.round(all*100))}٪ · ${S.storyDone?"برج سیگنال گمشده روشن است ✓":"برج خاموش است؛ داستان «سیگنال گمشده» را تمام کن تا روشن شود."}</div>
<div class="cityactions citytop"><button class="btn judgebtn" id="llJudgeBtn" type="button">لحظه داور: دموی سه‌سؤالی</button>${S.mistakes.length?'<button class="btn ghost" id="llFogBtn" type="button">رفتن به باشگاه اشتباه‌ها</button>':""}</div>
<div id="llJudge" hidden></div>
<div aria-live="polite">${S.mistakes.length?`مه فقط روی ساختمان‌هایی است که اشتباه فعال دارند (${faNum(S.mistakes.length)} اشتباه)؛ با اصلاح و بازآزمایی درست، مه همان ساختمان کنار می‌رود. ساختمانِ هاله‌زرد، تمرین بعدی پیشنهادی است.`:"مه‌ای روی شهر نیست. ساختمانِ هاله‌زرد، تمرین بعدی پیشنهادی است."}</div>
<svg viewBox="70 -70 560 500" role="group" aria-label="نقشه بخش‌ها">${living.back}${body}${worldSvg}${living.front}<g class="fog">${fog}</g></svg>
<div class="citynav">${B.filter(b=>b[0]!=="tower").map(b=>`<button type="button" data-citygo="${b[0]}" class="${b[0]===nextView?"next":""}"><span class="cdot" style="background:${b[5]}"></span>${b[7]} ${b[1]}<small>${faNum(Math.round(b[6]*100))}٪${b[0]===nextView?" · تمرین بعدی":""}${fogBy[b[0]]?" · مه: "+faNum(fogBy[b[0]]):""}</small></button>`).join("")}</div>
${livingPanel(living.active)}${worldPanel()}`;
box.querySelectorAll("[data-citygo]").forEach(b=>b.onclick=()=>show(b.dataset.citygo));
const jb=box.querySelector("#llJudgeBtn");if(jb)jb.onclick=startJudge;const fb=box.querySelector("#llFogBtn");if(fb)fb.onclick=()=>show("mistakes");bindWorld()}

