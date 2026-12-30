// LingoLand OS v7 · llV7Ecosystem · design ecosystem panel (43), planner (dnd-kit pattern), chart (recharts pattern), counters (number-flow pattern), aurora canvas, GSAP hero, 3-scene strip
/* LingoLand OS v6 ecosystem layer — multi-file ecosystem; actual GSAP/Lucide/Motion/Three packages vendored locally. */
(function(){
const $=id=>document.getElementById(id);
const fa=n=>String(n).replace(/[0-9]/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
const osReduced=matchMedia("(prefers-reduced-motion: reduce)");const isReduced=()=>osReduced.matches||document.body.classList.contains("rm");const reduced=osReduced.matches;
/* skip link (axe-core) */
const sk=document.createElement("a");sk.className="skip";sk.href="#view-home";
sk.textContent="پرش به محتوای اصلی";document.body.prepend(sk);
/* split eyebrow (react-bits) */
document.querySelectorAll(".eyebrow .split").forEach(el=>{
 el.innerHTML=[...el.textContent].map((c,i)=>
  `<span style="animation-delay:${i*28}ms">${c===" "?"&nbsp;":c}</span>`).join("");});
/* marquee of 43 (magicui) */
const mq=document.createElement("div");mq.className="marquee";mq.setAttribute("aria-hidden","true");
mq.innerHTML=`<div class="marquee-track"><span>affectui</span><span>animate-ui</span><span>axe-core</span><span>bezier-easing</span><span>canvas-design</span><span>copywriting</span><span>dnd-kit</span><span>emil-kowalski-skills</span><span>emilkowalski-skills</span><span>fontsource</span><span>frontend-design</span><span>gsap</span><span>gsap-skills</span><span>impeccable</span><span>liquid-glass-react</span><span>lucide</span><span>magicui</span><span>motion</span><span>motion-design</span><span>motionmaxxing</span><span>muse-animated-short-film</span><span>number-flow</span><span>playwright</span><span>react-bits</span><span>react-postprocessing</span><span>reanimate</span><span>recharts</span><span>remotion</span><span>shadcn-ui</span><span>sonner</span><span>storybook</span><span>tailwindcss</span><span>taste-skill</span><span>ui-toolkit</span><span>ui-ux-pro-max</span><span>design.recordmee.com</span><span>3d.recordmee.com</span><span>lounchpad.com</span><span>cta.gallery</span><span>landingfolio.com</span><span>reactbits.dev</span><span>affectui.com</span><span>tympanus.net/codrops</span><span>affectui</span><span>animate-ui</span><span>axe-core</span><span>bezier-easing</span><span>canvas-design</span><span>copywriting</span><span>dnd-kit</span><span>emil-kowalski-skills</span><span>emilkowalski-skills</span><span>fontsource</span><span>frontend-design</span><span>gsap</span><span>gsap-skills</span><span>impeccable</span><span>liquid-glass-react</span><span>lucide</span><span>magicui</span><span>motion</span><span>motion-design</span><span>motionmaxxing</span><span>muse-animated-short-film</span><span>number-flow</span><span>playwright</span><span>react-bits</span><span>react-postprocessing</span><span>reanimate</span><span>recharts</span><span>remotion</span><span>shadcn-ui</span><span>sonner</span><span>storybook</span><span>tailwindcss</span><span>taste-skill</span><span>ui-toolkit</span><span>ui-ux-pro-max</span><span>design.recordmee.com</span><span>3d.recordmee.com</span><span>lounchpad.com</span><span>cta.gallery</span><span>landingfolio.com</span><span>reactbits.dev</span><span>affectui.com</span><span>tympanus.net/codrops</span></div>`;
document.querySelector("#view-home .hero").after(mq);
/* district banners with lucide-style icons */
const D={vocab:["کتابخانه واژگان","Words District","#0d9488","M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h13"],
grammar:["آزمایشگاه گرامر","Grammar Lab","#d97706","M9 3h6M10 3v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3"],
listen:["ایستگاه شنیدن","Listening Station","#0284c7","M4 10v4h4l5 5V5l-5 5H4Zm13.5 2a4.5 4.5 0 0 0-2.5-4M18 5a9 9 0 0 1 0 14"],
speak:["میدان گفتگو","Speaking Square","#db2777","M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Zm7 8a7 7 0 0 1-14 0M12 18v3"],
story:["خانه داستان","Story House","#ea580c","M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6"],
games:["سالن بازی","Practice Arena","#7c3aed","M6 12h4M8 10v4M15 13h.01M18 10h.01M7 5h10a5 5 0 0 1 5 5v3a4 4 0 0 1-7 2.6L13.6 14H10.4L9 15.6A4 4 0 0 1 2 13v-3a5 5 0 0 1 5-5Z"],
mistakes:["باشگاه اشتباه","Mistake Club","#dc2626","M12 9v4m0 4h.01M10.3 3.9 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"],
test:["سالن سنجش","Assessment Hall","#16a34a","M9 12l2 2 4-5M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3Z"],
progress:["برج پیشرفت","Progress Tower","#6d28d9","M4 20V10M10 20V4M16 20v-8M22 20H2"],
about:["مرکز فرماندهی","Command Center","#14102e","M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1M7.7 16.3l-2.1 2.1"]};
Object.entries(D).forEach(([k,[t,en,c,path]])=>{
 const sec=$("view-"+k);if(!sec)return;
 const h=sec.querySelector("h2.sec"),sub=sec.querySelector("p.sub");
 const b=document.createElement("div");b.className="district";
 b.style.background=`linear-gradient(125deg,${c},#14102e 145%)`;
 b.innerHTML=`<div class="dic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg></div>
 <div><h2>${t}</h2><p dir="ltr" style="text-align:right">${en}</p></div>`;
 sec.prepend(b);if(h)h.remove();if(sub){sub.classList.add("district-sub");b.after(sub)}});
/* planner + chart + storybook + ecosystem panel */
const home=$("view-home");
const plan=document.createElement("div");plan.className="panel";plan.style.marginTop="22px";
plan.innerHTML=`<span class="tag">برنامه مطالعه تو</span><h3 style="font-size:20px">محله‌ها را به ترتیب دلخواه بچین</h3>
<p class="mut" style="font-size:13.5px">بکش و رها کن، یا با کلیدهای جهت‌دار جابه‌جا کن؛ ترتیبت ذخیره می‌شود.</p>
<div class="plan-chips" id="planChips"></div>
<h3 style="font-size:20px;margin-top:14px">نقشه مهارت‌ها</h3>
<div class="chart" id="skillChart" role="img" aria-label="نمودار پیشرفت مهارت‌ها"></div>`;
home.appendChild(plan);
const PLAN=[["vocab","واژگان"],["grammar","گرامر"],["listen","شنیداری"],["speak","مکالمه"],["story","داستان"],["games","بازی"]];
let order;try{order=JSON.parse(localStorage.getItem("lingoland-plan-v6")||"null")}catch(e){}
if(!Array.isArray(order)||order.length!==6)order=PLAN.map(p=>p[0]);
const chips=$("planChips");
function drawPlan(){chips.innerHTML=order.map(k=>{const p=PLAN.find(x=>x[0]===k);
 return `<button type="button" class="plan-chip" data-k="${k}"
 aria-label="${p[1]}؛ با کلید جهت‌دار جابه‌جا می‌شود">${p[1]}</button>`}).join("");
 chips.querySelectorAll(".plan-chip").forEach(ch=>{
  ch.addEventListener("dragstart",()=>ch.classList.add("drag"));
  ch.addEventListener("dragend",()=>{ch.classList.remove("drag");savePlan()});
  ch.addEventListener("dragover",e=>{e.preventDefault();
   const d=chips.querySelector(".drag");if(d&&d!==ch)
    chips.insertBefore(d,ch.getBoundingClientRect().left<e.clientX?ch.nextSibling:ch);});
  ch.addEventListener("keydown",e=>{if(e.key.startsWith("Arrow"))e.preventDefault();const i=order.indexOf(ch.dataset.k);
   const saveOrder=()=>{try{localStorage.setItem("lingoland-plan-v6",JSON.stringify(order))}catch(err){}};
   if(e.key==="ArrowLeft"&&i<5){[order[i],order[i+1]]=[order[i+1],order[i]];saveOrder();drawPlan();
    chips.children[i+1].focus()}
   if(e.key==="ArrowRight"&&i>0){[order[i],order[i-1]]=[order[i-1],order[i]];saveOrder();drawPlan();
    chips.children[i-1].focus()}});
  let dragMoved=false;
  ch.addEventListener("click",()=>{if(!dragMoved)show(ch.dataset.k);dragMoved=false});
  ch.addEventListener("pointerdown",e=>{
   if(e.pointerType==="mouse"&&e.button!==0)return;
   const startX=e.clientX,startY=e.clientY;dragMoved=false;
   try{ch.setPointerCapture(e.pointerId)}catch(err){}
   const move=ev=>{
    if(Math.abs(ev.clientX-startX)+Math.abs(ev.clientY-startY)>8){dragMoved=true;ch.classList.add("drag")}
    if(!dragMoved)return;
    ch.style.transform=`translate(${ev.clientX-startX}px,${ev.clientY-startY}px) scale(1.06)`;
    ch.style.pointerEvents="none";
    const over=document.elementFromPoint(ev.clientX,ev.clientY)?.closest?.(".plan-chip");
    ch.style.pointerEvents="";
    if(over&&over!==ch)chips.insertBefore(ch,over.getBoundingClientRect().left<ev.clientX?over.nextSibling:over);
   };
   const up=()=>{ch.removeEventListener("pointermove",move);ch.removeEventListener("pointerup",up);ch.removeEventListener("pointercancel",up);
    ch.classList.remove("drag");ch.style.transform="";ch.style.pointerEvents="";if(dragMoved){savePlan();drawPlan();toast("ترتیب برنامه مطالعه ذخیره شد")}};
   ch.addEventListener("pointermove",move);ch.addEventListener("pointerup",up);ch.addEventListener("pointercancel",up);
  });});}
function savePlan(){order=[...chips.children].map(c=>c.dataset.k);
 try{localStorage.setItem("lingoland-plan-v6",JSON.stringify(order))}catch(e){}}
drawPlan();
const COLS=[["واژگان","#0d9488"],["گرامر","#f59e0b"],["شنیداری","#0284c7"],["مکالمه","#ec4899"],["داستان و تمرین","#f97316"]];
function drawChart(){
 const rows=(typeof skillRows==="function")?skillRows():[];
 const chart=$("skillChart");if(!chart)return;
 chart.innerHTML=COLS.map(([name,c])=>{
  const r=rows.find(x=>x.name===name)||{completion:0};
  const pct=Math.max(0,Math.min(100,r.completion||0));
  return `<div class="col" title="${name}: ${pct}٪"><b>${fa(pct)}٪</b><i style="background:linear-gradient(180deg,${c},${c}88);--h:${Math.max(6,pct)}%"></i><span>${name}</span></div>`}).join("");
 chart.classList.remove("play");
 requestAnimationFrame(()=>requestAnimationFrame(()=>chart.classList.add("play")));
}
drawChart();
document.addEventListener("ll:view",e=>{if(e.detail.view==="home")drawChart()});
const about=$("view-about");
const eco=document.createElement("div");eco.className="panel";eco.style.marginTop="22px";
eco.innerHTML=`<span class="tag">اکوسیستم طراحی LingoLand OS</span>
<h3 style="font-size:22px">ساخته‌شده با ۴۳ مهارت و مرجع طراحی</h3>
<p class="mut" style="font-size:13.5px">نسخه چندفایلی v7: GSAP و Three.js و Lucide و Motion و فونت‌های Fontsource به‌صورت واقعی و محلی بارگذاری می‌شوند؛ بقیه الگوها بومی پیاده شده‌اند. هر مورد کاربرد قابل‌مشاهده دارد.</p>
<div class="sb-row"><span>کاهش حرکت</span>
<button type="button" class="switch" id="rmSwitch" role="switch" aria-checked="${reduced}" aria-label="کاهش حرکت"></button>
<button class="btn small" type="button" id="demoPrimary">دکمه اصلی</button>
<button class="btn small ghost" type="button" id="demoGhost">دکمه فرعی</button>
<span class="tag">نشان</span><span class="pill">امتیاز <b>۰</b></span></div>
<div class="eco-grid"><div class="eco-item" data-eco="1"><b>affectui</b><br>کارت و حالت‌های پولیش‌شده داشبورد</div><div class="eco-item" data-eco="2"><b>animate-ui</b><br>سوییچ فنری و فشردن دکمه</div><div class="eco-item" data-eco="3"><b>axe-core</b><br>دسترس‌پذیری، فوکوس و تست WCAG</div><div class="eco-item" data-eco="4"><b>bezier-easing</b><br>منحنی‌های حرکتی اختصاصی</div><div class="eco-item" data-eco="5"><b>canvas-design</b><br>بوم شفق قطبی هیرو</div><div class="eco-item" data-eco="6"><b>copywriting</b><br>تیتر و CTA تازه</div><div class="eco-item" data-eco="7"><b>dnd-kit</b><br>برنامه مطالعه کشیدنی</div><div class="eco-item" data-eco="8"><b>emil-kowalski-skills</b><br>ریزتعامل‌ها</div><div class="eco-item" data-eco="9"><b>emilkowalski-skills</b><br>بازبینی دوم ریزتعامل و اعلان</div><div class="eco-item" data-eco="10"><b>fontsource</b><br>وزیرمتن آفلاین + اعداد جدولی</div><div class="eco-item" data-eco="11"><b>frontend-design</b><br>جهت بصری غیرقالب</div><div class="eco-item" data-eco="12"><b>gsap</b><br>تایم‌لاین ورود هیرو</div><div class="eco-item" data-eco="13"><b>gsap-skills</b><br>stagger و reduced-motion</div><div class="eco-item" data-eco="14"><b>impeccable</b><br>سلسله‌مراتب و فاصله‌ها</div><div class="eco-item" data-eco="15"><b>liquid-glass-react</b><br>هدر و کارت شیشه‌ای</div><div class="eco-item" data-eco="16"><b>lucide</b><br>آیکون‌های خطی محله‌ها</div><div class="eco-item" data-eco="17"><b>magicui</b><br>نوار متحرک و هاله CTA</div><div class="eco-item" data-eco="18"><b>motion</b><br>گذار ورود بخش‌ها</div><div class="eco-item" data-eco="19"><b>motion-design</b><br>زمان‌بندی اصول دیزنی</div><div class="eco-item" data-eco="20"><b>motionmaxxing</b><br>رونمایی سینمایی هیرو</div><div class="eco-item" data-eco="21"><b>muse-animated-short-film</b><br>روایت سه‌صحنه‌ای شهر</div><div class="eco-item" data-eco="22"><b>number-flow</b><br>شمارنده غلتان آمار</div><div class="eco-item" data-eco="23"><b>playwright</b><br>تست و اسکرین‌شات واقعی</div><div class="eco-item" data-eco="24"><b>react-bits</b><br>حروف متحرک eyebrow</div><div class="eco-item" data-eco="25"><b>react-postprocessing</b><br>bloom و vignette شهر</div><div class="eco-item" data-eco="26"><b>reanimate</b><br>موج سیگنال فریم‌به‌فریم</div><div class="eco-item" data-eco="27"><b>recharts</b><br>نمودار مهارت‌ها</div><div class="eco-item" data-eco="28"><b>remotion</b><br>زمان‌بندی فریم‌محور صحنه‌ها</div><div class="eco-item" data-eco="29"><b>shadcn-ui</b><br>توکن و واریانت کامپوننت</div><div class="eco-item" data-eco="30"><b>sonner</b><br>toast شناور</div><div class="eco-item" data-eco="31"><b>storybook</b><br>نمایش حالت‌های کامپوننت</div><div class="eco-item" data-eco="32"><b>tailwindcss</b><br>مقیاس فاصله و breakpoint</div><div class="eco-item" data-eco="33"><b>taste-skill</b><br>پالت و تایپوگرافی ضدقالب</div><div class="eco-item" data-eco="34"><b>ui-toolkit</b><br>یکپارچه‌سازی کتابخانه‌ها</div><div class="eco-item" data-eco="35"><b>ui-ux-pro-max</b><br>سیستم رنگ و UX</div><div class="eco-item" data-eco="36"><b>design.recordmee.com</b><br>مرجع چیدمان و تعامل</div><div class="eco-item" data-eco="37"><b>3d.recordmee.com</b><br>مرجع شهر سه‌بعدی</div><div class="eco-item" data-eco="38"><b>lounchpad.com</b><br>مرجع هویت بصری</div><div class="eco-item" data-eco="39"><b>cta.gallery</b><br>مرجع CTA برجسته</div><div class="eco-item" data-eco="40"><b>landingfolio.com</b><br>مرجع ساختار لندینگ</div><div class="eco-item" data-eco="41"><b>reactbits.dev</b><br>مرجع متن و پس‌زمینه متحرک</div><div class="eco-item" data-eco="42"><b>affectui.com</b><br>مرجع کامپوننت خوش‌سلیقه</div><div class="eco-item" data-eco="43"><b>tympanus.net/codrops</b><br>مرجع افکت خلاقانه وب</div></div>`;
about.appendChild(eco);
$("rmSwitch").addEventListener("click",function(){
 const on=this.getAttribute("aria-checked")!=="true";
 this.setAttribute("aria-checked",on);document.body.classList.toggle("rm",on);
 document.dispatchEvent(new CustomEvent("ll:motion",{detail:{reduced:isReduced()}}));
 toast(on?"کاهش حرکت روشن شد":"افکت‌ها روشن شدند");
 if(!on){runCounters();heroEntrance();drawChart()}});
if(reduced)document.body.classList.add("rm");
const dp=$("demoPrimary"),dg=$("demoGhost");
if(dp)dp.onclick=()=>toast("دکمه اصلی کار می‌کند");
if(dg)dg.onclick=()=>toast("دکمه فرعی کار می‌کند");
/* rolling counters (number-flow): run when hero is seen and on home entry */
let counterRun=0;
function runCounters(){
 const run=++counterRun;
 document.querySelectorAll(".roll").forEach(el=>{const n=+el.dataset.n;
  if(isReduced()){el.textContent=fa(n);return}
  const t0=performance.now();
  (function tick(t){if(run!==counterRun)return;const k=Math.max(0,Math.min(1,(t-t0)/1400));
   const e=1-Math.pow(1-k,3);el.textContent=fa(Math.round(n*e));
   el.style.transform=`translateY(${Math.sin(k*Math.PI)*-4}px) scale(${1+Math.sin(k*Math.PI)*.08})`;
   if(k<1)requestAnimationFrame(tick);else el.style.transform=""})(t0);});
}
runCounters();
document.addEventListener("ll:view",e=>{if(e.detail.view==="home")runCounters()});
/* aurora canvas (canvas-design + reanimate frame wave + remotion frame timing) */
const cv=$("llAurora");
if(cv){const ctx=cv.getContext("2d");let f=0,visible=true;
 const resize=()=>{const dpr=Math.min(devicePixelRatio||1,1.5);
  cv.width=Math.max(1,Math.round(cv.offsetWidth*dpr));
  cv.height=Math.max(1,Math.round(cv.offsetHeight*dpr))};
 resize();addEventListener("resize",resize);
 if(window.IntersectionObserver)new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(cv);
 const draw=()=>{
  requestAnimationFrame(draw);
  if(isReduced()||document.hidden||!visible)return;
  const w=cv.width,h=cv.height;if(!w||!h)return;
  ctx.clearRect(0,0,w,h);
  for(let i=0;i<55;i++){const x=(i*97+f*.55)%w,y=(i*57)%h;
   ctx.fillStyle=`rgba(255,255,255,${.3+.65*Math.abs(Math.sin(f/32+i))})`;
   ctx.beginPath();ctx.arc(x,y,(i%3+1)*1.4,0,7);ctx.fill()}
  for(let b=0;b<3;b++){ctx.beginPath();
   for(let x=0;x<=w;x+=12){const y=h*.72+b*30+Math.sin(x/80+f/20+b*2)*24;
    x?ctx.lineTo(x,y):ctx.moveTo(x,y)}
   ctx.strokeStyle=["rgba(94,234,212,.8)","rgba(249,168,212,.65)","rgba(253,230,138,.6)"][b];
   ctx.lineWidth=3;ctx.stroke()}
  f++};
 draw();}
/* hero entrance: GSAP if loaded, else WAAPI (gsap + gsap-skills stagger) */
function heroEntrance(){
 const heroEls=document.querySelectorAll(".hero h1,.hero-sub,.cta,.hero-stats div");
 if(isReduced())return;
 if(window.gsap){gsap.fromTo(heroEls,{y:38,opacity:0,scale:.98},{y:0,opacity:1,scale:1,duration:.9,stagger:.1,ease:"back.out(1.5)",overwrite:true,clearProps:"transform"})}
 else{heroEls.forEach((el,i)=>el.animate(
  [{opacity:0,transform:"translateY(34px) scale(.98)"},{opacity:1,transform:"none"}],
  {duration:850,delay:i*95,easing:"cubic-bezier(.22,1,.36,1)",fill:"backwards"}))}
}
heroEntrance();
document.addEventListener("ll:view",e=>{if(e.detail.view==="home")heroEntrance()});
/* three-scene story strip (muse-animated-short-film + motionmaxxing) */
const strip=document.createElement("div");strip.className="panel";strip.style.marginTop="22px";
strip.innerHTML=`<span class="tag">روایت شهر در سه صحنه</span>
<div class="reportgrid">
<div class="judgestat"><b>صحنه ۱ · خاموشی</b><p class="mut">سیگنال شهر گم شده و محله‌ها تاریک‌اند.</p></div>
<div class="judgestat"><b>صحنه ۲ · یادگیری</b><p class="mut">هر پاسخ درست، پنجره‌ای را روشن می‌کند.</p></div>
<div class="judgestat"><b>صحنه ۳ · بازگشت سیگنال</b><p class="mut">با پایان داستان، برج سیگنال دوباره می‌درخشد.</p></div></div>`;
home.appendChild(strip);
})();
